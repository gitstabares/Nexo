"use client";

import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { leerFiltros, serializarFiltros } from "../../../packages/dominio/filtros";
import { EnlaceHeroe } from "./EnlaceHeroe";

export function CatalogoCliente({ heroes, inicial }: {
  heroes: Heroe[];
  inicial: { nombre: string; rol: string };
}) {
  const [filtros, setFiltros] = useState(inicial);
  const roles = [...new Set(heroes.map(heroe => heroe.rol))];
  const visibles = filtrarHeroes(heroes, filtros.nombre).filter(heroe => !filtros.rol || heroe.rol === filtros.rol);
  useEffect(() => {
    const leer = () => setFiltros(leerFiltros(window.location.search));
    window.addEventListener("popstate", leer);
    return () => window.removeEventListener("popstate", leer);
  }, []);
  function cambiar(nombre: string, rol: string) {
    const url = new URL(window.location.href);
    new URLSearchParams(serializarFiltros(nombre, rol)).forEach((valor, clave) => url.searchParams.set(clave, valor));
    url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
    setFiltros({ nombre, rol });
  }
  return (
    <section aria-label="Héroes del catálogo">
      <label>Buscar héroe por nombre <input type="search" maxLength={120} value={filtros.nombre} onChange={e => cambiar(e.currentTarget.value, filtros.rol)} /></label>
      <label>Rol <select value={filtros.rol} onChange={e => cambiar(filtros.nombre, e.currentTarget.value)}>
        <option value="">Todos los roles</option>
        {filtros.rol && !roles.includes(filtros.rol) && <option value={filtros.rol}>{filtros.rol} (no disponible)</option>}
        {roles.map(rol => <option key={rol} value={rol}>{rol}</option>)}
      </select></label>
      <button type="button" onClick={() => cambiar("", "")}>Limpiar filtros</button>
      <p role="status">{visibles.length} de {heroes.length} héroes</p>
      {visibles.length === 0 ? <p>Sin héroes</p> : <ul>{visibles.map(heroe => <li key={heroe.id}><EnlaceHeroe heroe={heroe} /> · {heroe.rol} · {heroe.coste} créditos</li>)}</ul>}
    </section>
  );
}
