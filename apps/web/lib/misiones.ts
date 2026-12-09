import { z } from "zod";

export const esquemaMision = z.object({
  id: z.number().int().positive(),
  nombre: z.string(),
  presupuesto: z.number().nonnegative(),
  objetivo: z.number().nonnegative(),
  rolesRequeridos: z.array(z.string()),
});

export function leerMisiones(datos: unknown) {
  return z.object({ misiones: z.array(esquemaMision) }).parse(datos).misiones;
}

