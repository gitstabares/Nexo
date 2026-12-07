export async function cargarCatalogoServidor(api: string): Promise<unknown> {
  const response = await fetch(api.replace(/\/+$/, "") + "/catalogo", {
    cache: "no-store",
  });
  if (!response.ok) {
    throw Object.assign(new Error(`Error HTTP ${response.status}`), { status: response.status });
  }
  return response.json();
}
