"use client";
import { useState } from "react";
import Link from "next/link";
import type { Mision } from "../../../packages/dominio/tipos";
import styles from "./MisionesCampana.module.css";

export function MisionesCampana({ misiones }: { misiones: Mision[] }) {
  const [id, setId] = useState(misiones[0]?.id);
  const actual = misiones.find(mision => mision.id === id) ?? misiones[0];
  if (!actual) return <p role="status">No hay misiones disponibles.</p>;
  return <div className={styles.columnas}>
    <div className={styles.lista} aria-label="Misiones disponibles">
      {misiones.map(mision => <button key={mision.id} type="button" aria-pressed={actual.id === mision.id} className={styles.mision} onClick={() => setId(mision.id)}>
        <span className="kicker">Operación {mision.id}</span>
        <strong>{mision.nombre}</strong>
        <span>{mision.presupuesto} créditos · Objetivo {mision.objetivo}</span>
      </button>)}
    </div>
    <aside className={styles.briefing} aria-label="Briefing de la misión">
      <p className="kicker">Briefing de la misión</p>
      <h3>{actual.nombre}</h3>
      <dl className={styles.cifras}><div><dt>Presupuesto</dt><dd>{actual.presupuesto} créditos</dd></div><div><dt>Objetivo de potencia</dt><dd>{actual.objetivo}</dd></div></dl>
      <h4>Roles requeridos</h4>
      {actual.rolesRequeridos.length ? <ul>{actual.rolesRequeridos.map(rol => <li key={rol}>{rol}</li>)}</ul> : <p>Sin roles específicos.</p>}
      <Link className="boton-primario" href={`/formacion/${actual.id}`}>Formar escuadrón</Link>
    </aside>
  </div>;
}
