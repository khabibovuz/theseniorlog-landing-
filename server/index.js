import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

const app = express();
const PORT = Number(process.env.PORT || 8785);

const TG_BOT_TOKEN = process.env.TG_BOT_TOKEN || '8962442408:AAG10QQM_6TsaXMYkeofKAPMO10fZjVmeBA';
const TG_CHAT_ID = process.env.TG_CHAT_ID || '-1004350044165';
const TG_THREAD_ID = process.env.TG_THREAD_ID ? Number(process.env.TG_THREAD_ID) : 1;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'theseniorlog-landing',
    telegramBotConfigured: Boolean(TG_BOT_TOKEN),
    timestamp: new Date().toISOString(),
  });
});

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function sendTelegramNotification(entry) {
  const dateStr = new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' });
  const text = [
    '🚀 <b>YANGI ALOQA SO\'ROVI (theseniorlog.uz)</b>',
    '',
    `👤 <b>Ism:</b> ${escapeHtml(entry.name)}`,
    `📞 <b>Telefon:</b> <code>${escapeHtml(entry.phone)}</code>`,
    `💬 <b>Izoh:</b> ${escapeHtml(entry.comment || 'Kiritilmagan')}`,
    '',
    `🌐 <b>Til:</b> /${entry.lang}`,
    `🕒 <b>Vaqt:</b> ${dateStr}`,
  ].join('\n');

  // Attempt 1: with thread ID
  try {
    const res = await fetch(`https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TG_CHAT_ID,
        message_thread_id: TG_THREAD_ID,
        text,
        parse_mode: 'HTML',
      }),
    });
    const data = await res.json();
    if (data.ok) {
      console.log('✅ Telegram sent successfully to thread:', data.result.message_id);
      return;
    }
    console.warn('⚠️ Telegram thread send failed:', data.description);
  } catch (err) {
    console.warn('⚠️ Telegram thread send error:', err.message);
  }

  // Attempt 2: fallback without thread ID
  try {
    const res2 = await fetch(`https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TG_CHAT_ID,
        text,
        parse_mode: 'HTML',
      }),
    });
    const data2 = await res2.json();
    if (data2.ok) {
      console.log('✅ Telegram sent without thread:', data2.result.message_id);
    } else {
      console.warn('⚠️ Telegram fallback send failed:', data2.description);
    }
  } catch (err2) {
    console.warn('⚠️ Telegram fallback error:', err2.message);
  }
}

app.post('/api/contact', async (req, res) => {
  try {
    const { lang = 'ru', name = '', phone = '', comment = '' } = req.body;

    if (!String(name).trim() || !String(phone).trim()) {
      return res.status(400).json({ ok: false, error: 'Name and phone are required.' });
    }

    const entry = {
      id: `lead_${Date.now()}`,
      createdAt: new Date().toISOString(),
      lang: String(lang),
      name: String(name).trim(),
      phone: String(phone).trim(),
      comment: String(comment).trim(),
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

    // Trigger Telegram notification in background without blocking response
    sendTelegramNotification(entry).catch((err) => {
      console.error('Telegram notification error:', err);
    });

    return res.json({ ok: true, id: entry.id });
  } catch (err) {
    console.error('Contact submission error:', err);
    return res.status(500).json({ ok: false, error: 'Internal server error' });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`TSL API listening on http://127.0.0.1:${PORT}`);
});
