import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const safeName = path.basename(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}_${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 15 * 1024 * 1024, // 15MB per file
    files: 5,
  },
});

const app = express();
const PORT = Number(process.env.PORT || 8785);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'theseniorlog-landing', timestamp: new Date().toISOString() });
});

app.post('/api/contact', upload.array('files', 5), (req, res) => {
  try {
    const { lang = 'ru', mode = 'quote', name = '', email = '', phone = '', callTime = '', services = '[]', budget = '', project = '' } = req.body;

    if (!String(name).trim() || (!String(email).trim() && !String(phone).trim())) {
      return res.status(400).json({ ok: false, error: 'Name and contact details are required.' });
    }

    let parsedServices = [];
    try {
      parsedServices = JSON.parse(services);
    } catch {
      parsedServices = [];
    }

    const uploadedFiles = Array.isArray(req.files)
      ? req.files.map((f) => ({
          originalName: f.originalname,
          savedName: f.filename,
          size: f.size,
        }))
      : [];

    const entry = {
      id: `lead_${Date.now()}`,
      createdAt: new Date().toISOString(),
      lang: String(lang),
      mode: String(mode),
      name: String(name).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      callTime: String(callTime).trim(),
      services: parsedServices,
      budget: String(budget).trim(),
      project: String(project).trim(),
      files: uploadedFiles,
    };

    let existing = [];
    if (fs.existsSync(LEADS_FILE)) {
      try {
        existing = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8'));
      } catch {
        existing = [];
      }
    }
    existing.push(entry);
    fs.writeFileSync(LEADS_FILE, JSON.stringify(existing, null, 2), 'utf8');

    return res.json({ ok: true, id: entry.id });
  } catch (err) {
    console.error('Contact submission error:', err);
    return res.status(500).json({ ok: false, error: 'Internal server error' });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`TSL API listening on http://127.0.0.1:${PORT}`);
});
