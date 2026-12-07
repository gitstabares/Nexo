import type { Heroe } from "../../../packages/dominio/tipos";

export function TarjetaHeroe({ heroe, onReclutar }: { heroe: Heroe; onReclutar: (heroe: Heroe) => void }) {
  return <article>
    {heroe.arte && <div className="retrato" role="img" aria-label={heroe.nombre} style={{ backgroundImage: "url(" + heroe.arte.retrato + ")", backgroundSize: heroe.arte.columnas * 100 + "% " + heroe.arte.filas * 100 + "%", backgroundPosition: heroe.arte.columna / (heroe.arte.columnas - 1) * 100 + "% " + heroe.arte.fila / (heroe.arte.filas - 1) * 100 + "%" }} />}
    <div className="ficha">
      <h2>{heroe.nombre}</h2>
      <p>{heroe.rol} · {heroe.coste} créditos</p>
      <dl>
        {Object.entries({ Fuerza: heroe.fuerza, Inteligencia: heroe.inteligencia, Velocidad: heroe.velocidad }).map(([nombre, valor]) => (
          <div key={nombre}><dt>{nombre}</dt><dd>{valor}</dd></div>
        ))}
      </dl>
      <button className="boton-primario" type="button" onClick={() => onReclutar(heroe)}>Reclutar</button>
    </div>
  </article>;
}
