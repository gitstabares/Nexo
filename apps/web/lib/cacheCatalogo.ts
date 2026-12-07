export function crearCacheCatalogo<T>(cargar: () => Promise<T>): { obtener: () => Promise<T>; invalidar: () => void } {
  let pendiente: Promise<T> | undefined;

  function obtener(): Promise<T> {
    if (pendiente) return pendiente;
    const peticion = Promise.resolve().then(cargar).catch(error => {
      if (pendiente === peticion) pendiente = undefined;
      throw error;
    });
    pendiente = peticion;
    return peticion;
  }

  function invalidar(): void {
    pendiente = undefined;
  }

  return { obtener, invalidar };
}
