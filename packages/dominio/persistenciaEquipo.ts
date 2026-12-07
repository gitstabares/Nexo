import { normalizarIds } from "./normalizarIds.ts";

export function recuperarEquipo(valor: string | null): number[] {
  try {
    const datos: unknown = JSON.parse(valor ?? "[]");
    return normalizarIds(datos).filter(Number.isSafeInteger).slice(0, 4);
  } catch {
    return [];
  }
}
