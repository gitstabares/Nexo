"use client";

import type { Heroe } from "../../../packages/dominio/tipos";
import { EnlaceHeroe } from "./EnlaceHeroe";
import { RetratoHeroe } from "./RetratoHeroe";
import { useEquipo } from "../context/equipo";
import styles from "./TarjetaHeroe.module.css";

type Props = {
  heroe: Heroe;
  seleccionada?: boolean;
};

export function TarjetaHeroe({ heroe, seleccionada: marcada }: Props) {
  const { ids, despachar } = useEquipo();
  const seleccionada = marcada ?? ids.includes(heroe.id);
  return (
    <article className={`${styles.tarjeta} ${seleccionada ? styles.seleccionada : ""}`}>
      <RetratoHeroe heroe={heroe} />
      <div className={styles.cuerpo}>
        <p className={styles.rol}>{heroe.rol}</p>
        <h3 className={styles.nombre}><EnlaceHeroe heroe={heroe} /></h3>
        <p>{heroe.coste} créditos</p>
        <dl className={styles.estadisticas}>
          {Object.entries({ Fuerza: heroe.fuerza, Inteligencia: heroe.inteligencia, Velocidad: heroe.velocidad }).map(([nombre, valor]) => (
            <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>
          ))}
        </dl>
        <button type="button" className="boton-primario" aria-pressed={seleccionada}
          disabled={!seleccionada && ids.length >= 4}
          onClick={() => despachar({ tipo: seleccionada ? "retirar" : "añadir", id: heroe.id })}>
          {seleccionada ? "Retirar" : "Reclutar"} {heroe.nombre}
        </button>
      </div>
    </article>
  );
}
