import Image from "next/image";
import styles from "./AtlasImagen.module.css";

type Props = {
  src: string;
  alt: string;
  columna: number;
  fila: number;
  columnas: number;
  filas: number;
  tipo: "retrato" | "cuerpo" | "escenario";
};

// El recorte usa únicamente dimensiones y coordenadas; la URL pertenece a src.
export function AtlasImagen({ src, alt, columna, fila, columnas, filas, tipo }: Props) {
  if (![columna, fila, columnas, filas].every(Number.isInteger) ||
      columnas < 1 || filas < 1 || columna < 0 || fila < 0 ||
      columna >= columnas || fila >= filas) return null;

  return (
    <div className={`${styles.marco} ${styles[tipo]}`}>
      <div className={styles.atlas} style={{
        width: `${columnas * 100}%`,
        height: `${filas * 100}%`,
        left: `${-columna * 100}%`,
        top: `${-fila * 100}%`,
      }}>
        <Image src={src} alt={alt} fill unoptimized loading="lazy" className={styles.imagen} />
      </div>
    </div>
  );
}
