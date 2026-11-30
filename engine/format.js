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
  const cur = CURRENCY[u];
  if (cur) return { figure: cur + num(value) + scale, rest: '' };
  if (/^[a-z]{3}$/.test(u) && u === u.toLowerCase() && original === original.toUpperCase()) return { figure: original + ' ' + num(value) + scale, rest: '' }; // AED 2.5M
  return { figure: num(value) + scale, rest: original };
}

export const figureText = (value, unit) => { const { figure, rest } = formatFigure(value, unit); return rest ? `${figure} ${rest}` : figure; };

// Splits a formatted figure around its number, for count-up animations: $635M -> { prefix: '$', suffix: 'M' }.
export function figureParts(value, unit) {
  const { figure, rest } = formatFigure(value, unit), n = num(value), i = figure.indexOf(n);
  return { figure, rest, prefix: i > 0 ? figure.slice(0, i) : '', suffix: i >= 0 ? figure.slice(i + n.length) : '', decimals: Number.isInteger(value) ? 0 : String(value).split('.')[1].length };
}
