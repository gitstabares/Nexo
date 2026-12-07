import { test } from "node:test";
import assert from "node:assert/strict";
import { etiquetaMision } from "../../packages/dominio/etiqueta.ts";

test("sin misión usa los valores predeterminados", () => {
  assert.deepEqual(etiquetaMision(), { nombre: "Sin misión", presupuesto: 100 });
});
test("conserva presupuesto cero", () => {
  assert.deepEqual(etiquetaMision({ nombre: "Prueba", presupuesto: 0 }), { nombre: "Prueba", presupuesto: 0 });
});
test("conserva nombre vacío", () => {
  assert.deepEqual(etiquetaMision({ nombre: "", presupuesto: 50 }), { nombre: "", presupuesto: 50 });
});
test("propiedades nulas usan los valores predeterminados", () => {
  assert.deepEqual(etiquetaMision({ nombre: null, presupuesto: null }), { nombre: "Sin misión", presupuesto: 100 });
});
test("propiedades ausentes y valores normales", () => {
  assert.deepEqual(etiquetaMision({ presupuesto: 75 }), { nombre: "Sin misión", presupuesto: 75 });
});
