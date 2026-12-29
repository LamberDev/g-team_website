/**
 * Clases del dōjō con página propia o sección propia.
 * Alimenta las páginas de clase, el índice de actividades y los datos estructurados.
 */
import { SITE } from '../consts.ts';
import type { Discipline } from './horarios.ts';
import { TARIFAS, type Rate } from './precios.ts';

export interface Service {
  id: string;
  /** Ruta con barra final. */
  path: string;
  name: string;
  /** Nombre corto para migas y enlaces. */
  short: string;
  summary: string;
  /** Clases del horario que corresponden a este servicio. */
  disciplines: Discipline[];
  rates: Rate[];
  /** Mensaje de WhatsApp ya redactado. */
  message: string;
  parent?: string;
}

const trial = (what: string) =>
  `Hola Jorge 👋, me gustaría reservar una clase de prueba de ${what} en Spanda Dōjō.`;

export const SERVICES: Service[] = [
  {
    id: 'bjj',
    path: '/jiu-jitsu/',
    name: 'Jiu-Jitsu Brasileño para adultos',
    short: 'Jiu-Jitsu',
    summary: 'Jiu-Jitsu Brasileño con kimono, con el equipo G-Team. Clases de mañana y de noche.',
    disciplines: ['bjj'],
    rates: TARIFAS.bjj,
    message: trial('Jiu-Jitsu'),
  },
  {
    id: 'bjj-infantil',
    path: '/jiu-jitsu/infantil/',
    name: 'Jiu-Jitsu infantil',
    short: 'Infantil',
    summary: 'Grupos Minis, Kids y Juveniles, desde los 5 años, por las tardes.',
    disciplines: ['minis', 'kids', 'juveniles'],
    rates: TARIFAS.infantil,
    message: trial('Jiu-Jitsu infantil'),
    parent: 'bjj',
  },
  {
    id: 'no-gi',
    path: '/jiu-jitsu/no-gi/',
    name: 'Grappling No-Gi',
    short: 'No-Gi',
    summary: 'Jiu-Jitsu sin kimono, lunes y miércoles por la mañana y por la tarde.',
    disciplines: ['grappling'],
    rates: TARIFAS.adultos,
    message: trial('No-Gi'),
    parent: 'bjj',
  },
  {
    id: 'mma',
    path: '/mma/',
    name: 'MMA',
    short: 'MMA',
    summary: 'Artes marciales mixtas los martes y jueves, por la mañana y por la noche.',
    disciplines: ['mma'],
    rates: TARIFAS.mma,
    message: trial('MMA'),
  },
  {
    id: 'yoga',
    path: '/yoga/',
    name: 'Yoga en grupos reducidos',
    short: 'Yoga',
    summary: 'Clases en grupos reducidos, con franjas de mañana, tarde y noche.',
    disciplines: ['yoga', 'meditacion'],
    rates: TARIFAS.yoga,
    message: SITE.messages.yoga,
  },
];

export const service = (id: string): Service => {
  const found = SERVICES.find((s) => s.id === id);
  if (!found) throw new Error(`Servicio desconocido: ${id}`);
  return found;
};
