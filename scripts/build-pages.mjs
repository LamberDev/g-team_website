/**
 * Prepara dist/ para GitHub Pages (ejecutar después de `astro build`).
 *
 * Pages sirve la web bajo /g-team_website/, así que añade ese prefijo a las
 * rutas internas. También pide no indexarla, para que no compita en Google con
 * spandadojo.com, y añade los prototipos en /prototypes/.
 * La compilación para el dominio real no usa este script.
 */
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = '/g-team_website';
const PAGES = `https://lamberdev.github.io${BASE}`;
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const PROTOTYPES = join(ROOT, 'prototypes');
const NOINDEX = '<meta name="robots" content="noindex, follow">';

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const prefix = (url) =>
  url.startsWith('/') && !url.startsWith('//') && !url.startsWith(`${BASE}/`) ? BASE + url : url;
const css = (text) => text.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g, (_, q, url) => `url(${q}${prefix(url)}${q})`);

for (const file of walk(DIST)) {
  if (file.endsWith('.css')) {
    writeFileSync(file, css(readFileSync(file, 'utf8')));
  } else if (file.endsWith('.html')) {
    let html = css(readFileSync(file, 'utf8'))
      // Aquí no se publica el sitemap: fuera su <link>.
      .replace(/<link rel="sitemap"[^>]*>/g, '')
      .replace(/\b(href|src|poster)="(\/[^"]*)"/g, (_, attr, url) => `${attr}="${prefix(url)}"`)
      .replace(/\bsrcset="([^"]*)"/g, (_, set) => `srcset="${set.split(/,\s*/).map(prefix).join(', ')}"`)
      // La imagen para compartir, desde aquí: en el dominio real aún no está esta web.
      .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")https?:\/\/[^/"]+/g, `$1${PAGES}`);
    if (!/<meta name="robots"/.test(html)) html = html.replace('</head>', `${NOINDEX}</head>`);
    writeFileSync(file, html);
  }
}

// Solo sirven en el dominio real.
for (const f of ['_redirects', 'robots.txt', 'sitemap-index.xml', 'sitemap-0.xml']) {
  rmSync(join(DIST, f), { force: true });
}

// Prototipos, y un salto desde sus direcciones anteriores (en la raíz).
mkdirSync(join(DIST, 'prototypes'), { recursive: true });
for (const f of readdirSync(PROTOTYPES).filter((n) => n.endsWith('.html'))) {
  copyFileSync(join(PROTOTYPES, f), join(DIST, 'prototypes', f));
  if (f !== 'index.html') {
    writeFileSync(
      join(DIST, f),
      `<!doctype html><html lang="es"><meta charset="utf-8">${NOINDEX}<title>Prototipo</title><meta http-equiv="refresh" content="0;url=${BASE}/prototypes/${f}"><a href="${BASE}/prototypes/${f}">Ver el prototipo</a></html>\n`,
    );
  }
}

console.log(`dist/ listo para GitHub Pages en ${BASE}/`);
