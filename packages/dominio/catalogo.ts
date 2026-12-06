import { z } from "zod";
import type { Heroe } from "./tipos";
import { esObjeto } from "./estado";

const esquemaHeroe = z.object({
  id: z.number(),
  nombre: z.string(),
  rol: z.string(),
  coste: z.number(),
  fuerza: z.number(),
  inteligencia: z.number(),
  velocidad: z.number(),
  arte: z.object({
    retrato: z.string(),
    columna: z.number(),
    fila: z.number(),
    columnas: z.number(),
    filas: z.number(),
  }).optional(),
});

const esquemaCatalogo = z.object({ heroes: z.array(esquemaHeroe) });

export function validarCatalogo(valor: unknown): Heroe[] {
  if (!esObjeto(valor)) throw new Error("Catálogo inválido: se esperaba un objeto");
  const resultado = esquemaCatalogo.safeParse(valor);
  if (!resultado.success) {
    const detalle = resultado.error.issues.map(issue => issue.path.join(".") + ": " + issue.message).join("; ");
    throw new Error("Catálogo inválido: " + detalle);
  }
  return resultado.data.heroes;
}
