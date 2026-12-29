/**
 * Fotos de la web: imagen, encuadre (object-position) y texto alternativo.
 * Para cambiar o reordenar las que pasan en una cabecera, edita estas listas.
 * Adultos en blanco y negro y niños en color (salvo en la portada).
 */
import type { ImageMetadata } from 'astro';
import agarre from '../assets/fotos/agarre-bn.jpg';
import animoBn from '../assets/fotos/animo-bn.jpg';
import animo from '../assets/fotos/animo.jpg';
import chicas from '../assets/fotos/chicas-bn.jpg';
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
  chicas: f(chicas, '50% 58%', 'Ocho chicas de G-Team en kimono, abrazadas y sonriendo en el tatami de Spanda Dōjō'),
  risas: f(risas, '55% 20%', 'Dos alumnas riéndose durante un ejercicio'),
  equipo: f(equipo, '50% 60%', 'Tres compañeras de G-Team abrazadas, de espaldas, en un campeonato'),
  equipoBn: f(equipoBn, '50% 50%', 'Tres compañeras de G-Team abrazadas, de espaldas, en un campeonato'),
};

/** Cabeceras con fotos que cambian. */
export const PASE_INICIO: Diapositiva[] = [FOTOS.grupo, FOTOS.guardia, FOTOS.animo, FOTOS.peques];
export const PASE_JIU_JITSU: Diapositiva[] = [FOTOS.agarre, FOTOS.guardiaBn, FOTOS.animoBn];
