import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EnlaceHeroe, rutaHeroe } from "../../apps/web/components/EnlaceHeroe";

describe("EnlaceHeroe", () => {
  it.each([1, 37, 73])("construye ruta para %i", id => expect(rutaHeroe(id)).toBe(`/heroes/${id}`));
  it.each([0, -1, 2.5, NaN, Infinity])("rechaza %s", id => expect(() => rutaHeroe(id)).toThrow(Error));
  it("renderiza nombre y destino", () => {
    expect(renderToStaticMarkup(<EnlaceHeroe heroe={{ id: 73, nombre: "Órbita" }} />)).toBe('<a href="/heroes/73">Órbita</a>');
  });
});
