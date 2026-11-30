import { formatFigure } from './format.js';
import { barChart } from './assets.js';
import { chartable } from './selector.js';
import { SITE_NAME } from './brand.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TYPE = { model_launch: 'Model launch', product_launch: 'Product launch', startup_feature: 'Startup feature', funding: 'Funding', skills_guide: 'Skills guide', local_news: 'Local news', research: 'Research', ecosystem: 'Landscape' };
const badge = c => c.basis === 'verified' ? '<span class="b v">Verified</span>' : '<span class="b s">Company says</span>';

// Slides are built ONLY from the fact sheet: same claims, same sources as the article.
export function buildSlides(f) {
  const body = [];
  body.push(`<p class="brand">${esc(SITE_NAME)}</p><h1>${esc(f.title)}</h1><p class="meta">${esc(TYPE[f.storyType] || f.storyType)}, ${esc(f.region || 'Africa')}</p>${f.sponsored ? '<p class="spons">Sponsored / featured submission</p>' : ''}`);
  const num = f.claims.find(c => typeof c.value === 'number');
  if (num) body.push(`<p class="big">${esc(formatFigure(num.value, num.unit).figure)} <span>${esc(formatFigure(num.value, num.unit).rest)}</span></p><p class="lab">${esc(num.label || '')}</p><p class="claim">${esc(num.text)}</p><p>${badge(num)} <span class="ref">${num.id}</span></p>`);
  f.claims.filter(c => c !== num).slice(0, 4).forEach(c => body.push(`<p class="claim lg">${esc(c.text)}</p><p>${badge(c)} <span class="ref">${c.id}</span></p>`));
  if (chartable(f)) body.push(`<div class="chart">${barChart(f)}</div>`);
  const urls = [...new Set(f.claims.map(c => c.sourceUrl))];
  const sources = `<h2>Sources</h2><ul>${urls.map(u => `<li>${esc(u)}</li>`).join('')}</ul><p class="note">${esc(SITE_NAME)}. AI-assisted.${f.sponsored ? ' Claims marked "Company says" were not independently verified.' : ''}</p>`;
  return [...body.slice(0, 7), sources];
}

export function deckHtml(f) {
  const slides = buildSlides(f), n = slides.length;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(f.title)} | ${esc(SITE_NAME)}</title>
<style>
:root{--ink:#E8ECF4;--indigo:#DDE3EF;--paper:#0D1017;--ochre:#A5AEC0;--stated:#C7CFDD;--rule:#2A3243;--muted:#A5AEC0}
*{box-sizing:border-box}html,body{height:100%;margin:0}
body{display:flex;flex-direction:column;background:var(--paper);color:var(--ink);font:clamp(16px,2.2vw,24px)/1.5 Georgia,'Times New Roman',serif}
#deck{flex:1;min-height:0;position:relative}
.slide{position:absolute;inset:0;padding:clamp(20px,6vw,72px);display:flex;flex-direction:column;justify-content:center;overflow:auto}
.slide[hidden]{display:none}
h1,h2,.big,.b,nav,.meta,.lab{font-family:system-ui,-apple-system,'Segoe UI',Arial,sans-serif}
h1{font-size:clamp(26px,5.5vw,60px);line-height:1.1;margin:0 0 .5em;color:var(--indigo);max-width:20ch}
h2{font-size:clamp(22px,3.6vw,40px);color:var(--indigo);margin:0 0 .6em}
.meta{color:var(--muted);margin:0}
.brand{font:700 .8em system-ui,sans-serif;color:var(--muted);margin:0 0 1em}
.spons{margin-top:1.2em;padding:.3em .7em;border:2px solid var(--ochre);display:inline-block;align-self:flex-start;font:600 .7em system-ui,sans-serif}
.big{font-size:clamp(48px,12vw,140px);font-weight:800;line-height:1;margin:0;color:var(--indigo)}
.big span{font-size:.3em;font-weight:600;color:var(--muted)}
.lab{margin:.3em 0 1em;color:var(--muted)}
.claim{max-width:34ch;margin:0 0 .6em}.claim.lg{font-size:1.35em;max-width:28ch}
.b{display:inline-block;padding:.1em .6em;font-size:.65em;font-weight:700;border:2px solid var(--indigo)}
.b.v{background:var(--indigo);color:#0D1017}.b.s{border-color:var(--stated);color:var(--ink)}
.ref{font:.65em system-ui,sans-serif;color:var(--muted);margin-left:.5em}
.chart svg{width:100%;height:auto;max-height:65vh;border:1px solid var(--rule)}
ul{padding-left:1.1em;overflow-wrap:anywhere}.note{color:var(--muted);font-size:.8em}
nav{display:flex;align-items:center;justify-content:space-between;padding:10px clamp(16px,4vw,40px);border-top:1px solid var(--rule)}
button{font:inherit;font-size:.7em;padding:.5em 1.1em;border:2px solid var(--indigo);background:#141923;color:var(--indigo);cursor:pointer}
button:hover{background:var(--indigo);color:#0D1017}button:focus-visible{outline:3px solid var(--ochre);outline-offset:2px}
#pos{font-size:.7em;color:var(--muted)}
</style></head><body>
<main id="deck">${slides.map((x, i) => `<section class="slide"${i ? ' hidden' : ''} aria-label="Slide ${i + 1} of ${n}">${x}</section>`).join('')}</main>
<nav><button id="prev" type="button">Previous</button><span id="pos" aria-live="polite"></span><button id="next" type="button">Next</button></nav>
<script>
var S=[].slice.call(document.querySelectorAll('.slide')),i=0,pos=document.getElementById('pos');
function go(n){i=Math.max(0,Math.min(S.length-1,n));S.forEach(function(e,k){e.hidden=k!==i});pos.textContent=(i+1)+' / '+S.length}
document.getElementById('prev').onclick=function(){go(i-1)};document.getElementById('next').onclick=function(){go(i+1)};
addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key===' ')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
var x0=0;addEventListener('touchstart',function(e){x0=e.touches[0].clientX});
addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(i+(d<0?1:-1))});
go(0);
</script></body></html>`;
}
