import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { EstadoCatalogo, type Props } from "../../labs/vite/src/EstadoCatalogo";

describe("EstadoCatalogo", () => {
  const base: Props = { estado: "listo", heroes: [], onReintentar: () => {}, onSeleccionar: () => {} };
  it("anuncia la carga", () => {
    expect(renderToStaticMarkup(<EstadoCatalogo {...base} estado="cargando" />)).toContain('role="status"');
  });
  it("anuncia error e invoca reintento", () => {
    const onReintentar = vi.fn();
    const props: Props = { ...base, estado: "error", error: "Falló", onReintentar };
    expect(renderToStaticMarkup(<EstadoCatalogo {...props} />)).toContain('role="alert">Falló');
    EstadoCatalogo(props).props.children[1].props.onClick();
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });
  it("muestra vacío y selecciona por ID", () => {
    expect(renderToStaticMarkup(<EstadoCatalogo {...base} />)).toContain("Sin héroes");
    const onSeleccionar = vi.fn();
    const props = { ...base, heroes: [{ id: 37, nombre: "Raíz" }], onSeleccionar };
    expect(renderToStaticMarkup(<EstadoCatalogo {...props} />)).toContain("Raíz");
    EstadoCatalogo(props).props.children[0].props.children.props.onClick();
    expect(onSeleccionar).toHaveBeenCalledWith(37);
  });
});
