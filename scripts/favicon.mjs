/**
 * Genera los iconos de la web a partir del loto (public/marca/loto.svg):
 * favicon.svg y favicon.ico (pestaña y Google) y apple-touch-icon.png (iPhone).
 * Solo hace falta si cambia el loto: node scripts/favicon.mjs
 *
 * El loto va más grande y con el trazo engrosado, porque a 16 px el original casi no se ve.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const PUBLIC = new URL('../public/', import.meta.url);
const loto = readFileSync(new URL('marca/loto.svg', PUBLIC), 'utf8')
  .replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')
  .replace(/fill="(#\w+)"/g, 'fill="$1" stroke="$1"');

/** Cuadrado blanco con el loto centrado. `trazo`: grosor añadido; `lado`: cuanto menor, más grande el loto. */
const svg = (trazo, lado, radio) => {
  const [x, y] = [420.5 - lado / 2, 235 - lado / 2];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${lado} ${lado}"><rect x="${x}" y="${y}" width="${lado}" height="${lado}" rx="${radio}" fill="#fff"/><g stroke-width="${trazo}" stroke-linejoin="round">${loto}</g></svg>\n`;
};
const png = (codigo, px) => sharp(Buffer.from(codigo), { density: 300 }).resize(px, px).png().toBuffer();

/** Un .ico es una cabecera, una ficha de 16 bytes por tamaño y los PNG seguidos. */
const ico = (imagenes) => {
  const cabecera = Buffer.alloc(6 + 16 * imagenes.length);
  cabecera.writeUInt16LE(1, 2);
  cabecera.writeUInt16LE(imagenes.length, 4);
  let inicio = cabecera.length;
  imagenes.forEach(({ px, datos }, i) => {
    const f = 6 + 16 * i;
    cabecera.writeUInt8(px, f);
    cabecera.writeUInt8(px, f + 1);
    cabecera.writeUInt16LE(1, f + 4);
    cabecera.writeUInt16LE(32, f + 6);
    cabecera.writeUInt32LE(datos.length, f + 8);
    cabecera.writeUInt32LE(inicio, f + 12);
    inicio += datos.length;
  });
  return Buffer.concat([cabecera, ...imagenes.map((i) => i.datos)]);
};

const pestana = svg(10, 424, 70);
const tamanos = await Promise.all([16, 32, 48].map(async (px) => ({ px, datos: await png(pestana, px) })));
writeFileSync(new URL('favicon.svg', PUBLIC), pestana);
writeFileSync(new URL('favicon.ico', PUBLIC), ico(tamanos));
// iOS redondea las esquinas y no admite transparencia: cuadrado entero y con más margen.
writeFileSync(new URL('apple-touch-icon.png', PUBLIC), await png(svg(4, 500, 0), 180));
console.log('Iconos listos en public/');
