# Prototipos — G-Team

Prototipos visuales **autocontenidos** (un solo `.html`, sin dependencias externas)
para compartir y validar la dirección de diseño antes de portarla al proyecto Astro.
Cada archivo lleva embebidos logo, kanji, fuentes y fotografía del propio dojo.

## Estructura

| Archivo | Versión | Carácter |
|---|---|---|
| `index.html` | **Hub** | Índice con enlaces a las versiones |
| `landing-dark.html` | Dark | Directa, deportiva, oscura |
| `landing-cinematic.html` | Cinematic | La más visual: movimiento y scroll |
| `landing-zen.html` | Zen | Blanco y negro, minimal (estética AOJ) |
| `landing-dojo.html` | **El Dōjō** | Hub del centro Spanda Dōjō: conecta actividades (BJJ + Yoga) |
| `landing-yoga.html` | **Yoga** | El camino de la sala: yoga y bienestar (acento jade, motivo loto) |

### Cómo verlo
Abre `prototypes/index.html` en cualquier navegador (doble clic) y navega a cada
versión, o publica la carpeta entera en cualquier hosting estático. Los enlaces
del hub son relativos, así que funcionan tanto en local como en producción.

---

## `landing-dark.html` — Dark

Landing de scroll largo que replica el enfoque del diseño de referencia de Dribbble
(Martial Arts / Fitness) con la **identidad real de G-Team**.

- **Marca:** logo G-TEAM + kanji 柔術 (Jiu-Jitsu), extraídos del Drive.
- **Design system:** fondo carbón `#0D0C0E`, hueso `#F4F1EC`, acento carmesí de
  marca `#B82040`; tipografías Anton (display), Archivo (cuerpo), Oswald (etiquetas).
- **Secciones:** Hero · Cifras · Disciplinas · El Dojo · Equipo · Resultados ·
  Tarifas · Testimonios · CTA/Contacto.

## `landing-cinematic.html` — Cinematic

Misma identidad y design system que la Dark, pero **mucho más visual y animada**:

- **Intro animada** (pincelada del kanji + wordmark) que se retira al cargar.
- **Grano de película** en canvas y **glow ambiental** en el hero.
- **Parallax** en kanji y capas, **contadores** que suben al entrar en viewport.
- **Scroll horizontal fijado (pin)** para recorrer las disciplinas en desktop
  (con fallback a stack vertical en móvil / `prefers-reduced-motion`).
- **Marquee** de disciplinas, **barra de progreso** de scroll y reveals encadenados.

Todas las animaciones respetan `prefers-reduced-motion`.

## `landing-zen.html` — Zen (blanco y negro · estética AOJ)

Tercera dirección, radicalmente distinta: **minimalismo monocromo** inspirado en
el lenguaje visual de Art of Jiu-Jitsu (AOJ).

- **Color:** sin acento. Solo tinta sobre papel — `#F4F3EF` / `#111110`. Mucho
  espacio en blanco y hairlines finas. Fijado a **tema claro** (el papel *es* la marca).
- **Tipografía:** *Zen Old Mincho* (serif, titulares + kanji 柔術) y
  *Zen Kaku Gothic New* (sans, cuerpo), incrustadas (subset latino + kanji).
- **Fotografía:** las mismas fotos del dojo convertidas a **blanco y negro de alto
  contraste** (grayscale + autocontraste + nitidez) para primar el detalle.
- **Estructura:** hero editorial, statement zen, disciplinas como lista tipográfica
  con hairlines, planchas B/N a sangre, El Dojo, equipo y membresías minimalistas.
- **Movimiento:** solo fades suaves al hacer scroll. Calma, sin ruido.

## `landing-dojo.html` — El Dōjō (hub de actividades)

Página del **centro Spanda Dōjō** (Villa de Vallecas, Madrid) que actúa de **hub
entre las actividades**: cuenta qué es el dōjō y conecta los **dos caminos**, el
del **tatami** (Jiu-Jitsu y artes marciales → `landing-cinematic.html`, ya hecho)
y el de la **sala** (Yoga y bienestar → `landing-yoga.html`, *pendiente*).

