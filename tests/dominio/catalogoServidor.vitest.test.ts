import { afterEach, describe, expect, it, vi } from "vitest";
import { cargarCatalogoServidor } from "../../apps/web/lib/catalogoServidor";

afterEach(() => vi.unstubAllGlobals());
describe("cargarCatalogoServidor", () => {
  it.each(["https://docente.test/api/nexo/v2", "https://docente.test/api/nexo/v2/"])("normaliza %s y devuelve JSON", async api => {
    const datos = { heroes: [{ id: 37, nombre: "Raíz" }] };
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(datos)));
    vi.stubGlobal("fetch", fetchMock);
    expect(await cargarCatalogoServidor(api)).toEqual(datos);
    expect(fetchMock).toHaveBeenCalledWith("https://docente.test/api/nexo/v2/catalogo", { cache: "no-store" });
  });
  it.each([400, 404, 503])("propaga status HTTP numérico %i", async status => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status })));
    const peticion = cargarCatalogoServidor("https://docente.test");
    await expect(peticion).rejects.toBeInstanceOf(Error);
    await expect(peticion).rejects.toMatchObject({ status, message: `Error HTTP ${status}` });
  });
  it("propaga el error de red original", async () => {
    const error = new TypeError("sin red");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
    await expect(cargarCatalogoServidor("https://docente.test")).rejects.toBe(error);
  });
});
