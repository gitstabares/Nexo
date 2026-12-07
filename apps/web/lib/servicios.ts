export type EntradaEquipo = { nombre: string; integrantes: number[] };

const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
const base = () => (typeof process !== "undefined" ? process.env.NEXT_PUBLIC_NEXO_API ?? API : API).replace(/\/+$/, "");

async function solicitar(ruta: string, opciones: RequestInit) {
  const respuesta = await fetch(base() + ruta, opciones);
  if (!respuesta.ok) {
    let mensaje = `Error HTTP ${respuesta.status}`;
    try {
      const datos = await respuesta.json();
      if (typeof datos?.error?.mensaje === "string") {
        mensaje = datos.error.mensaje;
      } else if (typeof datos?.mensaje === "string") {
        mensaje = datos.mensaje;
      }
    } catch {
      // Si el cuerpo no contiene JSON válido, conserva el mensaje HTTP.
    }
    throw Object.assign(new Error(mensaje), { status: respuesta.status, mensaje });
  }
  return respuesta.json();
}

export async function obtenerHeroes(pagina: number) {
  return solicitar(`/heroes?pagina=${pagina}`, { method: "GET", cache: "no-store" });
}

export async function obtenerHeroe(id: number) {
  return solicitar(`/heroes/${id}`, { method: "GET", cache: "no-store" });
}

export async function crearEquipo(token: string, datos: EntradaEquipo) {
  return solicitar("/equipos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(datos),
  });
}
