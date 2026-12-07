import { FiltrosCatalogo } from "../../components/FiltrosCatalogo";
import { Pendiente } from "../../components/Pendiente";
import { EnlaceHeroe } from "../../components/EnlaceHeroe";

// Ejemplo de navegación del paso 15; no representa datos de la API docente.
const demostracion = [{ id: 73, nombre: "Órbita" }];

export default function Catalogo() {
  return (
    <main className="pagina">
      <p className="kicker">Arsenal de héroes</p>
      <h1>Catálogo</h1>
      <FiltrosCatalogo />
      <section aria-label="Demostración de rutas">
        <h2>Ejemplo de navegación (datos de práctica)</h2>
        <ul>{demostracion.map(heroe => <li key={heroe.id}><EnlaceHeroe heroe={heroe} /></li>)}</ul>
      </section>
      <Pendiente pasos={[16, 17, 25]} titulo="Lista de héroes">
        Carga los 18 héroes de la API docente y reemplaza la demostración por tarjetas con EnlaceHeroe.
      </Pendiente>
    </main>
  );
}
