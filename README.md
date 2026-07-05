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

> El scaffold de Astro aún no está creado. Ver `CLAUDE.md` para el estado y los
> próximos pasos.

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
