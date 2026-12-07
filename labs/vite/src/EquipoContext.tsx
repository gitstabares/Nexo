import { createContext, useContext, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { equipoReducer } from "../../../packages/dominio/equipoReducer";
import type { AccionEquipo } from "../../../packages/dominio/equipoReducer";

const EquipoContext = createContext<{ equipo: Heroe[]; dispatch: Dispatch<AccionEquipo> } | null>(null);

export function EquipoProvider({ children }: { children: ReactNode }) {
  const [equipo, dispatch] = useReducer(equipoReducer, []);
  return <EquipoContext.Provider value={{ equipo, dispatch }}>{children}</EquipoContext.Provider>;
}

export function useEquipo() {
  const contexto = useContext(EquipoContext);
  if (!contexto) throw new Error("useEquipo requiere EquipoProvider");
  return contexto;
}
