import { useEffect, useRef, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { validarCatalogo } from "../../../packages/dominio/catalogo";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import type { Heroe } from "../../../packages/dominio/tipos";
import { catalogoInvalido, catalogoValido } from "./fixtures/catalogo";

export function useCatalogo(url: string) {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [objetivoPotencia, setObjetivoPotencia] = useState(200);
  const [intento, setIntento] = useState(0);
  const peticionActual = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    peticionActual.current = controller;
    setCarga({ estado: "cargando" });
    const fixture = import.meta.env.DEV ? new URLSearchParams(window.location.search).get("fixture") : null;
    const obtenerCatalogo: Promise<unknown> = fixture === "invalido"
      ? Promise.resolve(catalogoInvalido)
      : fixture === "valido"
        ? Promise.resolve(catalogoValido)
        : cargarJSON<unknown>(url, controller.signal);

    Promise.all([
      obtenerCatalogo,
      cargarJSON<unknown>(import.meta.env.BASE_URL + "reglas-practica.json", controller.signal),
    ])
      .then(([datos, reglas]) => {
        const heroes = validarCatalogo(datos);
        if (typeof reglas !== "object" || reglas === null || !("objetivoPotencia" in reglas) ||
            typeof reglas.objetivoPotencia !== "number" || !Number.isFinite(reglas.objetivoPotencia) || reglas.objetivoPotencia < 0) {
          throw new Error("Reglas de práctica inválidas");
        }
        if (!controller.signal.aborted) {
          setObjetivoPotencia(reglas.objetivoPotencia);
          setCarga({ estado: "listo", datos: heroes });
        }
      })
      .catch((e: unknown) => {
        if (!controller.signal.aborted) {
          setCarga({ estado: "error", mensaje: e instanceof Error ? e.message : String(e) });
          controller.abort();
        }
      })
      .finally(() => {
        if (peticionActual.current === controller) peticionActual.current = null;
      });

    return () => {
      controller.abort();
      if (peticionActual.current === controller) peticionActual.current = null;
    };
  }, [url, intento]);

  function reintentar() {
    peticionActual.current?.abort();
    setCarga({ estado: "cargando" });
    setIntento(n => n + 1);
  }

  function cancelar() {
    const controller = peticionActual.current;
    if (controller && !controller.signal.aborted) {
      controller.abort();
      setCarga({ estado: "error", mensaje: "Petición cancelada por el usuario." });
    }
  }

  return {
    carga,
    heroes: carga.estado === "listo" ? carga.datos : [],
    error: carga.estado === "error" ? carga.mensaje : "",
    cargando: carga.estado === "cargando",
    objetivoPotencia,
    reintentar,
    cancelar,
  };
}
