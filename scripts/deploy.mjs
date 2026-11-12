import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

const REMOTE_DIR = '/var/www/www-root/data/www/theseniorlog.uz';
const DOMAIN = 'theseniorlog.uz';
const API_PORT = 8785;

function loadDeployEnv() {
  const envFile = path.join(ROOT_DIR, '.env.deploy');
  if (fs.existsSync(envFile)) {
    for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx > 0) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim();
        if (!process.env[key]) process.env[key] = val;
      }
    }
  }
}

loadDeployEnv();

const HOST = process.env.DEPLOY_HOST;
const USERNAME = process.env.DEPLOY_USER || 'root';
const PASSWORD = process.env.DEPLOY_PASSWORD;

if (!HOST || !PASSWORD) {
  console.error('Missing DEPLOY_HOST or DEPLOY_PASSWORD environment variables (or .env.deploy).');
  process.exit(1);
}

let Client;
try {
  ({ Client } = require('ssh2'));
} catch {
  ({ Client } = require('C:/loyihalar/avtozapchast/node_modules/ssh2'));
}

function execCmd(conn, cmd) {
  return new Promise((resolve, reject) => {
    conn.exec(cmd, (err, stream) => {
      if (err) return reject(err);
      let out = '';
      let errOut = '';
      stream.on('data', (d) => {
        out += d.toString();
      });
      stream.stderr.on('data', (d) => {
        errOut += d.toString();
      });
      stream.on('close', (code) => resolve({ code, out, errOut }));
    });
  });
}

function uploadFile(sftp, localPath, remotePath) {
  return new Promise((resolve, reject) => {
    sftp.fastPut(localPath, remotePath, (err) => (err ? reject(err) : resolve()));
  });
}

async function uploadDir(sftp, conn, localDir, remoteDir, ignore = []) {
  await execCmd(conn, `mkdir -p "${remoteDir}"`);
  const entries = fs.readdirSync(localDir, { withFileTypes: true });
  for (const entry of entries) {
    if (ignore.includes(entry.name)) continue;
    const fullLocal = path.join(localDir, entry.name);
    const fullRemote = `${remoteDir}/${entry.name}`;
    if (entry.isDirectory()) {
      await uploadDir(sftp, conn, fullLocal, fullRemote, ignore);
    } else {
      await uploadFile(sftp, fullLocal, fullRemote);
    }
  }
}

const HTTP_CONF = `server {
    listen ${HOST}:80;
    server_name ${DOMAIN} www.${DOMAIN};

    location ^~ /.well-known/acme-challenge/ {
        root ${REMOTE_DIR}/dist;
        default_type "text/plain";
    }

    location / {
        root ${REMOTE_DIR}/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
`;

const HTTPS_CONF = `server {
    listen ${HOST}:80;
    server_name ${DOMAIN} www.${DOMAIN};

    location ^~ /.well-known/acme-challenge/ {
        root ${REMOTE_DIR}/dist;
        default_type "text/plain";
    }

    location / {
        return 301 https://${DOMAIN}$request_uri;
    }
}

server {
    listen ${HOST}:443 ssl;
    server_name www.${DOMAIN};

    ssl_certificate /etc/letsencrypt/live/${DOMAIN}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${DOMAIN}/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;

    return 301 https://${DOMAIN}$request_uri;
}

server {
    listen ${HOST}:443 ssl;
    server_name ${DOMAIN};

    ssl_certificate /etc/letsencrypt/live/${DOMAIN}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${DOMAIN}/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    root ${REMOTE_DIR}/dist;
    index index.html;

    client_max_body_size 32M;
    charset utf-8;

    gzip on;
    gzip_comp_level 5;
    gzip_types text/plain text/css application/json application/javascript image/svg+xml;

    location /api/ {
        proxy_pass http://127.0.0.1:${API_PORT}/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }

    location ~* \\.(?:ico|css|js|gif|jpe?g|png|svg|woff2?|eot|ttf|otf)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
        try_files $uri =404;
    }

    location = / {
        return 302 /ru;
    }

    location / {
        try_files $uri/index.html $uri /index.html;
    }

    access_log /var/www/httpd-logs/${DOMAIN}.access.log;
    error_log /var/www/httpd-logs/${DOMAIN}.error.log notice;
}
`;

