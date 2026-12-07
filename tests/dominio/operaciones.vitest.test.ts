import { afterEach, describe, expect, it, vi } from "vitest";
import * as api from "../../apps/web/lib/operaciones";

const token = "token-ficticio";
const datos = { nombre: "Nuevo nombre", integrantes: [37] };
const asignacion = { equipoId: 83, misionId: 1 };
const casos = [
  ["GET", "/equipos", () => api.listarEquipos(token), undefined, []],
  ["GET", "/equipos/83", () => api.obtenerEquipo(token, 83), undefined, { id: 83 }],
  ["POST", "/equipos", () => api.crearEquipo(token, datos), datos, { id: 83, ...datos }],
  ["PUT", "/equipos/83", () => api.reemplazarEquipo(token, 83, datos), datos, { id: 83, ...datos }],
  ["PATCH", "/equipos/83", () => api.actualizarEquipo(token, 83, { nombre: "Nuevo nombre" }), { nombre: "Nuevo nombre" }, { id: 83, nombre: "Nuevo nombre" }],
  ["DELETE", "/equipos/83", () => api.eliminarEquipo(token, 83), undefined, undefined],
  ["GET", "/asignaciones", () => api.listarAsignaciones(token), undefined, [{ id: 9 }]],
  ["GET", "/asignaciones/9", () => api.obtenerAsignacion(token, 9), undefined, { id: 9 }],
  ["POST", "/asignaciones", () => api.crearAsignacion(token, asignacion), asignacion, { id: 9, ...asignacion }],
  ["PUT", "/asignaciones/9", () => api.reemplazarAsignacion(token, 9, asignacion), asignacion, { id: 9, ...asignacion }],
  ["PATCH", "/asignaciones/9", () => api.actualizarAsignacion(token, 9, { misionId: 2 }), { misionId: 2 }, { id: 9, misionId: 2 }],
  ["DELETE", "/asignaciones/9", () => api.eliminarAsignacion(token, 9), undefined, undefined],
] as const;

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("operaciones REST", () => {
  it.each(casos)("%s %s", async (method, ruta, llamar, cuerpo, esperado) => {
    vi.stubEnv("NEXT_PUBLIC_NEXO_API", "https://docente.test/api/nexo/v2/");
    const json = vi.fn().mockResolvedValue(esperado);
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: method === "DELETE" ? 204 : 200, json });
    vi.stubGlobal("fetch", fetchMock);
    expect(await llamar()).toEqual(esperado);
    const headers = cuerpo === undefined ? { Authorization: "Bearer " + token } : { Authorization: "Bearer " + token, "Content-Type": "application/json" };
    expect(fetchMock).toHaveBeenCalledWith("https://docente.test/api/nexo/v2" + ruta, { method, headers, cache: "no-store", ...(cuerpo === undefined ? {} : { body: JSON.stringify(cuerpo) }) });
    expect(json).toHaveBeenCalledTimes(method === "DELETE" ? 0 : 1);
  });
  it.each([400, 401, 403, 404, 409])("conserva status y mensaje %i", async status => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async () => Response.json({ error: { mensaje: "Error docente" } }, { status })));
    for (const [, , llamar] of casos) {
      const peticion = llamar();
      await expect(peticion).rejects.toBeInstanceOf(Error);
      await expect(peticion).rejects.toMatchObject({ status, message: "Error docente", mensaje: "Error docente" });
    }
  });
  it("propaga error de red en todos los métodos", async () => {
    const error = new TypeError("sin conexión");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
    for (const [, , llamar] of casos) await expect(llamar()).rejects.toBe(error);
  });
  it("conserva status si no hay JSON", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Error", { status: 503 })));
    await expect(api.listarEquipos(token)).rejects.toMatchObject({ status: 503, message: "Error HTTP 503" });
  });
});
