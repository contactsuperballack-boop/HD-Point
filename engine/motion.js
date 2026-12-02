// Animated SVG graphics, drawn only from fact-sheet claims. They play inside a plain <img>, need no JavaScript,
// and stop moving (showing the finished state) when the reader has "reduce motion" switched on.
import { chartable } from './selector.js';
import { formatFigure } from './format.js';
import { SITE_NAME, markSvg } from './brand.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wrap = (t, n) => { const l = []; let c = ''; for (const x of String(t).split(' ')) { if ((c + ' ' + x).length > n) { l.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) l.push(c); return l; };
const YEAR = /\b(20[0-4]\d)\b/;

const STYLE = `<style>
.rise{opacity:0;animation:rise .8s ease-out forwards}
@keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.grow{transform-box:fill-box;transform-origin:left center;transform:scaleX(0);animation:grow 1.1s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes grow{to{transform:scaleX(1)}}
.draw{stroke-dasharray:var(--len);stroke-dashoffset:var(--len);animation:draw 1.5s ease-out forwards}
@keyframes draw{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.rise,.grow,.draw{animation:none!important;opacity:1!important;transform:none!important;stroke-dashoffset:0!important}}
</style>`;
const head = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="Inter,Arial,sans-serif">${STYLE}<rect width="${w}" height="${h}" rx="10" fill="#141923"/>`;

function numeric(f) { return (f.claims || []).filter(c => typeof c.value === 'number' && isFinite(c.value)); }

// Which chart the data supports: 'line' (3+ values with different years), 'bars' (2+ values in one unit), 'ring' (one percentage), or null.
export function chartKind(f) {
  const rows = chartable(f);
  if (rows) {
    const years = new Set(rows.map(r => (String(r.label || '') + ' ' + r.text).match(YEAR)?.[1]).filter(Boolean));
    if (rows.length >= 3 && years.size === rows.length) return 'line';
    return 'bars';
  }
  return numeric(f).some(c => c.unit === '%' && c.value > 0 && c.value <= 100) ? 'ring' : null;
}

function bars(f, rows) {
  const max = Math.max(...rows.map(r => r.value)) || 1, h = 110 + rows.length * 62;
  const body = rows.map((r, i) => { const w = Math.max(6, Math.round((r.value / max) * 560)), y = 74 + i * 62;
    return `<g class="rise" style="animation-delay:${(i * 0.18).toFixed(2)}s"><text x="24" y="${y + 24}" font-size="17" fill="#E8ECF4">${esc(r.label || r.id)}</text></g>
<rect class="grow" style="animation-delay:${(0.2 + i * 0.18).toFixed(2)}s" x="260" y="${y}" width="${w}" height="34" rx="4" fill="#C7CFDD"/>
<text class="rise" style="animation-delay:${(0.9 + i * 0.18).toFixed(2)}s" x="${268 + w}" y="${y + 25}" font-size="17" font-weight="700" fill="#F4F6FA">${esc(formatFigure(r.value, r.unit).figure)}</text>`; }).join('');
  return `${head(960, h)}<text x="24" y="40" font-size="21" font-weight="700" fill="#E8ECF4">${esc(f.title)}</text>${body}
<text x="24" y="${h - 14}" font-size="12" fill="#A5AEC0">Claims ${rows.map(r => r.id).join(', ')}. Sources are listed under the article.</text></svg>`;
}

function line(f, rows) {
  const pts = rows.map(r => ({ r, year: Number((String(r.label || '') + ' ' + r.text).match(YEAR)[1]) })).sort((a, b) => a.year - b.year);
  const W = 960, H = 420, L = 90, R = 60, T = 90, B = 70, lo = 0, hi = Math.max(...pts.map(p => p.r.value)) || 1;
  const x = i => L + (i * (W - L - R)) / (pts.length - 1), y = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.r.value).toFixed(1)}`).join('');
  let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(x(i) - x(i - 1), y(pts[i].r.value) - y(pts[i - 1].r.value));
  const dots = pts.map((p, i) => `<circle class="rise" style="animation-delay:${(0.4 + i * 0.35).toFixed(2)}s" cx="${x(i).toFixed(1)}" cy="${y(p.r.value).toFixed(1)}" r="7" fill="#F4F6FA"/>
<text class="rise" style="animation-delay:${(0.5 + i * 0.35).toFixed(2)}s" x="${x(i).toFixed(1)}" y="${(y(p.r.value) - 18).toFixed(1)}" font-size="18" font-weight="700" fill="#F4F6FA" text-anchor="middle">${esc(formatFigure(p.r.value, p.r.unit).figure)}</text>
<text x="${x(i).toFixed(1)}" y="${H - 28}" font-size="16" fill="#A5AEC0" text-anchor="middle">${p.year}</text>`).join('');
  return `${head(W, H)}<text x="24" y="40" font-size="21" font-weight="700" fill="#E8ECF4">${esc(f.title)}</text>
<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="#2A3243" stroke-width="2"/>
<path class="draw" style="--len:${Math.ceil(len)}" d="${d}" fill="none" stroke="#C7CFDD" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>`;
}

