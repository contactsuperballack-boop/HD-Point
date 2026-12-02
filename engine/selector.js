import { chartKind, reelFigures } from './motion.js';
// Deterministic: picks assets by story type AND by whether the data can support them.
// Order = priority. Only `maxExtraAssets` non-hero assets are kept per post, so posts don't get every format.
const PREFERRED = {
  model_launch:   ['hero', 'motion', 'deck', 'chart', 'embed', 'report'],
  product_launch: ['hero', 'motion', 'chart', 'infographic', 'deck', 'embed'],
  startup_feature:['hero', 'motion', 'chart', 'infographic', 'deck', 'embed', 'flashcards'],
  funding:        ['hero', 'chart', 'motion', 'infographic', 'report'],
  skills_guide:   ['hero', 'flashcards', 'deck'],
  local_news:     ['hero', 'chart', 'motion', 'embed', 'infographic'],
  research:       ['hero', 'chart', 'motion', 'report', 'flashcards', 'infographic'],
  ecosystem:      ['hero', 'chart', 'motion', 'infographic', 'report', 'deck']
};

export function chartable(f) {
  const byUnit = {};
  f.claims.filter(c => typeof c.value === 'number' && c.unit).forEach(c => (byUnit[c.unit] ||= []).push(c));
  const best = Object.values(byUnit).sort((a, b) => b.length - a.length)[0];
  return best && best.length >= 2 ? best : null;
}

export function selectAssets(f, cfg) {
  const ok = a => {
    if (!cfg.assets[a]) return false;
    if (a === 'chart') return !!chartKind(f);
    if (a === 'motion') return reelFigures(f).length >= 2;
    if (a === 'flashcards') return (f.flashcards || []).length >= 3;
    if (a === 'embed') return !!f.embedUrl;
    if (a === 'deck') return f.claims.length >= 4;
    if (a === 'infographic') return f.claims.length >= 3;
    if (a === 'report') return f.claims.length >= 5;
    return true;
  };
  const picked = (PREFERRED[f.storyType] || ['hero']).filter(ok);
  const extra = picked.filter(a => a !== 'hero').slice(0, cfg.maxExtraAssets ?? 3);
  return picked.includes('hero') ? ['hero', ...extra] : extra;
}
