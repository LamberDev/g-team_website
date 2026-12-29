# Rediseño de Spanda Dōjō: estado y encargo

**La propuesta 5 está APROBADA (29/12/2026) y pasada a Astro.** A partir de ahora los cambios se hacen
directamente en el código de la web, no en artefactos.
Última actualización: 29/12/2026.

## Cómo se trabaja

- Sobre el código. Textos, fotos, horarios y precios viven en `src/data/` (ver `README.md`).
- Si algo no está claro, preguntar en rondas cortas, en texto y dando la opinión propia. No usar selectores de opciones.
- Los textos no preocupan ahora: se cambiarán.

## Qué se hizo al pasarla a código

- Inicio, Jiu-Jitsu, Yoga, Horarios y Precios, como en la propuesta, cada una en su propia dirección.
- Infantil, No-Gi, MMA, Actividades, El dōjō, Contacto, legales y 404 se conservan (SEO), montadas con las mismas piezas.
- Dos añadidos sobre la propuesta: enlaces a las páginas de clase bajo la lista de `/jiu-jitsu/` y una línea final en el pie
  (El dōjō, Actividades, Contacto y legales).
- Fuera Kundalini, yoga infantil y yoga para mayores; sus direcciones redirigen a `/yoga/`.

## Decidido

- **Spanda es familia**: cercano, con respeto, cabe todo el mundo, vengas un día o todos. Lema en jiu-jitsu: «BJJ x ALL».
- **Spanda es el molde**: menú, pie y elementos comunes iguales en todas las páginas.
- **Jiu-jitsu y yoga se comunican de dos formas distintas**, y se tiene que ver.
- Referencia total: el **minimalismo**, diseño limpio y pulcro.
- Las páginas comunes no tienen que ser negras. Yoga: claro y pastel.
- Una llamada a la acción en la mayoría de páginas.
- **SEO**: quien busca jiu-jitsu llega a jiu-jitsu; quien busca yoga, a yoga; quien busca «gimnasio en Vallecas», a Spanda, donde ve las dos opciones.
- **El loto es el nexo**: flor del yoga y cada pétalo, un color de cinturón (azul, morado, marrón, negro con punta roja). El escudo de G-Team es del equipo de competición.
- Hay permiso para mostrar las caras de todos, niños incluidos (confirmado por Lamberto el 27/12/2026).
- **Letra de jiu-jitsu**: la ancha y muy gruesa (Archivo, ancho 125 %), como en los carteles. Elegida el 28/12/2026.
- **Fotos de jiu-jitsu**: adultos en blanco y negro, niños en color.
- El mote de Jorge es **«Koala»**, con K.
- **Pie**: mismo contenido en todas las páginas, con el color de cada una: negro en jiu-jitsu, arena en yoga y blanco con el loto rojo en el resto. El gris queda descartado. ([Comparativa](https://claude.ai/artifact/GiJiihW9XUb2hpjk3q6QM9).)
- **Fotos que cambian**: botón de pausa y play solo con icono, en una esquina recortada abajo a la derecha.

## Skill de diseño: Impeccable

Instalada en `.claude/skills/impeccable` (v4.13.21, código abierto, [repositorio](https://github.com/pbakaus/impeccable)).
Se usa con `/impeccable critique`, `polish`, `typeset`, etc. Sus hooks automáticos no están instalados. Ejecutar siempre
con `IMPECCABLE_NO_TELEMETRY=1 DO_NOT_TRACK=1` para no enviar estadísticas de uso.

## Qué evitar («suena a IA»)

Recargo en general, indicaciones o efectos de scroll, puntitos, círculos y guiones, desenfoques
y filtros sobre las fotos, botones de plantilla, tarjetas iguales y tipografías de plantilla.

## Referencias

- [**Propuesta 5 de Spanda**](https://claude.ai/artifact/3MTAGy4S3uE3S5Gfib9cj4): **referencia propia, guardada por Lamberto el 28/12/2026.**
  Es el punto de partida para lo siguiente. Lo que le convence: blanco y negro en jiu-jitsu donde quede bien y la letra ancha.
  Lo más flojo: el yoga, por falta de fotos, y la cabecera sin vídeo.
- [Art of Jiu-Jitsu](https://artofjiujitsu.com/pages/academy): la que más le gusta, por su minimalismo. Blanca, con el negro en fotos y secciones, menú fino y fotos enormes.
- [Team Kilian BJJ](https://www.teamkilianbjj.com/): **le gusta mucho por su diseño, aunque lo haría más minimalista.** (Confirmado.) Pista directa para la propuesta 4, porque se parece a la web original.
  - Aprovechar: vídeo de lucha a pantalla completa en la cabecera, negro con dorado y rojo, título enorme, cinturones dibujados junto a cada profesor.
  - Quitar: antetítulos espaciados, «scroll», iconos, etiquetas, tarjetas con degradado, texto largo sobre foto y un menú de nueve enlaces.
- [Alliance Moncloa Madrid](https://alliancejjmoncloamadrid.com/): por la marca, el vídeo y las fotos.
  - Aprovechar: cabecera con vídeo, logotipo centrado y menú recogido, secciones blancas y negras alternas, fotos en blanco y negro y un solo color de acento.
  - Quitar: velo oscuro sobre las fotos, títulos con media frase en color y dispositivos de maqueta.
- [10th Planet Barcelona](https://www.10thplanetbarcelona.com/): por la presencia de la marca, los vídeos y las fotos, aunque ya le parece demasiado «de conversión».
- [Budokon](https://budokon.com/): se parece a lo que ya teníamos en jiu-jitsu. Equinox y Third Space le gustan, pero no se deben mezclar.
- Yoga: [Yoga Off East](https://www.yogaoffeast.com/) (cercanía) y [Zentro](https://www.zentrourbanyoga.com/) (blanco y tonos apagados). Su opinión, pendiente.

## Identidad real, vista en Drive (carpeta «Bjj»)

- **Rótulo de la pared**: gris (aprox. `#585c5d`), loto de un solo color y logotipo en horizontal, en blanco.
- **Carteles de tatami**: fondo blanco, fotos en blanco y negro, rojo G-Team (`#ad2740`), letra ancha muy gruesa y Montserrat. El loto, en rojo.
- **Cartel de yoga**: pastel de verde agua a azul, texto marrón (aprox. `#523c28`), letra clásica tipo Tenor Sans y foto en arco.
- **Horario impreso**: Montserrat y Didot sobre blanco.

Fotos y archivos útiles (ID de Drive):

| Qué es | ID |
|---|---|
| Grupo entero bajo el rótulo (la mejor para Spanda) | `1ranWCTGN6vuHLuBJxkx1hFrFbtMkw3Ej` |
| Grupo de MMA bajo el rótulo | `15eZPxmJ3vBhgpljV8FT7s2A8qAfvHoT6` |
| Lucha con kimono blanco y negro, apaisadas | `1I-iqE8WPeRwu2Y4IpwwPXokJLYhVp1Or`, `1-aYApTM9hdCwiBa5mrfaNOATRnGMYXCT` |
| Dos alumnas riéndose | `1YOUWxc0AJQI3hTfrea6ujUbBsld7zu7z` |
| Jorge explicando, blanco y negro | `1nPXnR209qMp_kV5yhC43XHThZfCVi6nt` |
| Jorge entrenando: blanco y negro / color | `1k7v0amTsZ2SN32vMEBsQMy638CZxAM0z`, `1Q9Wb1fZhEjZUTtWDalmdlDROV1YyvSL6` |
| Jorge de espaldas, con las niñas al fondo | `1R8eSFyuvyiyYjaoX3-LgI3rf6_V13q1S` |
| Jorge animando en un torneo, apaisada | `1R9f78op_nBK6Pbi7irIl-QlndPhOrapj` |
| Entreno a contraluz | `1BdBo4juDGotAjHmudc1lZfgyHt8yVzCP` |
| Grupo de ocho chicas en el tatami, de frente (sección «Fight like a girl») | `1ISk9R5M-8QAOlpcFKk0ufeSc58rHWH9I` |
| Tres compañeras abrazadas, de espaldas | `1bq0EfSsLMoN3QdyDPXotdXwhdmzBxPA1` |
| Podio del Campeonato de España 2026 | `1LO6qH5GfTTUp6sMqqHIPo-8JiH-DZFu-` |
| Cartel de yoga (en Drive se llama «Foto de JorgeGTeam») | `1s3xi7d4-5YUNmtT3Fta4YLZItXxtMUcr` |
| Sala de yoga con el Om y el mantra (cartel; la parte de arriba no lleva letras) | `1y3CbinejmoG1Mx-bdcnLHlF7Fk4GvoaL` |
| Cartel de MMA y Grappling | `1yMwk2FSjJMRtzNq87SITMqVWkeWXg_MD` |
| Vídeos (65 a 75 MB, sin ver) | `17BCeH4cFmJpXaxMi5II4Qn2o3uN7BPJH`, `1io3EEb8M__dUp9MTB7KeEAUJ-WXD6UwE`, `1Gk9Q3YMXtRR4UkOsPcbDSXSDBJq00XP9` |

El conector de Drive no descarga archivos de más de 10 MB: ni vídeos, ni algunas fotos, ni las
fichas de profesores («Profes Spanda»).

## Artefactos hechos

1. [Referencias](https://claude.ai/artifact/VnMggDvNRJ5Eo1L8rk9KdR): comparativa y primer boceto. Descartado por parecer IA.
2. [Prototipo](https://claude.ai/artifact/6xCvvz424s7TcDhJmrjJGX): «Tu peque, en el tatami. Tú, en la sala». **Descartado**: ni la idea de «qué pasa a la vez» ni la letra Bodoni funcionan.
3. [Propuesta 3](https://claude.ai/artifact/9Cuj4BGvFuZ8Egi5nCEzQ6): base válida de identidad; le falta diseño.
4. [Propuesta 4](https://claude.ai/artifact/PYGiGKocPWH55bZoiabD13): **hecha el 28/12/2026, pendiente de la opinión de Lamberto.**
   Portada blanca con fotos que cambian, jiu-jitsu en negro con letra Anton (la de la web original), yoga en arena
   y pie gris como el rótulo. La cabecera admite vídeo: basta con cambiar un `.jpg` por un `.mp4` en la lista de fotos.
   Cambios pedidos el 28/12: horarios con el estilo de la web en Astro, botón flotante de WhatsApp, loto sin texto
   explicativo y otra foto de yoga (la sala con el Om, sacada de un cartel). El verde agua del yoga no le gusta: pasa a arena (`#ece4d8`).
   Su opinión: base interesante, «pero hay que pulirlo mucho porque me parece todavía bastante feo».
5. [Propuesta 5](https://claude.ai/artifact/3MTAGy4S3uE3S5Gfib9cj4): **hecha el 28/12/2026 y guardada como referencia.**
   Sale de pasar la 4 por la skill Impeccable. Cambia: rejilla y escala únicas; jiu-jitsu con todas las fotos en blanco
   y negro y letra Archivo ancha (como los carteles) en vez de Anton; fotos reveladas con un mismo tono; puertas
   simétricas; loto pequeño; semana entera visible en móvil; un solo cierre dentro del pie. Fuera Oswald.
   Blanco y negro en jiu-jitsu: **le convence «en donde quede bien»**. Aplicado así: adultos en blanco y negro, niños en color.
   Textos revisados el 28/12/2026 con la web actual y los horarios de septiembre: fuera Kundalini, yoga infantil y yoga
   para mayores (tampoco salen judo, danza holística, aceites, mindfulness, cuencos, yoga en familia ni campamentos).
   Al pasar el diseño al código, quitar también esas actividades y redirigir sus páginas a `/yoga/` o `/actividades/`.
   **Añadido el 29/12/2026:** sección «Fight like a girl» en jiu-jitsu, entre Jorge y el horario, con el grupo de chicas.
   Objetivo: que se vea que hay muchas chicas y que es un espacio seguro. Se abre directa con `#fight-like-a-girl`.
   (La «propuesta 6» era una copia de prueba con esta misma sección; no se usa.)

La web anterior al rediseño queda en el historial de git.

## Pendiente de Lamberto

Drive, revisado el 28/12/2026: desde el 26/12 solo se ha subido una foto, `IMG-20261215-WA0032.jpg` (Jorge de espaldas, con las
niñas al fondo), que ya estaba en la tabla. Nada nuevo de yoga ni vídeos.

- [ ] Un vídeo ligero (menos de 10 MB) para la cabecera.
- [x] Más fotos de yoga (carpeta «Yoga» de Drive, abajo).
- [ ] ¿La persona del cartel de yoga es del dōjō o es una foto de banco de imágenes?
- [ ] ¿Qué profesores dan clase ahora, además de Jorge?

## Fotos nuevas de yoga y de las chicas (29/12/2026)

Carpeta «Yoga» de Drive, compartida por el dōjō: `1-1z2OqoF9163SJKMvgk_QQ_MsVqsvIS0` (47 fotos, todas se pueden descargar).
Alternativas para elegir: [Fotos nuevas](https://claude.ai/artifact/P32fVfiPxXLPqEsqHBUudM). 
Decidido el 29/12/2026: en «Fight like a girl», collage de tres huecos con fotos que cambian; yoga con la misma forma
que jiu-jitsu (conservando color y letra); descartada la foto de la sala con las esterillas.

| Qué es | ID |
|---|---|
| Chicas con la camiseta «Fight like a girl», de frente / de espaldas (mismo día y sitio) | `1vntgmATHjMv1LraxiRJI0IMfElBAXmM7`, `1wQ7bDG_YG-CcaAlC6PpdGAgwFrjCKyxJ` |
| Otra de espaldas, donde se lee la camiseta | `1MB0-4jo5EXE1_T-Rv6McAqQeTtIJXZWZ` |
| Profesora sentada, manos juntas y cuenco (vertical) | `1_nTmYNA4zsNzLDAEg4AHWWYCgzhB7-W5` |
| Seis posturas con la cámara fija (se encadenan alineando el suelo) | `1ckuS4nlZqaP1aKlYgThkfL8H-WblpxP4`, `1fqYFR01ARnUU9zlTfyUHNH0wgvOD0FRx`, `1LqdF-q97RZHWWUuDdQo2typNZBmsvOge`, `11OWiL32_B_qGLUufoinbxEvFNltkZ-fB`, `13zvqwotdzzUM0Ue2Xasp9q9k3YBa4_I_`, `12BTKpElZoiLYNehNGYE3SM_oPXN2sEP7` |
| Sala de yoga preparada con las esterillas | `1nWY0BuOeUqR6TlB4NwPpXmF-ZJQualz_` |
