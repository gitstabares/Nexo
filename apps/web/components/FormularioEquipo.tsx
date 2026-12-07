"use client";

import styles from "./Formularios.module.css";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { guardarEquipo } from "../lib/clienteEquipo";
import type { Equipo } from "../lib/respuestaEquipo";
import { equipoSchema } from "../lib/formulario";
import { validarReglasEquipo } from "../lib/reglasEquipo";

type Datos = z.infer<typeof equipoSchema>;

export function FormularioEquipo({ heroes, mision, onGuardado }: { heroes: Heroe[]; mision?: Mision; onGuardado?: () => void }) {
  const { ids, despachar } = useEquipo();
  const { sesion, limpiarSesion } = useSesion();
  const [resultado, setResultado] = useState<Equipo | null>(null);
  const bloqueo = useRef(false);
  const { register, control, handleSubmit, setError, clearErrors, setValue, formState: { errors, isSubmitting } } = useForm<Datos>({
    resolver: zodResolver(equipoSchema),
    defaultValues: { nombre: "", integrantes: ids },
  });

  useEffect(() => { setValue("integrantes", ids, { shouldValidate: true }); }, [ids, setValue]);

  async function guardar(datos: Datos) {
    if (!sesion || bloqueo.current) return;
    setResultado(null);
    clearErrors("root");
    const validado = equipoSchema.safeParse(datos);
    if (!validado.success) return;
    if (!mision) { setError("root.reglas", { message: "No se dispone de los requisitos de la misión para validar el equipo." }); return; }
    {
      const problemas = validarReglasEquipo(validado.data.integrantes, heroes, mision);
      if (problemas.length) { setError("root.reglas", { message: problemas.join(" ") }); return; }
    }
    bloqueo.current = true;
    try {
      const respuesta = await guardarEquipo(sesion.token, validado.data);
      if (respuesta.ok) {
        setResultado(respuesta.equipo);
        onGuardado?.();
      } else {
        if (respuesta.tipo === "http" && respuesta.status === 401) limpiarSesion(sesion.token);
        const mensaje = respuesta.tipo === "http" ? `HTTP ${respuesta.status}: ${respuesta.error}` :
          respuesta.tipo === "formato" ? "Respuesta inválida. La escritura podría haberse completado; consulta tus equipos." :
          "Error de conexión: " + respuesta.error + ". Comprueba si se guardó antes de reintentar.";
        setError("root.servidor", { message: mensaje });
      }
    } catch (e) {
      if (e instanceof Error && "status" in e && e.status === 401) limpiarSesion(sesion.token);
      setError("root.servidor", { message: (e instanceof Error ? e.message : String(e)) + ". Comprueba si se guardó antes de reintentar." });
    } finally { bloqueo.current = false; }
  }

  return <form className={styles.formulario} onSubmit={evento => { void handleSubmit(guardar)(evento); }} noValidate>
    <fieldset disabled={isSubmitting}>
      <legend>Guardar equipo</legend>
      <label>Nombre del equipo <input {...register("nombre")} aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? "error-nombre-equipo" : undefined} /></label>
      {errors.nombre && <p id="error-nombre-equipo" role="alert">{errors.nombre.message}</p>}
      <Controller name="integrantes" control={control} render={({ field }) => <fieldset>
        <legend>Integrantes (2 a 4)</legend>
        {field.value.map((id, indice) => <div key={indice}>
          <label>Integrante {indice + 1} <select value={id} onChange={e => {
            const nuevo = Number(e.currentTarget.value);
            if (nuevo === id || ids.includes(nuevo)) return;
            despachar({ tipo: "retirar", id });
            despachar({ tipo: "añadir", id: nuevo });
            field.onChange([...field.value.filter(valor => valor !== id), nuevo]);
          }} aria-invalid={!!errors.integrantes?.[indice]}>
            {!heroes.some(h => h.id === id) && <option value={id}>Héroe #{id}</option>}
            {heroes.map(h => <option key={h.id} value={h.id} disabled={h.id !== id && field.value.includes(h.id)}>{h.nombre}</option>)}
          </select></label>
          {errors.integrantes?.[indice]?.message && <p role="alert">{errors.integrantes[indice]?.message}</p>}
          <button type="button" onClick={() => { despachar({ tipo: "retirar", id }); field.onChange(field.value.filter((_, i) => i !== indice)); }}>Retirar integrante {indice + 1}</button>
        </div>)}
        <button type="button" disabled={field.value.length >= 4 || !heroes.some(h => !field.value.includes(h.id))} onClick={() => {
          const siguiente = heroes.find(h => !field.value.includes(h.id));
          if (siguiente) { despachar({ tipo: "añadir", id: siguiente.id }); field.onChange([...field.value, siguiente.id]); }
        }}>Añadir integrante</button>
        {errors.integrantes?.message && <p role="alert">{errors.integrantes.message}</p>}
        {errors.integrantes?.root?.message && <p role="alert">{errors.integrantes.root.message}</p>}
      </fieldset>} />
      {!mision && <p role="status">No se puede guardar hasta disponer del presupuesto y roles de la misión.</p>}
      {!sesion && <p>Para guardar, <Link href="/ingresar">inicia sesión</Link>.</p>}
      <button className="boton-primario" type="submit" disabled={!sesion || !mision || isSubmitting}>{isSubmitting ? "Guardando…" : "Guardar equipo"}</button>
    </fieldset>
    {errors.root?.reglas && <p role="alert">{errors.root.reglas.message}</p>}
    {errors.root?.servidor && <p role="alert">{errors.root.servidor.message}</p>}
    {resultado && <div role="status"><p>Equipo guardado: {resultado.nombre} (#{resultado.id})</p><p>Coste: {resultado.coste} · Potencia: {resultado.potencia} · Roles: {resultado.roles.join(", ")}</p></div>}
  </form>;
}
