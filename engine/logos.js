// Downloads each watched company's logo from its own website into public/companies/, before the site builds.
// Order tried: "logo" in config.json > an <img> marked as a logo > apple-touch-icon > icon > common file names.
// Never fails the build: a company without a logo gets a lettered badge on the site instead.
import fs from 'node:fs';

const cfg = JSON.parse(fs.readFileSync('config.json', 'utf8'));
const OUT = 'public/companies';
const UA = 'Mozilla/5.0 (compatible; HDPoint-logos/1.0)';
const TYPES = { 'image/svg+xml': 'svg', 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/x-icon': 'ico', 'image/vnd.microsoft.icon': 'ico' };

async function get(url, ms = 12000) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow', signal: ctl.signal }); }
  finally { clearTimeout(t); }
}

const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']+)["']`, 'i')) || [])[1];

function candidates(html, pageUrl) {
  const abs = (u) => { try { return new URL(u, pageUrl).href; } catch { return null; } };
  const out = [];
  for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
    const hay = [attr(tag, 'src'), attr(tag, 'alt'), attr(tag, 'class'), attr(tag, 'id')].join(' ');
    if (/logo/i.test(hay) && attr(tag, 'src')) out.push(abs(attr(tag, 'src')));
  }
  const links = html.match(/<link\b[^>]*>/gi) || [];
  const rel = (re) => links.filter((l) => re.test(attr(l, 'rel') || '')).map((l) => abs(attr(l, 'href')));
  out.push(...rel(/apple-touch-icon/i));
  out.push(...rel(/(^|\s)icon(\s|$)/i).sort((a, b) => /\.svg/i.test(b) - /\.svg/i.test(a)));
  const root = new URL(pageUrl).origin;
  out.push(...['/logo.svg', '/Logo.svg', '/logo.png', '/apple-touch-icon.png', '/favicon.svg', '/favicon.png', '/favicon.ico'].map((p) => root + p));
  return [...new Set(out.filter(Boolean))];
}

async function save(id, url) {
  const res = await get(url);
  if (!res.ok) return null;
  const type = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const ext = TYPES[type] || (/\.svg(\?|$)/i.test(url) && type.includes('xml') ? 'svg' : null);
  if (!ext) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 100 || buf.length > 1.5e6) return null;
  const file = `${id}.${ext}`;
  fs.writeFileSync(`${OUT}/${file}`, buf);
  return file;
}

async function logoFor(w) {
  const tried = [];
  if (w.logo) tried.push(w.logo);
  try {
    const res = await get(w.homepage || w.url);
    if (res.ok) tried.push(...candidates(await res.text(), res.url));
  } catch {}
  for (const u of tried) {
    try { const f = await save(w.id, u); if (f) return { file: f, from: u }; } catch {}
  }
  return null;
}

fs.mkdirSync(OUT, { recursive: true });
const found = {};
for (const w of cfg.watch || []) {
  if (w.type === 'index') continue;
  const r = await logoFor(w).catch(() => null);
  if (r) { found[w.id] = r.file; console.log(`logo ${w.id}: ${r.from}`); }
  else console.log(`logo ${w.id}: none found, using a lettered badge`);
}
fs.writeFileSync(`${OUT}/logos.json`, JSON.stringify(found, null, 2) + '\n');
