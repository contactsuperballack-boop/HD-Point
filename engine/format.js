// Turns a claim's value and unit into a compact figure with symbols: 90 "percent" -> "90%", 635 "million dollars" -> "$635M".
// Used by the generated images (engine/assets.js, engine/infographic.js) and by the site (src/data/companies.ts).
const CURRENCY = { dollars: '$', dollar: '$', usd: '$', 'us dollars': '$', naira: '₦', ngn: '₦', euros: '€', euro: '€', eur: '€', pounds: '£', gbp: '£', rand: 'R', zar: 'R' };
const SCALE = { thousand: 'K', million: 'M', billion: 'B', trillion: 'T' };
const num = v => Number(v).toLocaleString('en', { maximumFractionDigits: 2 });

// Returns { figure, rest }: figure is the short headline number, rest is any unit words left over (e.g. "of GDP", "GPUs").
export function formatFigure(value, unit = '') {
  if (typeof value !== 'number' || !isFinite(value)) return { figure: '', rest: String(unit || '') };
  let u = String(unit || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (/^(percent|per cent|%)/.test(u)) return { figure: num(value) + '%', rest: String(unit).replace(/^\s*(percent|per cent|%)\s*/i, '') };
  let scale = '';
  const sm = u.match(/^(thousand|million|billion|trillion)\b\s*/);
  if (sm) { scale = SCALE[sm[1]]; u = u.slice(sm[0].length); }
  const original = String(unit || '').trim().replace(/^(thousand|million|billion|trillion)\b\s*/i, '');
  // Currency, optionally followed by a period or other words: "naira per month" -> "₦3M" with "per month" kept as the rest.
  const cm = u.match(/^(us dollars|dollars?|usd|naira|ngn|euros?|eur|pounds|gbp|rand|zar)(?: (.+))?$/), cur = cm && CURRENCY[cm[1]], tail = cm && cm[2] ? cm[2] : '';
  if (cur && !scale && Math.abs(value) >= 1000) {          // $100,000 -> $100K, $2,500,000 -> $2.5M
    const [d, s2] = Math.abs(value) >= 1e9 ? [1e9, 'B'] : Math.abs(value) >= 1e6 ? [1e6, 'M'] : [1e3, 'K'];
    return { figure: cur + num(value / d) + s2, rest: tail };
  }
  if (cur) return { figure: cur + num(value) + scale, rest: tail };
  if (/^[a-z]{3}$/.test(u) && u === u.toLowerCase() && original === original.toUpperCase()) return { figure: original + ' ' + num(value) + scale, rest: '' }; // AED 2.5M
  return { figure: num(value) + scale, rest: original };
}

export const figureText = (value, unit) => { const { figure, rest } = formatFigure(value, unit); return rest ? `${figure} ${rest}` : figure; };

// Splits a formatted figure around its number, for count-up animations: $635M -> { prefix: '$', count: 635, suffix: 'M' }.
export function figureParts(value, unit) {
  const { figure, rest } = formatFigure(value, unit);
  const m = figure.match(/^(.*?)(-?[\d,]+(?:\.\d+)?)(.*)$/);
  if (!m) return { figure, rest, prefix: '', suffix: '', count: value, decimals: 0 };
  const count = Number(m[2].replace(/,/g, ''));
  return { figure, rest, prefix: m[1], suffix: m[3], count, decimals: (m[2].split('.')[1] || '').length };
}
