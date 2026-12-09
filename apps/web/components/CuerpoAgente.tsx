import type { Heroe } from "../../../packages/dominio/tipos";
import { arteAgente, recursos } from "../lib/referencia";
import styles from "./CuerpoAgente.module.css";

export function CuerpoAgente({ heroe, retrato = false }: { heroe: Heroe; retrato?: boolean }) {
  const ficha = arteAgente(heroe.nombre);
  const arte = heroe.arte;
  const col = retrato ? arte?.columna ?? ficha?.[0] : ficha?.[0];
  const fila = retrato ? arte?.fila ?? ficha?.[1] : ficha?.[1];
  const cols = retrato ? arte?.columnas ?? 6 : 6;
  const filas = retrato ? arte?.filas ?? 3 : 3;
  if (col === undefined || fila === undefined || cols < 1 || filas < 1) return <div className={styles.ausente}>{heroe.nombre}</div>;
  return <div role="img" aria-label={heroe.nombre + (retrato ? ", retrato" : ", cuerpo completo")} className={retrato ? styles.retrato : styles.cuerpo} style={{
    backgroundImage: `url("${recursos}/${retrato ? "agentes.png" : "cuerpos-completos.png"}")`,
    backgroundSize: `${cols * 100}% ${filas * 100}%`,
    backgroundPosition: `${cols === 1 ? 0 : col * 100 / (cols - 1)}% ${filas === 1 ? 0 : fila * 100 / (filas - 1)}%`,
  }} />;
}
