"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSesion } from "../../context/sesion";
import styles from "./page.module.css";

const ROLES = ["Vanguardia", "Control", "Soporte"];
const LUGARES = ["Puerto Cristal"];

type MisionCreada = { id?: number; nombre?: string };

function apiBase() {
  return (
    process.env.NEXT_PUBLIC_NEXO_API || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2"
  ).replace(/\/+$/, "");
}

export default function Coordinacion() {
  const { sesion } = useSesion();
  const [nombre, setNombre] = useState("");
  const [lugar, setLugar] = useState(LUGARES[0]);
  const [presupuesto, setPresupuesto] = useState("110");
  const [objetivo, setObjetivo] = useState("200");
  const [roles, setRoles] = useState<string[]>(["Vanguardia", "Control"]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [creada, setCreada] = useState<MisionCreada | null>(null);

  if (!sesion)
    return (
      <main className="pagina">
        <p>Inicia sesión para acceder a coordinación.</p>
        <Link href="/ingresar">Ingresar</Link>
      </main>
    );
  if (sesion.usuario.rol !== "coordinador")
    return (
      <main className="pagina">
        <p role="alert">Acceso denegado.</p>
      </main>
    );

  function alternarRol(rol: string) {
    setRoles((actual) =>
      actual.includes(rol) ? actual.filter((item) => item !== rol) : [...actual, rol],
    );
    setCreada(null);
  }

  async function publicar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError("");
    setCreada(null);
    const presupuestoNumero = Number(presupuesto);
    const objetivoNumero = Number(objetivo);
    if (!nombre.trim()) {
      setError("Escribe el nombre de la misión.");
      return;
    }
    if (!Number.isInteger(presupuestoNumero) || presupuestoNumero < 1 || presupuestoNumero > 1000) {
      setError("El presupuesto debe ser un entero entre 1 y 1000.");
      return;
    }
    if (!Number.isInteger(objetivoNumero) || objetivoNumero < 1 || objetivoNumero > 400) {
      setError("El objetivo de potencia debe ser un entero entre 1 y 400.");
      return;
    }
    if (!roles.length) {
      setError("Selecciona al menos un rol requerido.");
      return;
    }

    setCargando(true);
    try {
      const respuesta = await fetch(apiBase() + "/misiones", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${sesion?.token}` },
        body: JSON.stringify({
          nombre: nombre.trim(),
          lugar,
          presupuesto: presupuestoNumero,
          objetivo: objetivoNumero,
          rolesRequeridos: roles,
        }),
      });
      let cuerpo: {
        error?: { mensaje?: unknown };
        mensaje?: unknown;
        mision?: MisionCreada;
        data?: MisionCreada;
        id?: number;
        nombre?: string;
      } | null = null;
      try {
        cuerpo = await respuesta.json();
      } catch {
        /* respuestas sin JSON */
      }
      if (!respuesta.ok) {
        const mensaje =
          cuerpo?.error?.mensaje ??
          cuerpo?.mensaje ??
          (respuesta.status === 403
            ? "No tienes permiso para publicar misiones."
            : respuesta.status === 400
              ? "Revisa los datos del formulario."
              : `No se pudo publicar la misión (HTTP ${respuesta.status}).`);
        throw new Error(typeof mensaje === "string" ? mensaje : "La API rechazó la solicitud.");
      }
      setCreada(cuerpo?.mision ?? cuerpo?.data ?? cuerpo ?? { nombre: nombre.trim() });
      setNombre("");
      setRoles(["Vanguardia", "Control"]);
    } catch (fallo) {
      setError(fallo instanceof Error ? fallo.message : "No fue posible conectar con la API.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className={`pagina ${styles.pagina}`}>
      <p className={styles.kicker}>Vista de coordinación</p>
      <h1 className={styles.titulo}>Publicar misión</h1>
      <form className={styles.formulario} onSubmit={publicar}>
        <label className={styles.campo}>
          <span>Nombre de la misión</span>
          <input
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value);
              setCreada(null);
            }}
            placeholder="Ej. Defensa del reactor norte"
            maxLength={120}
            required
          />
        </label>

        <label className={styles.campo}>
          <span>Lugar</span>
          <select value={lugar} onChange={(e) => setLugar(e.target.value)} required>
            {LUGARES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <div className={styles.fila}>
          <label className={styles.campo}>
            <span>Presupuesto (1 a 1000)</span>
            <input
              type="number"
              min={1}
              max={1000}
              step={1}
              value={presupuesto}
              onChange={(e) => setPresupuesto(e.target.value)}
              required
            />
          </label>
          <label className={styles.campo}>
            <span>Objetivo de potencia (1 a 400)</span>
            <input
              type="number"
              min={1}
              max={400}
              step={1}
              value={objetivo}
              onChange={(e) => setObjetivo(e.target.value)}
              required
            />
          </label>
        </div>

        <fieldset className={styles.roles}>
          <legend>Roles requeridos (sin repetir)</legend>
          <div className={styles.listaRoles}>
            {ROLES.map((rol) => (
              <label key={rol} className={styles.rol}>
                <input
                  type="checkbox"
                  checked={roles.includes(rol)}
                  onChange={() => alternarRol(rol)}
                />
                <span>{rol}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        {creada && (
          <p className={styles.exito} role="status">
            Misión publicada correctamente
            {typeof creada.id === "number" ? ` · ID ${creada.id}` : ""}.
          </p>
        )}

        <button className={styles.publicar} type="submit" disabled={cargando}>
          {cargando ? "Publicando…" : "Publicar misión"}
        </button>
      </form>
    </main>
  );
}
