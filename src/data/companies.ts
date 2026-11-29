import fs from 'node:fs';
import cfg from '../../config.json';
import { claimSets } from './claims';

// The startups HD Point follows: every "page" entry in config.json > watch.
// Logos come from engine/logos.js, which runs before each build and writes public/companies/logos.json.
export type Company = { id: string; name: string; url: string; host: string; blurb?: string; product?: string; maker?: string; topics: string[]; logo?: string; initials: string };

const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const logos: Record<string, string> = (() => {
  try { return JSON.parse(fs.readFileSync('public/companies/logos.json', 'utf8')); } catch { return {}; }
})();

export const companies: Company[] = ((cfg as any).watch ?? [])
  .filter((w: any) => w.type !== 'index')
  .map((w: any) => ({
    id: w.id, name: w.name, url: w.url, host: host(w.url), blurb: w.blurb, product: w.product, maker: w.maker,
    topics: w.topics ?? [],
    logo: logos[w.id] ? `/companies/${logos[w.id]}` : undefined,
    initials: w.name.replace(/\bby\b.*$/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((s: string) => s[0]).join('').toUpperCase(),
  }));

// A post is about a company when its claims cite that company's website.
const bySlug = new Map(claimSets().map((c) => [c.slug, c]));
export function companyForPost(slug: string): Company | undefined {
  const set = bySlug.get(slug);
  if (!set) return undefined;
  const hosts = set.claims.map((c) => host(c.sourceUrl));
  return companies.find((co) => co.host && hosts.some((h) => h === co.host || h.endsWith('.' + co.host)));
}

// Figures a post presents (claims that carry a number), for the key-figures panel.
export function keyFigures(slug: string) {
  return (bySlug.get(slug)?.claims ?? []).filter((c) => typeof c.value === 'number' && c.label).slice(0, 4);
}
