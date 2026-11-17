import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { Client } = require('C:/loyihalar/avtozapchast/node_modules/ssh2');

const conn = new Client();
conn.on('ready', () => {
  conn.exec('pm2 logs theseniorlog-api --lines 20 --nostream', (err, stream) => {
    if (err) throw err;
    stream.on('data', d => process.stdout.write(d));
    stream.stderr.on('data', d => process.stderr.write(d));
    stream.on('close', () => conn.end());
  });
}).connect({
  host: '213.199.51.165',
  port: 22,
  username: 'root',
  password: 'b9O49k5DAscFP9'
});
