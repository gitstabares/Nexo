import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizarIds } from "../../packages/dominio/normalizarIds.ts";
import { recuperarEquipo } from "../../packages/dominio/persistenciaEquipo.ts";

test("no convierte tipos ni admite números inválidos", () => {
  assert.deepEqual(normalizarIds([2,"2",0,-3,1.5,true,2,9,NaN,Infinity,-Infinity,null,{},[4]]), [2,9]);
});
test("rechaza entradas que no son arrays", () => {
  for (const valor of [null, undefined, "2", 2, {}, true]) assert.deepEqual(normalizarIds(valor), []);
});
test("conserva orden y no muta", () => {
  const entrada = Object.freeze([9,2,9,3,2]);
  const salida = normalizarIds(entrada);
  assert.deepEqual(salida,[9,2,3]);
  assert.deepEqual(entrada,[9,2,9,3,2]);
  assert.notEqual(salida,entrada);
});
test("devuelve arrays independientes", () => {
  assert.notEqual(normalizarIds([]),normalizarIds([]));
  assert.deepEqual(normalizarIds([1]),[1]);
});
test("recupera selección importada respetando máximo cuatro e IDs seguros", () => {
  assert.deepEqual(recuperarEquipo('[2,"2",0,-3,1.5,true,2,9,8,7,6]'),[2,9,8,7]);
  assert.deepEqual(recuperarEquipo("[9007199254740992,5]"),[5]);
  assert.deepEqual(recuperarEquipo("mal JSON"),[]);
});
