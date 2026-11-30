// House writing rules for the agent, distilled from the humanizer skill (.claude/skills/humanizer) and the
// blog skills (.claude/skills/blog, blog-write). The prompts in factsheet.js and styles.js include these,
// and qa.js checks drafts against the word and pattern lists below.

export const SPECIFIC = `Be specific. Every sentence names who, what, where, when or how much, using the exact details in the claims:
- full names of companies, products, people and programmes (write "Smartel Agritech", not "the startup", on first mention in each section);
- dates as written in the claims (day, month, year; "on 12 March 2026", "in Q3 2026"), never "recently" or "soon";
- places by name (city, state, country: "Kudan LGA, Kaduna State, Nigeria"), never "the region" or "across the continent" when a place is known;
- numbers with symbols and units: 90%, $635M, ₦2.5B, 12 weeks, 3,000 GPUs. Never spell out "90 percent" or "635 million dollars".
If a claim lacks a detail, write the simpler sentence. Never invent a detail to sound specific.`;

export const PLAIN = `Write like a careful reporter, not a chatbot:
- State the point directly. No "not X but Y" or "it's not just X, it's Y" contrasts, no one-line closers that restate the paragraph, no staged openers ("Here's the thing", "Let's dive in"), no rhetorical questions.
- No em dashes or en dashes. Use a full stop, comma, colon or parentheses.
- Use is, are and has instead of "serves as", "stands as", "boasts", "features".
- No inflated significance ("marks a pivotal moment", "testament to", "the future looks bright"), no unnamed experts, no sales language ("nestled", "stunning", "renowned", "cutting-edge").
- Do not group things in threes unless there are exactly three. Vary sentence length. No bold labels inside paragraphs, no emojis.
- End each section on its last concrete fact.
- Do not repeat yourself. Cite each claim in one body section only; never restate the same figure or sentence in two sections. The key takeaways may summarise, but in different words. A short post with five distinct facts beats a long one that circles one fact.`;

export const CTA_RULES = `Calls to action: the fact sheet may list "ctas" (real links found on the company's pages, such as Try it, Get started, Pricing, Download, Book a demo). Do not write links or calls to action in the body; the site adds the CTA buttons from the fact sheet.`;

// Words and phrases models overuse. A hit is a warning for the reviewer, not a failure.
export const AI_WORDS = ['delve', 'tapestry', 'testament', 'pivotal', 'crucial', 'showcase', 'showcasing', 'landscape of', 'ever-evolving',
  'in today\'s', 'game-changer', 'game changer', 'revolutionize', 'revolutionise', 'cutting-edge', 'state-of-the-art', 'seamless', 'seamlessly',
  'harness the power', 'unlock the potential', 'leverage', 'robust', 'multifaceted', 'furthermore', 'moreover', 'additionally', 'nestled',
  'in the heart of', 'stands as', 'serves as', 'boasts', 'underscores', 'it is worth noting', 'it\'s important to note', 'navigate the',
  'deep dive', 'the future looks bright', 'exciting times', 'meticulous', 'intricate', 'enduring legacy', 'plays a key role'];

// Vague stand-ins that should usually be a name, date or place.
export const VAGUE = ['recently', 'in recent years', 'soon', 'the region', 'across the continent', 'various', 'a number of', 'several companies', 'many experts', 'experts say', 'some say'];

const NOT_BUT = /\b(not (just|only|merely) [^.]{1,80}, but\b|it'?s not [^.]{1,60}, it'?s\b)/i;

// Removes the tells we can fix safely in code: dashes used as connectors and curly quotes.
export function tidy(text) {
  return String(text)
    .replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
    .replace(/\s+[—–]\s+|\s+--\s+/g, ', ')
    .replace(/([A-Za-z])—([A-Za-z])/g, '$1, $2');           // en dashes in ranges (2020–2024) are kept
}

// Style findings for qa.js (warnings only).
export function styleFindings(text) {
  const low = String(text).toLowerCase(), out = [];
  const words = AI_WORDS.filter(w => new RegExp(`\\b${w.replace(/[-']/g, m => '\\' + m)}`).test(low));
  if (words.length) out.push('AI-sounding words: ' + words.slice(0, 6).join(', '));
  const vague = VAGUE.filter(w => new RegExp(`\\b${w}\\b`).test(low));
  if (vague.length) out.push('vague wording, name the date/place/company instead: ' + vague.join(', '));
  if (NOT_BUT.test(text)) out.push('"not X but Y" contrast; state the point directly');
  if (/\b\d+(\.\d+)? (percent|per cent)\b/i.test(text)) out.push('write percentages with the % symbol');
  if (/\b\d+(\.\d+)? (million|billion) (dollars|naira|euros|pounds)\b/i.test(text)) out.push('write money with symbols, e.g. $635M');
  return out;
}
