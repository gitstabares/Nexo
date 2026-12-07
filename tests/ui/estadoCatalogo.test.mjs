import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { EstadoCatalogo } from "../../labs/vite/src/EstadoCatalogo.tsx";

const base = { estado: "listo", heroes: [], onReintentar: () => {}, onSeleccionar: () => {} };
const html = props => renderToStaticMarkup(React.createElement(EstadoCatalogo, { ...base, ...props }));

test("carga accesible", () => {
  assert.match(html({ estado: "cargando" }), /role="status"/);
});
test("error accesible y reintento", () => {
  let llamadas = 0;
  const props = { ...base, estado: "error", error: "Error de prueba", onReintentar: () => llamadas++ };
  const resultado = EstadoCatalogo(props);
  assert.match(html(props), /role="alert">Error de prueba/);
  assert.match(html(props), /Reintentar/);
  resultado.props.children[1].props.onClick();
  assert.equal(llamadas, 1);
});
test("lista vacía", () => {
  assert.match(html({}), /Sin héroes/);
});
test("nombres y selección por ID", () => {
  const seleccion = [];
  const props = { ...base, heroes: Object.freeze([{ id: 37, nombre: "Raíz" }, { id: 8, nombre: "Bruma" }]), onSeleccionar: id => seleccion.push(id) };
  const resultado = EstadoCatalogo(props);
  assert.match(html(props), />Raíz<\/button>/);
  assert.match(html(props), />Bruma<\/button>/);
  assert.deepEqual(seleccion, []);
  resultado.props.children[0].props.children.props.onClick();
  assert.deepEqual(seleccion, [37]);
});
