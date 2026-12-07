"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="pagina"><h1 role="alert">No se pudo cargar la página.</h1><button type="button" onClick={reset}>Reintentar</button></main>;
}
