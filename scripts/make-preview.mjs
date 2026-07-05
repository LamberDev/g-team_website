/**
 * Genera un preview autocontenido de una página del build para publicarlo
 * como Artifact (visible desde el móvil en la app de Claude).
 *
 * Extrae el <style> inline y el contenido del <body> de dist/<page>/index.html
 * y los concatena en un único fragmento HTML (sin <html>/<head>/<body>, que el
 * Artifact añade por su cuenta). Elimina <script> para que sea 100% estático.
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

const styles = [...html.matchAll(/<style[^>]*>[\s\S]*?<\/style>/gi)].map((m) => m[0]);
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (!bodyMatch) throw new Error(`No se encontró <body> en ${src}`);

const body = bodyMatch[1]
  .replace(/<script[\s\S]*?<\/script>/gi, '') // sin JS: preview estático
  .trim();

const fragment = `${styles.join('\n')}\n${body}\n`;

await mkdir(dirname(out), { recursive: true });
await writeFile(out, fragment, 'utf8');
console.log(`Preview generado: ${out} (${(fragment.length / 1024).toFixed(1)} KB)`);
