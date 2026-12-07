import { equipoReducer } from "./equipoReducer.ts";

export function recuperarEquipo(valor: string | null): number[] {
  try {
    const datos: unknown = JSON.parse(valor ?? "[]");
    if (!Array.isArray(datos)) return [];
    return datos.reduce<number[]>((equipo, id) =>
      typeof id === "number" && Number.isSafeInteger(id)
        ? equipoReducer(equipo, { tipo: "añadir", id })
        : equipo, []);
  } catch {
    return [];
  }
}
