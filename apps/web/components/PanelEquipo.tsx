"use client";

import styles from "./PanelEquipo.module.css";
import { useEquipo } from "../context/equipo";
import { useState } from "react";
import { AsignarEquipo } from "./AsignarEquipo";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { FormularioEquipo } from "./FormularioEquipo";

type Props = {
  misionId: number;
  heroes: Heroe[];
  mision?: Mision;
};

// Panel lateral de la formación: el equipo actual, sus cifras y el botón para guardar.
export function PanelEquipo({ misionId, heroes, mision }: Props) {
  const { ids, despachar } = useEquipo();
  const equipo = heroes.filter(heroe => ids.includes(heroe.id));
  const resumen = resumirEquipo(equipo);
  const [revision, setRevision] = useState(0);
  return (
    <aside className={styles.panel} aria-label="Tu equipo">
      <p className="kicker">Misión {misionId} · {ids.length} de 4 héroes</p>
      <h2>Tu escuadrón</h2>
      <ul className={styles.integrantes}>{ids.map(id => <li key={id}>{heroes.find(h => h.id === id)?.nombre ?? `Héroe #${id}`} <button type="button" onClick={() => despachar({ tipo: "retirar", id })}>Retirar</button></li>)}</ul>
      {ids.length === 0 && <p>Selecciona héroes para iniciar la formación.</p>}
      <dl className={styles.cifras}><div><dt>Coste</dt><dd>{resumen.coste} créditos</dd></div><div><dt>Potencia</dt><dd>{resumen.potencia}{mision ? ` / ${mision.objetivo}` : ""}</dd></div></dl>
      {mision && <><p role="status" className={resumen.coste > mision.presupuesto ? styles.peligro : undefined}>Saldo: {mision.presupuesto - resumen.coste} créditos</p><h3>Roles requeridos</h3><ul>{mision.rolesRequeridos.map(rol => <li key={rol}>{resumen.roles.includes(rol) ? "✓" : "Pendiente:"} {rol}</li>)}</ul></>}
      <FormularioEquipo heroes={heroes} mision={mision} onGuardado={() => setRevision(n => n + 1)} />
      <AsignarEquipo misionId={misionId} revision={revision} />
    </aside>
  );
}
