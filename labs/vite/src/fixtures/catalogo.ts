export const catalogoValido = {
  heroes: [{ id: 1, nombre: "Héroe de prueba", rol: "Tanque", coste: 100, fuerza: 80, inteligencia: 60, velocidad: 50 }],
};

export const catalogoInvalido = {
  heroes: catalogoValido.heroes.map(heroe => ({ ...heroe, coste: "100" })),
};
