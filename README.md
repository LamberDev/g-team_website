# g-team_website

Sitio web de captación de clientes para **G-Team**, orientado a **SEO**,
**performance** y contenido en **vídeo**.

## Objetivos

1. **SEO primero** — HTML semántico, metadatos, datos estructurados (JSON-LD),
   Open Graph, sitemap y contenido estático 100% indexable.
2. **Performance extrema** — muy ligero, Core Web Vitals en verde, mínimo JS,
   imágenes e integraciones optimizadas.
3. **Vídeo** — soporte para vídeo autoalojado y embeds externos (YouTube con
   carga diferida) sin penalizar el rendimiento.
4. **Pseudo-tienda (futuro / opcional)** — vía Shopify headless si se necesita.

## Stack

- **[Astro](https://astro.build)** — SSG por defecto, cero JS salvo lo
  imprescindible (islands), optimización de imágenes y sitemap nativos.
- **[@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)** — genera `sitemap-index.xml`.
- **[sharp](https://sharp.pixelplumbing.com/)** — optimización de imágenes (`astro:assets`).

## Desarrollo

```bash
npm install      # instala dependencias
npm run dev      # servidor de desarrollo (http://localhost:4321)
npm run build    # build de producción → dist/
npm run preview  # previsualiza el build
```

## Estructura

```
public/
  robots.txt        # con referencia al sitemap
  favicon.svg
src/
  consts.ts         # config central del sitio (SEO, marca, social)
  layouts/
    BaseLayout.astro
  components/
    BaseHead.astro         # <head> SEO: meta, canonical, OG, Twitter, JSON-LD
    Header.astro / Footer.astro
    YouTubeLite.astro      # facade de YouTube (carga diferida al hacer play)
    SelfHostedVideo.astro  # <video> autoalojado, preload="none"
  pages/
    index.astro
  styles/
    global.css
astro.config.mjs   # site URL, sitemap, compressHTML, prefetch
```

> **Importante:** antes de publicar, cambia los placeholders en `src/consts.ts`
> (dominio, redes, etc.), en `public/robots.txt` y en `astro.config.mjs`.

## Documentación de negocio

En [`docs/`](./docs/) está la información del negocio extraída de la web actual
(marca, disciplinas, contacto, SEO a preservar y decisiones abiertas). Empieza
por [`docs/README.md`](./docs/README.md).

## Configuración de IA (cloud / Claude Code)

Este repositorio incluye la capa de orquestación **SDD (Spec-Driven
Development)** de [agent-teams-lite](https://github.com/Gentleman-Programming/agent-teams-lite):

- `.claude/skills/` — 15 skills SDD (init, explore, propose, spec, design,
  tasks, apply, verify, archive) + utilidades (branch-pr, issue-creation,
  judgment-day, skill-creator, skill-registry, go-testing) y convenciones
  compartidas en `_shared/`.
- `CLAUDE.md` — orquestador SDD + contexto y visión del proyecto.

Comandos SDD disponibles: `/sdd-init`, `/sdd-new`, `/sdd-explore`,
`/sdd-apply`, `/sdd-verify`, `/sdd-archive`.
