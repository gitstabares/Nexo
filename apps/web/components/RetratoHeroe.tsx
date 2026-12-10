import type { Heroe } from "../../../packages/dominio/tipos";
import { CuerpoAgente } from "./CuerpoAgente";

export function RetratoHeroe({ heroe }: { heroe: Heroe }) {
  return <CuerpoAgente heroe={heroe} retrato />;
}
