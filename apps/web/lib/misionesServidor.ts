import { cargarCatalogoServidor } from "./catalogoServidor";
import { API_NEXO } from "./config";
import { leerMisiones } from "./misiones";
export async function cargarMisiones() {
  return leerMisiones(await cargarCatalogoServidor(API_NEXO));
}
