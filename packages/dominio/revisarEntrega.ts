export type Evidencia = {
  paso: number;
  ruta: string;
  simbolo: string;
  prueba: string;
};

export function revisarEntrega(
  evidencias: Evidencia[]
): { lista: boolean; faltantes: number[] } {
  const porPaso = new Map<number, Evidencia[]>();

  for (const evidencia of evidencias) {
    const { paso } = evidencia;

    if (!Number.isInteger(paso) || paso < 1 || paso > 29) {
      continue;
    }

    const grupo = porPaso.get(paso) ?? [];
    grupo.push(evidencia);
    porPaso.set(paso, grupo);
  }

  const pasos = Array.from(
    { length: 29 },
    (_, indice) => indice + 1
  );

  const faltantes = pasos.filter(paso => {
    const grupo = porPaso.get(paso);

    return (
      !grupo ||
      grupo.length !== 1 ||
      ![
        grupo[0].ruta,
        grupo[0].simbolo,
        grupo[0].prueba
      ].every(campo => campo.trim().length > 0)
    );
  });

  return {
    lista: faltantes.length === 0,
    faltantes
  };
}
