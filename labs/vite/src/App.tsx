import { useEffect, useRef, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { puntuarEquipo } from "../../../packages/dominio/puntuacion";
import { validarCatalogo } from "../../../packages/dominio/catalogo";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { reclutar, sumarCreditos } from "../../../packages/dominio/reclutar";
import { catalogoInvalido, catalogoValido } from "./fixtures/catalogo";

export function App() {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const [equipo, setEquipo] = useState<Heroe[]>([]);
  const [rolesRequeridos, setRolesRequeridos] = useState<string[]>([]);
  const [avisoReclutamiento, setAvisoReclutamiento] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [misiones, setMisiones] = useState<EstadoCarga<{ id: number; nombre: string; presupuesto: number }[]> | null>(null);
  const [misionId, setMisionId] = useState<number | null>(null);
  const [intento, setIntento] = useState(0);
  const [objetivoPotencia, setObjetivoPotencia] = useState(200);
  const peticionActual = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    peticionActual.current = controller;
    setCarga({ estado: "cargando" });
    const fixture = import.meta.env.DEV ? new URLSearchParams(window.location.search).get("fixture") : null;
    const obtenerCatalogo: Promise<unknown> = fixture === "invalido"
      ? Promise.resolve(catalogoInvalido)
      : fixture === "valido"
        ? Promise.resolve(catalogoValido)
        : cargarJSON<unknown>((import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo", controller.signal);
    Promise.all([
      obtenerCatalogo,
      cargarJSON<unknown>(import.meta.env.BASE_URL + "reglas-practica.json", controller.signal),
    ])
      .then(([datos, reglas]) => {
        const heroes = validarCatalogo(datos);
        if (typeof reglas !== "object" || reglas === null || !("objetivoPotencia" in reglas) ||
            typeof reglas.objetivoPotencia !== "number" || !Number.isFinite(reglas.objetivoPotencia) || reglas.objetivoPotencia < 0) {
          throw new Error("Reglas de práctica inválidas");
        }
        if (!controller.signal.aborted) {
          setObjetivoPotencia(reglas.objetivoPotencia);
          setCarga({ estado: "listo", datos: heroes });
        }
      })
      .catch((e: unknown) => {
        if (!controller.signal.aborted) {
          setCarga({ estado: "error", mensaje: e instanceof Error ? e.message : String(e) });
          controller.abort();
        }
      });
    return () => {
      controller.abort();
      if (peticionActual.current === controller) peticionActual.current = null;
    };
  }, [intento]);
  const heroesFiltrados = carga.estado === "listo" ? filtrarHeroes(carga.datos, busqueda) : [];
  const resumen = resumirEquipo(equipo);
  const potencia = puntuarEquipo(equipo);
  const rolesDisponibles = carga.estado === "listo" ? [...new Set(carga.datos.map(heroe => heroe.rol))] : [];
  const cumpleRoles = rolesRequeridos.every(rol => equipo.some(heroe => heroe.rol === rol));

  const mision = misiones?.estado === "listo" ? misiones.datos.find(item => item.id === misionId) : undefined;
  const etiqueta = etiquetaMision(mision);
  const costeEquipo = sumarCreditos(...equipo.map(heroe => heroe.coste));

  async function cargarMisiones() {
    setMisiones({ estado: "cargando" });
    try {
      const { misionesDemo } = await import("./misionesDemo");
      setMisiones({ estado: "listo", datos: misionesDemo });
    } catch (error: unknown) {
      setMisiones({ estado: "error", mensaje: error instanceof Error ? error.message : String(error) });
    }
  }

  function cancelarCarga() {
    const controller = peticionActual.current;
    if (controller && !controller.signal.aborted) {
      controller.abort();
      setCarga({ estado: "error", mensaje: "Petición cancelada por el usuario." });
    }
  }

  function manejarReclutamiento(heroe: Heroe) {
    if (equipo.some(miembro => miembro.id === heroe.id)) {
      setAvisoReclutamiento("Este héroe ya pertenece al equipo.");
      return;
    }
    if (equipo.length >= 4) {
      setAvisoReclutamiento("El equipo está completo: máximo 4 héroes.");
      return;
    }
    setSeleccionado(heroe);
    setEquipo(actual => reclutar(actual, heroe));
    setAvisoReclutamiento("");
  }

  return <main>
    <header><p>RETO 04 / MI LABORATORIO</p><h1>NEXO · Central de héroes</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>
    {carga.estado === "cargando" ? <div><p role="status">Buscando héroes y reglas…</p><button type="button" onClick={cancelarCarga}>Cancelar carga</button></div> : carga.estado === "error" ? <div role="alert"><p>{carga.mensaje}</p><button onClick={() => setIntento(n => n + 1)}>Reintentar</button></div> : <>
      <h2>{carga.datos.length} héroes disponibles</h2>
      <label>Buscar héroe por nombre <input type="search" value={busqueda} onChange={evento => setBusqueda(evento.currentTarget.value)} /></label>
      <p role="status">{heroesFiltrados.length} de {carga.datos.length} héroes encontrados</p>
      {heroesFiltrados.length === 0 && <p>No se encontraron héroes.</p>}
      <p role="status">{seleccionado ? `Héroe seleccionado: ${seleccionado.nombre}` : "Ningún héroe seleccionado"}</p>
      <section aria-labelledby="titulo-equipo">
        <h2 id="titulo-equipo">Mi equipo</h2>
        <p>Integrantes: {equipo.length} de 4</p>
        <p>Coste total: {costeEquipo} créditos · Potencia: {potencia}</p>
        <p>Objetivo de práctica: {objetivoPotencia} · {potencia >= objetivoPotencia ? "Objetivo alcanzado" : "Objetivo pendiente"}</p>
        {avisoReclutamiento && <p role="alert">{avisoReclutamiento}</p>}
        <p>Roles: {resumen.roles.join(", ") || "Ninguno"}</p>
        {equipo.length === 0 ? <p>Recluta héroes para formar tu equipo.</p> : <ul>{equipo.map(heroe => <li key={heroe.id}>{heroe.nombre} <button type="button" onClick={() => { setEquipo(actual => actual.filter(miembro => miembro.id !== heroe.id)); setAvisoReclutamiento(""); }}>Retirar a {heroe.nombre}</button></li>)}</ul>}
        <fieldset>
          <legend>Roles requeridos (prueba local)</legend>
          {rolesDisponibles.map(rol => <label key={rol}><input type="checkbox" checked={rolesRequeridos.includes(rol)} onChange={evento => {
            const marcado = evento.currentTarget.checked;
            setRolesRequeridos(actual => marcado ? [...actual, rol] : actual.filter(requisito => requisito !== rol));
          }} /> {rol} </label>)}
          <p role="status">{rolesRequeridos.length === 0 ? "Selecciona los roles requeridos." : cumpleRoles ? "El equipo cumple los roles requeridos." : "Faltan roles requeridos."}</p>
        </fieldset>
      </section>
      <section aria-labelledby="titulo-mision">
        <h2 id="titulo-mision">Misión de práctica</h2>
        <p>Nombre: <span>{etiqueta.nombre}</span>{etiqueta.nombre === "" && <small> (nombre vacío)</small>}</p>
        <p>Presupuesto: {etiqueta.presupuesto} créditos · Saldo: {etiqueta.presupuesto - costeEquipo}</p>
        {(!misiones || misiones.estado === "error") && <button type="button" onClick={cargarMisiones}>Cargar misiones de práctica</button>}
        {misiones?.estado === "cargando" && <p role="status">Cargando misiones…</p>}
        {misiones?.estado === "error" && <p role="alert">{misiones.mensaje}</p>}
        {misiones?.estado === "listo" && <label>Elegir misión <select value={misionId ?? ""} onChange={evento => setMisionId(evento.currentTarget.value === "" ? null : Number(evento.currentTarget.value))}>
          <option value="">Sin misión</option>
          {misiones.datos.map(item => <option key={item.id} value={item.id}>{item.nombre === "" ? "(nombre vacío)" : item.nombre}</option>)}
        </select></label>}
      </section>
      <div className="catalogo">{heroesFiltrados.map(heroe => <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={manejarReclutamiento} />)}</div>
    </>}
  </main>;
}
