/**
 * Genera public/og-default.jpg, la imagen que sale al compartir la web (1200 × 630).
 * Solo hace falta al cambiar las fotos o el texto: node scripts/imagen-compartir.mjs
 * Necesita Playwright instalado en la máquina (no es dependencia de la web).
 *
 * WhatsApp a veces recorta el cuadrado central, así que lo importante va en el centro.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)('playwright');
const raiz = new URL('../', import.meta.url);
const datos = (ruta, tipo) => `data:${tipo};base64,${readFileSync(new URL(ruta, raiz)).toString('base64')}`;
const foto = (nombre) => datos(`src/assets/fotos/${nombre}.jpg`, 'image/jpeg');
const marca = (nombre) => datos(`public/marca/${nombre}.svg`, 'image/svg+xml');

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Mo; src: url(${datos('public/fonts/montserrat-latin-wght-normal.woff2', 'font/woff2')}); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; display: grid; grid-template: 416px 214px / 1fr 1fr; background: #fff; color: #1b1b1a; }
.foto { background-repeat: no-repeat; }
.jj { background-image: url(${foto('pase-bn')}); background-size: 750px; background-position: 0 -82px; }
.yoga { background-image: url(${foto('yoga-sentada')}); background-size: 720px; background-position: -120px -106px; }
.pie { grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; }
.logo { display: flex; align-items: center; gap: 24px; }
.loto { height: 82px; } .palabra { height: 62px; }
p { font: 600 31px/1 Mo; letter-spacing: -0.02em; }
</style>
<div class="foto jj"></div><div class="foto yoga"></div>
<div class="pie"><div class="logo"><img class="loto" src="${marca('loto')}"><img class="palabra" src="${marca('palabra')}"></div>
<p>Jiu-Jitsu y yoga en Villa de Vallecas</p></div>`;

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await pagina.setContent(html);
await pagina.evaluate(() => document.fonts.ready);
const captura = await pagina.screenshot();
await navegador.close();

const salida = new URL('public/og-default.jpg', raiz).pathname;
await sharp(captura).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile(salida);
console.log('public/og-default.jpg lista');
