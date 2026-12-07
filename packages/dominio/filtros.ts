export function serializarFiltros(nombre: string, rol: string): string {
  return new URLSearchParams({ nombre, rol }).toString();
}

export function leerFiltros(consulta: string) {
  const params = new URLSearchParams(consulta);
  return {
    nombre: (params.get("nombre") ?? params.get("q") ?? "").slice(0, 120),
    rol: (params.get("rol") ?? "").slice(0, 120),
  };
}

export function validarFormularioFiltros(datos: FormData) {
  const nombre = datos.get("nombre");
  const rol = datos.get("rol");
  if (typeof nombre !== "string" || typeof rol !== "string" ||
      datos.getAll("nombre").length !== 1 || datos.getAll("rol").length !== 1 ||
      nombre.length > 120 || rol.length > 120) {
    throw new Error("Filtros inválidos: se requieren dos textos de hasta 120 caracteres.");
  }
  return { nombre, rol };
}
