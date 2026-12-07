import { readFileSync, existsSync } from "node:fs";
import { revisarEntrega } from "../packages/dominio/revisarEntrega.ts";

const markdown = readFileSync(new URL("../docs/evidencias.md", import.meta.url), "utf8");
const indice = markdown.split("### Índice estructurado de entrega")[1] ?? "";
const evidencias = indice.split("\n").flatMap(linea => {
  const partes = linea.trim().split("|").slice(1, -1).map(campo => campo.trim());
  if (partes.length !== 4 || !/^\d+$/.test(partes[0])) return [];
  const [paso, ruta, simbolo, prueba] = partes;
  return [{ paso: Number(paso), ruta: ruta.replace(/^`|`$/g, ""), simbolo, prueba }];
});
const resultado = revisarEntrega(evidencias);
const rutasAusentes = evidencias.filter(e => e.paso >= 1 && e.paso <= 29 && e.ruta && !existsSync(new URL("../" + e.ruta, import.meta.url))).map(e => e.ruta);
console.log(JSON.stringify({ ...resultado, rutasAusentes }, null, 2));
process.exitCode = resultado.lista && rutasAusentes.length === 0 ? 0 : 1;
