import { useEffect, useId, useRef } from "react";
import type { FormEvent, ReactNode } from "react";

export function Aviso({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return <p className="aviso" role={error ? "alert" : "status"}>{children}</p>;
}

export function Formulario({ children, onSubmit }: { children: ReactNode; onSubmit: (evento: FormEvent<HTMLFormElement>) => void }) {
  return <form className="formulario" onSubmit={onSubmit}>{children}</form>;
}

export function Filtros({ valores, roles, onChange, onSubmit, onLimpiar, error }: {
  valores: { nombre: string; rol: string }; roles: string[];
  onChange: (valores: { nombre: string; rol: string }) => void;
  onSubmit: (evento: FormEvent<HTMLFormElement>) => void; onLimpiar: () => void; error: string;
}) {
  return <Formulario onSubmit={onSubmit}>
    <label>Buscar héroe por nombre <input name="nombre" type="search" maxLength={120} value={valores.nombre} onChange={e => onChange({ ...valores, nombre: e.currentTarget.value })} /></label>
    <label>Rol <select name="rol" value={valores.rol} onChange={e => onChange({ ...valores, rol: e.currentTarget.value })}>
      <option value="">Todos los roles</option>
      {valores.rol && !roles.includes(valores.rol) && <option value={valores.rol}>{valores.rol} (no disponible)</option>}
      {roles.map(rol => <option key={rol} value={rol}>{rol}</option>)}
    </select></label>
    <div className="acciones"><button className="boton-primario" type="submit">Aplicar filtros</button><button type="button" onClick={onLimpiar}>Limpiar filtros</button></div>
    {error && <Aviso error>{error}</Aviso>}
  </Formulario>;
}

export function Dialogo({ abierto, titulo, children, onCerrar, onConfirmar }: {
  abierto: boolean; titulo: string; children: ReactNode; onCerrar: () => void; onConfirmar: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const cancelar = useRef<HTMLButtonElement>(null);
  const id = useId();
  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo || !abierto) return;
    const anterior = document.activeElement;
    dialogo.showModal();
    cancelar.current?.focus();
    return () => {
      if (dialogo.open) dialogo.close();
      if (anterior instanceof HTMLElement && anterior.isConnected) anterior.focus();
    };
  }, [abierto]);
  return <dialog ref={ref} aria-labelledby={id} onCancel={e => { e.preventDefault(); onCerrar(); }}>
    <h2 id={id}>{titulo}</h2>
    <div>{children}</div>
    <div className="acciones">
      <button ref={cancelar} type="button" onClick={onCerrar}>Cancelar</button>
      <button className="boton-primario" type="button" onClick={onConfirmar}>Confirmar</button>
    </div>
  </dialog>;
}
