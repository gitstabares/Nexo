import Link from "next/link";
import { PlanificadorCliente } from "../../../components/PlanificadorCliente";
import { cargarCatalogoServidor } from "../../../lib/catalogoServidor";
import { API_NEXO } from "../../../lib/config";
import { leerMisiones } from "../../../lib/misiones";
import { validarCatalogo } from "../../../../../packages/dominio/catalogo";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import styles from "./formacion.module.css";

async function Escenario({ id }: { id: number }) {
  const datos = await cargarCatalogoServidor(API_NEXO);
  const mision = leerMisiones(datos).find(item => item.id === id);
  if (!mision) notFound();
  const heroes = validarCatalogo(datos);
  return <>
    <header className={styles.briefing}>
      <div><p className="kicker">PREPARACIÓN DEL ESCUADRÓN</p><h1>{mision.nombre}</h1></div>
      <p>Recluta tus unidades. Equilibra los roles. Prepara la operación.</p><details><summary>Objetivo y condiciones ↗</summary><dl className={styles.cifras}><div><dt>Presupuesto</dt><dd>{mision.presupuesto} créditos</dd></div><div><dt>Objetivo</dt><dd>{mision.objetivo}</dd></div><div><dt>Roles requeridos</dt><dd>{mision.rolesRequeridos.join(" · ") || "Sin requisitos específicos"}</dd></div></dl></details>
    </header>
    <PlanificadorCliente key={id} mision={mision} heroes={heroes} />
  </>;
}

export default async function Formacion({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numero = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numero) || numero <= 0) notFound();
  return <main className="pagina tema-formacion">
    <Link href="/">← Volver a la campaña</Link>
    <Suspense fallback={<p role="status">Cargando formación…</p>}><Escenario id={numero} /></Suspense>
  </main>;
}
