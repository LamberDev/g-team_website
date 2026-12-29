/**
 * Selector de clases de /jiu-jitsu/ y /yoga/: nombre, cuándo y foto.
 * Si cambia el horario (horarios.ts), revisa también estas frases.
 */
import { FOTOS, type Foto } from './fotos.ts';

export interface Clase {
  nombre: string;
  texto: string;
  foto: Foto;
}

export const CLASES_TATAMI: Clase[] = [
  {
    nombre: 'Jiu-Jitsu',
    texto: 'Con kimono. Martes, jueves y viernes por la mañana; de lunes a jueves por la noche.',
    foto: FOTOS.jorge,
  },
  { nombre: 'Grappling (No-Gi)', texto: 'Sin kimono. Lunes y miércoles.', foto: FOTOS.contraluz },
  { nombre: 'MMA', texto: 'Martes y jueves.', foto: FOTOS.mma },
  {
    nombre: 'Kids',
    texto:
      'Minis, Kids y Juveniles. Desde 5 años, por la tarde. Aprenden técnica, respeto, perseverancia y a tolerar la frustración, sin dejar de divertirse.',
    foto: FOTOS.kids,
  },
  {
    nombre: 'Open Mat',
    texto: 'Entrenamiento libre. Viernes a las 19:00 y sábados a las 11:00.',
    foto: FOTOS.open,
  },
];

export const CLASES_YOGA: Clase[] = [
  {
    nombre: 'Yoga',
    texto: 'Para distintos niveles, por la mañana, por la tarde y por la noche.',
    foto: FOTOS.yogaSaludo,
  },
  { nombre: 'Yoga de noche', texto: '¿Sales tarde? Lunes y miércoles hay clase a las 21:15.', foto: FOTOS.yogaSavasana },
  { nombre: 'Meditación', texto: 'Los viernes a las 18:00.', foto: FOTOS.yogaSentada },
];
