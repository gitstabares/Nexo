const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

async function solicitarGraphQL(query: string, variables: Record<string, unknown>, token?: string) {
  const base = (typeof process !== "undefined" ? process.env.NEXT_PUBLIC_NEXO_API ?? API : API).replace(/\/+$/, "");
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token !== undefined) headers.Authorization = `Bearer ${token}`;
  const respuesta = await fetch(`${base}/graphql`, {
    method: "POST", headers, cache: "no-store", body: JSON.stringify({ query, variables }),
  });
  if (!respuesta.ok) {
    let mensaje = `Error HTTP ${respuesta.status}`;
    try {
      const cuerpo = await respuesta.json();
      if (typeof cuerpo?.error?.mensaje === "string") mensaje = cuerpo.error.mensaje;
      else if (typeof cuerpo?.errors?.[0]?.message === "string") mensaje = cuerpo.errors[0].message;
      else if (typeof cuerpo?.mensaje === "string") mensaje = cuerpo.mensaje;
    } catch {
      // Conserva el mensaje HTTP predeterminado.
    }
    throw Object.assign(new Error(mensaje), { status: respuesta.status, mensaje });
  }
  const resultado = await respuesta.json();
  if (Array.isArray(resultado.errors) && resultado.errors.length > 0) {
    throw new Error(resultado.errors.map((error: { message: string }) => error.message).join("; "));
  }
  if (!resultado.data) throw new Error("Respuesta GraphQL inválida");
  return resultado.data;
}

export async function consultarMision(id: number) {
  const query = `
    query Mision($id: Int!) {
      mision(id: $id) {
        nombre
        lugar { nombre }
        heroes { id nombre rol }
      }
    }
  `;
  const data = await solicitarGraphQL(query, { id });
  return data.mision;
}

export async function asignarEquipo(token: string, input: { equipoId: number; misionId: number }) {
  const query = `
    mutation AsignarEquipo($input: AsignarInput!) {
      asignarEquipo(input: $input) {
        id
        equipoId
        misionId
      }
    }
  `;
  const data = await solicitarGraphQL(query, { input }, token);
  return data.asignarEquipo;
}
