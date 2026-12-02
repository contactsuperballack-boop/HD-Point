// Daily briefing and weekly roundup. Built only from posts that are already published, so it adds no new claims:
// it groups them by topic, counts the countries they cover, and links each post, which lists its own sources.
// Usage: node engine/roundup.js daily | weekly   (add --force to write even when there are too few posts)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { loadPosts } from './frontmatter.js';
import { thumbCard, heroCard } from './assets.js';
import { motionReel, reelFigures } from './motion.js';
import { figureText } from './format.js';
import { TOPIC_LABEL } from './brand.js';

const q = s => String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\s+/g, ' ');
const day = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const country = r => String(r || '').split(',').pop().trim();
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

function claimsFor(slug) { try { return JSON.parse(fs.readFileSync(`src/data/claims/${slug}.json`, 'utf8')).claims || []; } catch { return []; } }

export function buildRoundup(kind, posts, cfg, now = new Date()) {
  const rc = cfg.roundups?.[kind] || {};
  const since = now.getTime() - (kind === 'daily' ? (rc.windowHours ?? 36) * 36e5 : (rc.windowDays ?? 7) * 864e5);
  const items = posts.filter(p => p.draft === false && p.type !== 'roundup' && new Date(p.date).getTime() >= since)
    .sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, kind === 'daily' ? 8 : 14);
  return { rc, items, since };
}

export function renderRoundup(kind, items, cfg, now = new Date()) {
  const end = now.toISOString().slice(0, 10);
  const byTopic = new Map(); items.forEach(p => { const k = p.topic || 'innovation'; (byTopic.get(k) || byTopic.set(k, []).get(k)).push(p); });
  const topics = [...byTopic.entries()].sort((a, b) => b[1].length - a[1].length);
  const countries = [...items.reduce((m, p) => { const c = country(p.region) || 'Africa'; return m.set(c, (m.get(c) || 0) + 1); }, new Map())].sort((a, b) => b[1] - a[1]);
  const names = countries.map(c => c[0]);
  const topicNames = topics.map(([t]) => (TOPIC_LABEL[t] || t));
  const span = kind === 'daily' ? day(end) : `${day(new Date(now.getTime() - 6 * 864e5))} to ${day(end)}`;
  const title = kind === 'daily' ? `Africa tech briefing, ${span}: ${list(topicNames.slice(0, 3))}` : `This week in African tech, ${span}`;
  const dek = `${items.length} posts from ${list(names.slice(0, 4))}${names.length > 4 ? ' and other countries' : ''}, each linked to its own sources.`.slice(0, 160);
  const figs = [];
  for (const p of items) { const c = claimsFor(p.slug).find(c => typeof c.value === 'number'); if (c && figs.length < 6 && !figs.some(x => figureText(x.c.value, x.c.unit) === figureText(c.value, c.unit))) figs.push({ c, p }); }
  let body = `${kind === 'daily' ? 'Today' : 'This week'} on ${cfg.siteName}: ${items.length} posts covering ${list(names)}, across ${list(topicNames)}.\n\n`;
  for (const [t, ps] of topics) {
    body += `## ${TOPIC_LABEL[t] || t}\n\n` + ps.map(p => `- [${p.title}](/posts/${p.slug}/): ${p.summary || ''}`).join('\n') + '\n\n';
  }
  if (figs.length) body += `## Numbers to know\n\n` + figs.map(({ c, p }) => `- ${figureText(c.value, c.unit)}${c.label ? ', ' + c.label : ''} ([${p.title}](/posts/${p.slug}/))`).join('\n') + '\n\n';
  body += `*Built from posts already published on ${cfg.siteName}. Open a post to see every claim and its source.*\n`;
  const topClaims = figs.map(x => x.c);
  const f = { title, storyType: 'roundup', region: names.length === 1 ? countries[0][0] : 'Africa', topic: topics[0]?.[0] || 'innovation', claims: topClaims };
  return { id: `${kind === 'daily' ? 'africa-tech-briefing' : 'week-in-african-tech'}-${end}`, title, dek, body, f, topic: f.topic, verified: items.reduce((n, p) => n + (p.verified || 0), 0), stated: items.reduce((n, p) => n + (p.stated || 0), 0), end };
}

export function writeRoundup(r, cfg, dir = 'src/content/posts') {
  const file = `${dir}/${r.id}.md`; if (fs.existsSync(file)) return null;
  const assets = `public/assets/${r.id}`; fs.mkdirSync(assets, { recursive: true }); fs.mkdirSync(dir, { recursive: true });
  const hasNum = r.f.claims.some(c => typeof c.value === 'number');
  let image = '', lead = '', list2 = [];
  if (hasNum) { fs.writeFileSync(`${assets}/thumb.svg`, thumbCard(r.f)); fs.writeFileSync(`${assets}/hero.svg`, heroCard(r.f)); image = `image: "/assets/${r.id}/thumb.svg"\n`; }
  if (reelFigures(r.f).length >= 2) { fs.writeFileSync(`${assets}/motion.svg`, motionReel(r.f)); lead = `![Key figures from these posts, animated](/assets/${r.id}/motion.svg)\n\n`; list2.push('motion'); }
  const read = Math.max(1, Math.round(r.body.split(/\s+/).length / 200));
  const fm = `---\ntitle: "${q(r.title)}"\nsummary: "${q(r.dek)}"\ndescription: "${q(r.dek)}"\ndate: ${new Date().toISOString()}\ntype: roundup\nregion: "Africa"\nsponsored: false\ndraft: ${cfg.roundups?.autoPublish === false}\nverified: ${r.verified}\nstated: ${r.stated}\ntopic: ${r.topic}\nhome: true\nassets: [${list2.join(', ')}]\nread: ${read}\n${image}---\n\n`;
  fs.writeFileSync(file, fm + lead + r.body);
  return file;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const kind = process.argv[2] === 'weekly' ? 'weekly' : 'daily', force = process.argv.includes('--force');
  const cfg = JSON.parse(fs.readFileSync('config.json', 'utf8'));
  const { rc, items } = buildRoundup(kind, loadPosts(), cfg);
  if (rc.enabled === false) { console.log(`${kind} roundup is switched off in config.json.`); process.exit(0); }
  if (items.length < (rc.minPosts ?? 3) && !force) { console.log(`Only ${items.length} post(s) in the window; ${kind} roundup needs ${rc.minPosts ?? 3}. Nothing written.`); process.exit(0); }
  if (!items.length) { console.log('No posts in the window.'); process.exit(0); }
  const file = writeRoundup(renderRoundup(kind, items, cfg), cfg);
  console.log(file ? `Wrote ${file}` : 'That roundup already exists.');
}
