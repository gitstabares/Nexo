export type Credenciales = { usuario: string; clave: string };
export type Usuario = { id: number; usuario: string; rol: "operador" | "coordinador" };
export type Sesion = { token: string; expiraEn: string; usuario: Usuario };

const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

async function solicitar(ruta: string, method: string, datos?: Credenciales, token?: string) {
  const base = (typeof process !== "undefined" ? process.env.NEXT_PUBLIC_NEXO_API ?? API : API).replace(/\/+$/, "");
  const headers: Record<string, string> = {};
  const opciones: RequestInit = { method, headers, cache: "no-store" };
  if (datos !== undefined) {
    headers["Content-Type"] = "application/json";
    opciones.body = JSON.stringify(datos);
  }
  if (token !== undefined) headers.Authorization = `Bearer ${token}`;
  const respuesta = await fetch(base + ruta, opciones);
  if (!respuesta.ok) {
    let mensaje = `Error HTTP ${respuesta.status}`;
    try {
      const cuerpo = await respuesta.json();
      if (typeof cuerpo?.error?.mensaje === "string") mensaje = cuerpo.error.mensaje;
      else if (typeof cuerpo?.mensaje === "string") mensaje = cuerpo.mensaje;
    } catch {
      // Conserva el mensaje HTTP si no hay JSON válido.
    }
    throw Object.assign(new Error(mensaje), { status: respuesta.status, mensaje });
  }
  if (respuesta.status === 204) return undefined;
  return respuesta.json();
}

export async function registrarUsuario(datos: Credenciales): Promise<Sesion> {
  return solicitar("/auth/registro", "POST", datos);
}

export async function iniciarSesion(datos: Credenciales): Promise<Sesion> {
  return solicitar("/auth/login", "POST", datos);
}

export async function obtenerUsuarioActual(token: string): Promise<Usuario> {
  return solicitar("/auth/me", "GET", undefined, token);
}

export async function cerrarSesion(token: string): Promise<void> {
  await solicitar("/auth/logout", "POST", undefined, token);
}
