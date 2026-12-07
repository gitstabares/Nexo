import Link from "next/link";
import { CatalogoCliente } from "../../components/CatalogoCliente";
import { obtenerHeroes } from "../../lib/servicios";
import { interpretarPagina } from "../../lib/paginaHeroes";
import { leerFiltros } from "../../../../packages/dominio/filtros";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Catalogo({ searchParams }: Props) {
  const consulta = await searchParams;
  const params = new URLSearchParams();
  for (const [clave, valor] of Object.entries(consulta)) {
    if (typeof valor === "string") params.set(clave, valor);
    else if (valor?.length) params.set(clave, valor[0]);
  }
  const solicitada = Number(params.get("pagina") ?? "1");
  const pagina = Number.isSafeInteger(solicitada) && solicitada > 0 ? solicitada : 1;
  const datos = interpretarPagina(await obtenerHeroes(pagina));
  function ruta(numero: number) {
    const copia = new URLSearchParams(params);
    copia.set("pagina", String(numero));
    return "/catalogo?" + copia.toString();
  }
  return <main className="pagina">
    <p className="kicker">Arsenal de héroes</p>
    <h1>Catálogo</h1>
    <p>Página {pagina} · {datos.count} héroes en total. Los filtros se aplican a esta página.</p>
    <CatalogoCliente key={pagina} heroes={datos.results} inicial={leerFiltros(params.toString())} />
    <nav aria-label="Paginación">
      {datos.previous && pagina > 1 && <Link href={ruta(pagina - 1)}>Anterior</Link>}
      {" "}
      {datos.next && <Link href={ruta(pagina + 1)}>Siguiente</Link>}
    </nav>
  </main>;
}
