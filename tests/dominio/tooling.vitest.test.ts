import { describe, expect, it } from "vitest";
import { equipoReducer } from "@dominio/equipoReducer";
import { serializarFiltros } from "@dominio/filtros";
import { etiquetaMision } from "@dominio/etiqueta";

describe("contratos de dominio", () => {
  it("añade un ID sin mutar el equipo", () => {
    const equipo = [1];
    expect(equipoReducer(equipo, { tipo: "añadir", id: 2 })).toEqual([1, 2]);
    expect(equipo).toEqual([1]);
  });
  it("codifica filtros compartibles", () => {
    const params = new URLSearchParams(serializarFiltros("Niña & Bruma", ""));
    expect(params.get("nombre")).toBe("Niña & Bruma");
    expect(params.get("rol")).toBe("");
  });
  it("conserva valores falsy válidos", () => {
    expect(etiquetaMision({ nombre: "", presupuesto: 0 })).toEqual({ nombre: "", presupuesto: 0 });
  });
});
