/** Funciones comunes del pase de fotos, el collage y el selector de clases. */

/** Saca del <template> las diapositivas que estaban esperando. */
export function montar(pase: Element) {
  const plantilla = pase.querySelector(':scope > template');
  if (!(plantilla instanceof HTMLTemplateElement)) return;
  plantilla.content.querySelectorAll('img, video').forEach((el) => (el.ariaHidden = 'true'));
  plantilla.replaceWith(plantilla.content);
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

const PAUSA = 'M4 2h4v16H4zM12 2h4v16h-4z';
const PLAY = 'M5 2l13 8-13 8z';

/**
 * Llama a `paso` cada `ms` mientras no esté en pausa, el elemento esté a la vista
 * y la pestaña no esté oculta. Activa el botón de pausa (sin botón no hay reloj).
 * Devuelve una función que dice si el usuario lo quiere en marcha.
 */
export function reloj(el: Element, ms: number, paso: () => void, alCambiar?: (anda: boolean) => void) {
  const boton = el.querySelector<HTMLButtonElement>('.pausa');
  // Con «reducir movimiento» arranca parado.
  let activo = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let aLaVista = false;
  let id = 0;

  const sincronizar = () => {
    clearInterval(id);
    const anda = activo && aLaVista && !document.hidden;
    if (anda && boton) id = window.setInterval(paso, ms);
    alCambiar?.(anda);
    if (!boton) return;
    boton.querySelector('path')!.setAttribute('d', activo ? PAUSA : PLAY);
    boton.ariaLabel = activo ? 'Pausar las fotos' : 'Reanudar las fotos';
  };

  if (boton) {
    boton.hidden = false;
    boton.addEventListener('click', () => {
      activo = !activo;
      sincronizar();
    });
  }
  document.addEventListener('visibilitychange', sincronizar);
  new IntersectionObserver((entradas) => {
    aLaVista = entradas.at(-1)!.isIntersecting;
    sincronizar();
  }).observe(el);
  sincronizar();
  return () => activo;
}
