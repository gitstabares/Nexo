import { test } from "node:test";
import assert from "node:assert/strict";
import { crearPresupuesto } from "../src/presupuesto.ts";

test("saldo derivado", () => {
  const p = crearPresupuesto(100);
  assert.equal(p.disponible.value,100);
  p.añadir(25); p.añadir(30);
  assert.equal(p.disponible.value,45);
  p.retirar(0);
  assert.equal(p.disponible.value,70);
});
test("notifica cambios sin mutar arrays", () => {
  const p = crearPresupuesto(100);
  const valores = [];
  const cancelar = p.disponible.subscribe(v => valores.push(v));
  const original = p.costes.value;
  p.añadir(25);
  const anterior = p.costes.value;
  p.retirar(0);
  cancelar();
  p.añadir(10);
  assert.deepEqual(original,[]);
  assert.deepEqual(anterior,[25]);
  assert.deepEqual(valores,[100,75,100]);
});
test("presupuestos independientes", () => {
  const a = crearPresupuesto(100), b = crearPresupuesto(200);
  a.añadir(30);
  assert.equal(a.disponible.value,70);
  assert.equal(b.disponible.value,200);
  assert.notEqual(a.costes,b.costes);
});
