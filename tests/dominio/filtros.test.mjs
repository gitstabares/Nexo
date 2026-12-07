import { test } from "node:test";
import assert from "node:assert/strict";
import { serializarFiltros, leerFiltros, validarFormularioFiltros } from "../../packages/dominio/filtros.ts";

test("conserva ñ, espacios y & al decodificar", () => {
  const consulta = serializarFiltros("Niña & Bruma", "Ataque & defensa");
  assert.deepEqual(leerFiltros(consulta), { nombre: "Niña & Bruma", rol: "Ataque & defensa" });
});
test("incluye las claves nombre y rol", () => {
  const params = new URLSearchParams(serializarFiltros("Bruma", "Soporte"));
  assert.equal(params.get("nombre"), "Bruma");
  assert.equal(params.get("rol"), "Soporte");
});
test("admite filtros vacíos", () => {
  assert.equal(serializarFiltros("", ""), "nombre=&rol=");
  assert.deepEqual(leerFiltros(""), { nombre: "", rol: "" });
});
test("compatibilidad con búsqueda anterior y límite de URL", () => {
  assert.equal(leerFiltros("?q=Bruma").nombre, "Bruma");
  assert.equal(leerFiltros("?nombre=" + "a".repeat(121)).nombre.length, 120);
});
test("FormData válido conserva caracteres y campos vacíos", () => {
  const datos = new FormData();
  datos.set("nombre", "Niña & Bruma");
  datos.set("rol", "");
  assert.deepEqual(validarFormularioFiltros(datos), { nombre: "Niña & Bruma", rol: "" });
});
test("FormData rechaza faltantes, archivos, duplicados y textos largos", () => {
  const datos = new FormData();
  assert.throws(() => validarFormularioFiltros(datos));
  datos.set("rol", "");
  datos.set("nombre", new Blob(["texto"]));
  assert.throws(() => validarFormularioFiltros(datos));
  datos.set("nombre", "a".repeat(121));
  assert.throws(() => validarFormularioFiltros(datos));
  datos.set("nombre", "Bruma");
  datos.append("nombre", "Nova");
  assert.throws(() => validarFormularioFiltros(datos));
});
