import { test } from "node:test";
import assert from "node:assert/strict";
import { equipoReducer } from "../../packages/dominio/equipoReducer.ts";

const heroe = id => ({ id, nombre: "Héroe " + id, rol: "Soporte", coste: 20, fuerza: 60, inteligencia: 60, velocidad: 60 });

test("recluta sin mutar el estado congelado", () => {
  const equipo = Object.freeze([heroe(1)]);
  const siguiente = equipoReducer(equipo, { tipo: "reclutar", heroe: heroe(2) });
  assert.deepEqual(siguiente, [heroe(1), heroe(2)]);
  assert.deepEqual(equipo, [heroe(1)]);
  assert.notStrictEqual(siguiente, equipo);
});
test("rechaza duplicados y quinto integrante", () => {
  const equipo = [1, 2, 3, 4].map(heroe);
  assert.strictEqual(equipoReducer(equipo, { tipo: "reclutar", heroe: heroe(1) }), equipo);
  assert.strictEqual(equipoReducer(equipo, { tipo: "reclutar", heroe: heroe(5) }), equipo);
});
test("retira por ID sin mutar y conserva referencia si no existe", () => {
  const equipo = Object.freeze([heroe(1), heroe(2)]);
  assert.deepEqual(equipoReducer(equipo, { tipo: "retirar", id: 1 }), [heroe(2)]);
  assert.equal(equipo.length, 2);
  assert.strictEqual(equipoReducer(equipo, { tipo: "retirar", id: 9 }), equipo);
});
