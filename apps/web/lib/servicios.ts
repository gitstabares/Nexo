export type EntradaEquipo = { nombre: string; integrantes: number[] };

const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
const base = () => (typeof process !== "undefined" ? process.env.NEXT_PUBLIC_NEXO_API ?? API : API).replace(/\/+$/, "");

async function solicitar(ruta: string, opciones: RequestInit) {
  const respuesta = await fetch(base() + ruta, opciones);
  if (!respuesta.ok) {
    throw Object.assign(new Error(`Error HTTP ${respuesta.status}`), { status: respuesta.status });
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
