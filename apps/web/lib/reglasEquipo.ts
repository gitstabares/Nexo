import type { Heroe, Mision } from "../../../packages/dominio/tipos";

export function validarReglasEquipo(ids: number[], heroes: Heroe[], mision: Pick<Mision, "presupuesto" | "rolesRequeridos">): string[] {
  const seleccion = ids.map(id => heroes.find(heroe => heroe.id === id));
  if (seleccion.some(heroe => !heroe)) return ["Hay integrantes que no aparecen en el catálogo."];
  const equipo = seleccion.filter((heroe): heroe is Heroe => heroe !== undefined);
  const errores: string[] = [];
  if (equipo.reduce((total, heroe) => total + heroe.coste, 0) > mision.presupuesto) errores.push("El equipo supera el presupuesto de la misión.");
  const faltantes = mision.rolesRequeridos.filter(rol => !equipo.some(heroe => heroe.rol === rol));
  if (faltantes.length) errores.push("Faltan roles: " + faltantes.join(", "));
  return errores;
}
