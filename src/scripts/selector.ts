/**
 * Selector de clases: al pulsar, señalar o enfocar una clase cambia la foto.
 * Los botones se crean aquí para que sin JavaScript no haya botones muertos.
 */
import { montar, trasCargar, ver } from './diapositivas.ts';

document.querySelectorAll<HTMLElement>('[data-selector]').forEach((selector) => {
  const pase = selector.querySelector('[data-pase]')!;
  const botones = [...selector.querySelectorAll<HTMLElement>('li > div')].map((fila) => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.append(...fila.childNodes);
    fila.replaceWith(boton);
    return boton;
  });

  const elegir = (n: number) => {
    montar(pase);
    ver(pase, n);
    botones.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
  };
  botones.forEach((b, i) => {
    b.setAttribute('aria-pressed', String(i === 0));
    for (const evento of ['click', 'mouseenter', 'focus']) b.addEventListener(evento, () => elegir(i));
  });
  trasCargar(() => montar(pase));
});
