# Preparación de entrega y defensa

Base verificada: 1b7365d5fd0f5943f0ef92ab8160b2686512af48. CI: https://github.com/gitstabares/Nexo/actions/runs/47750845025. Historial: https://github.com/gitstabares/Nexo/commits/main. PR de CI #29 y reparación #31 integrados; no se acredita revisión independiente sin registro de un revisor.

## Revisión desde cero solicitada

Pedir a un compañero que clone una copia limpia, use Node 22.12+ (preferible 22.23 o 24), ejecute los comandos del README y anote versión, commit, comando, resultado y una dificultad sin compartir credenciales. Comprobar Vite, Next y Signals. Ejecutar node --experimental-strip-types scripts/revisarEntrega.mjs y contrastar las rutas, símbolos y pruebas con los logs. En Node 24 basta node scripts/revisarEntrega.mjs.

Feedback humano de esta revisión: pendiente de recepción. No se inventa una opinión ni se declara ensayo realizado.

## Incidencias y mejora ya realizada

El usuario detectó previamente errores de status HTTP y mensaje de API; se conservó status numérico y error.mensaje en servicios (PR #17–19). Más recientemente el usuario solicitó reparar CI: faltaban lockfiles, había reglas ESLint de Next aplicadas desde raíz, conflicto ajv y Zod compartido. PR #29 y #31 corrigieron estos problemas; CI #21 confirmó los cuatro jobs. La mejora del README de este paso incorpora las tres instalaciones reproducibles y la validación del índice. Pendiente feedback independiente sobre ella.

## Recursos y licencia

Catálogo y arte original: https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1/catalogo. README anterior indica uso educativo en el reto NEXO. No se ha confirmado una licencia SPDX ni autorización de redistribución pública de los recursos docentes: conservar atribución y consultar a la docente antes de redistribuir. No atribuir una licencia inventada. Las dependencias mantienen sus propias licencias; revisar con npm ls y metadatos de cada paquete. La licencia del código propio requiere decisión del titular.

## Guion de cinco minutos (ensayo pendiente)

| Tiempo | Demostración |
| --- | --- |
| 0:00–0:45 | Arquitectura Vite/Next/Signals, API docente, README y commit. |
| 0:45–1:45 | Catálogo, búsqueda, equipo y manejo de errores. |
| 1:45–2:45 | Sesión, formulario y CRUD propios si la API está disponible; no mostrar tokens. |
| 2:45–3:30 | GraphQL, caché, Signals y WASM: decisiones y límites de medición. |
| 3:30–4:15 | Mostrar CI #21, PR #31 y correcciones de dependencias. |
| 4:15–5:00 | Ejecutar revisión del índice, mostrar huecos reales, mejora del README y feedback recibido si existe. |

Registrar fecha, duración real, observaciones y commit de mejora tras el ensayo. Si Vercel no está listo, demostrar localmente e indicar que producción está pendiente.
