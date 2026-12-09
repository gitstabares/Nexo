import Link from "next/link";
import { Suspense } from "react";
import { cargarMisiones } from "../lib/misionesServidor";
import { MisionesCampana } from "../components/MisionesCampana";
import styles from "./campana.module.css";

async function Operaciones() {
  const misiones = await cargarMisiones().catch(() => null);
  if (misiones === null) {
    return <div className="superficie" role="status">No se pudieron consultar las misiones. <Link href="/">Volver a consultar</Link> o <Link href="/catalogo">explorar el catálogo</Link>.</div>;
  }
  return <MisionesCampana misiones={misiones} />;
}

export default function Campana() {
  return <main className="pagina">
    <section className={styles.portada} aria-labelledby="titulo-portada">
      <div className={styles.contenido}>
        <p className="kicker">Ciudad Nexo / Sector 07</p>
        <h1 id="titulo-portada">Forma tu escuadrón. Protege la ciudad.</h1>
        <p>Recluta hasta cuatro héroes, combina sus habilidades y prepara un equipo para las misiones disponibles.</p>
        <a className="boton-primario" href="#misiones">Explorar misiones</a>
      </div>
      <div className={styles.ciudad} aria-hidden="true"><span>NEXO</span><span>SECTOR 07 · CENTRAL DE OPERACIONES</span></div>
    </section>
    <section id="misiones" className={styles.misiones} aria-labelledby="titulo-misiones">
      <p className="kicker">Campaña · Operaciones</p>
      <h2 id="titulo-misiones">Misiones disponibles</h2>
      <Suspense fallback={<p role="status">Cargando misiones…</p>}><Operaciones /></Suspense>
    </section>
  </main>;
}
