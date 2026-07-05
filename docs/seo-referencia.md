# Referencia SEO — qué preservar de la web actual

La web actual ([spandadojo.com](https://www.spandadojo.com/)) posiciona muy bien
en local (aparece de forma consistente en las primeras posiciones para "yoga /
jiu-jitsu Villa de Vallecas", con fichas propias y en directorios como
lomejordelbarrio). El objetivo de la migración es **no perder ese posicionamiento**
y mejorarlo con el stack de Astro.

## Qué está funcionando (a conservar)

1. **SEO local fuerte.** Presencia clara para las búsquedas de barrio ("Villa de
   Vallecas", "Vallecas"). El nombre + ubicación aparecen en casi todos los
   títulos.
2. **Marca de zona ("lo mejor del barrio").** El negocio tiene ficha destacada
   en directorios locales. Mantener esos enlaces entrantes (backlinks) y la
   coherencia de NAP (Name, Address, Phone).
3. **Estructura de contenidos por actividad.** Cada disciplina tiene su propia
   página/URL (escaparate/xxxx). Esto es bueno para SEO: una URL por intención
   de búsqueda ("kundalini yoga vallecas", "jiu jitsu infantil vallecas").
4. **Cobertura de nichos long-tail.** Yoga para mayores, yoga para niños, BJJ
   infantil… cada uno capta una búsqueda específica.

## Qué mejorar con el nuevo stack (Astro)

- **URLs limpias y semánticas** en lugar de `/escaparate/13281`. Ej.:
  `/jiu-jitsu/`, `/jiu-jitsu/infantil/`, `/yoga/kundalini/`,
  `/yoga/mayores/`.
  → Al migrar, configurar **redirecciones 301** desde las URLs antiguas a las
  nuevas para no perder autoridad.
- **Datos estructurados (JSON-LD):**
  - `LocalBusiness` / `SportsActivityLocation` con NAP, horario y geo.
  - `Organization` con `sameAs` (Instagram y demás redes).
  - `Course` / `Service` por cada actividad.
  - `BreadcrumbList` en páginas internas.
  Ya hay base en `src/components/BaseHead.astro`.
- **Core Web Vitals en verde:** Astro SSG + cero JS por defecto ayuda mucho.
  Imágenes con `astro:assets` (AVIF/WebP), fuentes autoalojadas, `loading="lazy"`.
- **Ficha de Google Business Profile** vinculada y coherente con el NAP del sitio
  (fuera del repo, pero condiciona los datos estructurados).
- **Contenido indexable sin JS:** todo el texto renderizado en servidor/estático.
- **Metadatos por página:** title + meta description únicos por actividad,
  incluyendo la localización ("… en Villa de Vallecas, Madrid").

## Checklist de migración SEO (para no perder posiciones)

- [ ] Inventariar todas las URLs actuales y su tráfico/posición (Search Console).
- [ ] Mapear cada URL antigua → URL nueva y crear **redirecciones 301**.
- [ ] Replicar y mejorar títulos/descripciones que ya rankean.
- [ ] Mantener el NAP idéntico al de Google Business Profile y directorios.
- [ ] `sitemap.xml` (ya vía `@astrojs/sitemap`) + `robots.txt` (ya en `public/`).
- [ ] Enviar el nuevo sitemap en Search Console tras el lanzamiento.
- [ ] Verificar datos estructurados con la herramienta de resultados enriquecidos.
- [ ] Comprobar que las imágenes tienen `alt` descriptivo con keywords locales.
