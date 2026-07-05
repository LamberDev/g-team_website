// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import { SITE } from './src/consts.ts';

// https://astro.build/config
export default defineConfig({
  // Canonical site URL — usado para canonical, Open Graph, sitemap y robots.
  // TODO: cambiar por el dominio real de producción.
  site: SITE.url,

  integrations: [
    // Genera /sitemap-index.xml automáticamente a partir de `site`.
    sitemap(),
  ],

  // SEO / performance
  compressHTML: true,
  prefetch: {
    // Prefetch al pasar el ratón por encima de los enlaces internos.
    defaultStrategy: 'hover',
  },
  build: {
    // Inlinea el CSS en el HTML: menos requests, mejor LCP y permite generar
    // un preview autocontenido (scripts/make-preview.mjs).
    inlineStylesheets: 'always',
  },
});
