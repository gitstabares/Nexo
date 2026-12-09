"use client";

import styles from "./PanelEquipo.module.css";
import { useEquipo } from "../context/equipo";
import { useState } from "react";
import { AsignarEquipo } from "./AsignarEquipo";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { FormularioEquipo } from "./FormularioEquipo";

type Props = {
  misionId: number;
  heroes: Heroe[];
  mision?: Mision;
};

// Panel lateral de la formación: el equipo actual, sus cifras y el botón para guardar.
export function PanelEquipo({ misionId, heroes, mision }: Props) {
  const { ids } = useEquipo();
  const [revision, setRevision] = useState(0);
  return (
    <aside className={styles.panel} aria-label="Tu equipo">
      <p className="kicker">Misión {misionId} · {ids.length} de 4 héroes</p>
      {mision && <p>Presupuesto: {mision.presupuesto} · Roles: {mision.rolesRequeridos.join(", ")}</p>}
      <FormularioEquipo heroes={heroes} mision={mision} onGuardado={() => setRevision(n => n + 1)} />
      <AsignarEquipo misionId={misionId} revision={revision} />
    </aside>
  );
}
