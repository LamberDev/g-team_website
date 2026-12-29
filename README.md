# g-team_website

Sitio web de captación de clientes para **G-Team**, orientado a **SEO**,
**performance** y contenido en **vídeo**.

## Objetivos

1. **SEO primero** — HTML semántico, metadatos, datos estructurados (JSON-LD),
   Open Graph, sitemap y contenido estático 100% indexable.
2. **Performance extrema** — muy ligero, Core Web Vitals en verde, mínimo JS,
   imágenes e integraciones optimizadas.
3. **Vídeo** — las cabeceras admiten vídeo autoalojado sin penalizar el rendimiento.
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
  fonts/  marca/          # fuentes woff2, loto y palabra del logotipo
  _redirects  robots.txt
src/
  consts.ts               # datos del negocio, redes y mensajes de WhatsApp
  data/
    horarios.ts precios.ts  # ÚNICA fuente de horarios y precios
    fotos.ts                # fotos, encuadres, textos alt y pases de las cabeceras
    clases.ts services.ts   # selector de clases y páginas de clase
  layouts/                # BaseLayout (tema), ClaseLayout, LegalPage
  components/             # Header, Footer, Pase, SelectorClases, Horario, ListaPrecios, BandaPrueba…
  scripts/                # el poco JS: pase de fotos, selector y día de hoy
  styles/global.css       # tokens, temas y piezas comunes
  pages/
```

## Cambios habituales

- **Horario o precio:** `src/data/horarios.ts` o `precios.ts`. Revisa también las frases que citan horas
  en `clases.ts` y `pages/yoga/index.astro`.
- **Foto:** déjala en `src/assets/fotos/` y cámbiala en `src/data/fotos.ts`. Para un vídeo, pon el `.mp4`
  en `public/video/` y añade `{ video, poster, foco, alt }` a la lista del pase.
- **Comprobar:** `npm run build && npm run check:seo`.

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
