// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import { SITE } from './src/consts.ts';

// Páginas con noindex: no deben aparecer en el sitemap.
const sinIndexar = [
  '/404/',
  '/aviso-legal/',
  '/politica-de-privacidad/',
  '/politica-de-cookies/',
  '/accesibilidad/',
];

// https://astro.build/config
export default defineConfig({
  // Canonical site URL — usado para canonical, Open Graph, sitemap y robots.
  site: SITE.url,
  trailingSlash: 'always',

  integrations: [
    // Genera /sitemap-index.xml automáticamente a partir de `site`.
    sitemap({
      filter: (page) => !sinIndexar.includes(new URL(page).pathname),
    }),
  ],

  // SEO / performance
  compressHTML: true,
  build: {
    // Todo el CSS (unos 3 KB comprimidos) va en el HTML: ninguna hoja bloquea el primer pintado.
    inlineStylesheets: 'always',
  },
});
