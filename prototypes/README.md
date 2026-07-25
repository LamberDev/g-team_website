# Prototipos — G-Team

Prototipos visuales autocontenidos (un solo `.html`, sin dependencias externas) para
compartir y validar la dirección de diseño antes de portarla al proyecto Astro.

## `index.html` — Landing v1 (dark cinematográfico)

Landing de scroll largo que replica el enfoque del diseño de referencia de Dribbble
(Martial Arts / Fitness) con la **identidad real de G-Team**.

- **Marca:** logo G-TEAM + kanji 柔術 (Jiu-Jitsu), extraídos del Drive.
- **Design system:**
  - Color: fondo carbón `#0D0C0E`, hueso `#F4F1EC`, acento carmesí de marca `#B82040`.
  - Tipografías (incrustadas como data URI, cumplen CSP): Anton (display),
    Archivo (cuerpo), Oswald (etiquetas).
  - Secciones: Hero · Cifras · Disciplinas · El Dojo · Equipo · Resultados ·
    Tarifas · Testimonios · CTA/Contacto.
- **Autocontenido:** logo, kanji y fuentes van embebidos en el propio HTML.

### Cómo verlo
Abre `prototypes/index.html` en cualquier navegador (doble clic) o publícalo en
cualquier hosting estático.

### Pendiente de rellenar con datos reales
Precios de los planes, nombres/grados/fotos de los coaches, horarios y testimonios.

## `index-v2.html` — Landing v2 (cinematográfica, con movimiento)

Misma identidad y design system que la v1, pero **mucho más visual y animada**:

- **Intro animada** (pincelada del kanji + wordmark) que se retira al cargar.
- **Grano de película** en canvas y **glow ambiental** en el hero.
- **Parallax** en kanji y capas, **contadores** que suben al entrar en viewport.
- **Scroll horizontal fijado (pin)** para recorrer las disciplinas en desktop
  (con fallback a stack vertical en móvil / `prefers-reduced-motion`).
- **Marquee** de disciplinas, **barra de progreso** de scroll y reveals encadenados.
- **Slots de imagen diseñados** (marcados "Foto · …") listos para colocar las
  fotos reales de entrenamiento/competición (hero, disciplinas, mosaico, coaches).

Todas las animaciones respetan `prefers-reduced-motion`.

## Fotografía (incluida)

Ambas versiones llevan **fotos reales del dojo** extraídas del Drive, optimizadas
(JPEG ~1500 px, 90–200 KB) e incrustadas como data URI:

- Entrenamiento y sparring de Jiu-Jitsu Brasileño.
- Grappling de pie y clase de grupo en el tatami.
- Kimonos G-Team ("Arte Suave").
- Foto de equipo bajo el cartel **Spandadōjō**.
- Dos retratos de coach (gi negro / gi blanco).

Colocación: hero, tarjetas de disciplina (BJJ/MMA/Grappling), bloques `feature`,
mosaico "Dentro del Spandadojo" y tarjetas de coach. Las tipografías incluyen un
**subset de Noto Serif JP** (10 glifos) para que los kanji decorativos rendericen
en cualquier equipo.

## `index-zen.html` — Zen (blanco y negro · estética AOJ)

Tercera dirección, radicalmente distinta: **minimalismo monocromo** inspirado en
el lenguaje visual de Art of Jiu-Jitsu (AOJ).

- **Color:** sin acento. Solo tinta sobre papel — `#F4F3EF` / `#111110`. Mucho
  espacio en blanco y hairlines finas. **Theme-aware** (claro/oscuro invertido).
- **Tipografía:** *Zen Old Mincho* (serif, titulares + kanji 柔術) y
  *Zen Kaku Gothic New* (sans, cuerpo), incrustadas (subset latino + kanji).
- **Fotografía:** las mismas fotos del dojo convertidas a **blanco y negro de alto
  contraste** (grayscale + autocontraste + nitidez) para primar el detalle.
- **Estructura:** hero editorial, statement zen, disciplinas como lista tipográfica
  con hairlines, planchas B/N a sangre, El Dojo, equipo y membresías minimalistas.
- **Movimiento:** solo fades suaves al hacer scroll. Calma, sin ruido.

### Pendiente de datos reales
Precios de los planes, nombres/grados de los coaches, horarios y testimonios. En v1/v2
el tercer coach (Striking) y las disciplinas Striking/Yoga usan tarjeta de diseño
(sin foto específica disponible en el Drive).

> Nota: no se usaron imágenes generadas por IA (no disponible en el entorno); la
> fotografía es real, del propio dojo, tratada en blanco y negro.

> Generado como paso previo a la implementación en Astro (SEO + performance).
