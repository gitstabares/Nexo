import { describe, expect, it } from "vitest";
import { equipoReducer } from "@dominio/equipoReducer";
import { probarReducer } from "./equipo.contrato";

type Reducer = Parameters<typeof probarReducer>[0];
const correcto: Reducer = (estado, accion) => {
  if (accion.tipo === "vaciar") return equipoReducer(estado, { tipo: "vaciar" });
  if ((accion.tipo === "añadir" || accion.tipo === "retirar") && typeof accion.id === "number") {
    return equipoReducer(estado, { tipo: accion.tipo, id: accion.id });
  }
  throw new Error("Acción inválida");
};

describe("contrato del equipo", () => {
  it("acepta el reducer real", () => expect(probarReducer(correcto)).toBe(true));
  const defectos: [string, Reducer][] = [
    ["duplicados", (e, a) => a.tipo === "añadir" && a.id !== undefined && e.includes(a.id) ? [...e, a.id] : correcto(e, a)],
    ["quinto integrante", (e, a) => a.tipo === "añadir" && a.id !== undefined && e.length === 4 ? [...e, a.id] : correcto(e, a)],
    ["mutación", (e, a) => { const r = correcto(e, a); e.splice(0, e.length, ...r); return e; }],
    ["retirada defectuosa", (e, a) => a.tipo === "retirar" ? e : correcto(e, a)],
    ["vaciado defectuoso", (e, a) => a.tipo === "vaciar" ? e : correcto(e, a)],
    ["excepción", () => { throw new Error("fallo"); }],
  ];
  it.each(defectos)("rechaza %s", (_nombre, reducer) => expect(probarReducer(reducer)).toBe(false));
});
