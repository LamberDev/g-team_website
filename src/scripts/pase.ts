/** Cambia de foto cada 5 s, con pausa. Se detiene si la pestaña no se ve. */
import { montar, trasCargar, ver } from './diapositivas.ts';

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAUSA = 'M4 2h4v16H4zM12 2h4v16h-4z';
const PLAY = 'M5 2l13 8-13 8z';

document.querySelectorAll<HTMLElement>('[data-pase="auto"]').forEach((pase) => {
  const boton = pase.querySelector<HTMLButtonElement>('.pausa');
  let actual = 0;
  let reloj = 0;
  let activo = !quieto;

  const video = () => pase.querySelectorAll<HTMLVideoElement>('video');
  const sincronizar = () => {
    clearInterval(reloj);
    const anda = activo && !document.hidden;
    if (anda && boton) reloj = window.setInterval(() => (actual = ver(pase, actual + 1)), 5000);
    video().forEach((v) => (anda ? v.play().catch(() => {}) : v.pause()));
    if (!boton) return;
    boton.querySelector('path')!.setAttribute('d', activo ? PAUSA : PLAY);
    boton.ariaLabel = activo ? 'Pausar las fotos' : 'Reanudar las fotos';
  };

  trasCargar(() => {
    montar(pase);
    actual = ver(pase, 0);
    if (boton) {
      boton.hidden = false;
      boton.addEventListener('click', () => {
        activo = !activo;
        sincronizar();
      });
    }
    document.addEventListener('visibilitychange', sincronizar);
    sincronizar();
  });
});
