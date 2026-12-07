import { mediaJS, type Media } from "../../../packages/dominio/puntuacion.ts";

export type Motor = { media: Media; origen: "WASM" | "JavaScript"; cargaMs: number };

export async function cargarMotor(url: string): Promise<Motor> {
  const inicio = performance.now();
  try {
    const { instance } = await WebAssembly.instantiateStreaming(fetch(url));
    const media = instance.exports.media;
    if (typeof media !== "function") throw new Error("Export media ausente");
    return { media: (f, i, v) => media(f, i, v), origen: "WASM", cargaMs: performance.now() - inicio };
  } catch {
    return { media: mediaJS, origen: "JavaScript", cargaMs: performance.now() - inicio };
  }
}
