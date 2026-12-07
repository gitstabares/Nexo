"use client";

import { useState, useRef } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { crearEquipo } from "../lib/servicios";

export function FormularioEquipo() {
  const { ids } = useEquipo();
  const { sesion, limpiarSesion } = useSesion();
  const [nombre, setNombre] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [resultado, setResultado] = useState("");
  const ocupado = useRef(false);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (ocupado.current || !sesion || !nombre.trim() || !ids.length) return;
    ocupado.current = true;
    setGuardando(true);
    setError("");
    setResultado("");
    const datos = { nombre: nombre.trim(), integrantes: [...ids] };
    try {
      await crearEquipo(sesion.token, datos);
      setResultado("Equipo guardado: " + datos.nombre);
    } catch (e) {
      if (e instanceof Error && "status" in e && e.status === 401) limpiarSesion(sesion.token);
      setError((e instanceof Error ? e.message : String(e)) + ". Comprueba si se guardó antes de reintentar.");
    } finally {
      ocupado.current = false;
      setGuardando(false);
    }
  }
  return <form onSubmit={guardar}>
    <label>Nombre del equipo <input required value={nombre} onChange={e => setNombre(e.currentTarget.value)} /></label>
    {!sesion && <p>Para guardar, <Link href="/ingresar">inicia sesión</Link> (paso 19).</p>}
    <button type="submit" disabled={!sesion || guardando || !ids.length || !nombre.trim()}>{guardando ? "Guardando…" : error ? "Reintentar guardar equipo" : "Guardar equipo"}</button>
    {guardando && <p role="status">Guardando equipo…</p>}
    {error && <p role="alert">{error}</p>}
    {resultado && <p role="status">{resultado}</p>}
  </form>;
}
