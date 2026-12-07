import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { cargarJSON } from "../../packages/dominio/cargar.ts";
import { puntuarEquipo } from "../../packages/dominio/puntuacion.ts";

test("devuelve JSON de una respuesta 200", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response('{"heroes":[]}', { status: 200 }));
  assert.deepEqual(await cargarJSON("https://ejemplo.test/catalogo"), { heroes: [] });
});

test("rechaza una respuesta 404", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response("No encontrado", { status: 404 }));
  await assert.rejects(cargarJSON("https://ejemplo.test/catalogo"), /404/);
});

test("propaga la misma señal a fetch", async t => {
  const controller = new AbortController();
  const mock = t.mock.method(globalThis, "fetch", async () => new Response("{}", { status: 200 }));
  await cargarJSON("https://ejemplo.test/catalogo", controller.signal);
  assert.strictEqual(mock.mock.calls[0].arguments[1].signal, controller.signal);
});

test("cancela una petición HTTP real pendiente", async () => {
  let recibida;
  const llegada = new Promise(resolve => { recibida = resolve; });
  const server = createServer(() => recibida());
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const controller = new AbortController();
  try {
    const peticion = cargarJSON(`http://127.0.0.1:${server.address().port}/lenta`, controller.signal);
    const rechazo = assert.rejects(peticion, { name: "AbortError" });
    await llegada;
    controller.abort();
    await rechazo;
    assert.equal(controller.signal.aborted, true);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});

test("puntuación síncrona: vacío y redondeo al final", () => {
  assert.equal(puntuarEquipo([]), 0);
  const equipo = [{ fuerza: 1, inteligencia: 0, velocidad: 0 }, { fuerza: 1, inteligencia: 0, velocidad: 0 }];
  assert.equal(puntuarEquipo(equipo), 1);
});
