import { crearEquipo, type EntradaEquipo } from "./servicios";
import { interpretarEquipo, type Equipo } from "./respuestaEquipo";

export type ResultadoGuardado =
  | { ok: true; equipo: Equipo }
  | { ok: false; tipo: "formato" | "red"; error: string }
  | { ok: false; tipo: "http"; status: number; error: string };

export async function guardarEquipo(token: string, datos: EntradaEquipo): Promise<ResultadoGuardado> {
  try {
    const respuesta: unknown = await crearEquipo(token, datos);
    const resultado = interpretarEquipo(respuesta);
    return resultado.ok ? resultado : { ...resultado, tipo: "formato" };
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : String(error);
    if (error instanceof Error && "status" in error && typeof error.status === "number") {
      return { ok: false, tipo: "http", status: error.status, error: mensaje };
    }
    if (error instanceof SyntaxError) return { ok: false, tipo: "formato", error: "Respuesta inválida" };
    return { ok: false, tipo: "red", error: mensaje };
  }
}
