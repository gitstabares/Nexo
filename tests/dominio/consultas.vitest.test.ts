import { afterEach, describe, expect, it, vi } from "vitest";
import { consultarMision, asignarEquipo } from "../../apps/web/lib/consultas";

const mision = { nombre: "Norte", lugar: { nombre: "Ciudad" }, heroes: [{ id: 2, nombre: "Raíz", rol: "Tanque" }] };
const input = { equipoId: 83, misionId: 2 };
const asignacion = { id: 9, ...input };
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("GraphQL docente", () => {
  it("consulta misión con variables y selección de campos", async () => {
    const mock = vi.fn().mockResolvedValue(Response.json({ data: { mision } }));
    vi.stubGlobal("fetch", mock);
    vi.stubEnv("NEXT_PUBLIC_NEXO_API", "https://docente.test/api/nexo/v2/");
    expect(await consultarMision(2)).toEqual(mision);
    const [url, opciones] = mock.mock.calls[0];
    expect(url).toBe("https://docente.test/api/nexo/v2/graphql");
    expect(opciones.method).toBe("POST");
    expect(opciones.headers).toEqual({ "Content-Type": "application/json" });
    const cuerpo = JSON.parse(opciones.body);
    expect(cuerpo.variables).toEqual({ id: 2 });
    expect(cuerpo.query).toMatch(/query\s+Mision\s*\(\$id:\s*Int!\)/);
    expect(cuerpo.query).toMatch(/mision\(id:\s*\$id\)/);
    expect(cuerpo.query).toMatch(/lugar\s*\{\s*nombre\s*\}/);
    expect(cuerpo.query).toMatch(/heroes\s*\{\s*id\s+nombre\s+rol\s*\}/);
  });
  it("mutación usa variables y Bearer", async () => {
    const mock = vi.fn().mockResolvedValue(Response.json({ data: { asignarEquipo: asignacion } }));
    vi.stubGlobal("fetch", mock);
    expect(await asignarEquipo("ficticio", input)).toEqual(asignacion);
    const [url, opciones] = mock.mock.calls[0];
    expect(url).toMatch(/\/api\/nexo\/v2\/graphql$/);
    expect(opciones.method).toBe("POST");
    expect(opciones.headers).toEqual({ "Content-Type": "application/json", Authorization: "Bearer ficticio" });
    const cuerpo = JSON.parse(opciones.body);
    expect(cuerpo.variables).toEqual({ input });
    expect(cuerpo.query).toMatch(/mutation\s+AsignarEquipo\s*\(\$input:\s*AsignarInput!\)/);
    expect(cuerpo.query).toMatch(/asignarEquipo\(input:\s*\$input\)\s*\{\s*id\s+equipoId\s+misionId\s*\}/);
  });
  it("rechaza errors incluso si hay data", async () => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async () => Response.json({ data: { mision, asignarEquipo: asignacion }, errors: [{ message: "Sin permiso" }] })));
    await expect(consultarMision(2)).rejects.toThrow("Sin permiso");
    await expect(asignarEquipo("ficticio", input)).rejects.toThrow("Sin permiso");
  });
  it("devuelve null para misión inexistente sin errors", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ data: { mision: null } })));
    expect(await consultarMision(2)).toBeNull();
  });
  it("rechaza HTTP con status y mensaje", async () => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async () => Response.json({ errors: [{ message: "Sin permiso" }] }, { status: 403 })));
    await expect(consultarMision(2)).rejects.toMatchObject({ status: 403, message: "Sin permiso" });
    await expect(asignarEquipo("ficticio", input)).rejects.toMatchObject({ status: 403, message: "Sin permiso" });
  });
  it("propaga red", async () => {
    const error = new TypeError("sin red");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
    await expect(consultarMision(2)).rejects.toBe(error);
    await expect(asignarEquipo("ficticio", input)).rejects.toBe(error);
  });
  it("rechaza ausencia de data", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({})));
    await expect(consultarMision(2)).rejects.toThrow("Respuesta GraphQL inválida");
  });
});
