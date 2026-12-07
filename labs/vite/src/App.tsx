import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { serializarFiltros, leerFiltros, validarFormularioFiltros } from "@dominio/filtros";
import type { Heroe } from "@dominio/tipos";
import { EstadoCatalogo } from "./EstadoCatalogo";
import { Aviso, Dialogo, Filtros } from "./ui";
import { TarjetaHeroe } from "./TarjetaHeroe";
import type { EstadoCarga } from "@dominio/estado";
import { filtrarHeroes } from "@dominio/filtrar";
import { resumirEquipo } from "@dominio/resumir";
import { puntuarEquipo, mediaJS } from "@dominio/puntuacion";
import { cargarMotor, type Motor } from "./potenciaWasm";
import { etiquetaMision } from "@dominio/etiqueta";
import { sumarCreditos } from "@dominio/reclutar";
import { useCatalogo } from "./useCatalogo";
import { EquipoProvider, useEquipo } from "./EquipoContext";

export function App() {
  const [mostrarCatalogo, setMostrarCatalogo] = useState(true);
  return <EquipoProvider>
    <main>
      <header><p className="kicker">RETO 04 / MI LABORATORIO</p><h1>NEXO · Central de héroes</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>
      <button className="boton-primario" type="button" onClick={() => setMostrarCatalogo(actual => !actual)}>{mostrarCatalogo ? "Desmontar catálogo" : "Montar catálogo"}</button>
      {mostrarCatalogo ? <Catalogo /> : <p role="status">Catálogo desmontado. Las peticiones pendientes se cancelan; el equipo se conserva.</p>}
    </main>
  </EquipoProvider>;
}

