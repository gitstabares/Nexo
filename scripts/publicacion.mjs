import { comprobarPublicacion } from "./comprobarPublicacion.ts";
const [frontend, api] = process.argv.slice(2);
if (!frontend || !api) {
  console.error("Uso: node scripts/publicacion.mjs URL_FRONTEND URL_API_V2");
  process.exitCode = 2;
} else {
  const resultado = await comprobarPublicacion(frontend, api);
  console.log(JSON.stringify(resultado));
  process.exitCode = resultado.lista ? 0 : 1;
}
