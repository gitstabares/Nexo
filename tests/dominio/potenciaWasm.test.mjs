import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { mediaJS, puntuarEquipo } from "../../packages/dominio/puntuacion.ts";
import { cargarMotor } from "../../labs/vite/src/potenciaWasm.ts";

const bytes = await readFile(new URL("../../labs/vite/public/potencia.wasm", import.meta.url));
const { instance } = await WebAssembly.instantiate(bytes);
const media = instance.exports.media;

test("media de enteros, cero y decimales sin redondeo", () => {
  for (const valores of [[60,61,61],[0,0,0],[1.5,2.5,3.5],[90,60,30]]) {
    assert.equal(media(...valores), mediaJS(...valores));
  }
  assert.equal(media(60,61,61), 182/3);
});

test("paridad de equipos y redondeo final", () => {
  const equipo = Array.from({length:2}, () => ({fuerza:10,inteligencia:10,velocidad:11}));
  assert.equal(puntuarEquipo(equipo,media),21);
  assert.equal(puntuarEquipo(equipo),21);
  assert.equal(puntuarEquipo([],media),0);
  for (let i=0;i<100;i++) {
    const equipo = Array.from({length:i%5}, (_,j) => ({fuerza:i+j/10,inteligencia:j/3,velocidad:i/7}));
    assert.equal(puntuarEquipo(equipo,media),puntuarEquipo(equipo));
  }
});

test("carga streaming real y fallback ante HTTP, MIME, binario y red", async () => {
  const anterior = globalThis.fetch;
  try {
    globalThis.fetch = async () => new Response(bytes,{headers:{"Content-Type":"application/wasm"}});
    const motor = await cargarMotor("https://docente.test/potencia.wasm");
    assert.equal(motor.origen,"WASM");
    assert.equal(motor.media(60,61,61),182/3);
    for (const responder of [
      async () => new Response(null,{status:404}),
      async () => new Response(bytes,{headers:{"Content-Type":"text/plain"}}),
      async () => new Response("no wasm",{headers:{"Content-Type":"application/wasm"}}),
      async () => { throw new TypeError("sin red"); },
    ]) {
      globalThis.fetch = responder;
      const fallback = await cargarMotor("https://docente.test/potencia.wasm");
      assert.equal(fallback.origen,"JavaScript");
      assert.equal(fallback.media(60,61,61),182/3);
    }
  } finally { globalThis.fetch = anterior; }
});
