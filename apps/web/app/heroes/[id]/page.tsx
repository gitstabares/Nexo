import Link from "next/link";
import { notFound } from "next/navigation";
import { Pendiente } from "../../../components/Pendiente";
import { rutaHeroe } from "../../../components/EnlaceHeroe";

type Props = { params: Promise<{ id: string }> };

export default async function ExpedienteHeroe({ params }: Props) {
  const { id } = await params;
  const numero = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numero) || numero <= 0) notFound();
  return (
    <main className="pagina">
      <Link href="/catalogo">← Volver al catálogo</Link>
      <h1>Expediente {numero}</h1>
      <p>Ruta: {rutaHeroe(numero)}</p>
      <Pendiente pasos={[17, 5]} titulo="Datos del héroe">
        Consulta obtenerHeroe, llama a notFound() ante un 404 y muestra retrato, rol, coste y estadísticas.
      </Pendiente>
    </main>
  );
}
