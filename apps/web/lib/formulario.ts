import { z } from "zod";

export const equipoSchema = z.object({
  nombre: z.string().trim().min(3, "El nombre debe tener al menos 3 caracteres").max(60, "El nombre debe tener máximo 60 caracteres"),
  integrantes: z.array(z.number().int("El ID debe ser entero").positive("El ID debe ser positivo"))
    .min(2, "Selecciona al menos 2 héroes")
    .max(4, "Selecciona máximo 4 héroes")
    .refine(ids => new Set(ids).size === ids.length, { message: "No se permiten héroes repetidos" }),
});

export function leerFormulario(form: FormData) {
  const datos = {
    nombre: form.get("nombre"),
    integrantes: form.getAll("integrantes").map(valor =>
      typeof valor === "string" && valor.trim() !== "" ? Number(valor) : NaN
    ),
  };
  return equipoSchema.safeParse(datos);
}
