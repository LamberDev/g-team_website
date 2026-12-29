/**
 * Horarios vigentes (PDF oficiales de septiembre de 2026).
 * Única fuente de las tablas de toda la web. Las clases privadas no se publican.
 */
export type Day = 'L' | 'M' | 'X' | 'J' | 'V';

export const DAYS: { id: Day; name: string }[] = [
  { id: 'L', name: 'Lunes' },
  { id: 'M', name: 'Martes' },
  { id: 'X', name: 'Miércoles' },
  { id: 'J', name: 'Jueves' },
  { id: 'V', name: 'Viernes' },
];

export const DISCIPLINES = {
  bjj: 'BJJ',
  grappling: 'Grappling',
  minis: 'BJJ Minis',
  kids: 'BJJ Kids',
  juveniles: 'BJJ Juveniles',
  mma: 'MMA',
  openmat: 'Open Mat',
  yoga: 'Yoga',
  meditacion: 'Meditación',
} as const;

export type Discipline = keyof typeof DISCIPLINES;

/** Nombre corto para la tabla en el móvil (si no está, se usa el completo). */
export const ABREVIATURAS: Partial<Record<Discipline, string>> = {
  grappling: 'Grap.',
  kids: 'Kids',
  minis: 'Minis',
  juveniles: 'Juv.',
  openmat: 'Open',
  meditacion: 'Medit.',
};

export interface Session {
  start: string;
  end: string;
  discipline: Discipline;
  days: Day[];
}

const s = (start: string, end: string, discipline: Discipline, days: string): Session => ({
  start,
  end,
  discipline,
  days: days.split('') as Day[],
});

export const TATAMI: Session[] = [
  s('9:30', '11:00', 'mma', 'MJ'),
  s('11:00', '12:30', 'grappling', 'LX'),
  s('11:00', '12:30', 'bjj', 'MJV'),
  s('17:30', '18:30', 'kids', 'LX'),
  s('17:30', '18:30', 'minis', 'MJ'),
  s('17:30', '19:00', 'juveniles', 'V'),
  s('18:30', '19:00', 'juveniles', 'X'),
  s('19:00', '20:30', 'grappling', 'LX'),
  s('19:00', '20:30', 'bjj', 'MJ'),
  s('19:00', '20:30', 'openmat', 'V'),
  s('20:30', '22:00', 'bjj', 'LX'),
  s('20:30', '22:00', 'mma', 'MJ'),
];

/** El Open Mat del sábado no tiene hora de fin publicada. */
export const SABADO = 'Sábados a las 11:00, Open Mat.';

export const YOGA: Session[] = [
  s('9:45', '10:45', 'yoga', 'MJ'),
  s('11:20', '12:20', 'yoga', 'MJ'),
  s('17:30', '18:30', 'yoga', 'LX'),
  s('18:00', '19:00', 'meditacion', 'V'),
  s('18:30', '19:30', 'yoga', 'MJ'),
  s('18:40', '19:40', 'yoga', 'X'),
  s('20:00', '21:00', 'yoga', 'LX'),
  s('21:15', '22:15', 'yoga', 'LX'),
];
