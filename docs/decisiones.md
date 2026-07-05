# Decisiones de la nueva web

Registro de decisiones de negocio/arquitectura. Las abiertas necesitan la
confirmación del dueño antes de avanzar.

---

## D-001 — ¿Una web o dos? (Jiu-Jitsu / G-Team vs Yoga) — **ABIERTA**

El negocio tiene dos áreas con públicos y "lenguajes" distintos:

- **Jiu-Jitsu Brasileño (G-Team):** deporte de contacto, competición, valores
  marciales, público más joven/deportivo.
- **Yoga y bienestar:** introspección, salud, meditación, público más amplio y
  de mayor edad.

### Opciones

**Opción A — Una sola web (Spanda Dōjō) con dos secciones.**
`/jiu-jitsu` y `/yoga` bajo el mismo dominio.
- ✅ Concentra toda la autoridad SEO en un dominio (mejor posicionamiento).
- ✅ Refleja la marca real "Spanda Dōjō" como centro integral.
- ✅ Menos coste de mantenimiento (un solo proyecto Astro).
- ✅ Aprovecha el buen SEO local ya existente de spandadojo.com.
- ⚠️ Hay que cuidar que cada sección tenga identidad visual propia dentro de un
  marco común.

**Opción B — Dos webs separadas** (un dominio/subdominio por disciplina).
- ✅ Cada marca con mensaje 100% enfocado.
- ⚠️ Divide la autoridad SEO entre dos dominios (peor para posicionar).
- ⚠️ Doble mantenimiento, doble Google Business, doble todo.
- ⚠️ Se pierde parte del capital SEO acumulado de spandadojo.com.

### Recomendación (a validar)

**Opción A**: una sola web "Spanda Dōjō" con secciones claras para Jiu-Jitsu
(G-Team) y Yoga. Es lo mejor para SEO (prioridad nº1 del proyecto), coincide con
la identidad real del negocio y aprovecha el posicionamiento existente. Astro
permite dar a cada sección su propia estética con componentes/estilos por área,
así que no se pierde foco.

> **Estado:** pendiente de decisión del dueño.

---

## D-002 — Marca principal del sitio — **DEPENDE DE D-001**

Si se elige la Opción A, la marca paraguas es **Spanda Dōjō**, y **G-Team** es el
equipo/afiliación de BJJ dentro de ella. El repositorio se llama
`g-team_website`, pero el sitio público sería "Spanda Dōjō".

- [ ] Confirmar naming público y logotipo(s).
- [ ] Actualizar `src/consts.ts` (hoy contiene placeholders de una "agencia",
      no del dojo).

---

## D-003 — Contenido de vídeo — **ABIERTA**

El stack ya soporta vídeo autoalojado (`SelfHostedVideo.astro`) y YouTube diferido
(`YouTubeLite.astro`).
- [ ] ¿Hay vídeos propios del dojo (entrenamientos, testimonios)?
- [ ] ¿Canal de YouTube? ¿Reels de Instagram a incrustar?
