"use server";
import { cachePagina } from "../../lib/catalogoPublico";
import { revalidatePath } from "next/cache";

export async function actualizarCatalogo(pagina: number) {
  if (!Number.isSafeInteger(pagina) || pagina < 1) throw new Error("Página inválida");
  cachePagina(pagina).invalidar();
  await cachePagina(pagina).obtener();
  revalidatePath("/catalogo");
}
