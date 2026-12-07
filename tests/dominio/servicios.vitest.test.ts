import { afterEach, describe, expect, it, vi } from "vitest";
import { obtenerHeroes, obtenerHeroe, crearEquipo } from "../../apps/web/lib/servicios";

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
describe("servicios v2", () => {
  it("conserva la página y solicita el número recibido", async () => {
    const datos = { count: 18, next: "/heroes?pagina=3", previous: "/heroes?pagina=1", results: [{ id: 37, nombre: "Raíz" }] };
    const mock = vi.fn().mockResolvedValue(Response.json(datos));
    vi.stubGlobal("fetch", mock);
    vi.stubEnv("NEXT_PUBLIC_NEXO_API", "https://docente.test/api/nexo/v2/");
    expect(await obtenerHeroes(2)).toEqual(datos);
    expect(mock).toHaveBeenCalledWith("https://docente.test/api/nexo/v2/heroes?pagina=2", expect.objectContaining({ method: "GET" }));
  });
  it("consulta detalle por ID", async () => {
    const datos = { id: 37, nombre: "Raíz" };
    const mock = vi.fn().mockResolvedValue(Response.json(datos));
    vi.stubGlobal("fetch", mock);
    expect(await obtenerHeroe(37)).toEqual(datos);
    expect(mock.mock.calls[0][0]).toMatch(/\/api\/nexo\/v2\/heroes\/37$/);
  });
  it("envía POST JSON con autorización y retorna respuesta", async () => {
    const entrada = { nombre: "Prueba", integrantes: [37] };
    const datos = { id: 1, ...entrada };
    const mock = vi.fn().mockResolvedValue(Response.json(datos, { status: 201 }));
    vi.stubGlobal("fetch", mock);
    expect(await crearEquipo("token-ficticio", entrada)).toEqual(datos);
    expect(mock.mock.calls[0][0]).toMatch(/\/api\/nexo\/v2\/equipos$/);
    expect(mock.mock.calls[0][1]).toEqual({ method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer token-ficticio" }, body: JSON.stringify(entrada) });
  });
  it.each([400, 401, 403, 409, 503])("conserva status HTTP %i", async status => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status })));
    await expect(crearEquipo("token-ficticio", { nombre: "Prueba", integrantes: [37] })).rejects.toMatchObject({ status, message: `Error HTTP ${status}` });
  });
  it.each([
    { error: { mensaje: "Equipo inválido" } },
    { mensaje: "Equipo inválido" },
  ])("conserva mensaje de la API: %j", async cuerpo => {
    for (const solicitar of [
      () => obtenerHeroes(1),
      () => obtenerHeroe(37),
      () => crearEquipo("token-ficticio", { nombre: "Prueba", integrantes: [37] }),
    ]) {
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(cuerpo, { status: 400 })));
      const peticion = solicitar();
      await expect(peticion).rejects.toBeInstanceOf(Error);
      await expect(peticion).rejects.toMatchObject({ status: 400, message: "Equipo inválido", mensaje: "Equipo inválido" });
    }
  });
  it("mantiene status cuando el cuerpo no es JSON", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Servicio caído", { status: 503 })));
    await expect(obtenerHeroe(37)).rejects.toMatchObject({ status: 503, message: "Error HTTP 503" });
  });
  it("propaga el error de red", async () => {
    const error = new TypeError("sin red");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
    await expect(obtenerHeroes(1)).rejects.toBe(error);
    await expect(obtenerHeroe(37)).rejects.toBe(error);
    await expect(crearEquipo("token-ficticio", { nombre: "Prueba", integrantes: [37] })).rejects.toBe(error);
  });
});
