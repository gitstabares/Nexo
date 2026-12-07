"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import { obtenerUsuarioActual, type Sesion, type Usuario } from "../lib/autenticacion";
export type { Sesion, Usuario };

type ValorSesion = {
  sesion: Sesion | null;
  guardarSesion: (sesion: Sesion) => void;
  limpiarSesion: (token?: string) => void;
  avisoSesion: string;
};

const SesionContext = createContext<ValorSesion | null>(null);

export function SesionProveedor({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion | null>(null);
  const [avisoSesion, setAvisoSesion] = useState("");
  const limpiarSesion = useCallback((token?: string) => {
    setSesion(actual => !token || actual?.token === token ? null : actual);
  }, []);
  const token = sesion?.token;
  useEffect(() => {
    if (!token) return;
    let vigente = true;
    obtenerUsuarioActual(token).then(usuario => {
      if (vigente) setSesion(actual => actual?.token === token ? { ...actual, usuario } : actual);
    }).catch(error => {
      if (!vigente) return;
      if (error?.status === 401) limpiarSesion(token);
      else setAvisoSesion(error instanceof Error ? error.message : String(error));
    });
    return () => { vigente = false; };
  }, [token, limpiarSesion]);
  return <SesionContext.Provider value={{
    sesion,
    guardarSesion: nueva => { setAvisoSesion(""); setSesion(nueva); },
    limpiarSesion,
    avisoSesion,
  }}>{children}</SesionContext.Provider>;
}

export function useSesion() {
  const valor = useContext(SesionContext);
  if (!valor) throw new Error("useSesion se usa dentro de SesionProveedor.");
  return valor;
}
