import { test } from "node:test";
import assert from "node:assert/strict";
import { comprobarPublicacion } from "../../scripts/comprobarPublicacion.ts";

for (const [frontend, api] of [[200,200],[200,503],[404,200],[null,200],[200,null],[null,null],[201,200],[200,404]]) {
  test("publicación " + frontend + "/" + api, async () => {
    const original = globalThis.fetch;
    const llamadas = [];
    globalThis.fetch = async (url, opciones) => {
      llamadas.push([url, opciones.method]);
      const status = url.endsWith("/catalogo") ? frontend : api;
      if (status === null) throw new TypeError("sin red");
      return new Response(null, {status});
    };
    try {
      assert.deepEqual(await comprobarPublicacion("https://web.test///","https://api.test/api/nexo/v2/"), {
        lista: frontend === 200 && api === 200, frontend, api,
      });
      assert.deepEqual(llamadas,[["https://web.test/catalogo","GET"],["https://api.test/api/nexo/v2/salud","GET"]]);
    } finally { globalThis.fetch = original; }
  });
}
