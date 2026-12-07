import { test } from "node:test";
import assert from "node:assert/strict";
import { equipoReducer } from "../../packages/dominio/equipoReducer.ts";
import { recuperarEquipo } from "../../packages/dominio/persistenciaEquipo.ts";

test("añade IDs sin mutar el estado", () => {
  const estado = Object.freeze([1]);
  const siguiente = equipoReducer(estado, { tipo: "añadir", id: 2 });
  assert.deepEqual(siguiente, [1, 2]);
  assert.deepEqual(estado, [1]);
  assert.notStrictEqual(siguiente, estado);
});
test("retira IDs sin mutar", () => {
  const estado = Object.freeze([1, 2]);
  assert.deepEqual(equipoReducer(estado, { tipo: "retirar", id: 1 }), [2]);
  assert.deepEqual(estado, [1, 2]);
});
test("rechaza duplicados y quinto integrante", () => {
  const estado = Object.freeze([1, 2, 3, 4]);
  assert.strictEqual(equipoReducer(estado, { tipo: "añadir", id: 1 }), estado);
  assert.strictEqual(equipoReducer(estado, { tipo: "añadir", id: 5 }), estado);
  assert.deepEqual(equipoReducer([1, 2, 3], { tipo: "añadir", id: 4 }), [1, 2, 3, 4]);
});
test("vacía el equipo sin mutación", () => {
  const estado = Object.freeze([1, 2]);
  assert.deepEqual(equipoReducer(estado, { tipo: "vaciar" }), []);
  assert.deepEqual(estado, [1, 2]);
});
test("recupera el estado después de guardar, retirar y vaciar", () => {
  let estado = recuperarEquipo(JSON.stringify([1, 2]));
  estado = equipoReducer(estado, { tipo: "retirar", id: 1 });
  assert.deepEqual(recuperarEquipo(JSON.stringify(estado)), [2]);
  assert.deepEqual(recuperarEquipo(JSON.stringify(equipoReducer(estado, { tipo: "vaciar" }))), []);
});
test("descarta datos inválidos, duplicados y exceso de IDs", () => {
  assert.deepEqual(recuperarEquipo('[1,1,"2",2,null,3,4,5]'), [1,2,3,4]);
  assert.deepEqual(recuperarEquipo("{"), []);
  assert.deepEqual(recuperarEquipo("{}"), []);
  assert.deepEqual(recuperarEquipo(null), []);
});
