# Arquitectura de la web nueva (especificación)

Objetivo: sustituir spandadojo.com por una web mejor **sin perder SEO**. Una
página por intención de búsqueda, HTML estático, casi cero JS.

## Mapa de páginas

URL canónica: `https://www.spandadojo.com` + ruta **con barra final**.

| Ruta | Contenido | Sustituye a |
|---|---|---|
| `/` | Portada: los dos caminos, servicios, horario resumido, contacto | `/` |
| `/jiu-jitsu/` | BJJ adultos (Gi) | `/escaparate/13281` |
| `/jiu-jitsu/infantil/` | Minis, Kids y Juveniles | `/escaparate/13284` |
| `/jiu-jitsu/no-gi/` | Grappling / No-Gi | `/escaparate/12055` |
| `/mma/` | MMA (consta en el horario oficial vigente) | — |
| `/yoga/` | Yoga en grupos reducidos y en horario de noche | `/escaparate/13280`, `/escaparate/12058` |
| `/yoga/kundalini/` | Kundalini | `/escaparate/12056` |
| `/yoga/infantil/` | Yoga Kids | `/escaparate/13342` |
| `/yoga/mayores/` | Yoga para mayores | `/escaparate/13351` |
| `/actividades/` | Índice de servicios + meditación, danza holística, aceites esenciales, campamentos | `/escaparate`, `/escaparate/13282`, `/escaparate/13283` |
| `/horarios/` | Tatami y Yoga en tablas HTML | PDF |
| `/precios/` | Tarifas confirmadas | — |
| `/el-dojo/` | Filosofía, espacios y equipo | `/galeria` |
| `/contacto/` | NAP, cómo llegar, WhatsApp | `/contacto` |
| `/aviso-legal/`, `/politica-de-privacidad/`, `/politica-de-cookies/`, `/accesibilidad/` | Legales (borrador, `noindex`) | mismas rutas |

`/sitemap` → `/`; `/sitemap.xml` → `/sitemap-index.xml`. Las 301 viven en
`public/_redirects` (formato Cloudflare Pages / Netlify), cada una con y sin
barra final. **GitHub Pages no las admite**: no sirve como hosting final.

## Horarios vigentes (PDF oficiales de septiembre de 2026)

Las clases privadas **no se publican** (D-005).

**Tatami**

| Hora | L | M | X | J | V |
|---|---|---|---|---|---|
| 9:30–11:00 | — | MMA | — | MMA | — |
| 11:00–12:30 | Grappling | BJJ | Grappling | BJJ | BJJ |
| 17:30–18:30 | BJJ Kids | BJJ Minis | BJJ Kids | BJJ Minis | BJJ Juveniles (17:30–19:00) |
| 18:30–19:00 | — | — | BJJ Juveniles | — | — |
| 19:00–20:30 | Grappling | BJJ | Grappling | BJJ | Open Mat |
| 20:30–22:00 | BJJ | MMA | BJJ | MMA | — |

Sábados 11:00: Open Mat (sin hora de fin publicada).

**Yoga**

| Hora | L | M | X | J | V |
|---|---|---|---|---|---|
| 9:45–10:45 | — | Yoga | — | Yoga | — |
| 11:20–12:20 | — | Yoga | — | Yoga | — |
| 17:30–18:30 | Yoga | — | Yoga | — | — |
| 18:00–19:00 | — | — | — | — | Meditación |
| 18:30–19:30 | — | Yoga | — | Yoga | — |
| 18:40–19:40 | — | — | Yoga | — | — |
| 20:00–21:00 | Yoga | — | Yoga | — | — |
| 21:15–22:15 | Yoga | — | Yoga | — | — |

El horario de yoga no dice qué franja es Kundalini, Kids o mayores. La web lo
dice con naturalidad ("te indicamos tu grupo por WhatsApp"), sin suponer nada.

## Reglas de contenido

- **Nada inventado.** Solo datos de este documento, `negocio.md` y lo publicado
  en spandadojo.com. Las cifras, bios, precios y nombres de los `prototypes/` son
  ficticios y no se usan (Jorge Herrera, Álvaro Ruiz, 55 €, 75 €, +120 alumnos,
  2 tatamis, medallas AJP…).
- Precios: 1 actividad 60 €/mes, 2 actividades 80 €/mes, primera clase de prueba
  gratis (jiu-jitsu/MMA); yoga para mayores 30 €. Resto de yoga: consultar.
  No publicar el suplemento de físico ni las clases privadas.
- Sin promesas de salud ni de curación (yoga, aceites).
- Sin nota ni número de reseñas escritos (caducan) y sin `aggregateRating`.
- Fotos: solo `src/assets/web/`. Las originales muestran caras de menores y
  no se publican sin autorización de las familias.
- Judo infantil: aparece en la web antigua pero no en el horario vigente → no
  se publica hasta confirmarlo.

## Pendiente del negocio

- [ ] Yoga: profesorado, grupo de cada franja, precios, clase de prueba y
      teléfono (la ficha antigua de grupos reducidos remite a otro contacto).
- [ ] ¿Siguen activos Kundalini, Yoga Kids, danza, aceites y campamentos?
- [ ] ¿Hay judo infantil? Edades de Minis / Kids / Juveniles.
- [ ] Foto y apellidos de Jorge; autorizaciones de imagen.
- [ ] Datos del titular para los textos legales y revisión de estos.
- [ ] Logo de Spanda en vectorial.

## Lanzamiento

1. Dar de alta Search Console y exportar consultas y páginas actuales.
2. Desplegar en Cloudflare Pages o Netlify y revisar con dominio provisional.
3. Copiar los registros DNS actuales, **incluidos MX y SPF del correo**.
4. Apuntar `www` y el dominio raíz (raíz → `www` con 301) y activar HTTPS.
5. Probar cada 301 y enviar `sitemap-index.xml`.
6. Actualizar la ficha de Google y directorios; vigilar 4–6 semanas.
7. Solo entonces, cancelar el proveedor antiguo.
