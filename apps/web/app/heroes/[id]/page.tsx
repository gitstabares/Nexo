import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerHeroe } from "../../../lib/servicios";
import { validarCatalogo } from "../../../../../packages/dominio/catalogo";

type Props = { params: Promise<{ id: string }> };

export default async function ExpedienteHeroe({ params }: Props) {
  const { id } = await params;
  const numero = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numero) || numero <= 0) notFound();
  let datos: unknown;
  try {
    datos = await obtenerHeroe(numero);
  } catch (error) {
    if (error instanceof Error && "status" in error && error.status === 404) notFound();
    throw error;
  }
  const [heroe] = validarCatalogo({ heroes: [datos] });
  return <main className="pagina">
    <Link href="/catalogo">← Volver al catálogo</Link>
    <h1>{heroe.nombre}</h1>
    <p>{heroe.rol} · {heroe.coste} créditos</p>
    <dl>{Object.entries({ Fuerza: heroe.fuerza, Inteligencia: heroe.inteligencia, Velocidad: heroe.velocidad }).map(([nombre, valor]) => <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>)}</dl>
  </main>;
}
