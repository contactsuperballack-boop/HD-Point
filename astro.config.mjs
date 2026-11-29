import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cfg from './config.json';

// Set "siteUrl" in config.json to your real address, e.g. "https://your-domain.com" (no trailing slash).
// RSS links, social preview images, the sitemap and canonical URLs all depend on it.
//
// SITE_BASE is the folder the site is served from. GitHub Pages serves this repo from /HD-Point/,
// so deploy.yml sets SITE_BASE=/HD-Point. Hosts that serve from the domain root (Vercel, a custom
// domain) leave it unset.
const base = (process.env.SITE_BASE || '/').replace(/\/?$/, '/');

// Pages and post bodies link with root paths like "/posts/x/". After the build, prefix them with the
// base folder so they work under /HD-Point/ too. Links that already carry the base are left alone.
function prefixRootLinks() {
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': ({ dir }) => {
        if (base === '/') return;
        const b = base.slice(0, -1); // "/HD-Point"
        const fix = (u) => (u.startsWith('/') && !u.startsWith('//') && !u.startsWith(b + '/') && u !== b ? b + u : u);
        const attr = /(\s(?:href|src|poster|action|data-video|data-poster)=)(["'])(\/[^"']*)\2/g;
        const srcset = /(\ssrcset=)(["'])([^"']*)\2/g;
        const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
          const p = path.join(d, e.name);
          if (e.isDirectory()) return walk(p);
          if (!e.name.endsWith('.html')) return;
          const html = fs.readFileSync(p, 'utf8');
          const out = html
            .replace(attr, (_, a, q, u) => a + q + fix(u) + q)
            .replace(srcset, (_, a, q, v) => a + q + v.split(',').map((s) => s.trim().replace(/^\S+/, fix)).join(', ') + q);
          if (out !== html) fs.writeFileSync(p, out);
        });
        walk(fileURLToPath(dir));
      },
    },
  };
}

export default defineConfig({
  site: cfg.siteUrl || 'https://example.com',
  base,
  trailingSlash: 'ignore',
  integrations: [prefixRootLinks()],
  vite: { plugins: [tailwindcss()] },
});
