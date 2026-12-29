/**
 * Fotos de la web: imagen, encuadre (object-position) y texto alternativo.
 * Para cambiar o reordenar las que pasan en una cabecera, edita estas listas.
 * Adultos en blanco y negro y niños en color (salvo en la portada).
 */
import type { ImageMetadata } from 'astro';
import agarre from '../assets/fotos/agarre-bn.jpg';
import animoBn from '../assets/fotos/animo-bn.jpg';
import animo from '../assets/fotos/animo.jpg';
import chicasEspalda from '../assets/fotos/chicas-espalda-bn.jpg';
import chicasFrente from '../assets/fotos/chicas-frente-bn.jpg';
import chicasJorge from '../assets/fotos/chicas-jorge-bn.jpg';
import chicasKimono from '../assets/fotos/chicas-kimono-bn.jpg';
import chicasLema from '../assets/fotos/chicas-lema-bn.jpg';
import chicasRotulo from '../assets/fotos/chicas-rotulo-bn.jpg';
import chicasTrio from '../assets/fotos/chicas-trio-bn.jpg';
import contraluz from '../assets/fotos/contraluz-bn.jpg';
import equipoBn from '../assets/fotos/equipo-bn.jpg';
import equipo from '../assets/fotos/equipo.jpg';
import grupo from '../assets/fotos/grupo.jpg';
import guardiaBn from '../assets/fotos/guardia-bn.jpg';
import guardia from '../assets/fotos/guardia.jpg';
import jorge from '../assets/fotos/jorge-bn.jpg';
import kids from '../assets/fotos/kids.jpg';
import mma from '../assets/fotos/mma-bn.jpg';
import open from '../assets/fotos/open-bn.jpg';
import pase from '../assets/fotos/pase-bn.jpg';
import peques from '../assets/fotos/peques.jpg';
import pizarra from '../assets/fotos/pizarra-bn.jpg';
import risas from '../assets/fotos/risas.jpg';
import sala from '../assets/fotos/sala.jpg';
import yogaBailarina from '../assets/fotos/yoga-bailarina.jpg';
import yogaCamello from '../assets/fotos/yoga-camello.jpg';
import yogaDescanso from '../assets/fotos/yoga-descanso.jpg';
import yogaGuerrera from '../assets/fotos/yoga-guerrera.jpg';
import yogaNino from '../assets/fotos/yoga-nino.jpg';
import yogaPerroArriba from '../assets/fotos/yoga-perro-arriba.jpg';
import yogaPierna from '../assets/fotos/yoga-pierna.jpg';
import yogaSaludo from '../assets/fotos/yoga-saludo.jpg';
import yogaSavasana from '../assets/fotos/yoga-savasana.jpg';
import yogaSentada from '../assets/fotos/yoga-sentada.jpg';
import yogaTorsion from '../assets/fotos/yoga-torsion.jpg';
import yogaSecuencia1 from '../assets/fotos/yoga-secuencia-1.jpg';
import yogaSecuencia2 from '../assets/fotos/yoga-secuencia-2.jpg';
import yogaSecuencia3 from '../assets/fotos/yoga-secuencia-3.jpg';
import yogaSecuencia4 from '../assets/fotos/yoga-secuencia-4.jpg';
import yogaSecuencia5 from '../assets/fotos/yoga-secuencia-5.jpg';
import yogaSecuencia6 from '../assets/fotos/yoga-secuencia-6.jpg';

export interface Foto {
  src: ImageMetadata;
  foco: string;
  alt: string;
}
/** Un vídeo en una cabecera: el .mp4 va en public/ y necesita una imagen de portada. */
export interface Video {
  video: string;
  poster: ImageMetadata;
  foco: string;
  alt: string;
}
export type Diapositiva = Foto | Video;

const f = (src: ImageMetadata, foco: string, alt: string): Foto => ({ src, foco, alt });

