/**
 * Genera un preview autocontenido de una página del build para publicarlo
 * como Artifact (visible desde el móvil en la app de Claude).
 *
 * - Extrae el <style> inline y el contenido del <body> del build.
 * - Incrusta las fuentes .woff2 como data-URI (el Artifact bloquea recursos
 *   externos), y descarta el fallback .woff para no dejar peticiones rotas.
 * - Elimina <script> para que el preview sea 100% estático.
 *
 * Uso:  node scripts/make-preview.mjs [ruta-página]   (por defecto: la home)
 * Salida: preview/<página>.html
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const page = process.argv[2] ?? '';
const src = join('dist', page, 'index.html');
const outName = page ? page.replace(/\//g, '-') : 'home';
const out = join('preview', `${outName}.html`);

const html = await readFile(src, 'utf8');

// 1. Estilos inline
let styles = [...html.matchAll(/<style[^>]*>[\s\S]*?<\/style>/gi)]
  .map((m) => m[0])
  .join('\n');

// 2. Quitar el fallback .woff (nos quedamos solo con .woff2 incrustado)
styles = styles.replace(/,\s*url\([^)]+\.woff\)\s*format\(["']woff["']\)/gi, '');

// 2b. Descartar subconjuntos de fuente que el español no usa (cirílico,
//     vietnamita, etc.): nos quedamos solo con latin y latin-ext.
styles = styles.replace(/@font-face\s*{[^}]*}/gi, (block) =>
  /\.woff2/i.test(block) && !/latin(-ext)?-\d/i.test(block) ? '' : block
);

// 3. Incrustar cada .woff2 como data-URI
const fontRefs = [...styles.matchAll(/url\((\/[^)'"]+\.woff2)\)/gi)];
const seen = new Map();
for (const [, ref] of fontRefs) {
  if (seen.has(ref)) continue;
  try {
    const buf = await readFile(join('dist', ref.replace(/^\//, '')));
    seen.set(ref, `url("data:font/woff2;base64,${buf.toString('base64')}")`);
  } catch {
    seen.set(ref, `url(${ref})`); // si no está, se deja tal cual
  }
}
for (const [ref, dataUri] of seen) {
  styles = styles.split(`url(${ref})`).join(dataUri);
}

// 4. Contenido del body, sin scripts
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (!bodyMatch) throw new Error(`No se encontró <body> en ${src}`);
const body = bodyMatch[1].replace(/<script[\s\S]*?<\/script>/gi, '').trim();

const fragment = `${styles}\n${body}\n`;
await mkdir(dirname(out), { recursive: true });
await writeFile(out, fragment, 'utf8');
console.log(
  `Preview generado: ${out} (${(fragment.length / 1024).toFixed(0)} KB, ${seen.size} fuentes incrustadas)`
);
