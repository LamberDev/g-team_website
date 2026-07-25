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

> Generado como paso previo a la implementación en Astro (SEO + performance).
