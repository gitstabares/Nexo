import { describe, expect, it, vi, afterEach } from "vitest";
import { esEquipo, interpretarEquipo } from "../../apps/web/lib/respuestaEquipo";
import { guardarEquipo } from "../../apps/web/lib/clienteEquipo";

const equipo = {id:83,usuarioId:7,nombre:"Norte",integrantes:[2,9],coste:70,potencia:100,roles:["Tanque","Soporte"]};
const invalidos = [null, [], {}, ...Object.keys(equipo).map(campo => Object.fromEntries(Object.entries(equipo).filter(([clave]) => clave !== campo))),
  {...equipo,id:"83"}, {...equipo,id:0}, {...equipo,usuarioId:-1}, {...equipo,nombre:3}, {...equipo,integrantes:[2,"9"]},
  {...equipo,integrantes:[0]}, {...equipo,integrantes:[1.5]}, {...equipo,coste:NaN}, {...equipo,coste:-1}, {...equipo,potencia:Infinity}, {...equipo,roles:[2]}];
afterEach(() => vi.unstubAllGlobals());
describe("respuesta de equipo", () => {
  it("conserva la identidad del equipo válido", () => {
    expect(esEquipo(equipo)).toBe(true);
    const resultado = interpretarEquipo(equipo);
    expect(resultado.ok && resultado.equipo).toBe(equipo);
  });
  it.each(invalidos.map(valor => [valor]))("rechaza %j", valor => {
    expect(esEquipo(valor)).toBe(false);
    expect(interpretarEquipo(valor)).toEqual({ok:false,error:"Respuesta inválida"});
  });
  it("admite cero en coste y potencia", () => expect(esEquipo({...equipo,coste:0,potencia:0})).toBe(true));
});
describe("cliente tipado", () => {
  const datos = {nombre:"Norte",integrantes:[2,9]};
  it("retorna equipo confirmado", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(equipo,{status:201})));
    expect(await guardarEquipo("ficticio",datos)).toEqual({ok:true,equipo});
  });
  it("distingue formato inválido", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({...equipo,id:"83"})));
    expect(await guardarEquipo("ficticio",datos)).toEqual({ok:false,tipo:"formato",error:"Respuesta inválida"});
  });
  it("distingue JSON ilegible", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("no JSON")));
    expect(await guardarEquipo("ficticio",datos)).toEqual({ok:false,tipo:"formato",error:"Respuesta inválida"});
  });
  it("conserva rechazo de entrada HTTP 400", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({error:{mensaje:"Integrantes inválidos"}},{status:400})));
    expect(await guardarEquipo("ficticio",datos)).toEqual({ok:false,tipo:"http",status:400,error:"Integrantes inválidos"});
  });
  it("distingue red", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("sin red")));
    expect(await guardarEquipo("ficticio",datos)).toEqual({ok:false,tipo:"red",error:"sin red"});
  });
});
