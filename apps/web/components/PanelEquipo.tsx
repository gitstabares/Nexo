"use client";
import { useState } from "react";
import { useEquipo } from "../context/equipo";
import { AsignarEquipo } from "./AsignarEquipo";
import { FormularioEquipo } from "./FormularioEquipo";
import { CuerpoAgente } from "./CuerpoAgente";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { fichaMision } from "../lib/referencia";
import styles from "./PanelEquipo.module.css";

export function PanelEquipo({misionId,heroes,mision}:{misionId:number;heroes:Heroe[];mision?:Mision}) {
  const {ids,despachar}=useEquipo();
  const [revision,setRevision]=useState(0);
  const equipo=ids.map(id=>heroes.find(h=>h.id===id));
  const resumen=resumirEquipo(equipo.filter((h):h is Heroe=>h!==undefined));
  const ficha=mision?fichaMision(mision.nombre):undefined;
  const saldo=(mision?.presupuesto??0)-resumen.coste;
  const faltan=Math.max(0,(mision?.objetivo??0)-resumen.potencia);
  const requisitos:[boolean,string][]=[[ids.length>=2&&equipo.every(Boolean),ids.length+" de 4 plazas · mínimo 2"],[saldo>=0,saldo>=0?saldo+" créditos disponibles":"Presupuesto excedido por "+(-saldo)],[faltan===0,faltan?"Faltan "+faltan+" puntos de potencia":"Objetivo de potencia alcanzado"],...(mision?.rolesRequeridos??[]).map(r=>[resumen.roles.includes(r),r] as [boolean,string])];
  const listo=!!mision&&requisitos.every(([ok])=>ok);
  return <aside id="equipo" className={styles.panel} aria-label="Planificador de misión">
    <p className="kicker">PLANIFICADOR DE MISIÓN</p><p role="status">{listo?"Listo para guardar":"En preparación"}</p>
    <h2>{mision?.nombre??"Misión "+misionId}</h2><p>{ficha?.[1]}</p>
    <details><summary>Ver requisitos de esta misión ↗</summary><p>2–4 héroes · Máx. {mision?.presupuesto} cr. · Mín. {mision?.objetivo} pts</p><p>Roles: {mision?.rolesRequeridos.join(" + ")}</p><p>Riesgo: {ficha?.[0]??"No indicado"}</p></details>
    <div className={styles.cabecera}><h3>Tu formación</h3><span>{ids.length}/4</span><button type="button" disabled={!ids.length} onClick={()=>despachar({tipo:"vaciar"})}>Vaciar</button></div>
    <ul className={styles.integrantes}>{Array.from({length:4},(_,i)=>{const heroe=equipo[i];return <li key={i}>{heroe?<><CuerpoAgente heroe={heroe} retrato/><span>{heroe.nombre}</span><button type="button" aria-label={"Retirar "+heroe.nombre} onClick={()=>despachar({tipo:"retirar",id:heroe.id})}>×</button></>:ids[i]!==undefined?<button type="button" onClick={()=>despachar({tipo:"retirar",id:ids[i]})}>Retirar agente no disponible #{ids[i]}</button>:<a href="#heroes">+ Recluta un agente</a>}</li>})}</ul>
    {mision&&<><div className={saldo<0?styles.peligro:undefined}>Presupuesto <strong>{resumen.coste} / {mision.presupuesto} cr.</strong><progress value={Math.min(resumen.coste,mision.presupuesto)} max={Math.max(1,mision.presupuesto)} aria-label="Presupuesto utilizado"/></div><div>Potencia del equipo <strong>{resumen.potencia} / {mision.objetivo}</strong><progress value={Math.min(resumen.potencia,mision.objetivo)} max={Math.max(1,mision.objetivo)} aria-label="Potencia requerida alcanzada"/></div><ul className={styles.requisitos} aria-label="Requisitos de la misión">{requisitos.map(([ok,texto])=><li key={texto}>{ok?"✓":"○"} {texto}</li>)}</ul></>}
    <div className="superficie"><p className="kicker">PREPARANDO EL DESPLIEGUE</p><p>{listo?"Equipo preparado. Puedes guardar y asignar tu formación.":"Completa los requisitos de la misión antes de guardar."}</p></div>
    <details><summary>Guardar y asignar equipo</summary><FormularioEquipo heroes={heroes} mision={mision} onGuardado={()=>setRevision(n=>n+1)}/><AsignarEquipo misionId={misionId} revision={revision}/></details>
  </aside>;
}
