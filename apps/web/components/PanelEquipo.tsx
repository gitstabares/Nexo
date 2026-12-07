"use client";

import { useEquipo } from "../context/equipo";
import { Pendiente } from "./Pendiente";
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
  return (
    <aside className="panel-equipo" aria-label="Tu equipo">
      <p className="kicker">Misión {misionId} · {ids.length} de 4 héroes</p>
      {mision && <p>Presupuesto: {mision.presupuesto} · Roles: {mision.rolesRequeridos.join(", ")}</p>}
      <FormularioEquipo heroes={heroes} mision={mision} />
      <Pendiente pasos={[18, 21, 22]} titulo="Asignar y validar respuesta">
        Valida la respuesta con interpretarEquipo
        (paso 21) y asigna el equipo a la misión con asignarEquipo por GraphQL (paso 22) o con
        crearAsignacion. Muestra los errores de la API (400, 401, 409) junto al botón.
      </Pendiente>
    </aside>
  );
}
