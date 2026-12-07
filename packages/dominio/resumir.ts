import type { Heroe } from "./tipos";
import { puntuarEquipo } from "./puntuacion.ts";

export function resumirEquipo(equipo: Heroe[]) {
  const coste = equipo.reduce((total, heroe) => total + heroe.coste, 0);
  const potencia = puntuarEquipo(equipo);
  const roles = [...new Set(equipo.map(heroe => heroe.rol))];

  return { coste, potencia, roles };
}