function ringChart(f) {
  const c = numeric(f).find(c => c.unit === '%' && c.value > 0 && c.value <= 100), r = 120, circ = Math.round(2 * Math.PI * r);
  const { figure, rest } = formatFigure(c.value, c.unit);
  const lab = wrap(c.label || c.text, 34).slice(0, 3).map((l, i) => `<text class="rise" style="animation-delay:${(0.9 + i * 0.12).toFixed(2)}s" x="500" y="${230 + i * 40}" font-size="28" fill="#DDE3EF">${esc(l)}</text>`).join('');
  return `${head(960, 380)}<g transform="rotate(-90 220 190)"><circle cx="220" cy="190" r="${r}" fill="none" stroke="#2A3243" stroke-width="30"/>
<circle class="draw" style="--len:${Math.round(circ * c.value / 100)}" cx="220" cy="190" r="${r}" fill="none" stroke="#F4F6FA" stroke-width="30" stroke-linecap="round" stroke-dasharray="${Math.round(circ * c.value / 100)} ${circ}" stroke-dashoffset="${Math.round(circ * c.value / 100)}"/></g>
<text class="rise" x="220" y="205" font-size="60" font-weight="800" fill="#F4F6FA" text-anchor="middle">${esc(figure)}</text>
<text class="rise" style="animation-delay:.7s" x="500" y="180" font-size="40" font-weight="700" fill="#F4F6FA">${esc(rest || '')}</text>${lab}</svg>`;
}

// One animated chart chosen from the shape of the data (or null when the claims cannot support a chart).
export function autoChart(f) {
  const k = chartKind(f);
  if (k === 'line') return line(f, chartable(f));
  if (k === 'bars') return bars(f, chartable(f));
  if (k === 'ring') return ringChart(f);
  return null;
}

// A looping "key figures" reel: up to four numbers, one at a time, each with its label. Needs 2 or more different figures.
export function reelFigures(f) {
  const seen = new Set(), out = [];
  for (const c of numeric(f)) { const k = formatFigure(c.value, c.unit).figure; if (seen.has(k)) continue; seen.add(k); out.push(c); }
  return out.slice(0, 4);
}
export function motionReel(f) {
  const items = reelFigures(f); if (items.length < 2) return null;
  const n = items.length, each = 3.6, T = n * each, slot = 100 / n;
  const kf = `@keyframes fr{0%{opacity:0;transform:translateY(18px)}5%{opacity:1;transform:none}${(slot - 5).toFixed(2)}%{opacity:1;transform:none}${slot.toFixed(2)}%{opacity:0;transform:translateY(-12px)}100%{opacity:0}}
@keyframes ln{0%{transform:scaleX(0)}${(slot - 6).toFixed(2)}%{transform:scaleX(1)}${slot.toFixed(2)}%,100%{transform:scaleX(1)}}
.fr{opacity:0;animation:fr ${T}s ease-in-out infinite}.ln{transform-box:fill-box;transform-origin:left center;animation:ln ${T}s linear infinite}
@media (prefers-reduced-motion:reduce){.fr,.ln{animation:none!important}.fr{opacity:0}.fr.f0{opacity:1}}`;
  const frames = items.map((c, i) => {
    const { figure, rest } = formatFigure(c.value, c.unit), size = Math.round(Math.min(200, 200 * 9 / Math.max(9, figure.length)));
    const lab = wrap(c.label || c.text, 38).slice(0, 2).map((l, j) => `<text x="72" y="${430 + j * 40}" font-size="30" fill="#A5AEC0">${esc(l)}</text>`).join('');
    const d = `animation-delay:${(i * each).toFixed(1)}s`;
    return `<g class="fr${i === 0 ? ' f0' : ''}" style="${d}"><text x="66" y="${250 + size * 0.35}" font-size="${size}" font-weight="800" fill="#F4F6FA" letter-spacing="-4">${esc(figure)}</text>${rest ? `<text x="72" y="${250 + size * 0.35 + 56}" font-size="40" font-weight="600" fill="#DDE3EF">${esc(rest)}</text>` : ''}${lab}<rect class="ln" style="${d}" x="72" y="510" width="1056" height="4" fill="#C7CFDD"/></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" font-family="Inter,Arial,sans-serif"><style>${kf}</style>
<defs><radialGradient id="mb" cx="72%" cy="0%" r="95%"><stop offset="0" stop-color="#2C3347"/><stop offset="1" stop-color="#0E1118"/></radialGradient></defs><rect width="1200" height="630" rx="10" fill="url(#mb)"/><rect width="10" height="630" fill="#C7CFDD"/>
<text x="72" y="90" font-size="22" fill="#A5AEC0" letter-spacing="3">${esc(('KEY FIGURES  ·  ' + (f.region || 'Africa')).toUpperCase())}</text>${frames}
<text x="1078" y="590" font-size="26" font-weight="700" fill="#DDE3EF" text-anchor="end">${esc(SITE_NAME)}</text>${markSvg(1090, 562, 36, '#DDE3EF')}</svg>`;
}
