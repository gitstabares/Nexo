"use client";

import styles from "./Cabecera.module.css";
import Link from "next/link";
import { useState, useRef } from "react";
import { cerrarSesion } from "../lib/autenticacion";
import { usePathname } from "next/navigation";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";

const enlaces = [
  { href: "/", texto: "Campaña" },
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/informacion", texto: "Información" },
  { href: "/equipos", texto: "Mis equipos" },
];

export function Cabecera() {
  const ruta = usePathname();
  const { ids } = useEquipo();
  const { sesion, limpiarSesion, avisoSesion } = useSesion();
  const [saliendo, setSaliendo] = useState(false);
  const [error, setError] = useState("");
  const bloqueo = useRef(false);
  async function salir() {
    if (!sesion || bloqueo.current) return;
    const token = sesion.token;
    bloqueo.current = true;
    setSaliendo(true);
    setError("");
    try {
      await cerrarSesion(token);
      limpiarSesion(token);
    } catch (e) {
      if (e instanceof Error && "status" in e && e.status === 401) limpiarSesion(token);
      else setError(e instanceof Error ? e.message : String(e));
    } finally {
      bloqueo.current = false;
      setSaliendo(false);
    }
  }
  const actual = (href: string) => (ruta === href ? "page" : undefined);

  return (
    <header className={styles.cabecera}>
      <Link href="/" className={styles.marca}>
        NEXO<span className={styles.submarca}>OPERATIONS NETWORK</span>
      </Link>
      <nav aria-label="Principal">
        <Link href="/" aria-current={actual("/")}>Campaña</Link>
        <Link href={ruta.startsWith("/formacion/") ? ruta : "/formacion/1"} aria-current={ruta.startsWith("/formacion/") ? "page" : undefined}>Sala de mando <b>{ids.length}</b></Link>
        <a href="https://frontend-ucaldas-yanethm.fly.dev/modulo-6/reto-nexo">El reto ↗</a>
        {enlaces.filter(e => e.href !== "/").map((enlace) => (
          <Link key={enlace.href} href={enlace.href} aria-current={actual(enlace.href)}>
            {enlace.texto}
          </Link>
        ))}
        {sesion?.usuario.rol === "coordinador" && (
          <Link href="/coordinacion" aria-current={actual("/coordinacion")}>
            Coordinación
          </Link>
        )}
      </nav>
      <span className={styles.estado}>CENTRAL NEXO</span>
      {sesion ? (
        <div className={styles.sesion}>
          <span>{sesion.usuario.usuario}</span>
          <button type="button" className="boton-primario" disabled={saliendo} onClick={salir}>
            {saliendo ? "Saliendo…" : "Salir"}
          </button>
          {saliendo && <p role="status">Cerrando sesión…</p>}
          {error && <p role="alert">{error}. Puedes reintentar con Salir.</p>}
          {avisoSesion && <p role="alert">{avisoSesion}</p>}
        </div>
      ) : (
        <Link href="/ingresar" className="boton-primario">
          Ingresar
        </Link>
      )}
    </header>
  );
}
