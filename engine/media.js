// Real media, found by the agent and kept only when it can be checked.
//  - Videos: YouTube links that sit on the company's own page (or a submission's embedUrl), confirmed to exist through YouTube's public oEmbed endpoint.
//  - Photos: a place photo from Wikimedia Commons, only when its licence allows reuse. The credit is always printed under it.
// Everything here fails soft: a network problem means the post goes out without the extra, never that the run fails.
import fs from 'node:fs';

export function youtubeId(url) {
  try {
    const u = new URL(url), ok = s => (/^[\w-]{11}$/.test(s || '') ? s : null);
    if (u.hostname === 'youtu.be') return ok(u.pathname.slice(1));
    if (/(^|\.)youtube(-nocookie)?\.com$/.test(u.hostname)) {
      if (u.pathname === '/watch') return ok(u.searchParams.get('v'));
      const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/);
      if (m) return m[1];
    }
  } catch {}
  return null;
}

export async function verifyVideos(urls, max = 2, fetchFn = fetch) {
  const out = [], seen = new Set();
  for (const url of urls || []) {
    const id = youtubeId(url); if (!id || seen.has(id)) continue; seen.add(id);
    try {
      const r = await fetchFn(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`, { signal: AbortSignal.timeout(10000) });
      if (!r.ok) continue;
      const d = await r.json();
      if (d.title) out.push({ id, url: `https://www.youtube.com/watch?v=${id}`, title: String(d.title).slice(0, 120), channel: String(d.author_name || '').slice(0, 80) });
    } catch {}
    if (out.length >= max) break;
  }
  return out;
}

// Licences we accept: public domain, CC0, CC BY and CC BY-SA. Anything with NC, ND or an unknown licence is refused.
export const licenceOk = s => /^(public domain|pd\b|cc0|cc[ -]by(-sa)?[ -]\d(\.\d)?)/i.test(String(s || '').trim()) && !/-(nc|nd)\b/i.test(String(s));
const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();

export function pickCommons(pages, place = '') {
  const city = String(place).split(',')[0].trim().toLowerCase();
  for (const p of Object.values(pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0))) {
    const ii = p.imageinfo?.[0]; if (!ii) continue;
    const m = ii.extmetadata || {}, licence = plain(m.LicenseShortName?.value), artist = plain(m.Artist?.value);
    if (ii.mime !== 'image/jpeg' || (ii.width || 0) < 1000 || ii.width < ii.height || ii.width / ii.height > 2.2) continue;
    // The place must be named in the file title, description or categories, or the photo may show somewhere else entirely.
    const about = (plain(p.title) + ' ' + plain(m.ImageDescription?.value) + ' ' + plain(m.Categories?.value)).toLowerCase();
    if (city && !about.includes(city)) continue;
    if (!licenceOk(licence) || !artist || !ii.thumburl) continue;
    return { thumb: ii.thumburl, page: ii.descriptionurl, artist: artist.slice(0, 80), licence, title: plain(p.title).replace(/^File:/, '').replace(/\.\w+$/, '') };
  }
  return null;
}

export async function commonsPhoto(place, destFile, fetchFn = fetch) {
  try {
    const q = new URLSearchParams({ action: 'query', format: 'json', generator: 'search', gsrnamespace: '6', gsrsearch: `${place} skyline OR cityscape OR street filetype:bitmap`, gsrlimit: '12', prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: '1200', origin: '*' });
    const r = await fetchFn('https://commons.wikimedia.org/w/api.php?' + q, { signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'HDPoint/1.0 (info.hdpoint@gmail.com)' } });
    if (!r.ok) return null;
    const pick = pickCommons((await r.json()).query?.pages, place); if (!pick) return null;
    const img = await fetchFn(pick.thumb, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'HDPoint/1.0 (info.hdpoint@gmail.com)' } });
    if (!img.ok) return null;
    const buf = Buffer.from(await img.arrayBuffer());
    if (buf.length < 20000 || buf.length > 900000) return null;
    fs.writeFileSync(destFile, buf);
    return { place, artist: pick.artist, licence: pick.licence, page: pick.page };
  } catch { return null; }
}

const GENERIC = /^(africa|global|worldwide|world|pan-african|)$/i;
export async function gatherMedia(item, f, cfg, slug, mock = false) {
  if (mock) return {};
  const m = {};
  const urls = [f.embedUrl, ...(item.videos || [])].filter(Boolean);
  if (cfg.videos !== false && urls.length) m.videos = await verifyVideos(urls, 2);
  const place = String(f.region || '').trim();
  // Only a named place ("Katsina, Nigeria"), never a bare country, so the photo matches the story.
  if (cfg.photos !== false && place.split(',').length === 2 && !GENERIC.test(place.split(',')[0].trim())) {
    const dir = `public/assets/${slug}`; fs.mkdirSync(dir, { recursive: true });
    const p = await commonsPhoto(place, `${dir}/photo.jpg`);
    if (p) m.photo = p;
  }
  return m;
}
