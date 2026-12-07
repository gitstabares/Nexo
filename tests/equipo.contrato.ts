export function probarReducer(
  reducer: (estado: number[], accion: { tipo: string; id?: number }) => number[],
): boolean {
  function iguales(a: number[], b: number[]): boolean {
    return Array.isArray(a) && a.length === b.length && a.every((id, indice) => id === b[indice]);
  }
  function comprobar(estado: number[], accion: { tipo: string; id?: number }, esperado: number[]): boolean {
    const original = [...estado];
    const resultado = reducer(estado, accion);
    return iguales(resultado, esperado) && iguales(estado, original);
  }
  try {
    return [
      comprobar([], { tipo: "añadir", id: 1 }, [1]),
      comprobar([1, 2], { tipo: "añadir", id: 3 }, [1, 2, 3]),
      comprobar([1, 2, 3], { tipo: "añadir", id: 4 }, [1, 2, 3, 4]),
      comprobar([1, 2], { tipo: "añadir", id: 2 }, [1, 2]),
      comprobar([1, 2, 3, 4], { tipo: "añadir", id: 5 }, [1, 2, 3, 4]),
      comprobar([1, 2, 3], { tipo: "retirar", id: 2 }, [1, 3]),
      comprobar([1, 2], { tipo: "retirar", id: 9 }, [1, 2]),
      comprobar([1, 2, 3], { tipo: "vaciar" }, []),
      comprobar([], { tipo: "vaciar" }, []),
    ].every(Boolean);
  } catch {
    return false;
  }
}