Contenido extraído de [spandadojo.com](https://www.spandadojo.com/):

- **Filosofía:** *Spanda* = «contracción y expansión, evolución constante».
  Enfoque integrado de **cuerpo, mente y conciencia** para una vida sana.
- **Actividades:** Jiu-Jitsu Brasileño (adultos y niños), Judo Kids, Yoga (todas
  las modalidades), Yoga para niños, Yoga para mayores, Mindfulness y Meditación
  *(próximamente)*, Sound Healing / cuencos tibetanos *(próximamente)*, y
  talleres, seminarios y campamentos de verano en familia.
- **Espacios:** dos salas — **Sala Yoga** y **Tatami**.
- **Contacto:** C/ Palazuelos 22, 28031 Madrid · Metro Congosto (L1) a 400 m ·
  Bus EMT 142 y 54 a 300 m · WhatsApp **620 480 891** · **@spandadojo**.

**Design system:** misma familia *cinema* que la Cinematic (fondo carbón, hueso,
grano de película, intro, reveals, parallax, barra de progreso, marquee), pero
con **identidad propia del dōjō**:

- **Acento oro** `#C9A15E` (el «pulso» spanda) como color unificador, más dos
  acentos de camino: **ember** `#C21F3C` (BJJ) y **jade** `#3E9E86` (Yoga).
- **Motivo ensō** (círculo zen dibujado en **SVG**, sin dependencia de fuentes
  CJK) en la intro, el hero (degradado oro→jade que une los dos mundos), el
  manifiesto y las tarjetas de camino.
- La tarjeta de Yoga lleva badge **«Muy pronto»** y enlaza a `landing-yoga.html`
  (aún por crear); la de BJJ enlaza a la Cinematic ya existente.
- Reserva/consulta de horario por **WhatsApp** (`wa.me/34620480891`), coherente
  con las demás versiones.

Autocontenida (un solo `.html`, ~225 KB, con Anton, Archivo y Oswald incrustadas). Reutiliza el emblema oficial embebido.

## `landing-yoga.html` — Yoga (el camino de la sala)

Web de **Yoga y bienestar**, el segundo camino del dōjō (complementa a la de
BJJ). Misma familia *cinema*, con **identidad de la calma**:

- **Acento jade** `#3E9E86` / `#63C7A6` como color principal (frente al rojo
  del BJJ y el oro del hub), y **motivo loto** dibujado en **SVG** (intro, hero
  con degradado jade, manifiesto y la sala).
- Hero *«Inhala, exhala, florece»*, en línea con el *«Contrae, expande,
  evoluciona»* del hub.
- **Modalidades** (contenido real de spandadojo.com): Yoga (adultos, todos los
  niveles), Yoga para niños, Yoga para mayores y Yoga en familia *(próximamente)*.
- **Bienestar** *(próximamente)*: Mindfulness, Meditación y Sound Healing con
  cuencos tibetanos.
- **La sala**: sección dedicada a la *Sala Yoga*.
- **Cruce entre caminos**: enlaza de vuelta al **dōjō** (`landing-dojo.html`) y
  al **tatami** (`landing-cinematic.html`); el nav lleva un backlink «← El Dōjō».
- Reserva por **WhatsApp** (`wa.me/34620480891`) con mensaje de yoga.

Autocontenida (~230 KB, con Anton, Archivo y Oswald incrustadas). Con esto el trío queda cerrado: **hub → tatami / sala**,
con navegación nativa entre las tres en hosting estático (GitHub Pages).

---

## Fotografía

Las tres llevan **fotos reales del dojo** optimizadas e incrustadas. El hero y las
piezas principales usan fotografía **DSLR de alta resolución** (`src/assets/jiu-jitsu`):
espalda de kimono G-Team (hero), trabajo de suelo, kimono "Arte Suave", clase
completa, más la foto de equipo bajo el cartel **Spandadōjō** y dos retratos de
coach. Las versiones oscuras las usan a color; la Zen, en blanco y negro.

## Horario y reserva por WhatsApp

Las tres versiones incluyen la sección **Horario** (`#horario`) con la parrilla
semanal real del *Horario Tatami*. Solo se listan los servicios reales —
**MMA, BJJ (Jiu-Jitsu), BJJ Kids, No-Gi** y **Open Mat** (más el Open Mat de los
sábados)—; las clases privadas no se muestran por no ser un servicio abierto.
Estilada según cada prototipo:

- **Dark / Cinematic:** rejilla oscura con un punto de color por tipo de clase y
  banda carmesí para el Open Mat del sábado.
- **Zen:** parrilla monocroma de hairlines, sin color.

Cada clase es un enlace a **WhatsApp** (`wa.me/34620480891`) con el mensaje ya
redactado, rellenado con la disciplina, el día y la hora de la celda pulsada, y un
hueco para que el usuario ponga su nombre antes de enviarlo — pensado para captar
la clase de prueba gratuita.

## Marca, equipo y contenido

- **Logo:** las tres versiones usan el emblema oficial de G-Team (`src/assets/brand/logo.png`,
  sin kanji) en la cabecera y el footer, y en la intro animada de la Cinematic.
- **Disciplinas:** reflejan los servicios reales — **Jiu-Jitsu, No-Gi, BJJ Kids, MMA y Yoga**
  (Striking/Grappling eliminados). Todas las tarjetas llevan foto.
- **Equipo:** 2 profesores reales (fotos de instructores adultos del dojo) + una tarjeta
  "¿Y tú?" de invitación. Nombres y bios son **provisionales inventados** para la demo.

## Pendiente de datos reales (placeholder)
- **Precios**: se muestran valores de ejemplo (Ilimitado 55 €, Competición 75 €) para que el
  prototipo se vea completo; confírmalos/ajústalos.
- **Coaches**: nombres, grados y fotos definitivas del equipo real (headshots de adultos).
- **Fotos de No-Gi / MMA / Yoga**: se usan las mejores disponibles (el set es de BJJ con gi
  y de un evento infantil); conviene fotografía específica de esas disciplinas.
- **Favicon**: en los artifacts de claude.ai el favicon es un emoji (limitación de la
  plataforma); el emblema se usa como logo dentro de la página.

> Nota: no se usaron imágenes generadas por IA (no disponible en el entorno); toda la
> fotografía es real, del propio dojo.

> Generado como paso previo a la implementación en Astro (SEO + performance).
