"use client";
import { useState } from "react";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { PanelEquipo } from "./PanelEquipo";
import { TarjetaHeroe } from "./TarjetaHeroe";
import styles from "./PlanificadorCliente.module.css";

export function PlanificadorCliente({ mision, heroes }: { mision: Mision; heroes: Heroe[] }) {
  const [nombre, setNombre] = useState("");
  const [rol, setRol] = useState("");
  const visibles = filtrarHeroes(heroes, nombre).filter(h => !rol || h.rol === rol);
  return <div className={styles.columnas}>
    <section aria-label="Planificador de equipo">
      <p className="kicker">Arsenal de héroes</p><h2>Recluta tu escuadrón</h2>
      <div className={styles.filtros}>
        <label>Buscar héroe <input type="search" value={nombre} onChange={e => setNombre(e.currentTarget.value)} /></label>
        <label>Rol <select value={rol} onChange={e => setRol(e.currentTarget.value)}><option value="">Todos</option>{[...new Set(heroes.map(h => h.rol))].map(r => <option key={r}>{r}</option>)}</select></label>
        <button type="button" onClick={() => {setNombre(""); setRol("");}}>Limpiar filtros</button>
      </div>
      <p role="status">{visibles.length} de {heroes.length} héroes</p>
      {visibles.length === 0 ? <p>Sin héroes</p> : <div className={styles.catalogo}>{visibles.map(heroe => <TarjetaHeroe key={heroe.id} heroe={heroe} />)}</div>}
    </section>
    <PanelEquipo misionId={mision.id} heroes={heroes} mision={mision} />
  </div>;
}
