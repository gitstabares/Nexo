import { validarCatalogo } from "../../../packages/dominio/catalogo";
import type { Heroe } from "../../../packages/dominio/tipos";

export type PaginaHeroes = { count: number; next: string | null; previous: string | null; results: Heroe[] };

export function interpretarPagina(datos: unknown): PaginaHeroes {
  if (typeof datos !== "object" || datos === null || !("count" in datos) || !("next" in datos) || !("previous" in datos) || !("results" in datos) ||
      typeof datos.count !== "number" || !Number.isSafeInteger(datos.count) || datos.count < 0 ||
      (datos.next !== null && typeof datos.next !== "string") || (datos.previous !== null && typeof datos.previous !== "string")) {
    throw new Error("Página de héroes inválida");
  }
  return { count: datos.count, next: datos.next, previous: datos.previous, results: validarCatalogo({ heroes: datos.results }) };
}
