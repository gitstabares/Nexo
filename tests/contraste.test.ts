import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { luminancia, contraste, cumpleAA } from "../packages/estilos/contraste";

const primitivos = readFileSync(new URL("../packages/estilos/primitivos.css", import.meta.url), "utf8");
const semanticos = readFileSync(new URL("../packages/estilos/semanticos.css", import.meta.url), "utf8");
function color(token: string, formacion = false): string {
  const bloque = semanticos.match(formacion ? /\.tema-formacion\s*\{([^}]+)\}/ : /:root\s*\{([^}]+)\}/)?.[1] ?? "";
  const referencia = bloque.match(new RegExp(token + ":\\s*var\\((--nexo-[\\w-]+)\\)\\s*;"))?.[1];
  if (!referencia && formacion) return color(token);
  if (!referencia) throw new Error("Token semántico ausente: " + token);
  const valor = primitivos.match(new RegExp(referencia + ":\\s*(#[0-9a-fA-F]{6})\\s*;"))?.[1];
  if (!valor) throw new Error("Primitivo ausente: " + referencia);
  return valor;
}

describe("contraste WCAG", () => {
  it("extremos y simetría", () => {
    expect(luminancia("#000000")).toBe(0);
    expect(luminancia("#FFFFFF")).toBeCloseTo(1, 12);
    expect(contraste("#000000", "#ffffff")).toBe(21);
    expect(contraste("#ffffff", "#000000")).toBe(21);
    expect(contraste("#aBcDeF", "#ABCDEF")).toBe(1);
  });
  it("linealización de canales bajos y ponderación RGB", () => {
    expect(luminancia("#0a0000")).toBeCloseTo(0.2126 * (10 / 255 / 12.92), 12);
    expect(luminancia("#0b0000")).toBeCloseTo(0.2126 * ((11 / 255 + 0.055) / 1.055) ** 2.4, 12);
    expect(luminancia("#00ff00")).toBeCloseTo(0.7152, 12);
    expect(luminancia("#0000ff")).toBeCloseTo(0.0722, 12);
  });
  it.each(["#fff", "ffffff", "#gg0000", "#12345678", " #123456", "#123456 ", "", "#123456\n"])("rechaza %j", (hex) => {
    expect(() => luminancia(hex)).toThrow();
    expect(() => contraste(hex, "#ffffff")).toThrow();
    expect(() => cumpleAA("#ffffff", hex)).toThrow();
  });
  it("no redondea para decidir AA", () => {
    expect(contraste("#777777", "#ffffff")).toBe(4.48);
    expect(cumpleAA("#777777", "#ffffff")).toBe(false);
    expect(cumpleAA("#777777", "#ffffff", true)).toBe(true);
    expect(contraste("#6e7978", "#ffffff")).toBe(4.5);
    expect(cumpleAA("#6e7978", "#ffffff")).toBe(false);
  });
  it.each(["--color-texto", "--color-texto-suave", "--color-texto-tenue"])("%s sobre superficie", (token) => {
    expect(cumpleAA(color(token), color("--color-superficie"))).toBe(true);
  });
  it.each([false, true])("acento y texto sobre acento (formación=%s)", (formacion) => {
    expect(cumpleAA(color("--color-acento", formacion), color("--color-fondo", formacion))).toBe(true);
    expect(cumpleAA(color("--color-sobre-acento", formacion), color("--color-acento", formacion))).toBe(true);
  });
  it("borde fuerte supera 3:1 frente a fondo y superficie", () => {
    expect(contraste(color("--color-borde"), color("--color-fondo"))).toBeLessThan(3);
    expect(contraste(color("--color-borde-fuerte"), color("--color-fondo"))).toBeGreaterThanOrEqual(3);
    expect(contraste(color("--color-borde-fuerte"), color("--color-superficie"))).toBeGreaterThanOrEqual(3);
  });
});
