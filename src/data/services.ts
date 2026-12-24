/**
 * Servicios del dōjō. Alimenta menús, pie, índices, migas y datos estructurados.
 */
import { SITE, type Section } from '../consts.ts';
import type { Discipline } from './horarios.ts';
import type { PriceKind } from './precios.ts';

export interface Service {
  id: string;
  /** Ruta con barra final. */
  path: string;
  name: string;
  /** Nombre corto para migas y enlaces. */
  short: string;
  section: Exclude<Section, 'hub'>;
  summary: string;
  /** Clases del horario que corresponden a este servicio. */
  disciplines: Discipline[];
  price: PriceKind;
  message: string;
  parent?: string;
}

const trial = (what: string) =>
  `Hola Jorge 👋, me gustaría reservar una clase de prueba gratis de ${what} en Spanda Dōjō.`;
const info = (what: string) =>
  `Hola, me gustaría información sobre ${what} en Spanda Dōjō.`;

export const SERVICES: Service[] = [
  {
    id: 'bjj',
    path: '/jiu-jitsu/',
    name: 'Jiu-Jitsu Brasileño para adultos',
    short: 'Jiu-Jitsu',
    section: 'tatami',
    summary: 'Jiu-Jitsu Brasileño con kimono, con el equipo G-Team. Clases de mañana y de noche.',
    disciplines: ['bjj'],
    price: 'tatami',
    message: trial('Jiu-Jitsu'),
  },
  {
    id: 'bjj-infantil',
    path: '/jiu-jitsu/infantil/',
    name: 'Jiu-Jitsu infantil',
    short: 'Infantil',
    section: 'tatami',
    summary: 'Grupos Minis, Kids y Juveniles, desde los 5 años, por las tardes.',
    disciplines: ['minis', 'kids', 'juveniles'],
    price: 'tatami',
    message: trial('Jiu-Jitsu infantil'),
    parent: 'bjj',
  },
  {
    id: 'no-gi',
    path: '/jiu-jitsu/no-gi/',
    name: 'Grappling No-Gi',
    short: 'No-Gi',
    section: 'tatami',
    summary: 'Jiu-Jitsu sin kimono, lunes y miércoles por la mañana y por la tarde.',
    disciplines: ['grappling'],
    price: 'tatami',
    message: trial('No-Gi'),
    parent: 'bjj',
  },
  {
    id: 'mma',
    path: '/mma/',
    name: 'MMA',
    short: 'MMA',
    section: 'tatami',
    summary: 'Artes marciales mixtas los martes y jueves, por la mañana y por la noche.',
    disciplines: ['mma'],
    price: 'tatami',
    message: trial('MMA'),
  },
  {
    id: 'yoga',
    path: '/yoga/',
    name: 'Yoga en grupos reducidos',
    short: 'Yoga',
    section: 'yoga',
    summary: 'Clases en grupos reducidos, con franjas de mañana, tarde y noche.',
    disciplines: ['yoga', 'meditacion'],
    price: 'consultar',
    message: SITE.messages.yoga,
  },
  {
    id: 'kundalini',
    path: '/yoga/kundalini/',
    name: 'Kundalini Yoga',
    short: 'Kundalini',
    section: 'yoga',
    summary: 'Kriyas, respiración, mantras y meditación.',
    disciplines: ['yoga'],
    price: 'consultar',
    message: info('Kundalini Yoga'),
    parent: 'yoga',
  },
  {
    id: 'yoga-kids',
    path: '/yoga/infantil/',
    name: 'Yoga Kids',
    short: 'Infantil',
    section: 'yoga',
    summary: 'Yoga para niños a través del juego, las posturas y actividades sensoriales.',
    disciplines: ['yoga'],
    price: 'consultar',
    message: info('Yoga Kids'),
    parent: 'yoga',
  },
  {
    id: 'yoga-mayores',
    path: '/yoga/mayores/',
    name: 'Yoga para mayores',
    short: 'Mayores',
    section: 'yoga',
    summary: 'Práctica adaptada, a tu ritmo y en compañía.',
    disciplines: ['yoga'],
    price: 'mayores',
    message: info('el yoga para mayores'),
    parent: 'yoga',
  },
];

export const service = (id: string): Service => {
  const found = SERVICES.find((s) => s.id === id);
  if (!found) throw new Error(`Servicio desconocido: ${id}`);
  return found;
};
