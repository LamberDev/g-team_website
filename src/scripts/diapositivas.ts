/** Funciones comunes del pase de fotos y del selector de clases. */

/** Saca del <template> las diapositivas que estaban esperando. */
export function montar(pase: Element) {
  const plantilla = pase.querySelector(':scope > template');
  if (plantilla instanceof HTMLTemplateElement) plantilla.replaceWith(plantilla.content);
}

/** Muestra la diapositiva n y devuelve su posición. */
export function ver(pase: Element, n: number): number {
  const todas = [...pase.querySelectorAll<HTMLElement>('img, video')];
  const k = n % todas.length;
  todas.forEach((el, i) => {
    el.classList.toggle('on', i === k);
    el.ariaHidden = String(i !== k);
  });
  return k;
}

/** Ejecuta algo cuando la página ya ha terminado de cargar. */
export function trasCargar(fn: () => void) {
  if (document.readyState === 'complete') fn();
  else addEventListener('load', fn, { once: true });
}
