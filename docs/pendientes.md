# Pendientes

Tareas acordadas y todavía sin hacer. Al terminar una, márcala con `[x]`.

- [x] **Yoga: poner el logotipo de Spanda Dōjō.** Hecho con el vectorial oficial de
  Drive: `src/assets/brand/spanda-dojo.svg` (ver D-007).
- [x] **Precios: replantear cómo se dispone la información.** La disposición
  actual no funciona. Afecta a `/precios/` (`src/pages/precios.astro`) y a la
  lista de tarifas compartida con las páginas de actividades
  (`src/components/Prices.astro`). Los importes no cambian
  (`src/data/precios.ts`).
  - Hecho: cuotas por perfil en `/precios/` y el mismo formato en las páginas de
    actividades.
- [ ] **Precios: aclarar dos tarifas con el dōjō.** Qué incluye «Full + pesas», y
  si el descuento familiar de 5 € es por persona o por familia y si es mensual.
- [ ] **Yoga: usar los carteles de eventos.** Guardados en
  `src/assets/yoga/eventos/`. Falta decidir dónde van y confirmar los permisos.
- [x] **Precios: publicar «Añadir pesas, +10 €» y el descuento familiar de 5 €.** Hecho el 29/12/2026.
- [ ] **Permiso de las fotos nuevas de las chicas.** Ya están publicadas: confirmar con la madre de la niña
  pequeña (`chicas-frente-bn`, `chicas-kimono-bn`) y con la chica embarazada (`chicas-kimono-bn`). Si alguna
  prefiere no salir, quitar su foto de `src/data/fotos.ts`.
- [ ] **Yoga: presentar a la profesora.** Faltan su nombre y un par de datos.
- [ ] **Autobuses 54 y 142.** Confirmar que son correctos; salen en el pie y en Contacto.
- [x] **Velocidad: pasar Lighthouse (Google)** en móvil y escritorio. Hecho el 30/12/2026: las 11 páginas que salen en
  Google dan 99 o 100 en rendimiento y 100 en accesibilidad, buenas prácticas y SEO. Medido en local: repetirlo en el
  dominio real tras el lanzamiento, y al poner vídeo en las cabeceras.
- [x] **Imagen para compartir** (`public/og-default.jpg`). Hecho el 30/12/2026. Se regenera con
  `node scripts/imagen-compartir.mjs`.
