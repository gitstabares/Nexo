import React from "react";
export type Props = { estado: "cargando" | "error" | "listo"; heroes: {id:number; nombre:string}[]; error?:string; onReintentar:()=>void; onSeleccionar:(id:number)=>void };

export function EstadoCatalogo(props: Props) {
  if (props.estado === "cargando") {
    return <p role="status" className="aviso">Cargando héroes…</p>;
  }
  if (props.estado === "error") {
    return <div className="aviso">
      <p role="alert">{props.error ?? "No se pudo cargar el catálogo."}</p>
      <button className="boton-primario" type="button" onClick={props.onReintentar}>Reintentar</button>
    </div>;
  }
  if (props.heroes.length === 0) {
    return <p role="status" className="aviso">Sin héroes</p>;
  }
  return <ul className="lista-seleccion">
    {props.heroes.map(heroe => (
      <li key={heroe.id}>
        <button type="button" onClick={() => props.onSeleccionar(heroe.id)}>{heroe.nombre}</button>
      </li>
    ))}
  </ul>;
}
