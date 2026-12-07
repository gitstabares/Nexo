import Link from "next/link";

export const dynamic = "force-static";

export default function Informacion() {
  return (
    <main className="pagina">
      <h1>Acerca de NEXO</h1>
      <p>NEXO es un taller de frontend: forma un equipo de hasta cuatro héroes y evalúa sus recursos.</p>
      <p>Esta información no depende de una petición a la API y se genera durante la compilación.</p>
      <Link href="/catalogo">Explorar catálogo</Link>
    </main>
  );
}
