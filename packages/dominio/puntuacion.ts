import type { Heroe } from "./tipos";

export function puntuarEquipo(equipo: Heroe[]): number {
  return Math.round(equipo.reduce((total, heroe) =>
    total + heroe.fuerza + heroe.inteligencia + heroe.velocidad, 0) / 3);
}
