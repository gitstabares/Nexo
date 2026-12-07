import { afterEach, describe, expect, it, vi } from "vitest";
import { registrarUsuario, iniciarSesion, obtenerUsuarioActual, cerrarSesion } from "../../apps/web/lib/autenticacion";
import { listarEquipos } from "../../apps/web/lib/operaciones";

const credenciales = { usuario: "prueba", clave: "ficticia" };
const usuario = { id: 7, usuario: "prueba", rol: "operador" };
const sesion = { token: "ficticio", expiraEn: "2030-01-01", usuario };
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("autenticación", () => {
  it.each([["registro", registrarUsuario], ["login", iniciarSesion]] as const)("POST %s devuelve sesión", async (ruta, metodo) => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json(sesion));
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("NEXT_PUBLIC_NEXO_API", "https://docente.test/api/nexo/v2/");
    expect(await metodo(credenciales)).toEqual(sesion);
    expect(fetchMock).toHaveBeenCalledWith("https://docente.test/api/nexo/v2/auth/" + ruta, {method:"POST", headers:{"Content-Type":"application/json"}, cache:"no-store", body:JSON.stringify(credenciales)});
  });
  it("me usa Bearer y devuelve usuario", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json(usuario));
    vi.stubGlobal("fetch", fetchMock);
    expect(await obtenerUsuarioActual(sesion.token)).toEqual(usuario);
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/auth\/me$/);
    expect(fetchMock.mock.calls[0][1]).toMatchObject({method:"GET", headers:{Authorization:"Bearer ficticio"}});
  });
  it("logout 204 no lee JSON", async () => {
    const json = vi.fn();
    const fetchMock = vi.fn().mockResolvedValue({ok:true,status:204,json});
    vi.stubGlobal("fetch", fetchMock);
    expect(await cerrarSesion(sesion.token)).toBeUndefined();
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/auth\/logout$/);
    expect(fetchMock.mock.calls[0][1]).toMatchObject({method:"POST",headers:{Authorization:"Bearer ficticio"}});
    expect(json).not.toHaveBeenCalled();
  });
  it.each([400,401,403,409])("conserva status y mensaje %i", async status => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async () => Response.json({error:{mensaje:"Error docente"}},{status})));
    for (const llamar of [()=>registrarUsuario(credenciales),()=>iniciarSesion(credenciales),()=>obtenerUsuarioActual("ficticio"),()=>cerrarSesion("ficticio")]) {
      await expect(llamar()).rejects.toMatchObject({status,message:"Error docente",mensaje:"Error docente"});
    }
  });
  it("propaga red", async () => {
    const error = new TypeError("sin conexión");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
    for (const llamar of [()=>registrarUsuario(credenciales),()=>iniciarSesion(credenciales),()=>obtenerUsuarioActual("ficticio"),()=>cerrarSesion("ficticio")]) await expect(llamar()).rejects.toBe(error);
  });
  it("simula rechazo de token revocado", async () => {
    let revocado = false;
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async (url: string) => {
      if (url.endsWith("/auth/logout")) { revocado = true; return new Response(null,{status:204}); }
      return revocado ? Response.json({error:{mensaje:"Token revocado"}},{status:401}) : Response.json([]);
    }));
    expect(await listarEquipos(sesion.token)).toEqual([]);
    await cerrarSesion(sesion.token);
    await expect(listarEquipos(sesion.token)).rejects.toMatchObject({status:401});
  });
});
