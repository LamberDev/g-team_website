/** Cabeceras: cambia de foto (o vídeo) cada pocos segundos, con pausa. */
import { montar, reloj, trasCargar, ver } from './diapositivas.ts';

document.querySelectorAll<HTMLElement>('[data-pase="auto"]').forEach((pase) => {
  trasCargar(() => {
    montar(pase);
    let actual = ver(pase, 0);
    const videos = pase.querySelectorAll('video');
    reloj(
      pase,
      Number(pase.dataset.intervalo),
      () => (actual = ver(pase, actual + 1)),
      (anda) => videos.forEach((v) => (anda ? v.play().catch(() => {}) : v.pause())),
    );
  });
});
