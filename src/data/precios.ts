/** Tarifas confirmadas. Lo que no está aquí se consulta por WhatsApp. */
export const PRECIOS = {
  unaActividad: 60,
  dosActividades: 80,
  yogaMayores: 30,
} as const;

export type PriceKind = 'tatami' | 'mayores' | 'consultar';
