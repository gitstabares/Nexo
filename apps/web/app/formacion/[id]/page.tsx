import Link from "next/link";
import { PlanificadorCliente } from "../../../components/PlanificadorCliente";
import { DetalleMision } from "../../../components/DetalleMision";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Pendiente } from "../../../components/Pendiente";

type Props = {
  params: Promise<{ id: string }>;
};

// Formación de un equipo para una misión. La clase tema-formacion cambia el acento a
// dorado en todo lo que está dentro (paso 31), sin estilos nuevos en los componentes.
export default async function Formacion({ params }: Props) {
  const { id } = await params;
  const misionId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(misionId) || misionId <= 0) notFound();
  return (
    <main className="pagina tema-formacion">
      <Link href="/">← Volver a la campaña</Link>
      <p className="kicker">Cuartel de operaciones</p>
      <h1>Formación · misión {id}</h1>
      <Suspense fallback={<p role="status">Cargando misión…</p>}>
        <DetalleMision id={misionId} />
      </Suspense>
      <div>
        <section aria-label="Héroes disponibles">
          <PlanificadorCliente misionId={misionId} />
          <Pendiente pasos={[17, 25]} titulo="Tarjetas y caché">
            Integra las tarjetas definitivas, el servicio REST y la estrategia de caché.
          </Pendiente>
        </section>
      </div>
    </main>
  );
}
