"use client";

import styles from "./Formularios.module.css";
import { useEffect, useState, useRef } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSesion } from "../context/sesion";
import * as api from "../lib/operaciones";

type Recurso = Record<string, unknown> & { id: number };
type Operaciones = {
  listar: (token: string) => Promise<unknown>;
  obtener: (token: string, id: number) => Promise<unknown>;
  crear: (token: string, datos: Record<string, unknown>) => Promise<unknown>;
  reemplazar: (token: string, id: number, datos: Record<string, unknown>) => Promise<unknown>;
  actualizar: (token: string, id: number, datos: Record<string, unknown>) => Promise<unknown>;
  eliminar: (token: string, id: number) => Promise<unknown>;
};

const equipos: Operaciones = {
  listar: api.listarEquipos, obtener: api.obtenerEquipo, crear: api.crearEquipo,
  reemplazar: api.reemplazarEquipo, actualizar: api.actualizarEquipo, eliminar: api.eliminarEquipo,
};
const asignaciones: Operaciones = {
  listar: api.listarAsignaciones, obtener: api.obtenerAsignacion, crear: api.crearAsignacion,
  reemplazar: api.reemplazarAsignacion, actualizar: api.actualizarAsignacion, eliminar: api.eliminarAsignacion,
};

function listaValida(valor: unknown): Recurso[] {
  if (!Array.isArray(valor) || !valor.every(item => item && typeof item === "object" && Number.isSafeInteger(item.id))) {
    throw new Error("La API no devolvió una lista de recursos válida.");
  }
  return valor;
}

function Gestor({ token, titulo, operaciones, ejemplo }: { token: string; titulo: string; operaciones: Operaciones; ejemplo: string }) {
  const { limpiarSesion } = useSesion();
  const [lista, setLista] = useState<Recurso[]>([]);
  const [detalle, setDetalle] = useState<unknown>(null);
  const [id, setId] = useState<number | null>(null);
  const [texto, setTexto] = useState(ejemplo);
  const [modo, setModo] = useState("POST");
  const [cargando, setCargando] = useState(true);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [intento, setIntento] = useState(0);
  const bloqueo = useRef(false);

  useEffect(() => {
    let vigente = true;
    operaciones.listar(token).then(valor => {
      if (vigente) setLista(listaValida(valor));
    }).catch(e => {
      if (vigente) {
        if (e instanceof Error && "status" in e && e.status === 401) limpiarSesion(token);
        setError(e instanceof Error ? e.message : String(e));
      }
    }).finally(() => { if (vigente) setCargando(false); });
    return () => { vigente = false; };
  }, [token, operaciones, intento, limpiarSesion]);

  async function ejecutar(accion: () => Promise<unknown>, escritura = false) {
    if (bloqueo.current) return;
    bloqueo.current = true;
    setOcupado(true);
    setError("");
    setAviso("");
    try {
      const resultado = await accion();
      setDetalle(resultado ?? null);
      if (escritura) {
        setAviso("Operación confirmada por la API.");
        try {
          setLista(listaValida(await operaciones.listar(token)));
        } catch (e) {
          if (e instanceof Error && "status" in e && e.status === 401) limpiarSesion(token);
          setError("La escritura se completó, pero no se pudo recargar la lista: " + String(e));
        }
      }
    } catch (e) {
      if (e instanceof Error && "status" in e && e.status === 401) limpiarSesion(token);
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      bloqueo.current = false;
      setOcupado(false);
    }
  }

  function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    void ejecutar(async () => {
      const datos: unknown = JSON.parse(texto);
      if (!datos || typeof datos !== "object" || Array.isArray(datos)) throw new Error("Introduce un objeto JSON.");
      const cuerpo = datos as Record<string, unknown>;
      if (modo === "POST") return operaciones.crear(token, cuerpo);
      if (id === null) throw new Error("Selecciona un recurso.");
      return modo === "PUT" ? operaciones.reemplazar(token, id, cuerpo) : operaciones.actualizar(token, id, cuerpo);
    }, true);
  }

  return <section className={`${styles.formulario} ${styles.recurso} superficie`} aria-label={titulo}>
    <h2>{titulo}</h2>
    <button type="button" disabled={ocupado || cargando} onClick={() => { setError(""); setCargando(true); setIntento(n => n + 1); }}>Reconsultar</button>
    {cargando && <p role="status">Cargando…</p>}
    {!cargando && !lista.length && !error && <p>Sin recursos</p>}
    {error && <p role="alert">{error}</p>}
    {aviso && <p role="status">{aviso}</p>}
    <ul>{lista.map(item => <li key={item.id}>
      {typeof item.nombre === "string" ? item.nombre : "Recurso #" + item.id}{" "}
      <button type="button" disabled={ocupado || cargando} onClick={() => { setId(item.id); void ejecutar(() => operaciones.obtener(token, item.id)); }}>Consultar</button>{" "}
      <button type="button" disabled={ocupado || cargando} onClick={() => { setId(item.id); setModo("PATCH"); setTexto("{}"); }}>Editar</button>{" "}
      <button type="button" disabled={ocupado || cargando} onClick={() => {
        if (window.confirm("¿Eliminar este recurso?")) void ejecutar(async () => { await operaciones.eliminar(token, item.id); setId(null); }, true);
      }}>Eliminar</button>
    </li>)}</ul>
    {detalle !== null && <pre>{JSON.stringify(detalle, null, 2)}</pre>}
    <form onSubmit={guardar}>
      <fieldset disabled={ocupado || cargando}>
        <legend>Escritura REST · {titulo}</legend>
        <label>Operación <select value={modo} onChange={e => setModo(e.currentTarget.value)}>
          <option value="POST">Crear (POST)</option><option value="PUT">Reemplazar (PUT)</option><option value="PATCH">Editar campos (PATCH)</option>
        </select></label>
        {modo !== "POST" && <label>ID <select required value={id ?? ""} onChange={e => setId(e.currentTarget.value ? Number(e.currentTarget.value) : null)}>
          <option value="">Selecciona</option>{lista.map(item => <option key={item.id} value={item.id}>{item.id}</option>)}
        </select></label>}
        <label>Datos JSON <textarea rows={5} required value={texto} onChange={e => setTexto(e.currentTarget.value)} /></label>
        <button className="boton-primario" type="submit">{ocupado ? "Procesando…" : modo === "POST" ? "Crear" : "Guardar cambios"}</button>
      </fieldset>
    </form>
  </section>;
}

export function GestorRecursos() {
  const { sesion } = useSesion();
  const router = useRouter();
  useEffect(() => { if (!sesion) router.replace("/ingresar"); }, [sesion, router]);
  if (!sesion) return <p role="status">Redirigiendo al acceso…</p>;
  return <div key={sesion.token}>
    <Gestor token={sesion.token} titulo="Equipos" operaciones={equipos} ejemplo={'{"nombre":"Mi equipo","integrantes":[1]}'} />
    <Gestor token={sesion.token} titulo="Asignaciones" operaciones={asignaciones} ejemplo="{}" />
    <p>Introduce los campos de asignación definidos por la guía docente. La validación de dominio se completa en los siguientes pasos.</p>
  </div>;
}
