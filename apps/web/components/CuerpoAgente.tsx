import type { Heroe } from "../../../packages/dominio/tipos";
import { arteAgente, recursos } from "../lib/referencia";
import { AtlasImagen } from "./AtlasImagen";

export function CuerpoAgente({ heroe, retrato = false }: { heroe: Heroe; retrato?: boolean }) {
  const ficha = arteAgente(heroe.nombre);
  const arte = heroe.arte;
  const columna = retrato ? arte?.columna ?? ficha?.[0] : ficha?.[0];
  const fila = retrato ? arte?.fila ?? ficha?.[1] : ficha?.[1];
  if (columna === undefined || fila === undefined) return <span>{heroe.nombre}</span>;
  return <AtlasImagen src={recursos + (retrato ? "/agentes.png" : "/cuerpos-completos.png")}
    alt={heroe.nombre + (retrato ? ", retrato" : ", cuerpo completo")}
    columna={columna} fila={fila} columnas={retrato ? arte?.columnas ?? 6 : 6}
    filas={retrato ? arte?.filas ?? 3 : 3} tipo={retrato ? "retrato" : "cuerpo"} />;
}
