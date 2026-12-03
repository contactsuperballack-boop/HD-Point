import fs from 'node:fs';
import { loadSubmissions, loadFeeds, loadWatchCandidates, filterCandidates, archive, discard, loadSeenUrls, saveSeenUrls, normalizeUrl, fetchArticleText } from './sources.js';
import { extractFactSheet } from './factsheet.js';
import { validateFactSheet } from './schema.js';
import { selectAssets } from './selector.js';
import { draftArticle } from './draft.js';
import { runQa } from './qa.js';
import { publish, slugify, POSTS_DIR } from './publish.js';
import { gatherMedia } from './media.js';
import { findSecondSources, thinReason } from './corroborate.js';
import { missingCredentials, provider } from './llm.js';

const cfg = JSON.parse(fs.readFileSync('config.json', 'utf8'));
const mock = process.argv.includes('--mock');
const credProblem = mock ? null : missingCredentials();
if (credProblem) { console.error('FAIL: ' + credProblem); process.exit(1); }
if (!mock) console.log('LLM provider: ' + provider());
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
// What we have already published per company website, so a watched page can't produce a near-copy of an earlier post.
const priorByHost = new Map();
for (const f of fs.existsSync('src/data/claims') ? fs.readdirSync('src/data/claims') : []) {
  try {
    const d = JSON.parse(fs.readFileSync('src/data/claims/' + f, 'utf8'));
    for (const c of d.claims || []) {
      const h = host(c.sourceUrl); if (!h) continue;
      const e = priorByHost.get(h) || { claims: [], last: '' };
      e.claims.push(c.text); if ((d.date || '') > e.last) e.last = d.date || '';
      priorByHost.set(h, e);
    }
  } catch {}
}
const COOLDOWN_DAYS = cfg.companyCooldownDays ?? 14;
const seen = new Set(fs.existsSync(POSTS_DIR) ? fs.readdirSync(POSTS_DIR).map(f => f.replace('.md', '')) : []);

let items = loadSubmissions(mock ? ['inbox/examples'] : undefined);
if (!mock) items = items.concat(await loadFeeds(cfg.feeds, cfg.maxPerFeed ?? 4), loadWatchCandidates());
items = filterCandidates(items, cfg);

// Skip feed stories we have already handled (watched company pages are exempt: their URL stays the same when they change).
const seenUrls = mock ? new Set() : loadSeenUrls();
const isFeed = i => i.kind === 'news' && i.origin !== 'watch';
const before = items.length;
items = items.filter(i => !(isFeed(i) && seenUrls.has(normalizeUrl(i.url))));
if (before !== items.length) console.log(`skipped ${before - items.length} already-handled story(ies)`);

// Reject bad submissions up front so they don't use up the run's post limit.
const bad = items.filter(i => i.kind === 'submission' && (i.errors?.length || !i.factSheet));
bad.forEach(i => { console.log('REJECT', i.file, '-', (i.errors || ['no fact sheet']).join('; ')); if (!mock) archive(i, 'rejected', (i.errors || []).join('\n')); });
items = items.filter(i => !bad.includes(i)).slice(0, cfg.postsPerRun);
console.log(`${items.length} candidate(s)  autoPublish=${cfg.autoPublish}`);

let made = 0, errors = 0;
for (const item of items) {
  try {
    if (item.origin === 'watch' && item.watchKind !== 'article') {
      const prior = priorByHost.get(host(item.url));
      if (prior) {
        const ageDays = prior.last ? (Date.now() - Date.parse(prior.last)) / 864e5 : Infinity;
        if (item.watchKind === 'profile' || ageDays < COOLDOWN_DAYS) {
          console.log(`SKIP (already covered ${host(item.url)}${isFinite(ageDays) ? `, ${Math.round(ageDays)}d ago` : ''})`);
          if (!mock) { archive(item, 'processed'); discard(item); }
          continue;
        }
        item.prior = prior.claims.slice(-40);
      }
    }
    if (cfg.fullText !== false && !mock && isFeed(item)) {
      const text = await fetchArticleText(item.url);
      if (text.length > (item.summary || '').length + 300) item.text = text;
    }
    let f = await extractFactSheet(item, cfg);
    // One outlet is not enough for news: look for a second outlet on the same event and extract again with both.
    if (!mock && isFeed(item) && !(f.sponsored || f.selfReported) && thinReason(f, cfg) && cfg.secondSources !== false) {
      const extra = await findSecondSources(item, cfg);
      const st = extra.stats || {};
      console.log(`Second-source search for "${item.title}": ${st.status}, ${st.results} results, ${st.checked} checked, ${st.matched} matched`);
      if (extra.length) { item.extraSources = extra; f = await extractFactSheet(item, cfg); console.log(`Second source(s) for "${item.title}":`, extra.map(e => e.source).join(', ')); }
    }
    const errs = validateFactSheet(f);
    if (item.prior && (f.claims || []).length < 3) errs.push('fewer than 3 new facts about an already-covered company');
    // Too thin to publish: few facts, or fewer independent sources than QA will accept. Skipped instead of padded.
    if (!mock && !errs.length) { const why = thinReason(f, cfg); if (why) errs.push(why); }
    if (errs.length) { console.log('SKIP (bad fact sheet):', errs.join('; ')); if (!mock) { archive(item, 'rejected', errs.join('\n')); discard(item); } if (isFeed(item)) seenUrls.add(normalizeUrl(item.url)); continue; }
    if (seen.has(slugify(f.title))) { console.log('SKIP (duplicate):', f.title); if (!mock) { archive(item, 'processed'); discard(item); } if (isFeed(item)) seenUrls.add(normalizeUrl(item.url)); continue; }
    const assets = selectAssets(f, cfg);
    Object.assign(f, await gatherMedia(item, f, cfg, slugify(f.title), mock));
    const draft = await draftArticle(f, cfg, mock);
    f.dek = draft.dek;
    const qa = runQa(f, draft.body, cfg, draft.dek);
    const r = publish(f, draft.body, assets, qa, cfg);
    console.log(`${r.live ? 'LIVE ' : 'DRAFT'} ${r.slug}  assets=[${assets}]  qa=${qa.pass ? 'pass' : 'FAIL ' + qa.fails.join(' | ')}${cfg.autoPublish && !r.live && r.reason ? '  (auto-publish locked: ' + r.reason + ')' : ''}`);
    if (!mock) { archive(item, 'processed'); discard(item); }
    if (isFeed(item)) seenUrls.add(normalizeUrl(item.url));
    made++;
  } catch (e) { errors++; console.error('ERROR', e.message); }   // not marked as seen, so the next run retries it
}
if (!mock) saveSeenUrls(seenUrls);
console.log(`run summary: ${made} written, ${errors} error(s), ${items.length - made - errors} skipped`);
if (items.length && made === 0 && errors > 0) { console.error('FAIL: every candidate errored'); process.exitCode = 1; }
