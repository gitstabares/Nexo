export async function comprobarPublicacion(frontend: string, api: string): Promise<{lista:boolean; frontend:number|null; api:number|null}> {
  async function consultar(url: string): Promise<number | null> {
    try {
      const respuesta = await fetch(url, { method: "GET" });
      return respuesta.status;
    } catch {
      return null;
    }
  }
  const [estadoFrontend, estadoApi] = await Promise.all([
    consultar(frontend.replace(/\/+$/, "") + "/catalogo"),
    consultar(api.replace(/\/+$/, "") + "/salud"),
  ]);
  return { lista: estadoFrontend === 200 && estadoApi === 200, frontend: estadoFrontend, api: estadoApi };
}
