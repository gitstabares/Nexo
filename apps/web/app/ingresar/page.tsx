"use client";
import styles from "../../components/Formularios.module.css";

import { useState, useRef, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { iniciarSesion, registrarUsuario } from "../../lib/autenticacion";
import { useSesion } from "../../context/sesion";

export default function Ingresar() {
  const [registro, setRegistro] = useState(false);
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const bloqueo = useRef(false);
  const { guardarSesion } = useSesion();
  const router = useRouter();
  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (bloqueo.current) return;
    bloqueo.current = true;
    setCargando(true);
    setError("");
    try {
      const sesion = await (registro ? registrarUsuario : iniciarSesion)({ usuario, clave });
      guardarSesion(sesion);
      setClave("");
      router.replace("/");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      bloqueo.current = false;
      setCargando(false);
    }
  }
  return <main className="pagina">
    <h1>{registro ? "Registrar cuenta" : "Ingresar"}</h1>
    <form className={styles.formulario} onSubmit={enviar}>
      <fieldset disabled={cargando}>
        <label>Alias <input required autoComplete="username" value={usuario} onChange={e => setUsuario(e.currentTarget.value)} /></label>
        <label>Clave <input required type="password" autoComplete={registro ? "new-password" : "current-password"} value={clave} onChange={e => setClave(e.currentTarget.value)} /></label>
        <button className="boton-primario" type="submit">{registro ? "Registrar cuenta" : "Ingresar"}</button>
        <button type="button" onClick={() => { setRegistro(v => !v); setError(""); }}>{registro ? "Ya tengo cuenta" : "Crear cuenta"}</button>
      </fieldset>
    </form>
    {cargando && <p role="status">{registro ? "Registrando…" : "Ingresando…"}</p>}
    {error && <p role="alert">{error}</p>}
  </main>;
}
