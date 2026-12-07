"use client";

import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { validarCatalogo } from "../../../packages/dominio/catalogo";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { API_NEXO } from "../lib/config";
import { useEquipo } from "../context/equipo";

export function PlanificadorCliente() {
  const [heroes, setHeroes] = useState<Heroe[]>([]);
  const [estado, setEstado] = useState("cargando");
  const [error, setError] = useState("");
  const [intento, setIntento] = useState(0);
  const { ids, despachar } = useEquipo();
  useEffect(() => {
    const controller = new AbortController();
    setEstado("cargando");
    setError("");
    fetch(API_NEXO.replace(/\/+$/, "") + "/catalogo", { signal: controller.signal, cache: "no-store" })
      .then(response => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json(); })
      .then(datos => { const lista = validarCatalogo(datos); if (!controller.signal.aborted) { setHeroes(lista); setEstado("listo"); } })
      .catch(e => { if (!controller.signal.aborted) { setError(String(e)); setEstado("error"); } });
    return () => controller.abort();
  }, [intento]);
  const equipo = heroes.filter(heroe => ids.includes(heroe.id));
  const resumen = resumirEquipo(equipo);
  if (estado === "cargando") return <p role="status">Cargando planificador…</p>;
  if (estado === "error") return <div><p role="alert">{error}</p><button type="button" onClick={() => setIntento(n => n + 1)}>Reintentar</button></div>;
  return <section aria-label="Planificador de equipo">
    <h2>Planificador</h2>
    <p role="status">{ids.length}/4 integrantes · {resumen.coste} créditos · Potencia {resumen.potencia}</p>
    {heroes.length === 0 && <p>Sin héroes</p>}
    <ul>{heroes.map(heroe => <li key={heroe.id}>{heroe.nombre} <button type="button" disabled={!ids.includes(heroe.id) && ids.length >= 4} onClick={() => despachar({ tipo: ids.includes(heroe.id) ? "retirar" : "añadir", id: heroe.id })}>{ids.includes(heroe.id) ? "Retirar" : "Reclutar"}</button></li>)}</ul>
  </section>;
}
