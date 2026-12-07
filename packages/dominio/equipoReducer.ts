import type { Heroe } from "./tipos";
import { reclutar } from "./reclutar.ts";

export type AccionEquipo =
  | { tipo: "reclutar"; heroe: Heroe }
  | { tipo: "retirar"; id: number };

export function equipoReducer(equipo: Heroe[], accion: AccionEquipo): Heroe[] {
  switch (accion.tipo) {
    case "reclutar":
      return reclutar(equipo, accion.heroe);
    case "retirar":
      return equipo.some(heroe => heroe.id === accion.id)
        ? equipo.filter(heroe => heroe.id !== accion.id)
        : equipo;
    default:
      return equipo;
  }
}
