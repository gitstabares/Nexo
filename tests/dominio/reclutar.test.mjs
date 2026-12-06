import { test } from "node:test";
import assert from "node:assert/strict";
import { reclutar, sumarCreditos } from "../../packages/dominio/reclutar.ts";

const heroe = id => ({ id, nombre: `Héroe ${id}`, rol: "Soporte", coste: id * 10, fuerza: 60, inteligencia: 80, velocidad: 70 });

test("añade sin mutar el array congelado ni sus integrantes", () => {
  const primero = Object.freeze(heroe(1));
  const segundo = Object.freeze(heroe(2));
  const equipo = Object.freeze([primero]);
  const resultado = reclutar(equipo, segundo);
  assert.notStrictEqual(resultado, equipo);
  assert.deepEqual(equipo, [heroe(1)]);
  assert.deepEqual(resultado, [heroe(1), heroe(2)]);
});
test("rechaza duplicados por ID conservando la referencia", () => {
  const equipo = Object.freeze([heroe(1)]);
  assert.strictEqual(reclutar(equipo, { ...heroe(1), nombre: "Otro" }), equipo);
});
test("admite el cuarto integrante", () => {
  const equipo = Object.freeze([heroe(1), heroe(2), heroe(3)]);
  assert.equal(reclutar(equipo, heroe(4)).length, 4);
  assert.equal(equipo.length, 3);
});
test("rechaza un quinto integrante", () => {
  const equipo = Object.freeze([heroe(1), heroe(2), heroe(3), heroe(4)]);
  assert.strictEqual(reclutar(equipo, heroe(5)), equipo);
});
test("rest suma 20 + 30 + 40", () => {
  assert.equal(sumarCreditos(20, 30, 40), 90);
});
test("rest vacío devuelve cero", () => {
  assert.equal(sumarCreditos(), 0);
});
