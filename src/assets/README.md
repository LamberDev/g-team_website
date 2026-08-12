# Assets importados desde Google Drive

Importación de material gráfico desde Drive, en formato original.

## `jiu-jitsu/`

19 fotografías JPG originales (Sony ILCE-6000, 6000×3376, con Exif intacto)
procedentes de la carpeta compartida **"jiu-jitsu"** de Drive. Son las imágenes
fuente en máxima resolución; para publicarlas en el sitio conviene procesarlas
con `astro:assets` (AVIF/WebP, tamaños responsivos, `loading="lazy"`) en lugar
de servir el original directamente.

## `yoga/`

Serie numerada de 4 gráficas de yoga (PNG con transparencia) procedentes de la
carpeta compartida **"Bjj"** de Drive. En Drive tienen nombres poco descriptivos
(`1_20221216_001944_0000.png` … `4_…_0003.png`); aquí se renombran a `yoga-1.png`
… `yoga-4.png` conservando los bytes originales:

- `yoga-1.png` — «ENTREGA / Como el primer día» (1080×1080).
- `yoga-2.png` — «ACEPTACIÓN / En el silencio, la solución» (1080×1080).
- `yoga-3.png` — «Cuerpo, mente y alma / Yoga para tod@s» (póster vertical 1587×2245).
- `yoga-4.png` — «LIBERTAD / Dejarse llevar» (1080×1080).

Para publicarlas conviene procesarlas con `astro:assets` (AVIF/WebP, tamaños
responsivos, `loading="lazy"`) en lugar de servir el PNG original.

## `brand/`

Assets de marca procedentes de la carpeta **"Bjj"** de Drive:

- `logo.png` — logotipo (1241×1608, RGBA).
- `Didot Bold Italic.ttf`, `Didot.ttc` — tipografías Didot de la marca.

> Nota: la carpeta "Bjj" de Drive contiene además ~1,8 GB de vídeos y un árbol
> de archivo interno (ficheros de imprenta CMYK, publicaciones de RRSS,
> horarios antiguos, etc.). No se importó por el límite de 100 MB/archivo de
> GitHub y para mantener el repositorio ligero. Si se necesita ese material,
> valorar Git LFS o un almacenamiento externo.
