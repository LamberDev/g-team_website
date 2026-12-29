# Decisiones de la nueva web

Registro de decisiones de negocio/arquitectura. Las abiertas necesitan la
confirmación del dueño antes de avanzar.

---

## D-001 — ¿Una web o dos? (Jiu-Jitsu / G-Team vs Yoga) — **✅ DECIDIDA: Opción A (una web)**

> **Decisión (2026-07):** una sola web **Spanda Dōjō** con secciones para
> Jiu-Jitsu (G-Team) y Yoga. Estructura prevista: `/jiu-jitsu`, `/jiu-jitsu/infantil`,
> `/yoga`, `/yoga/kundalini`, `/yoga/mayores`, etc.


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

---

## D-002 — Marca principal del sitio — **✅ DECIDIDA (deriva de D-001)**

La marca paraguas es **Spanda Dōjō**, y **G-Team** es el equipo/afiliación de BJJ
dentro de ella. El repositorio se llama `g-team_website`, pero el sitio público
es "Spanda Dōjō".

- [x] `src/consts.ts` actualizado con datos reales de Spanda Dōjō.
- [ ] Confirmar naming público y logotipo(s) definitivos.

---

## D-004 — Contenido de Yoga — **APLAZADA**

El dueño aportará el detalle de la parte de yoga más adelante (no es su área).
Arrancamos la web priorizando la parte de **artes marciales / G-Team**, con la
sección de Yoga como estructura preparada pero pendiente de contenido.

---

## D-005 — CTA principal y conversión — **✅ DECIDIDA**

- La conversión principal es la **clase de prueba** (5 € según el cartel de
  tarifas, descontados del primer mes al apuntarse; antes gratis).
- CTA directo por **WhatsApp a Jorge** con mensaje predefinido
  (`wa.me/34620480891?text=...`), presente de forma destacada en toda la web.
- Precios públicos: los de `negocio.md` §3.bis. Las clases privadas se publican como **precio
  orientativo** (cambio del 27/12/2026; antes no se publicaban).

---

## D-006 — Rediseño de la web con skills de UI/UX — **✅ CERRADA**

> **29/12/2026:** cerrada con la aprobación de la propuesta 5 (D-009).

El diseño inicial de la home no convence. Se instalan dos skills de diseño (en
`.claude/skills/`) para guiar un rediseño de mayor nivel, paso a paso:

- **`ui-ux-pro-max`** ([nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill))
  — motor de inteligencia de diseño (161 paletas, 57 pares de fuentes, 99 guías
  UX, estilos y patrones). Incluye un buscador (`scripts/search.py`, solo
  stdlib de Python) que recomienda sistema de diseño por tipo de producto.
- **`taste-skill`** / `design-taste-frontend`
  ([Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)) — skill
  "anti-slop" pensada para **landing pages**: infiere la dirección de diseño y
  evita interfaces con pinta de plantilla.

> Nota: `ui-ux-pro-max` sugiere fuentes vía Google Fonts (@import). En este
> proyecto la prioridad es performance/SEO → las fuentes se **autoalojarán**
> (no CDN), y en previews tipo Artifact se embeben como data-URI.

---

## D-007 — Estética propia para Yoga — **SUSTITUIDA por D-009**

> **29/12/2026:** yoga pasa a blanco y arena, con letra Tenor Sans, dentro del molde común. Lo que sigue queda
> como historia: `yoga.css`, `Lotus.astro`, los pétalos pastel y la letra Didot ya no existen.

La sección de yoga pasa a fondo blanco con tonos pastel; el tatami y el resto de
la web siguen en oscuro. En las páginas comunes (Horarios, Precios, El Dōjō), solo
el bloque de yoga va en claro, con la clase `sala-clara`.

- **Color y símbolo:** salen del logotipo de Spanda Dōjō (loto de cinco pétalos).
  Cada página de modalidad toma un tono pastel: lavanda (Kundalini), arena (Kids)
  y cielo (mayores); la principal, salvia. El loto de cada modalidad destaca su
  pétalo (morado, marrón o azul) y deja los demás en gris.
- **Logotipo:** el oficial, en `src/assets/brand/spanda-dojo.svg` (vectorial, sacado
  de `logo_spanda_[142321].pdf` de Drive). Completo en la cabecera de `/yoga/`; solo
  el loto, a color, en la barra superior de las páginas de yoga. `public/logo.png`,
  el que leen los buscadores, es el mismo sobre blanco (1024 × 1024).
- **Tipografía:** GFS Didot autoalojada (licencia SIL OFL), cercana a la letra
  del logotipo. El texto sigue en Archivo.
- **Lo que se mantiene:** estructura, componentes, ensō y verde jade de los botones.
- **Dónde está:** `src/styles/yoga.css` y `src/components/Lotus.astro`.
- `sala-yoga-clara.jpg` es la foto original de la sala, aclarada.

---

## D-008 — Publicación en GitHub Pages — **✅ DECIDIDA**

La web se publica en `https://lamberdev.github.io/g-team_website/` con cada
cambio en `main` (`.github/workflows/pages.yml`).

- `scripts/build-pages.mjs` adapta las rutas a esa subcarpeta y marca las páginas
  como `noindex`, para no competir en Google con spandadojo.com.
- Los prototipos pasan a `/prototypes/`.
- Las redirecciones 301 de la web antigua no funcionan en GitHub Pages: el paso al
  dominio real sigue el plan de «Lanzamiento» de `arquitectura-web.md`.

---

## D-009 — Rediseño con Spanda como molde común — **✅ DECIDIDA**

> **29/12/2026:** aprobada la **propuesta 5** y construida entera en Astro. Las futuras modificaciones se hacen en
> el código.

Menú, pie y páginas comunes iguales para todos; jiu-jitsu (negro, letra ancha) y yoga (blanco y arena) con dos
lenguajes distintos dentro de ese molde. Detalle en `docs/rediseno-2026.md`.

---

## D-003 — Contenido de vídeo — **ABIERTA**

Las cabeceras de fotos (`Pase.astro`) admiten un `.mp4` autoalojado en la lista de `src/data/fotos.ts`.
No hay componente de YouTube.
- [ ] ¿Hay vídeos propios del dojo (entrenamientos, testimonios)?
- [ ] ¿Canal de YouTube? ¿Reels de Instagram a incrustar?
