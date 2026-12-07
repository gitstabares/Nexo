import { crearCacheCatalogo } from "./cacheCatalogo";
import { obtenerHeroes } from "./servicios";
import { interpretarPagina, type PaginaHeroes } from "./paginaHeroes";

// Solo datos públicos. Caché por página y por instancia del servidor.
const paginas = new Map<number, ReturnType<typeof crearCacheCatalogo<PaginaHeroes>>>();

export function cachePagina(pagina: number) {
  let cache = paginas.get(pagina);
  if (!cache) {
    cache = crearCacheCatalogo(async () => {
      const inicio = performance.now();
      try { return interpretarPagina(await obtenerHeroes(pagina)); }
      finally { console.info("[catalogo público] página", pagina, "ms", (performance.now() - inicio).toFixed(2)); }
    });
    // Límite de memoria; eliminar una entrada no cancela sus lectores.
    if (paginas.size >= 32) {
      const primera = paginas.keys().next();
      if (!primera.done) paginas.delete(primera.value);
    }
    paginas.set(pagina, cache);
  }
  return cache;
}
