import { test } from "node:test";
import assert from "node:assert/strict";
import { filtrarHeroes } from "../../packages/dominio/filtrar.ts";

const heroes = [
  { id: 1, nombre: "Bruma", rol: "Soporte", coste: 100, fuerza: 60, inteligencia: 80, velocidad: 70 },
  { id: 2, nombre: "Nova", rol: "Ataque", coste: 120, fuerza: 80, inteligencia: 60, velocidad: 90 },
];

test("BRUMA encuentra Bruma", () => {
  assert.deepEqual(filtrarHeroes(heroes, "BRUMA"), [heroes[0]]);
});

test("búsqueda vacía conserva los héroes", () => {
  assert.deepEqual(filtrarHeroes(heroes, ""), heroes);
});

test("nombre inexistente devuelve []", () => {
  assert.deepEqual(filtrarHeroes(heroes, "inexistente"), []);
});

test("ignora espacios externos y admite coincidencias parciales", () => {
  assert.deepEqual(filtrarHeroes(heroes, "  BRU  "), [heroes[0]]);
});

test("no modifica el catálogo original", () => {
  const original = [...heroes];
  filtrarHeroes(heroes, "Nova");
  assert.deepEqual(heroes, original);
});
