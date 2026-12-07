import test from "node:test";
import assert from "node:assert/strict";
import { revisarEntrega } from "../../packages/dominio/revisarEntrega.ts";

const completa = () => Array.from({ length: 29 }, (_, i) => ({ paso: i + 1, ruta: " archivo.ts ", simbolo: " funcion ", prueba: " prueba aprobada " }));

test("29 evidencias completas, incluso desordenadas", () => {
  assert.deepEqual(revisarEntrega(completa().reverse()), { lista: true, faltantes: [] });
});
test("ausencia del paso 19", () => {
  assert.deepEqual(revisarEntrega(completa().filter(e => e.paso !== 19)), { lista: false, faltantes: [19] });
});
test("campos vacíos y espacios; faltantes ordenados", () => {
  const datos = completa();
  datos[27].ruta = " \t";
  datos[1].simbolo = "";
  datos[18].prueba = "\n ";
  assert.deepEqual(revisarEntrega(datos.reverse()), { lista: false, faltantes: [2, 19, 28] });
});
test("duplicados válidos o inválidos siguen pendientes", () => {
  const datos = completa();
  assert.deepEqual(revisarEntrega([...datos, { ...datos[6] }, { ...datos[1], prueba: "" }]), { lista: false, faltantes: [2, 7] });
});
test("ignora números fuera de rango y no enteros", () => {
  const datos = completa();
  assert.deepEqual(revisarEntrega([...datos, ...[0, -1, 30, 2.5, NaN, Infinity].map(paso => ({ ...datos[0], paso }))]), { lista: true, faltantes: [] });
});
test("entrada vacía y ausencia sin reemplazo fuera de rango", () => {
  assert.deepEqual(revisarEntrega([]), { lista: false, faltantes: completa().map(e => e.paso) });
  assert.deepEqual(revisarEntrega([...completa().slice(1), { ...completa()[0], paso: 30 }]), { lista: false, faltantes: [1] });
});
test("no modifica evidencias congeladas", () => {
  const datos = Object.freeze(completa().reverse().map(Object.freeze));
  assert.deepEqual(revisarEntrega(datos), { lista: true, faltantes: [] });
  assert.equal(datos[0].paso, 29);
});