async function main() {
  const conn = new Client();
  conn.on('ready', async () => {
    try {
      console.log(`Connected to ${HOST}`);
      await execCmd(conn, `mkdir -p ${REMOTE_DIR} ${REMOTE_DIR}/data ${REMOTE_DIR}/uploads /etc/nginx/vhosts-resources/${DOMAIN}`);

      const sftp = await new Promise((resolve, reject) => {
        conn.sftp((err, s) => (err ? reject(err) : resolve(s)));
      });

      console.log('Uploading dist/, server/, package.json...');
      await execCmd(conn, `rm -rf ${REMOTE_DIR}/dist`);
      await uploadDir(sftp, conn, path.join(ROOT_DIR, 'dist'), `${REMOTE_DIR}/dist`);
      await uploadDir(sftp, conn, path.join(ROOT_DIR, 'server'), `${REMOTE_DIR}/server`);
      await uploadFile(sftp, path.join(ROOT_DIR, 'package.json'), `${REMOTE_DIR}/package.json`);
      await uploadFile(sftp, path.join(ROOT_DIR, 'package-lock.json'), `${REMOTE_DIR}/package-lock.json`);

      console.log('Installing production dependencies on server...');
      const npmRes = await execCmd(conn, `cd ${REMOTE_DIR} && npm ci --omit=dev`);
      if (npmRes.code !== 0) {
        console.log('npm ci stderr:', npmRes.errOut);
        await execCmd(conn, `cd ${REMOTE_DIR} && npm install --omit=dev`);
      }

      console.log('Starting/restarting TSL API via PM2...');
      await execCmd(
        conn,
        `cd ${REMOTE_DIR} && (pm2 delete theseniorlog-api || true) && PORT=${API_PORT} pm2 start server/index.js --name theseniorlog-api && pm2 save`
      );

      console.log('Configuring Nginx...');
      const certCheck = await execCmd(
        conn,
        `test -f /etc/letsencrypt/live/${DOMAIN}/fullchain.pem && echo SSL_OK || echo NO_SSL`
      );

      if (!certCheck.out.includes('SSL_OK')) {
        await execCmd(conn, `cat << 'EOF' > /etc/nginx/vhosts/www-root/${DOMAIN}.conf\n${HTTP_CONF}EOF`);
        const t1 = await execCmd(conn, 'nginx -t && systemctl reload nginx');
        console.log('HTTP Nginx reload:', t1.code, t1.errOut);

        console.log('Requesting SSL certificate from Let\'s Encrypt...');
        const certRes = await execCmd(
          conn,
          `certbot certonly --webroot -w ${REMOTE_DIR}/dist -d ${DOMAIN} -d www.${DOMAIN} --non-interactive --agree-tos -m admin@${DOMAIN} || certbot certonly --webroot -w ${REMOTE_DIR}/dist -d ${DOMAIN} --non-interactive --agree-tos -m admin@${DOMAIN} || true`
        );
        console.log('Certbot result:', certRes.out, certRes.errOut);
      }

      const finalCertCheck = await execCmd(
        conn,
        `test -f /etc/letsencrypt/live/${DOMAIN}/fullchain.pem && echo SSL_OK || echo NO_SSL`
      );

      if (finalCertCheck.out.includes('SSL_OK')) {
        await execCmd(conn, `cat << 'EOF' > /etc/nginx/vhosts/www-root/${DOMAIN}.conf\n${HTTPS_CONF}EOF`);
      } else {
        console.warn('SSL certificate not obtained yet; keeping HTTP config.');
      }

      const t2 = await execCmd(conn, 'nginx -t && systemctl reload nginx');
      console.log('Final Nginx check:', t2.code, t2.errOut);

      await execCmd(conn, `chown -R www-root:www-root ${REMOTE_DIR}`);

      const health = await execCmd(conn, `curl -s http://127.0.0.1:${API_PORT}/api/health`);
      console.log('API health:', health.out);

      sftp.end();
      conn.end();
      console.log('Deploy finished!');
    } catch (err) {
      console.error('Deploy failed:', err);
      conn.end();
      process.exit(1);
    }
  });

  conn.connect({
    host: HOST,
    port: 22,
    username: USERNAME,
    password: PASSWORD,
  });
}

main();
