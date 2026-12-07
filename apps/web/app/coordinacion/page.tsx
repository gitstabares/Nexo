"use client";
import Link from "next/link";
import { useSesion } from "../../context/sesion";
import { Pendiente } from "../../components/Pendiente";

export default function Coordinacion() {
  const { sesion } = useSesion();
  if (!sesion) return <main className="pagina"><p>Inicia sesión para acceder a coordinación.</p><Link href="/ingresar">Ingresar</Link></main>;
  if (sesion.usuario.rol !== "coordinador") return <main className="pagina"><p role="alert">Acceso denegado.</p></main>;
  return <main className="pagina"><h1>Publicar misión</h1><Pendiente pasos={[20]} titulo="Formulario de nueva misión">Envía POST /misiones con el token y muestra errores de validación. La API verifica el permiso.</Pendiente></main>;
}
