import { CatalogoCliente } from "../../components/CatalogoCliente";
import { cargarCatalogoServidor } from "../../lib/catalogoServidor";
import { API_NEXO } from "../../lib/config";
import { validarCatalogo } from "../../../../packages/dominio/catalogo";
import { leerFiltros } from "../../../../packages/dominio/filtros";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Catalogo({ searchParams }: Props) {
  const [datos, consulta] = await Promise.all([cargarCatalogoServidor(API_NEXO), searchParams]);
  const heroes = validarCatalogo(datos);
  const params = new URLSearchParams();
  for (const [clave, valor] of Object.entries(consulta)) {
    if (typeof valor === "string") params.set(clave, valor);
    else if (valor?.length) params.set(clave, valor[0]);
  }
  return (
    <main className="pagina">
      <p className="kicker">Arsenal de héroes</p>
      <h1>Catálogo</h1>
      <CatalogoCliente heroes={heroes} inicial={leerFiltros(params.toString())} />
    </main>
  );
}
