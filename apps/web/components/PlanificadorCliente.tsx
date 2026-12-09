"use client";

import styles from "./PlanificadorCliente.module.css";
import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { validarCatalogo } from "../../../packages/dominio/catalogo";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { API_NEXO } from "../lib/config";
import { useEquipo } from "../context/equipo";
import { PanelEquipo } from "./PanelEquipo";
import { TarjetaHeroe } from "./TarjetaHeroe";
import type { Mision } from "../../../packages/dominio/tipos";
import { leerMisiones } from "../lib/misiones";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";


export function PlanificadorCliente({ misionId }: { misionId: number }) {
  return <PlanificadorPorMision key={misionId} misionId={misionId} />;
}

function PlanificadorPorMision({ misionId }: { misionId: number }) {
  const [mision, setMision] = useState<Mision | undefined>();
  const [heroes, setHeroes] = useState<Heroe[]>([]);
  const [estado, setEstado] = useState("cargando");
  const [error, setError] = useState("");
  const [intento, setIntento] = useState(0);
  const [nombre, setNombre] = useState("");
  const [rol, setRol] = useState("");
  const { ids } = useEquipo();
  useEffect(() => {
    const controller = new AbortController();
    fetch(API_NEXO.replace(/\/+$/, "") + "/catalogo", { signal: controller.signal, cache: "no-store" })
      .then(response => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json(); })
      .then(datos => { const lista = validarCatalogo(datos); let misiones: Mision[] = []; try { misiones = leerMisiones(datos); } catch { /* No guardar sin requisitos válidos. */ } if (!controller.signal.aborted) { setHeroes(lista); setMision(misiones.find(item => item.id === misionId)); setEstado("listo"); } })
      .catch(e => { if (!controller.signal.aborted) { setError(String(e)); setEstado("error"); } });
    return () => controller.abort();
  }, [intento, misionId]);
  const equipo = heroes.filter(heroe => ids.includes(heroe.id));
  const resumen = resumirEquipo(equipo);
  if (estado === "cargando") return <p role="status">Cargando planificador…</p>;
  if (estado === "error") return <div><p role="alert">{error}</p><button type="button" onClick={() => { setEstado("cargando"); setError(""); setIntento(n => n + 1); }}>Reintentar</button></div>;
  return <div className={styles.columnas}><section aria-label="Planificador de equipo">
    <p className="kicker">Arsenal de héroes</p><h2>Recluta tu escuadrón</h2>
    <div className={styles.filtros}><label>Buscar héroe <input type="search" value={nombre} onChange={e => setNombre(e.currentTarget.value)} /></label><label>Rol <select value={rol} onChange={e => setRol(e.currentTarget.value)}><option value="">Todos</option>{[...new Set(heroes.map(h => h.rol))].map(r => <option key={r}>{r}</option>)}</select></label></div>
    <p role="status">{ids.length}/4 integrantes · {resumen.coste} créditos · Potencia {resumen.potencia}</p>
    {filtrarHeroes(heroes, nombre).filter(h => !rol || h.rol === rol).length === 0 && <p role="status">Sin héroes</p>}
    <div className={styles.catalogo}>{filtrarHeroes(heroes, nombre).filter(h => !rol || h.rol === rol).map(heroe => <TarjetaHeroe key={heroe.id} heroe={heroe} />)}</div>
  </section><PanelEquipo misionId={misionId} heroes={heroes} mision={mision} /></div>;
}
