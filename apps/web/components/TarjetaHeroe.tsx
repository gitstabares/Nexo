"use client";
import type { Heroe } from "../../../packages/dominio/tipos";
import { EnlaceHeroe, rutaHeroe } from "./EnlaceHeroe";
import { CuerpoAgente } from "./CuerpoAgente";
import { useEquipo } from "../context/equipo";
import { arteAgente } from "../lib/referencia";
import styles from "./TarjetaHeroe.module.css";

export function TarjetaHeroe({ heroe }: { heroe: Heroe }) {
  const { ids, despachar } = useEquipo();
  const seleccionada = ids.includes(heroe.id);
  return <article className={`${styles.tarjeta} ${seleccionada ? styles.seleccionada : ""}`}>
    <a className={styles.visual} href={rutaHeroe(heroe.id)} aria-label={`Ver expediente de ${heroe.nombre}`}>
      <CuerpoAgente heroe={heroe} /><span className={styles.badge}>{heroe.rol}</span><span className={styles.expediente}>Ver expediente ↗</span>
    </a>
    <div className={styles.cuerpo}>
      <div className={styles.identidad}><div><small className={styles.rol}>{arteAgente(heroe.nombre)?.[2] ?? heroe.rol}</small><h3 className={styles.nombre}><EnlaceHeroe heroe={heroe} /></h3></div><span className={styles.precio}><b>{heroe.coste}</b> créditos</span></div>
      <div className={styles.medidas}>{Object.entries({Fuerza:heroe.fuerza,Intelecto:heroe.inteligencia,Velocidad:heroe.velocidad}).map(([nombre,valor])=><div key={nombre}><span>{nombre}<b>{valor}</b></span><meter min={0} max={100} value={valor} aria-label={nombre+" de "+heroe.nombre} /></div>)}</div>
      <button type="button" className="boton-primario" aria-label={(seleccionada ? "Retirar " : "Reclutar ")+heroe.nombre} aria-pressed={seleccionada} disabled={!seleccionada && ids.length >= 4} onClick={()=>despachar({tipo:seleccionada?"retirar":"añadir",id:heroe.id})}>{seleccionada?"− Retirar agente":"+ Reclutar agente"}</button>
    </div>
  </article>;
}
