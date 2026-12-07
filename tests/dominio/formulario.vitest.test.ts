import { describe, expect, it } from "vitest";
import { equipoSchema, leerFormulario } from "../../apps/web/lib/formulario";
import { validarReglasEquipo } from "../../apps/web/lib/reglasEquipo";

describe("formulario de equipo", () => {
  it("recorta nombre y convierte todos los IDs", () => {
    const form = new FormData();
    form.set("nombre", " Equipo norte ");
    form.append("integrantes", "2");
    form.append("integrantes", "9");
    expect(leerFormulario(form)).toEqual({ success: true, data: { nombre: "Equipo norte", integrantes: [2, 9] } });
  });
  it.each([[1, 2], [1, 2, 3, 4]].map(ids => [ids]))("acepta límites de integrantes %j", integrantes => {
    expect(equipoSchema.safeParse({ nombre: "Norte", integrantes }).success).toBe(true);
  });
  it.each([[1], [1, 2, 3, 4, 5], [2, 2], [0, 2], [-1, 2], [1.5, 2], [NaN, 2]].map(ids => [ids]))("rechaza integrantes %j", integrantes => {
    expect(equipoSchema.safeParse({ nombre: "Norte", integrantes }).success).toBe(false);
  });
  it.each(["AB", " ".repeat(5), "x".repeat(61)])("rechaza nombre inválido", nombre => {
    expect(equipoSchema.safeParse({ nombre, integrantes: [2, 9] }).success).toBe(false);
  });
  it("rechaza campos ausentes y archivos", () => {
    const form = new FormData();
    expect(leerFormulario(form).success).toBe(false);
    form.set("nombre", "Norte");
    form.append("integrantes", new Blob(["2"]));
    form.append("integrantes", "9");
    expect(leerFormulario(form).success).toBe(false);
  });
  it("valida presupuesto, roles y héroes desconocidos", () => {
    const heroes = [{id:2,nombre:"Raíz",rol:"tanque",coste:40,fuerza:1,inteligencia:1,velocidad:1},{id:9,nombre:"Bruma",rol:"soporte",coste:30,fuerza:1,inteligencia:1,velocidad:1}];
    expect(validarReglasEquipo([2,9], heroes, {presupuesto:70,rolesRequeridos:["tanque"]})).toEqual([]);
    expect(validarReglasEquipo([2,9], heroes, {presupuesto:69,rolesRequeridos:["ataque"]})).toHaveLength(2);
    expect(validarReglasEquipo([2,99], heroes, {presupuesto:100,rolesRequeridos:[]})).toHaveLength(1);
  });
});
