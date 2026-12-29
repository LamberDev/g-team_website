/**
 * Tarifas del cartel oficial «Tarifas 2025/26» (vigentes, confirmado en diciembre de 2026) más las cuotas de yoga y de familias que facilitó el dōjō el 27/12/2026.
 * Única fuente de los precios de toda la web. Lo que no está aquí se consulta
 * por WhatsApp. Las clases privadas se publican como precio orientativo.
 */
export const PRECIOS = {
  bjjGrappling: 70,
  mmaGrappling: 70,
  pesas: 10,
  fullPesas: 90,
  bjjKids: 40,
  bjjJuvenil: 45,
  prueba: 5,
  bono: 90,
  descuentoFamiliar: 5,
  privada: 25,
  privadasCinco: 100,
  yogaUnDia: 35,
  yogaDosDias: 60,
  /** Yoga para madres y padres + BJJ Kids. El precio ya lleva el descuento. */
  familiaYoga1Kids: 70,
  familiaYoga2Kids: 90,
  familiaYoga1Kids1Dia: 55,
  familiaYoga2Kids1Dia: 75,
} as const;

/** Condición de la clase de prueba (los 5 € se descuentan al apuntarse). */
export const PRUEBA_DESCUENTO = 'Si te apuntas, te los descontamos del primer mes.';

/** Listas de precios tal y como se muestran. */
export interface Rate {
  label: string;
  /** Importe en euros. */
  amount: number;
  /** Cuota mensual (las que se publican en los datos estructurados). */
  monthly: boolean;
  /** Suplemento que se añade a otra cuota. */
  suma?: boolean;
}

const mes = (label: string, amount: number): Rate => ({ label, amount, monthly: true });

const BJJ = mes('BJJ + Grappling', PRECIOS.bjjGrappling);
const MMA = mes('MMA + Grappling', PRECIOS.mmaGrappling);
const FULL = mes('Full + pesas', PRECIOS.fullPesas);
/** Se suma a otra cuota: se muestra con un «+». */
const PESAS: Rate = { label: 'Añadir pesas (no dirigido)', amount: PRECIOS.pesas, monthly: false, suma: true };
const BONO: Rate = { label: 'Bono de 11 clases, 3 meses', amount: PRECIOS.bono, monthly: false };

export const TARIFAS = {
  adultos: [BJJ, MMA, PESAS, FULL, BONO],
  bjj: [BJJ, FULL, BONO],
  mma: [MMA, FULL, BONO],
  infantil: [
    mes('BJJ Minis y Kids', PRECIOS.bjjKids),
    mes('BJJ Juvenil + Open Mat', PRECIOS.bjjJuvenil),
  ],
  yoga: [
    mes('1 día a la semana', PRECIOS.yogaUnDia),
    mes('2 días a la semana', PRECIOS.yogaDosDias),
  ],
  /** Yoga para madres y padres + BJJ Kids, al mes. */
  familias: [
    mes('1 día de yoga + 1 día de Kids', PRECIOS.familiaYoga1Kids1Dia),
    mes('1 día de yoga + BJJ Kids', PRECIOS.familiaYoga1Kids),
    mes('2 días de yoga + 1 día de Kids', PRECIOS.familiaYoga2Kids1Dia),
    mes('2 días de yoga + BJJ Kids', PRECIOS.familiaYoga2Kids),
  ],
} satisfies Record<string, Rate[]>;
