import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

const LANG_META = {
  ru: {
    title: 'The Senior Log (TSL) — Передовая разработка ПО, ботов и веб-систем',
    description:
      'The Senior Log (TSL) — технологическая студия полного цикла: веб-платформы, Telegram/Discord боты, мобильные и десктопные приложения, браузерные расширения и API.',
    ogTitle: 'The Senior Log (TSL) — Трансформируйте бизнес с передовым ПО',
    ogDescription:
      'Создаём масштабируемые веб, мобильные и десктопные продукты, автоматизацию и API-интеграции под задачи вашего бизнеса.',
  },
  uz: {
    title: "The Senior Log (TSL) — Zamonaviy dasturiy ta'minot, botlar va web-tizimlar",
    description:
      "The Senior Log (TSL) — biznesingiz uchun web-platformalar, Telegram/Discord botlar, mobil va desktop ilovalar, brauzer kengaytmalari hamda API integratsiyalar yaratuvchi IT kompaniya.",
    ogTitle: 'The Senior Log (TSL) — Zamonaviy IT yechimlar bilan biznesingizni rivojlantiring',
    ogDescription:
      'Biznes jarayonlarini avtomatlashtiruvchi web, mobil, desktop ilovalar va yuqori yuklamali API tizimlari.',
  },
  en: {
    title: 'The Senior Log (TSL) — Cutting-Edge Software, Bots & Web Engineering',
    description:
      'The Senior Log (TSL) builds scalable web applications, Telegram & Discord bots, mobile and desktop software, browser extensions, and custom API integrations.',
    ogTitle: 'The Senior Log (TSL) — Transform Your Business With Cutting-Edge Software',
    ogDescription:
      'Custom web, mobile, desktop, bot automation, and API engineering tailored for fast-growing businesses.',
  },
};

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

const hreflangLinks = `
    <link rel="alternate" hreflang="ru" href="https://theseniorlog.uz/ru" />
    <link rel="alternate" hreflang="uz" href="https://theseniorlog.uz/uz" />
    <link rel="alternate" hreflang="en" href="https://theseniorlog.uz/en" />
    <link rel="alternate" hreflang="x-default" href="https://theseniorlog.uz/ru" />`;

for (const [lang, meta] of Object.entries(LANG_META)) {
  let html = baseHtml
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeAttr(meta.description)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(meta.ogTitle)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(meta.ogDescription)}" />`
    )
    .replace(
      '</head>',
      `    <link rel="canonical" href="https://theseniorlog.uz/${lang}" />${hreflangLinks}\n  </head>`
    );

  const langDir = path.join(DIST_DIR, lang);
  fs.mkdirSync(langDir, { recursive: true });
  fs.writeFileSync(path.join(langDir, 'index.html'), html, 'utf8');
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://theseniorlog.uz/ru</loc>
    <xhtml:link rel="alternate" hreflang="ru" href="https://theseniorlog.uz/ru" />
    <xhtml:link rel="alternate" hreflang="uz" href="https://theseniorlog.uz/uz" />
    <xhtml:link rel="alternate" hreflang="en" href="https://theseniorlog.uz/en" />
  </url>
  <url>
    <loc>https://theseniorlog.uz/uz</loc>
    <xhtml:link rel="alternate" hreflang="ru" href="https://theseniorlog.uz/ru" />
    <xhtml:link rel="alternate" hreflang="uz" href="https://theseniorlog.uz/uz" />
    <xhtml:link rel="alternate" hreflang="en" href="https://theseniorlog.uz/en" />
  </url>
  <url>
    <loc>https://theseniorlog.uz/en</loc>
    <xhtml:link rel="alternate" hreflang="ru" href="https://theseniorlog.uz/ru" />
    <xhtml:link rel="alternate" hreflang="uz" href="https://theseniorlog.uz/uz" />
    <xhtml:link rel="alternate" hreflang="en" href="https://theseniorlog.uz/en" />
  </url>
</urlset>
`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf8');
console.log('Pre-rendered /ru, /uz, /en HTML shells and sitemap.xml');
