import { computed } from "@preact/signals-core";
import { useSignals } from "@preact/signals-react/runtime";
import { createContext, useContext, useState, Profiler, type ProfilerOnRenderCallback } from "react";
import { crearPresupuesto } from "./presupuesto";

const limite = 100;
const modelo = crearPresupuesto(limite);
// Datos de práctica: cada crédito representa dos unidades de potencia.
const potencia = computed(() => modelo.costes.value.reduce((suma, coste) => suma + coste * 2, 0));
const Contexto = createContext<number[]>([]);
const medidas = new Map<string, { commits: number; ms: number }>();
const medir: ProfilerOnRenderCallback = (id, fase, duracion) => {
  if (fase === "mount") return;
  const anterior = medidas.get(id) ?? { commits: 0, ms: 0 };
  medidas.set(id, { commits: anterior.commits + 1, ms: anterior.ms + duracion });
};
function SaldoSignals() {
  useSignals();
  return <p>Disponible: <strong>{modelo.disponible.value}</strong></p>;
}
function PotenciaSignals() {
  useSignals();
  return <p>Potencia: <strong>{potencia.value}</strong></p>;
}
function ListaSignals() {
  useSignals();
  return <ul>{modelo.costes.value.map((coste, i) => <li key={i}>{coste} créditos <button onClick={() => modelo.retirar(i)}>Retirar {i + 1}</button></li>)}</ul>;
}
function SaldoContext() {
  return <p>Disponible: <strong>{limite - useContext(Contexto).reduce((a,b) => a+b,0)}</strong></p>;
}
function PotenciaContext() {
  return <p>Potencia: <strong>{useContext(Contexto).reduce((a,b) => a+b*2,0)}</strong></p>;
}
function ListaContext({ retirar }: { retirar: (i: number) => void }) {
  return <ul>{useContext(Contexto).map((coste,i) => <li key={i}>{coste} créditos <button onClick={() => retirar(i)}>Retirar {i+1}</button></li>)}</ul>;
}
function ReactDemo() {
  const [costes,setCostes] = useState<number[]>([]);
  return <Contexto.Provider value={costes}>
    <button onClick={() => setCostes(a => [...a,25])}>Reclutar (25)</button>
    <button onClick={() => setCostes(a => [...a,30])}>Reclutar (30)</button>
    <Profiler id="Context saldo" onRender={medir}><SaldoContext /></Profiler>
    <Profiler id="Context potencia" onRender={medir}><PotenciaContext /></Profiler>
    <Profiler id="Context lista" onRender={medir}><ListaContext retirar={i => setCostes(a => a.filter((_,j) => j!==i))} /></Profiler>
  </Contexto.Provider>;
}
export function App() {
  const [lectura,setLectura] = useState("");
  return <main><h1>NEXO · Reactividad</h1><p>Presupuesto de práctica: 100. Potencia de ejemplo: doble del coste.</p>
    <div className="comparacion"><section><h2>Signals</h2>
      <button onClick={() => modelo.añadir(25)}>Reclutar (25)</button>
      <button onClick={() => modelo.añadir(30)}>Reclutar (30)</button>
      <Profiler id="Signals saldo" onRender={medir}><SaldoSignals /></Profiler>
      <Profiler id="Signals potencia" onRender={medir}><PotenciaSignals /></Profiler>
      <Profiler id="Signals lista" onRender={medir}><ListaSignals /></Profiler>
    </section><section><h2>React Context</h2><ReactDemo /></section></div>
    <h2>Medición de actualizaciones</h2><p>Ejecuta las mismas acciones en ambas columnas. Los contadores excluyen el montaje inicial. Lee la captura antes de que el propio panel vuelva a renderizar.</p>
    <button onClick={() => setLectura(JSON.stringify(Object.fromEntries(medidas),null,2))}>Leer mediciones</button>
    <pre>{lectura || "Sin captura todavía"}</pre>
    <p>Profiler mide commits y duración de renderizado, no tiempo total de interacción. No implica que signals siempre sea más rápido.</p>
  </main>;
}
