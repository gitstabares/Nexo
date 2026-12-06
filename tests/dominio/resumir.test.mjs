import { test } from "node:test";
import assert from "node:assert/strict";
import { resumirEquipo } from "../../packages/dominio/resumir.ts";

const equipo = [
  { id: 1, nombre: "Bruma", rol: "Soporte", coste: 20, fuerza: 60, inteligencia: 80, velocidad: 70 },
  { id: 2, nombre: "Nova", rol: "Ataque", coste: 30, fuerza: 80, inteligencia: 60, velocidad: 70 },
  { id: 3, nombre: "Eco", rol: "Soporte", coste: 40, fuerza: 71, inteligencia: 71, velocidad: 71 },
];

test("equipo vacío", () => {
  assert.deepEqual(resumirEquipo([]), { coste: 0, potencia: 0, roles: [] });
});
test("tres héroes: coste 90 y potencia 211", () => {
  const { coste, potencia } = resumirEquipo(equipo);
  assert.equal(coste, 90);
  assert.equal(potencia, 211);
});
test("roles únicos en orden de aparición", () => {
  assert.deepEqual(resumirEquipo(equipo).roles, ["Soporte", "Ataque"]);
});
test("redondea solo después de sumar todas las estadísticas", () => {
  const fraccionarios = equipo.slice(0, 2).map(h => ({ ...h, fuerza: 1, inteligencia: 0, velocidad: 0 }));
  assert.equal(resumirEquipo(fraccionarios).potencia, 1);
});