export const FOTOS = {
  grupo: f(grupo, '50% 42%', 'El grupo de Spanda Dōjō sentado en el tatami, bajo el rótulo de la sala'),
  guardia: f(guardia, '62% 50%', 'Dos personas luchando en el suelo con kimono blanco y negro'),
  animo: f(animo, '60% 22%', 'Jorge anima a su equipo en un torneo'),
  peques: f(peques, '72% 60%', 'Niños sentados en círculo con su profesor en el tatami'),
  agarre: f(agarre, '50% 20%', 'Jorge y un compañero se agarran del kimono, frente a frente'),
  guardiaBn: f(guardiaBn, '66% 45%', 'Guardia cerrada con kimono blanco y negro'),
  animoBn: f(animoBn, '60% 20%', 'Jorge anima a su equipo en un torneo'),
  jorge: f(jorge, '50% 60%', 'Jorge explica una técnica a sus alumnos, sentado en el tatami'),
  contraluz: f(contraluz, '50% 50%', 'Un entreno en el suelo con el equipo alrededor'),
  mma: f(mma, '50% 50%', 'El grupo de MMA bajo el rótulo de Spanda Dōjō'),
  kids: f(kids, '40% 50%', 'Una niña juega en el tatami con su kimono'),
  open: f(open, '60% 60%', 'Dos personas entrenan en el tatami'),
  pase: f(pase, '50% 45%', 'Pase de guardia en el tatami'),
  sala: f(sala, '52% 50%', 'La sala de yoga del dōjō, con el símbolo Om y un mantra en la pared'),
  pizarra: f(pizarra, '72% 30%', 'Jorge entrena una posición en el suelo, junto a la pizarra'),
  risas: f(risas, '55% 20%', 'Dos alumnas riéndose durante un ejercicio'),
  equipo: f(equipo, '50% 60%', 'Tres compañeras de G-Team abrazadas, de espaldas, en un campeonato'),
  equipoBn: f(equipoBn, '50% 50%', 'Tres compañeras de G-Team abrazadas, de espaldas, en un campeonato'),
  chicasFrente: f(chicasFrente, '50% 50%', 'Las chicas de G-Team posan juntas en el tatami con las camisetas del equipo, con una niña pequeña delante'),
  chicasKimono: f(chicasKimono, '50% 50%', 'Las chicas de G-Team en kimono, sonriendo en el tatami, con una niña pequeña delante'),
  chicasRotulo: f(chicasRotulo, '50% 45%', 'Ocho chicas de G-Team en kimono bajo el rótulo de Spanda Dōjō'),
  chicasEspalda: f(chicasEspalda, '50% 50%', 'Las chicas de G-Team de espaldas, abrazadas, enseñando sus camisetas'),
  chicasLema: f(chicasLema, '50% 50%', 'Cuatro chicas de espaldas con la camiseta «Fight like a girl»'),
  chicasTrio: f(chicasTrio, '50% 40%', 'Tres compañeras en kimono, abrazadas y sonriendo'),
  chicasJorge: f(chicasJorge, '50% 40%', 'Jorge, el profesor, con tres alumnas que llevan el cinturón al cuello'),
  yogaSecuencia1: f(yogaSecuencia1, '50% 50%', 'La profesora de yoga en la postura de la cobra'),
  yogaSecuencia2: f(yogaSecuencia2, '50% 50%', 'La profesora de yoga en la postura del perro boca abajo'),
  yogaSecuencia3: f(yogaSecuencia3, '50% 50%', 'La profesora de yoga en la postura del puente'),
  yogaSecuencia4: f(yogaSecuencia4, '50% 50%', 'La profesora de yoga en la postura del arado'),
  yogaSecuencia5: f(yogaSecuencia5, '50% 50%', 'La profesora de yoga en la postura del perro, con una rodilla hacia el pecho'),
  yogaSecuencia6: f(yogaSecuencia6, '50% 50%', 'La profesora de yoga en la postura del cuervo, en equilibrio sobre las manos'),
  yogaSaludo: f(yogaSaludo, '50% 10%', 'La profesora de yoga de pie, estirando los brazos hacia arriba'),
  yogaSavasana: f(yogaSavasana, '50% 55%', 'La profesora de yoga descansa tumbada boca arriba, con los ojos cerrados'),
  yogaSentada: f(yogaSentada, '50% 25%', 'La profesora de yoga sentada con las piernas cruzadas y las manos juntas, detrás de un cuenco tibetano'),
  yogaBailarina: f(yogaBailarina, '50% 50%', 'La profesora de yoga en la postura del bailarín, en equilibrio sobre una pierna'),
  yogaTorsion: f(yogaTorsion, '50% 50%', 'La profesora de yoga en una torsión sentada'),
  yogaPerroArriba: f(yogaPerroArriba, '50% 50%', 'La profesora de yoga en la postura del perro boca arriba'),
  yogaNino: f(yogaNino, '50% 60%', 'La profesora de yoga en la postura del niño'),
  yogaPierna: f(yogaPierna, '50% 50%', 'La profesora de yoga apoyada en las manos, con una pierna estirada hacia arriba'),
  yogaCamello: f(yogaCamello, '50% 50%', 'La profesora de yoga de rodillas, arqueando la espalda en la postura del camello'),
  yogaGuerrera: f(yogaGuerrera, '50% 50%', 'La profesora de yoga en la postura del guerrero III, con las manos juntas'),
  yogaDescanso: f(yogaDescanso, '50% 55%', 'La profesora de yoga tumbada boca arriba sobre la esterilla, junto a un cuenco tibetano'),
};

/** Cabeceras con fotos que cambian. */
export const PASE_INICIO: Diapositiva[] = [FOTOS.grupo, FOTOS.guardia, FOTOS.animo, FOTOS.peques];
export const PASE_JIU_JITSU: Diapositiva[] = [FOTOS.agarre, FOTOS.guardiaBn, FOTOS.animoBn];
export const PASE_YOGA: Diapositiva[] = [
  FOTOS.yogaSecuencia1,
  FOTOS.yogaSecuencia2,
  FOTOS.yogaSecuencia3,
  FOTOS.yogaSecuencia4,
  FOTOS.yogaSecuencia5,
  FOTOS.yogaSecuencia6,
];

/** Collages: las fotos de cada hueco (el grande y los dos pequeños), en orden. */
export type Huecos = [Foto[], Foto[], Foto[]];
export const COLLAGE_CHICAS: Huecos = [
  [FOTOS.chicasFrente, FOTOS.chicasKimono, FOTOS.chicasRotulo],
  [FOTOS.chicasEspalda, FOTOS.chicasLema],
  [FOTOS.chicasTrio, FOTOS.chicasJorge],
];
export const COLLAGE_YOGA: Huecos = [
  [FOTOS.yogaBailarina, FOTOS.yogaTorsion, FOTOS.yogaPerroArriba],
  [FOTOS.yogaNino, FOTOS.yogaPierna],
  [FOTOS.yogaCamello, FOTOS.yogaGuerrera],
];
