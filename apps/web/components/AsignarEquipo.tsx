"use client";

import styles from "./Formularios.module.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { useSesion } from "../context/sesion";
import { asignarEquipo } from "../lib/consultas";
import { listarEquipos, listarAsignaciones } from "../lib/operaciones";
import { esEquipo, type Equipo } from "../lib/respuestaEquipo";

const asignacionSchema = z.object({ id: z.number().int().positive(), equipoId: z.number().int().positive(), misionId: z.number().int().positive() });
type Asignacion = z.infer<typeof asignacionSchema>;

export function AsignarEquipo({ misionId, revision }: { misionId: number; revision: number }) {
  const { sesion } = useSesion();
  if (!sesion) return <p>Para asignar un equipo, <Link href="/ingresar">inicia sesión</Link>.</p>;
  return <Asignador key={sesion.token + ":" + misionId} token={sesion.token} misionId={misionId} revision={revision} />;
}

function Asignador({ token, misionId, revision }: { token: string; misionId: number; revision: number }) {
  const { limpiarSesion } = useSesion();
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const [asignaciones, setAsignaciones] = useState<Asignacion[]>([]);
  const [seleccion, setSeleccion] = useState("");
  const [cargando, setCargando] = useState(true);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [intento, setIntento] = useState(0);
  const [listaValida, setListaValida] = useState(false);
  const bloqueo = useRef(false);
  useEffect(() => {
    let vigente = true;
    Promise.all([listarEquipos(token), listarAsignaciones(token)]).then(([lista, asignadas]: unknown[]) => {
      if (!Array.isArray(lista) || !Array.from(lista).every(esEquipo)) throw new Error("Lista de equipos inválida");
      const validas = z.array(asignacionSchema).parse(asignadas);
      if (vigente) {
        setEquipos(lista.filter(esEquipo));
        setAsignaciones(validas);
        setListaValida(true);
        setError("");
      }
    }).catch(e => {
      if (!vigente) return;
      if (e instanceof Error && "status" in e && e.status === 401) limpiarSesion(token);
      setListaValida(false);
      setError(e instanceof Error ? e.message : String(e));
    }).finally(() => { if (vigente) setCargando(false); });
    return () => { vigente = false; };
  }, [token, revision, intento, limpiarSesion]);
  function recargar() { setCargando(true); setListaValida(false); setIntento(n => n + 1); }
  async function asignar() {
    if (bloqueo.current || !listaValida || cargando || !equipos.some(e => String(e.id) === seleccion)) return;
    bloqueo.current = true;
    setOcupado(true);
    setError("");
    setAviso("");
    try {
      const resultado = asignacionSchema.parse(await asignarEquipo(token, { equipoId: Number(seleccion), misionId }));
      if (resultado.equipoId !== Number(seleccion) || resultado.misionId !== misionId) throw new Error("Respuesta de asignación incoherente");
      setAviso("Asignación confirmada #" + resultado.id);
      recargar();
    } catch (e) {
      if (e instanceof Error && "status" in e && e.status === 401) limpiarSesion(token);
      setError((e instanceof Error ? e.message : String(e)) + ". Consulta la lista antes de reintentar.");
      setListaValida(false);
    } finally { bloqueo.current = false; setOcupado(false); }
  }
  return <section className={styles.formulario} aria-label="Asignaciones de la misión">
    <h2>Asignar equipo</h2>
    <label>Equipo guardado <select value={seleccion} onChange={e => setSeleccion(e.currentTarget.value)} disabled={ocupado || cargando}>
      <option value="">Selecciona un equipo</option>
      {equipos.map(e => <option key={e.id} value={String(e.id)}>{e.nombre}</option>)}
    </select></label>
    <button className="boton-primario" type="button" onClick={asignar} disabled={ocupado || cargando || !listaValida || !equipos.some(e => String(e.id) === seleccion) || asignaciones.some(a => a.equipoId === Number(seleccion) && a.misionId === misionId)}>{ocupado ? "Asignando…" : "Asignar"}</button>
    <button type="button" disabled={ocupado || cargando} onClick={recargar}>Reconsultar / Reintentar</button>
    {cargando && <p role="status">Cargando asignaciones…</p>}
    {error && <p role="alert">{error}</p>}
    {aviso && <p role="status">{aviso}</p>}
    <ul>{asignaciones.filter(a => a.misionId === misionId).map(a => <li key={a.id}>{equipos.find(e => e.id === a.equipoId)?.nombre ?? "Equipo #" + a.equipoId} · Asignación #{a.id}</li>)}</ul>
  </section>;
}
