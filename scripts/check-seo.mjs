/**
 * Comprobaciones SEO sobre dist/ (ejecutar después de `astro build`).
 * Solo usa Node. Sale con código 1 si algo falla.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const ORIGIN = 'https://www.spandadojo.com';
const OLD_URLS = [
  '/', '/escaparate',
  ...[13282, 13283, 12055, 13281, 13284, 12056, 12058, 13280, 13342, 13351].map((n) => `/escaparate/${n}`),
  '/galeria', '/contacto', '/aviso-legal', '/politica-de-privacidad', '/politica-de-cookies',
  '/accesibilidad', '/sitemap',
];

if (!existsSync(DIST)) {
  console.error('No existe dist/. Ejecuta antes `npm run build`.');
  process.exit(1);
}

const errors = [];
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const files = walk(DIST);

const routeOf = (file) => {
  const rel = '/' + relative(DIST, file).split(sep).join('/');
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
};
const decode = (s) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attrs = (tag) => {
  const out = {};
  for (const m of tag.slice(tag.indexOf(' ')).matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))
    out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  return out;
};

const pages = new Map();
for (const file of files.filter((f) => f.endsWith('.html'))) {
  const raw = readFileSync(file, 'utf8');
  // El marcado se analiza sin el contenido de scripts, estilos ni comentarios.
  const html = raw.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const tags = [...html.matchAll(/<[a-zA-Z][^>]*?(?:"[^"]*"[^>]*?|'[^']*'[^>]*?)*>/g)].map((m) => {
    const name = m[0].slice(1).match(/^[\w-]+/)[0].toLowerCase();
    return { name, a: m[0].includes(' ') ? attrs(m[0].replace(/\/?>$/, '')) : {} };
  });
  const meta = (n) => tags.find((t) => t.name === 'meta' && t.a.name === n)?.a.content?.trim();
  pages.set(routeOf(file), {
    raw,
    html,
    tags,
    title: decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim(),
    description: meta('description'),
    noindex: /noindex/.test(meta('robots') ?? ''),
    ids: new Set(tags.map((t) => t.a.id).filter(Boolean)),
  });
}

const assetExists = (path) => {
  const p = join(DIST, decodeURIComponent(path));
  return existsSync(p) && statSync(p).isFile();
};

function checkRef(route, ref) {
  if (!ref || /^(mailto:|tel:|data:)/.test(ref)) return;
  const url = new URL(ref, ORIGIN + route);
  if (url.origin !== ORIGIN) return;
  const page = pages.get(url.pathname);
  if (!page && !assetExists(url.pathname)) return errors.push(`${route}: enlace roto ${ref}`);
  const anchor = decodeURIComponent(url.hash.slice(1));
  if (anchor && page && !page.ids.has(anchor)) errors.push(`${route}: ancla inexistente ${ref}`);
}

const seen = { title: new Map(), description: new Map() };
for (const [route, p] of pages) {
  const is404 = route === '/404.html';
  const h1 = p.tags.filter((t) => t.name === 'h1').length;
  if (h1 !== 1) errors.push(`${route}: ${h1} elementos h1`);

  for (const key of ['title', 'description']) {
    if (!p[key]) errors.push(`${route}: falta ${key}`);
    else if (seen[key].has(p[key])) errors.push(`${route}: ${key} repetido con ${seen[key].get(p[key])}`);
    else seen[key].set(p[key], route);
  }

  const canonical = p.tags.find((t) => t.name === 'link' && t.a.rel === 'canonical')?.a.href;
  if (!is404 && canonical !== ORIGIN + route) errors.push(`${route}: canonical incorrecto (${canonical})`);

  const blocks = [...p.raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (!blocks.length) errors.push(`${route}: sin JSON-LD`);
  for (const [, json] of blocks) {
    try {
      const data = JSON.parse(json);
      if (data['@context'] !== 'https://schema.org') errors.push(`${route}: JSON-LD sin @context`);
    } catch (e) {
      errors.push(`${route}: JSON-LD no válido (${e.message})`);
    }
  }

  for (const { name, a } of p.tags) {
    if (name === 'img' && a.alt === undefined) errors.push(`${route}: img sin alt (${a.src})`);
    for (const attr of ['href', 'src', 'poster']) if (a[attr] !== undefined) checkRef(route, a[attr]);
    if (a.srcset) for (const part of a.srcset.split(',')) checkRef(route, part.trim().split(/\s+/)[0]);
    if (name === 'meta' && a.property === 'og:image') checkRef(route, a.content);
  }
}

// Fuentes referenciadas desde el CSS.
for (const file of files.filter((f) => f.endsWith('.css')))
  for (const [, ref] of readFileSync(file, 'utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g))
    checkRef(routeOf(file), ref);

// Sitemap: todas las páginas indexables y ninguna noindex.
const inSitemap = new Set(
  files
    .filter((f) => /sitemap-\d+\.xml$/.test(f))
    .flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)),
);
for (const [route, p] of pages) {
  if (p.noindex && inSitemap.has(route)) errors.push(`${route}: noindex pero está en el sitemap`);
  if (!p.noindex && !inSitemap.has(route)) errors.push(`${route}: falta en el sitemap`);
}
for (const route of inSitemap) if (!pages.has(route)) errors.push(`sitemap: ${route} no existe`);

// Redirecciones y URLs de la web antigua.
const redirects = new Map();
const redirectsFile = join(DIST, '_redirects');
if (!existsSync(redirectsFile)) errors.push('falta _redirects');
else
  for (const line of readFileSync(redirectsFile, 'utf8').split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue;
    const [from, to, code] = line.trim().split(/\s+/);
    if (code !== '301') errors.push(`_redirects: ${from} no es 301`);
    if (redirects.has(from)) errors.push(`_redirects: ${from} repetido`);
    if (pages.has(from)) errors.push(`_redirects: ${from} tapa una página real`);
    if (!pages.has(to) && !assetExists(to)) errors.push(`_redirects: destino inexistente ${to}`);
    redirects.set(from, to);
  }
for (const old of OLD_URLS) {
  // Con y sin barra final: el hosting añade la barra a las páginas reales.
  const slash = old.endsWith('/') ? old : `${old}/`;
  if (pages.has(slash)) continue;
  for (const variant of [old, slash])
    if (!redirects.has(variant)) errors.push(`URL antigua sin página ni redirección: ${variant}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} errores.`);
  process.exit(1);
}
console.log(`SEO correcto: ${pages.size} páginas, ${inSitemap.size} en el sitemap, ${redirects.size} redirecciones.`);
