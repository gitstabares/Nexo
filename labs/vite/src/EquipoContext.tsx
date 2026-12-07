import { createContext, useContext, useEffect, useReducer, useState } from "react";
import type { Dispatch, ReactNode } from "react";
import { equipoReducer } from "../../../packages/dominio/equipoReducer";
import type { Accion } from "../../../packages/dominio/equipoReducer";
import { recuperarEquipo } from "../../../packages/dominio/persistenciaEquipo";

const CLAVE = "nexo.equipo.ids.v1";
const EquipoContext = createContext<{ ids: number[]; dispatch: Dispatch<Accion>; avisoGuardado: string } | null>(null);

export function EquipoProvider({ children }: { children: ReactNode }) {
  const [ids, dispatch] = useReducer(equipoReducer, undefined, () => {
    try {
      return recuperarEquipo(localStorage.getItem(CLAVE));
    } catch {
      return [];
    }
  });
  const [avisoGuardado, setAvisoGuardado] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(ids));
      setAvisoGuardado("");
    } catch {
      setAvisoGuardado("No se pudo guardar el equipo en este navegador.");
    }
  }, [ids]);

  return <EquipoContext.Provider value={{ ids, dispatch, avisoGuardado }}>{children}</EquipoContext.Provider>;
}

export function useEquipo() {
  const contexto = useContext(EquipoContext);
  if (!contexto) throw new Error("useEquipo requiere EquipoProvider");
  return contexto;
}
