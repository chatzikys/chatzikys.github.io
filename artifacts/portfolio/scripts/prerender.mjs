// Writes one HTML file per page, so every address answers directly on GitHub Pages.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist/public');
const { SITE, getPageMeta, getRoutes, render } = await import(
  pathToFileURL(path.join(root, 'dist/server/entry-server.js')).href
);

const template = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pageUrl = (route) => SITE.url + (route === '/' ? '/' : `${route}/`);

const META = /<!-- page-meta -->[\s\S]*<!-- \/page-meta -->/;
const ROOT = '<div id="root"></div>';
if (!META.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html no longer contains the page-meta or root markers');
}

function page(route, { index = true } = {}) {
  const { title, description } = getPageMeta(route);
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta name="robots" content="${index ? 'index, follow' : 'noindex'}" />`,
  ];
  if (index) {
    tags.push(
      `<link rel="canonical" href="${pageUrl(route)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:url" content="${pageUrl(route)}" />`,
      `<meta property="og:title" content="${escape(title)}" />`,
      `<meta property="og:description" content="${escape(description)}" />`,
      `<meta property="og:image" content="${SITE.url}/social-preview.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    );
  }
  return template
    .replace(META, () => tags.join('\n    '))
    .replace(ROOT, () => `<div id="root">${render(route)}</div>`);
}

const routes = getRoutes();
for (const route of routes) {
  const dir = path.join(out, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(route));
}

// Addresses that were once public, and the page that replaced them.
const moved = {
  '/projects/high-voltage-laboratory-1': '/projects/high-voltage-laboratory',
  '/projects/high-voltage-laboratory-2': '/projects/high-voltage-laboratory',
};
for (const [from, to] of Object.entries(moved)) {
  if (!routes.includes(to)) throw new Error(`${from} leads to ${to}, which does not exist`);
  const url = escape(pageUrl(to));
  fs.mkdirSync(path.join(out, from), { recursive: true });
  fs.writeFileSync(
    path.join(out, from, 'index.html'),
    `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Page moved | ${escape(SITE.name)}</title>
    <link rel="canonical" href="${url}" />
    <meta http-equiv="refresh" content="0; url=${escape(to)}/" />
  </head>
  <body><p>This page has moved to <a href="${escape(to)}/">${url}</a>.</p></body>
</html>
`,
  );
}

fs.writeFileSync(path.join(out, '404.html'), page('/404', { index: false }));
fs.writeFileSync(
  path.join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${pageUrl(r)}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
console.log(`Prerendered ${routes.length} pages, 404.html and sitemap.xml`);
