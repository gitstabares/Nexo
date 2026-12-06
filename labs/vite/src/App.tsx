import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import { validarCatalogo } from "../../../packages/dominio/catalogo";
import { catalogoInvalido, catalogoValido } from "./fixtures/catalogo";

export function App() {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [seleccionado, setSeleccionado] = useState<Heroe | null>(null);
  const [intento, setIntento] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setCarga({ estado: "cargando" });
    const fixture = import.meta.env.DEV ? new URLSearchParams(window.location.search).get("fixture") : null;
    const obtenerCatalogo: Promise<unknown> = fixture === "invalido"
      ? Promise.resolve(catalogoInvalido)
      : fixture === "valido"
        ? Promise.resolve(catalogoValido)
        : fetch((import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo", { signal: controller.signal })
          .then(r => { if (!r.ok) throw new Error("No pudimos cargar los héroes"); return r.json(); });
    obtenerCatalogo
      .then(datos => {
        const heroes = validarCatalogo(datos);
        if (!controller.signal.aborted) setCarga({ estado: "listo", datos: heroes });
      })
      .catch((e: unknown) => {
        if (!controller.signal.aborted) setCarga({ estado: "error", mensaje: e instanceof Error ? e.message : String(e) });
      });
    return () => controller.abort();
  }, [intento]);
  return <main>
    <header><p>RETO 04 / MI LABORATORIO</p><h1>NEXO · Central de héroes</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>
    {carga.estado === "cargando" ? <p role="status">Buscando héroes…</p> : carga.estado === "error" ? <div role="alert"><p>{carga.mensaje}</p><button onClick={() => setIntento(n => n + 1)}>Reintentar</button></div> : <>
      <h2>{carga.datos.length} héroes disponibles</h2>
      <p role="status">{seleccionado ? `Héroe seleccionado: ${seleccionado.nombre}` : "Ningún héroe seleccionado"}</p>
      <div className="catalogo">{carga.datos.map(heroe => <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={setSeleccionado} />)}</div>
    </>}
  </main>;
}