function Catalogo() {
  const url = (import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo";
  const { carga, objetivoPotencia, reintentar, cancelar } = useCatalogo(url);
  const [confirmarVaciado, setConfirmarVaciado] = useState(false);
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const { ids, dispatch, avisoGuardado } = useEquipo();
  const [rolesRequeridos, setRolesRequeridos] = useState<string[]>([]);
  const [avisoReclutamiento, setAvisoReclutamiento] = useState("");
  const [filtros, setFiltros] = useState(() => leerFiltros(window.location.search));
  const [borrador, setBorrador] = useState(filtros);
  const [errorFiltros, setErrorFiltros] = useState("");
  useEffect(() => {
    const sincronizar = () => {
      const actuales = leerFiltros(window.location.search);
      setFiltros(actuales);
      setBorrador(actuales);
      setErrorFiltros("");
    };
    window.addEventListener("popstate", sincronizar);
    return () => window.removeEventListener("popstate", sincronizar);
  }, []);
  function aplicarFiltros(nuevos: { nombre: string; rol: string }) {
    const url = new URL(window.location.href);
    url.searchParams.delete("q");
    const consulta = new URLSearchParams(serializarFiltros(nuevos.nombre, nuevos.rol));
    consulta.forEach((valor, clave) => url.searchParams.set(clave, valor));
    window.history.pushState(window.history.state, "", url);
    setFiltros(nuevos);
    setBorrador(nuevos);
    setErrorFiltros("");
  }
  function enviarFiltros(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    try {
      const nuevos = validarFormularioFiltros(new FormData(evento.currentTarget));
      if (nuevos.rol && !rolesDisponibles.includes(nuevos.rol)) throw new Error("El rol no existe en el catálogo actual.");
      aplicarFiltros(nuevos);
    } catch (error: unknown) {
      setErrorFiltros(error instanceof Error ? error.message : String(error));
    }
  }
  const [misiones, setMisiones] = useState<EstadoCarga<{ id: number; nombre: string; presupuesto: number }[]> | null>(null);
  const [misionId, setMisionId] = useState<number | null>(null);
  const heroesFiltrados = carga.estado === "listo" ? filtrarHeroes(carga.datos, filtros.nombre).filter(heroe => !filtros.rol || heroe.rol === filtros.rol) : [];
  const equipo = carga.estado === "listo" ? ids.flatMap(id => {
    const heroe = carga.datos.find(item => item.id === id);
    return heroe ? [heroe] : [];
  }) : [];
  const idsNoDisponibles = carga.estado === "listo" ? ids.filter(id => !equipo.some(heroe => heroe.id === id)) : [];
  const resumen = resumirEquipo(equipo);
  const [motor, setMotor] = useState<Motor | null>(null);
  const [medicion, setMedicion] = useState("");
  useEffect(() => {
    let vigente = true;
    cargarMotor(import.meta.env.BASE_URL + "potencia.wasm").then(resultado => {
      if (vigente) setMotor(resultado);
    });
    return () => { vigente = false; };
  }, []);
  const potencia = puntuarEquipo(equipo, motor?.media ?? mediaJS);
  function medir() {
    if (!motor || equipo.length === 0) return;
    const repeticiones = 10000;
    function ejecutar(media: typeof mediaJS) {
      const inicio = performance.now();
      let control = 0;
      for (let i = 0; i < repeticiones; i++) control += puntuarEquipo(equipo, media);
      return { ms: performance.now() - inicio, control };
    }
    const js = ejecutar(mediaJS);
    const seleccionado = ejecutar(motor.media);
    setMedicion(`JS: ${js.ms.toFixed(3)} ms; ${motor.origen}: ${seleccionado.ms.toFixed(3)} ms + carga/transferencia ${motor.cargaMs.toFixed(3)} ms = ${(seleccionado.ms + motor.cargaMs).toFixed(3)} ms; paridad: ${js.control === seleccionado.control ? "sí" : "no"} (${repeticiones} equipos).`);
  }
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

  function manejarReclutamiento(heroe: Heroe) {
    if (ids.includes(heroe.id)) {
      setAvisoReclutamiento("Este héroe ya pertenece al equipo.");
      return;
    }
    if (ids.length >= 4) {
      setAvisoReclutamiento("El equipo está completo: máximo 4 héroes.");
      return;
    }
    setSeleccionado(heroe);
    dispatch({ tipo: "añadir", id: heroe.id });
    setAvisoReclutamiento("");
  }

  return <>
    {carga.estado !== "listo" ? <>
      <EstadoCatalogo estado={carga.estado} heroes={[]} error={carga.estado === "error" ? carga.mensaje : undefined} onReintentar={reintentar} onSeleccionar={() => {}} />
      {carga.estado === "cargando" && <button type="button" onClick={cancelar}>Cancelar carga</button>}
    </> : <>
      <h2>{carga.datos.length} héroes disponibles</h2>
      <Filtros valores={borrador} roles={rolesDisponibles} onChange={setBorrador} onSubmit={enviarFiltros} onLimpiar={() => aplicarFiltros({ nombre: "", rol: "" })} error={errorFiltros} />
      <p role="status">{heroesFiltrados.length} de {carga.datos.length} héroes encontrados</p>
      <EstadoCatalogo estado="listo" heroes={heroesFiltrados} onReintentar={reintentar} onSeleccionar={id => setSeleccionado(carga.datos.find(heroe => heroe.id === id) ?? null)} />
      <p role="status">{seleccionado ? `Héroe seleccionado: ${seleccionado.nombre}` : "Ningún héroe seleccionado"}</p>
      <section className="superficie" aria-labelledby="titulo-equipo">
        <h2 id="titulo-equipo">Mi equipo</h2>
        <p>Integrantes: {ids.length} de 4</p>
        {avisoGuardado && <Aviso error>{avisoGuardado}</Aviso>}
        <button type="button" aria-disabled={ids.length === 0} onClick={() => { if (ids.length > 0) setConfirmarVaciado(true); }}>Vaciar equipo</button>
        <Dialogo abierto={confirmarVaciado} titulo="¿Vaciar equipo?" onCerrar={() => setConfirmarVaciado(false)} onConfirmar={() => { dispatch({ tipo: "vaciar" }); setSeleccionado(null); setAvisoReclutamiento(""); setConfirmarVaciado(false); }}>Se retirarán todos los integrantes del equipo guardado.</Dialogo>
        {idsNoDisponibles.length > 0 && <div role="status"><p>Hay integrantes guardados que no aparecen en el catálogo actual. No se eliminan automáticamente; puedes retirarlos.</p><ul>{idsNoDisponibles.map(id => <li key={id}>Héroe #{id} no disponible <button type="button" onClick={() => dispatch({ tipo: "retirar", id })}>Retirar ID {id}</button></li>)}</ul></div>}
        <p>Coste total: {costeEquipo} créditos · Potencia: {potencia}</p>
        <p role="status">Motor: {motor?.origen ?? "JavaScript (cargando WASM)"}</p>
        <button type="button" disabled={!motor || !equipo.length} onClick={medir}>Medir potencia JS y WASM</button>
        <button type="button" onClick={async () => { setMotor(await cargarMotor(import.meta.env.BASE_URL + "potencia-inexistente.wasm")); setMedicion(""); }}>Simular fallo de carga</button>
        <button type="button" onClick={async () => { setMotor(await cargarMotor(import.meta.env.BASE_URL + "potencia.wasm")); setMedicion(""); }}>Recargar motor</button>
        {medicion && <p role="status">{medicion}</p>}
        <p>Objetivo de práctica: {objetivoPotencia} · {potencia >= objetivoPotencia ? "Objetivo alcanzado" : "Objetivo pendiente"}</p>
        {avisoReclutamiento && <Aviso error>{avisoReclutamiento}</Aviso>}
        <p>Roles: {resumen.roles.join(", ") || "Ninguno"}</p>
        {ids.length === 0 ? <p>Recluta héroes para formar tu equipo.</p> : <ul>{equipo.map(heroe => <li key={heroe.id}>{heroe.nombre} <button type="button" onClick={() => { dispatch({ tipo: "retirar", id: heroe.id }); if (seleccionado?.id === heroe.id) setSeleccionado(null); setAvisoReclutamiento(""); }}>Retirar a {heroe.nombre}</button></li>)}</ul>}
        <fieldset>
          <legend>Roles requeridos (prueba local)</legend>
          {rolesDisponibles.map(rol => <label key={rol}><input type="checkbox" checked={rolesRequeridos.includes(rol)} onChange={evento => {
            const marcado = evento.currentTarget.checked;
            setRolesRequeridos(actual => marcado ? [...actual, rol] : actual.filter(requisito => requisito !== rol));
          }} /> {rol} </label>)}
          <p role="status">{rolesRequeridos.length === 0 ? "Selecciona los roles requeridos." : cumpleRoles ? "El equipo cumple los roles requeridos." : "Faltan roles requeridos."}</p>
        </fieldset>
      </section>
      <section className="superficie tema-formacion" aria-labelledby="titulo-mision">
        <h2 id="titulo-mision">Misión de práctica</h2>
        <p>Nombre: <span>{etiqueta.nombre}</span>{etiqueta.nombre === "" && <small> (nombre vacío)</small>}</p>
        <p>Presupuesto: {etiqueta.presupuesto} créditos · Saldo: {etiqueta.presupuesto - costeEquipo}</p>
        {(!misiones || misiones.estado === "error") && <button className="boton-primario" type="button" onClick={cargarMisiones}>Cargar misiones de práctica</button>}
        {misiones?.estado === "cargando" && <p role="status">Cargando misiones…</p>}
        {misiones?.estado === "error" && <p role="alert">{misiones.mensaje}</p>}
        {misiones?.estado === "listo" && <label>Elegir misión <select value={misionId ?? ""} onChange={evento => setMisionId(evento.currentTarget.value === "" ? null : Number(evento.currentTarget.value))}>
          <option value="">Sin misión</option>
          {misiones.datos.map(item => <option key={item.id} value={item.id}>{item.nombre === "" ? "(nombre vacío)" : item.nombre}</option>)}
        </select></label>}
      </section>
      <div className="catalogo">{heroesFiltrados.map(heroe => <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={manejarReclutamiento} />)}</div>
    </>}
  </>;
}
