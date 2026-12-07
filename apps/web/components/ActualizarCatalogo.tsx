"use client";
import { useState, useTransition } from "react";
import { actualizarCatalogo } from "../app/catalogo/acciones";

export function ActualizarCatalogo({ pagina }: { pagina: number }) {
  const [pendiente, iniciar] = useTransition();
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  return <div>
    <button type="button" disabled={pendiente} onClick={() => iniciar(async () => {
      setError(""); setMensaje("");
      try {
        const inicio = performance.now();
        await actualizarCatalogo(pagina);
        setMensaje("Catálogo actualizado en " + (performance.now() - inicio).toFixed(1) + " ms");
      } catch (e) { setError(e instanceof Error ? e.message : String(e)); }
    })}>{pendiente ? "Actualizando…" : "Actualizar"}</button>
    {mensaje && <p role="status">{mensaje}</p>}
    {error && <p role="alert">{error}</p>}
  </div>;
}
