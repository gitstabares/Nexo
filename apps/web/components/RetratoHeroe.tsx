import type { Heroe } from "../../../packages/dominio/tipos";

// El retrato del contrato es un atlas. Conserva sus coordenadas y evita descargarlo
// como una imagen completa por héroe. El navegador puede compartir la URL.
export function RetratoHeroe({ heroe }: { heroe: Heroe }) {
  const arte = heroe.arte;
  if (!arte || arte.columnas <= 0 || arte.filas <= 0) return null;
  return <div aria-hidden="true" style={{ position: "relative", width: 96, height: 96, overflow: "hidden" }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={arte.retrato} alt="" loading="lazy" decoding="async"
      width={96 * arte.columnas} height={96 * arte.filas}
      style={{ position: "absolute", maxWidth: "none", width: 96 * arte.columnas, height: 96 * arte.filas,
        left: -96 * arte.columna, top: -96 * arte.fila }} />
  </div>;
}
