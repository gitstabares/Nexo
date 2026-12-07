import { test } from "node:test";
import assert from "node:assert/strict";
import { crearCacheCatalogo } from "../../apps/web/lib/cacheCatalogo.ts";

function diferida() {
  let resolver, rechazar;
  const promesa = new Promise((r,j) => { resolver=r; rechazar=j; });
  return { promesa, resolver, rechazar };
}

test("deduplica concurrentes y reutiliza éxito, incluso undefined", async () => {
  let llamadas=0;
  const cache=crearCacheCatalogo(async()=>{ llamadas++; return undefined; });
  const a=cache.obtener(), b=cache.obtener();
  assert.equal(a,b);
  await Promise.all([a,b]);
  await cache.obtener();
  assert.equal(llamadas,1);
  cache.invalidar();
  await cache.obtener();
  assert.equal(llamadas,2);
});

test("rechazo permite reintentar",async()=>{
  let llamadas=0;
  const cache=crearCacheCatalogo(async()=>{ if(++llamadas===1) throw Error("red"); return 2; });
  await assert.rejects(cache.obtener(),/red/);
  assert.equal(await cache.obtener(),2);
});

test("éxito antiguo no pisa nueva caché",async()=>{
  const a=diferida(),b=diferida();
  let llamadas=0;
  const cache=crearCacheCatalogo(()=>++llamadas===1?a.promesa:b.promesa);
  const anterior=cache.obtener();
  cache.invalidar();
  const nueva=cache.obtener();
  b.resolver("nuevo");
  assert.equal(await nueva,"nuevo");
  a.resolver("viejo");
  assert.equal(await anterior,"viejo");
  assert.equal(await cache.obtener(),"nuevo");
  assert.equal(llamadas,2);
});

test("rechazo antiguo no borra petición nueva",async()=>{
  const a=diferida(),b=diferida();
  let llamadas=0;
  const cache=crearCacheCatalogo(()=>++llamadas===1?a.promesa:b.promesa);
  const anterior=cache.obtener();
  const rechazo=assert.rejects(anterior,/viejo/);
  cache.invalidar();
  const nueva=cache.obtener();
  a.rechazar(Error("viejo"));
  await rechazo;
  assert.equal(cache.obtener(),nueva);
  b.resolver(3);
  assert.equal(await nueva,3);
  assert.equal(llamadas,2);
});

test("excepción síncrona tampoco se almacena",async()=>{
  let llamadas=0;
  const cache=crearCacheCatalogo(()=>{ if(++llamadas===1) throw Error("sin red"); return Promise.resolve(5); });
  await assert.rejects(cache.obtener(),/sin red/);
  assert.equal(await cache.obtener(),5);
});
