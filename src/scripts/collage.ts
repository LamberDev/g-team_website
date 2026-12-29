/**
 * Collage: cambia una foto cada vez, por turnos entre huecos. Las fotos extra no
 * se piden hasta que el collage se acerca, y solo la siguiente de cada hueco.
 */
import { reloj, trasCargar, ver } from './diapositivas.ts';

document.querySelectorAll<HTMLElement>('[data-collage]').forEach((collage) => {
  const huecos = [...collage.querySelectorAll<HTMLElement>(':scope > .pase')].flatMap((el) => {
    const espera = el.querySelector('template')?.content;
    return espera ? [{ el, espera, actual: 0 }] : [];
  });
  let turno = 0;

  /** La foto n del hueco; si aún espera en el <template>, la monta. */
  const foto = ({ el, espera }: (typeof huecos)[number], n: number) => {
    const nueva = espera.firstElementChild;
    if (nueva && n >= el.querySelectorAll('img').length) {
      const img = nueva.querySelector('img')!;
      img.loading = 'eager';
      img.ariaHidden = 'true';
      el.append(nueva);
    }
    const fotos = el.querySelectorAll('img');
    return fotos[n % fotos.length];
  };

  const cambiar = async () => {
    const hueco = huecos[turno++ % huecos.length];
    const n = hueco.actual + 1;
    const img = foto(hueco, n);
    // Sin decodificar se vería el hueco vacío durante el fundido.
    await img.decode().catch(() => {});
    if (!img.naturalWidth) return;
    hueco.actual = ver(hueco.el, n);
    foto(hueco, hueco.actual + 1); // deja pedida la siguiente
  };

  trasCargar(() => {
    const enMarcha = reloj(collage, 3500, cambiar);
    const cerca = new IntersectionObserver(
      (entradas) => {
        if (!entradas.at(-1)!.isIntersecting) return;
        cerca.disconnect();
        if (enMarcha()) huecos.forEach((h) => foto(h, 1));
      },
      { rootMargin: '200px' },
    );
    cerca.observe(collage);
  });
});
