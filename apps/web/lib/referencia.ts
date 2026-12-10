// Metadatos visuales del HTML docente, no sustituyen las cifras de la API.
export const recursos = "https://frontend-ucaldas-yanethm.fly.dev/imagenes/nexo";
const agentes: Record<string, [number, number, string]> = {
  Aurora:[3,1,"Atmósfera"], Bruma:[3,0,"Atmósfera"], Centella:[0,1,"Energía"], Cobalto:[2,0,"Tecnología"], Cóndor:[0,2,"Energía"], Eco:[4,2,"Luz"], Faro:[3,2,"Atmósfera"], Lumen:[5,1,"Biología"], Marea:[1,1,"Gravedad"], Nébula:[1,2,"Gravedad"], Obsidiana:[4,1,"Luz"], Órbita:[1,0,"Gravedad"], Prisma:[4,0,"Luz"], Pulso:[2,2,"Tecnología"], Raíz:[5,0,"Biología"], Umbral:[5,2,"Biología"], Vector:[2,1,"Tecnología"], Voltaria:[0,0,"Energía"]
};
export function arteAgente(nombre: string) { return agentes[nombre]; }
const misiones: Record<string,[string,string]> = {
  "Apagón en el puerto":["Moderado","Restablece la energía sin interrumpir la evacuación."],
  "Rescate en las alturas":["Alto","Evacúa a los civiles y estabiliza la infraestructura."],
  "La señal perdida":["Crítico","Localiza la fuente de la señal y recupera el enlace."],
  "Tormenta de plasma":["Moderado","Restablece la energía sin interrumpir la evacuación."],
  "El último convoy":["Alto","Evacúa a los civiles y estabiliza la infraestructura."],
  "Protocolo amanecer":["Crítico","Localiza la fuente de la señal y recupera el enlace."]
};
export function fichaMision(nombre: string) { return misiones[nombre]; }

/** El HTML identifica los escenarios 1 a 6; disposición provisional 3 × 2. */
export function escenarioMision(nombre: string) {
  const indice = Object.keys(misiones).indexOf(nombre);
  return indice < 0 ? undefined : { columna: indice % 3, fila: Math.floor(indice / 3), columnas: 3, filas: 2 };
}
