// Second sources. A news story that rests on one outlet is not published: QA needs two independent sources.
// Instead of skipping it, look for another outlet reporting the same event (Bing News RSS, free, no key),
// check that its text really covers the story, and hand it to the model as extra material.
// Everything fails soft: no second source found means the story is skipped as before.
import { fetchArticleText } from './sources.js';

const STOP = new Set('with from that this will have been after into over than their about says said its for and the are was were new first more nigeria nigerian africa african'.split(' '));
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const BLOCK = /(^|\.)(bing|google|msn|yahoo|facebook|twitter|x|linkedin|youtube|reddit|wikipedia)\.(com|org)$/;

// Words that must show up in a candidate article for it to count as the same story: numbers and longer words from the title.
export function keywords(title) {
  const w = String(title).toLowerCase().replace(/[^a-z0-9.$ ]/g, ' ').split(/\s+/).filter(Boolean);
  return [...new Set(w.filter(x => (/\d/.test(x) || x.length >= 5) && !STOP.has(x)))].slice(0, 8);
}
export const coversStory = (text, title) => {
  const k = keywords(title); if (k.length < 2) return false;
  const t = String(text).toLowerCase().replace(/[$,]/g, ''), hit = k.filter(x => t.includes(x.replace(/[$,]/g, ''))).length;
  return hit / k.length >= 0.6;
};

export function parseBingNews(xml) {
  const out = [];
  for (const m of String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const link = (m[1].match(/<link>([\s\S]*?)<\/link>/) || [])[1]?.replace(/&amp;/g, '&').trim();
    if (!link) continue;
    let real = link;
    try { const u = new URL(link); if (/bing\.com$/.test(u.hostname) && u.searchParams.get('url')) real = u.searchParams.get('url'); } catch { continue; }
    if (/^https:\/\//.test(real)) out.push(real);
  }
  return out;
}

// Reasons a fact sheet is too thin to publish; '' when it is fine.
export function thinReason(f, cfg) {
  const need = (f.sponsored || f.selfReported) ? cfg.minSourcesPromo : cfg.minSourcesNews;
  const have = new Set((f.claims || []).map(c => c.sourceUrl).filter(Boolean)).size, min = cfg.minClaims ?? 4;
  if ((f.claims || []).length < min) return `only ${(f.claims || []).length} facts, needs ${min}`;
  if (have < need) return `only ${have} source(s), needs ${need}`;
  return '';
}

export async function findSecondSources(item, cfg, deps = {}) {
  const { fetchFn = fetch, article = fetchArticleText, max = cfg.maxSecondSources ?? 2 } = deps;
  const own = host(item.url), found = [], stats = { status: 'ok', results: 0, checked: 0, matched: 0 };
  found.stats = stats;
  try {
    const r = await fetchFn(`https://www.bing.com/news/search?format=rss&q=${encodeURIComponent(String(item.title).replace(/[^\w\s$.-]/g, ' '))}`, { headers: { 'user-agent': 'HDPoint-feedreader/1.0' }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) { stats.status = `search returned HTTP ${r.status}`; return found; }
    const seen = new Set([own]), urls = parseBingNews(await r.text()); stats.results = urls.length;
    for (const url of urls) {
      const h = host(url); if (!h || seen.has(h) || BLOCK.test(h)) continue; seen.add(h);
      stats.checked++; const text = await article(url, 5000);
      if (text.length >= 600 && coversStory(text, item.title)) { found.push({ url, source: h, text }); stats.matched++; }
      if (found.length >= max) break;
    }
  } catch (e) { stats.status = 'search failed: ' + (e?.message || e); }
  return found;
}
