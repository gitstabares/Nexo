"use client";
import { useState } from "react";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { useEquipo } from "../context/equipo";
import { arteAgente, fichaMision } from "../lib/referencia";
import { PanelEquipo } from "./PanelEquipo";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { CuerpoAgente } from "./CuerpoAgente";
import styles from "./PlanificadorCliente.module.css";

export function PlanificadorCliente({ mision, heroes }: { mision: Mision; heroes: Heroe[] }) {
  const [nombre,setNombre] = useState("");
  const [rol,setRol] = useState("");
  const [orden,setOrden] = useState("nombre");
  const [presupuesto,setPresupuesto] = useState(false);
  const {ids,despachar} = useEquipo();
  const equipo = ids.map(id=>heroes.find(h=>h.id===id));
  const resumen = resumirEquipo(equipo.filter((h):h is Heroe=>h!==undefined));
  const visibles = heroes.filter(h=>(h.nombre+" "+(arteAgente(h.nombre)?.[2]??"")).toLocaleLowerCase("es").includes(nombre.trim().toLocaleLowerCase("es")) && (!rol||h.rol===rol) && (!presupuesto||ids.includes(h.id)||resumen.coste+h.coste<=mision.presupuesto)).sort((a,b)=>orden==="coste"?a.coste-b.coste:orden==="potencia"?resumirEquipo([b]).potencia-resumirEquipo([a]).potencia:a.nombre.localeCompare(b.nombre,"es"));
  const roles=[...new Set(heroes.map(h=>h.rol))];
  return <>
    <section className={styles.cuartel} aria-label="Formación del escuadrón">
      <div className={styles.leyenda}><span>CUARTEL DE OPERACIONES</span><span>{ids.length}/4 unidades · {fichaMision(mision.nombre)?.[0]??"Operación"}</span></div>
      <div className={styles.unidades}>{Array.from({length:4},(_,i)=>{const heroe=equipo[i];return <div key={i} className={styles.puesto}>{heroe?<><CuerpoAgente heroe={heroe}/><strong>{heroe.nombre}</strong><button type="button" onClick={()=>despachar({tipo:"retirar",id:heroe.id})}>Retirar</button></>:<a href="#heroes" className={styles.vacia}><span>+</span><strong>Reclutar unidad</strong><small>Plaza {i+1}</small></a>}</div>})}</div>
      <p>Tu escuadrón comienza aquí. Recluta héroes en el arsenal inferior.</p>
    </section>
    <div className={styles.columnas}>
      <section id="heroes" tabIndex={-1} aria-label="Arsenal de héroes">
        <div className={styles.titulo}><div><p className="kicker">02 / EL ESCUADRÓN</p><h2>Arsenal de héroes</h2></div><span role="status">{visibles.length} / {heroes.length} agentes</span></div>
        <div className={styles.filtros}>
          <label>Buscar agente<input placeholder="Buscar por nombre o poder…" value={nombre} onChange={e=>setNombre(e.currentTarget.value)} /></label>
          <label>Ordenar por<select value={orden} onChange={e=>setOrden(e.currentTarget.value)}><option value="nombre">Nombre A–Z</option><option value="potencia">Mayor potencia</option><option value="coste">Menor coste</option></select></label>
          <label>Especialidad<select value={rol} onChange={e=>setRol(e.currentTarget.value)}><option value="">Todos</option>{roles.map(r=><option key={r}>{r}</option>)}</select></label>
        </div>
        <div className={styles.barra}><div className={styles.roles} aria-label="Filtrar especialidad">{["",...roles].map(r=><button type="button" key={r} aria-pressed={rol===r} onClick={()=>setRol(r)}>{r||"Todos"}</button>)}</div><label><input type="checkbox" checked={presupuesto} onChange={e=>setPresupuesto(e.currentTarget.checked)} /> Dentro del presupuesto</label></div>
        {visibles.length?<div className={styles.catalogo}>{visibles.map(heroe=><TarjetaHeroe key={heroe.id} heroe={heroe}/>)}</div>:<p>Sin agentes que coincidan con los filtros.</p>}
      </section>
      <PanelEquipo misionId={mision.id} heroes={heroes} mision={mision}/>
    </div>
  </>;
}
