/**
 * Tarifas del cartel oficial «Tarifas 2025/26» (vigentes, confirmado en diciembre de 2026) más yoga para mayores.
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
  yogaMayores: 30,
} as const;

/** Condición de la clase de prueba (los 5 € se descuentan al apuntarse). */
export const PRUEBA_DESCUENTO = 'Si te apuntas, te los descontamos del primer mes.';

export interface Rate {
  label: string;
  price: string;
  /** Importe mensual, para los datos estructurados. */
  monthly?: number;
}

const monthly = (label: string, amount: number): Rate => ({
  label,
  price: `${amount} € al mes`,
  monthly: amount,
});

const BJJ = monthly('BJJ + Grappling', PRECIOS.bjjGrappling);
const MMA = monthly('MMA + Grappling', PRECIOS.mmaGrappling);
const FULL = monthly('Full + pesas (no dirigido)', PRECIOS.fullPesas);
const PESAS: Rate = { label: 'Añadir pesas (no dirigido)', price: `+${PRECIOS.pesas} € al mes` };
const BONO: Rate = { label: 'Bono de 11 clases (3 meses)', price: `${PRECIOS.bono} €` };
const PRUEBA: Rate = { label: 'Clase de prueba de tatami', price: `${PRECIOS.prueba} €` };
const FAMILIA: Rate = { label: 'Descuento por unidad familiar', price: `${PRECIOS.descuentoFamiliar} €` };

export const TARIFAS = {
  adultos: [BJJ, MMA, FULL, PESAS, BONO],
  bjj: [BJJ, FULL, PESAS, BONO, PRUEBA],
  mma: [MMA, FULL, PESAS, BONO, PRUEBA],
  grappling: [BJJ, MMA, FULL, PESAS, BONO, PRUEBA],
  infantil: [
    monthly('BJJ Kids', PRECIOS.bjjKids),
    monthly('BJJ Juvenil + Open Mat', PRECIOS.bjjJuvenil),
  ],
  comunes: [PRUEBA, FAMILIA],
  privadas: [
    { label: 'Sesión privada', price: `${PRECIOS.privada} €` },
    { label: '5 clases privadas', price: `${PRECIOS.privadasCinco} €` },
  ],
  mayores: [{ label: 'Yoga para mayores', price: `${PRECIOS.yogaMayores} €` }],
} satisfies Record<string, Rate[]>;

export type PriceKind = 'bjj' | 'mma' | 'grappling' | 'infantil' | 'mayores' | 'consultar';
