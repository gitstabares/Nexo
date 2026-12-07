import type { Heroe } from "./tipos";

export type Media = (fuerza: number, inteligencia: number, velocidad: number) => number;

export const mediaJS: Media = (fuerza, inteligencia, velocidad) =>
  (fuerza + inteligencia + velocidad) / 3;

export function puntuarEquipo(equipo: Heroe[], media: Media = mediaJS): number {
  return Math.round(equipo.reduce((total, heroe) =>
    total + media(heroe.fuerza, heroe.inteligencia, heroe.velocidad), 0));
}
