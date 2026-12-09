import { consultarMision } from "../lib/consultas";
import { EnlaceHeroe } from "./EnlaceHeroe";
import { notFound } from "next/navigation";
import { z } from "zod";

const esquema = z.object({
  nombre: z.string(),
  lugar: z.object({ nombre: z.string() }),
  heroes: z.array(z.object({ id: z.number().int().positive(), nombre: z.string(), rol: z.string() })),
});

export async function DetalleMision({ id }: { id: number }) {
  const datos: unknown = await consultarMision(id);
  if (datos === null) notFound();
  const mision = esquema.parse(datos);
  return <section className="superficie" aria-label="Detalle de misión">
    <h2>{mision.nombre}</h2>
    <p>Lugar: {mision.lugar.nombre}</p>
    <h3>Héroes de los roles requeridos</h3>
    {mision.heroes.length === 0 ? <p>Sin héroes</p> : <ul>{mision.heroes.map(heroe => <li key={heroe.id}><EnlaceHeroe heroe={heroe} /> · {heroe.rol}</li>)}</ul>}
  </section>;
}
