import { Suspense } from "react";
import Image from "next/image";
import { cargarMisiones } from "../lib/misionesServidor";
import { MisionesCampana } from "../components/MisionesCampana";
import { recursos } from "../lib/referencia";
import styles from "./campana.module.css";

async function Operaciones() {
  const misiones = await cargarMisiones();
  return <MisionesCampana misiones={misiones} />;
}

export default function Campana() {
  return <main id="inicio">
    <section className={styles.portada} aria-labelledby="titulo-portada">
      <Image src={recursos + "/guardianes.png"} alt="Tres guardianes de Ciudad Nexo en una azotea al anochecer" fill sizes="100vw" preload unoptimized className={styles.imagen} />
      <div className={styles.contenido}>
        <p className="kicker">CIUDAD NEXO / SECTOR 07</p>
        <h1 id="titulo-portada">El mañana<br />necesita<br /><em>un equipo.</em></h1>
        <p>Elige a quienes harán la diferencia.<br />Forma tu escuadrón. Protege la ciudad.</p>
        <a className="boton-primario" href="#misiones">Elegir una misión ↗</a>
      </div>
      <div className={styles.pie}><span>01 / PROTOCOLO AMANECER</span><span>18 AGENTES · 6 MISIONES</span></div>
    </section>
    <div className={styles.cinta}><span>UN UNIVERSO ORIGINAL</span><p>Distintos poderes. Un mismo propósito.</p><span>RETO 04 / FRONTEND</span></div>
    <section id="misiones" className="pagina" aria-labelledby="titulo-misiones">
      <div className={styles.titulo}><div><p className="kicker">01 / EL OBJETIVO</p><h2 id="titulo-misiones">La ciudad no espera.</h2></div><p>Conoce el objetivo y sus condiciones.<br />Abre una misión antes de reunir a tu equipo.</p></div>
      <Suspense fallback={<p role="status">Cargando misiones…</p>}><Operaciones /></Suspense>
    </section>
  </main>;
}
