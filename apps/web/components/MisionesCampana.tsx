"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import type { Mision } from "../../../packages/dominio/tipos";
import { fichaMision, escenarioMision, recursos } from "../lib/referencia";
import styles from "./MisionesCampana.module.css";
import Image from "next/image";

export function MisionesCampana({ misiones }: { misiones: Mision[] }) {
  const [actual, setActual] = useState<Mision>();
  const dialogo = useRef<HTMLDialogElement>(null);
  return (
    <>
      {!misiones.length && <p role="status">No hay misiones disponibles.</p>}
      <div className={styles.lista}>
        {misiones.map((mision) => {
          const ficha = fichaMision(mision.nombre);
          const escenario = escenarioMision(mision.nombre);
          return (
            <button
              key={mision.id}
              type="button"
              className={styles.mision}
              aria-label={`Ver misión ${mision.nombre} y sus requisitos`}
              onClick={() => {
                setActual(mision);
                dialogo.current?.showModal();
              }}
            >
              <div className={styles.escenario}>
                {escenario && (
                  <Image
                    src={recursos + "/ciudad-misiones.png"}
                    alt=""
                    {...escenario}
                    fill
                    unoptimized
                    loading="lazy"
                    className={styles.imagen}
                  />
                )}
                <span className={styles.riesgo}>
                  {ficha ? "Riesgo " + ficha[0].toLowerCase() : "Operación " + mision.id}
                </span>
              </div>
              <div className={styles.resumen}>
                <small>OPERACIÓN {String(mision.id).padStart(2, "0")}</small>
                <h3>{mision.nombre}</h3>
                <p>{ficha?.[1]}</p>
                <div className={styles.cifras}>
                  <span>
                    <b>2–4</b> héroes
                  </span>
                  <span>
                    <b>{mision.presupuesto}</b> créditos máx.
                  </span>
                  <span>
                    <b>{mision.objetivo}</b> potencia mín.
                  </span>
                </div>
                <div className={styles.roles}>
                  Necesitas{" "}
                  {mision.rolesRequeridos.map((rol) => (
                    <strong key={rol}>{rol}</strong>
                  ))}
                </div>
                <span className={styles.abrir}>Ver briefing y requisitos ↗</span>
              </div>
            </button>
          );
        })}
      </div>
      <dialog ref={dialogo} className={styles.briefing} aria-label="Briefing y requisitos">
        {actual && (
          <>
            <p className="kicker">Briefing de la misión</p>
            <h2>{actual.nombre}</h2>
            <p>{fichaMision(actual.nombre)?.[1]}</p>
            <p>
              2–4 héroes · Máximo {actual.presupuesto} créditos · Mínimo {actual.objetivo} puntos
            </p>
            <p>Roles: {actual.rolesRequeridos.join(" + ")}</p>
            <Link
              className="boton-primario"
              href={`/formacion/${actual.id}`}
              onClick={() => dialogo.current?.close()}
            >
              Formar escuadrón ↗
            </Link>
          </>
        )}
        <form method="dialog">
          <button>Cerrar</button>
        </form>
      </dialog>
    </>
  );
}
