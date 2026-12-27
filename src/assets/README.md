# Assets importados desde Google Drive

Importación de material gráfico desde Drive, en formato original.

## `jiu-jitsu/`

19 fotografías JPG originales (Sony ILCE-6000, 6000×3376, con Exif intacto)
procedentes de la carpeta compartida **"jiu-jitsu"** de Drive. Son las imágenes
fuente en máxima resolución; para publicarlas en el sitio conviene procesarlas
con `astro:assets` (AVIF/WebP, tamaños responsivos, `loading="lazy"`) en lugar
de servir el original directamente.

## `brand/`

Assets de marca procedentes de la carpeta **"Bjj"** de Drive:

- `logo.png` — logotipo (1241×1608, RGBA).
- `Didot Bold Italic.ttf`, `Didot.ttc` — tipografías Didot de la marca.

## `yoga/eventos/`

Cuatro carteles de **eventos de yoga** (PNG originales de la carpeta "Bjj" de
Drive), guardados para usarlos más adelante. Aún no aparecen en la web.

- `entrega.png` — «Entrega. Como el primer día» (1080×1080).
- `aceptacion.png` — «Aceptación. En el silencio, la solución» (1080×1080).
- `cuerpo-mente-alma.png` — «Cuerpo, mente y alma. Yoga para tod@s» (1587×2245),
  firmado por @cometa.dharma.
- `libertad.png` — «Libertad. Dejarse llevar» (1080×1080).

Antes de publicarlos: confirmar el permiso de las personas que salen y el de
@cometa.dharma, y pasarlos por `astro:assets`.

> Nota: la carpeta "Bjj" de Drive contiene además ~1,8 GB de vídeos y un árbol
> de archivo interno (ficheros de imprenta CMYK, publicaciones de RRSS,
> horarios antiguos, etc.). No se importó por el límite de 100 MB/archivo de
> GitHub y para mantener el repositorio ligero. Si se necesita ese material,
> valorar Git LFS o un almacenamiento externo.
