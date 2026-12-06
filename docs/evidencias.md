# Evidencias de NEXO

Cada tema necesita implementación y prueba. Este archivo no es una calificación.

## Módulo 3 · Gestores de paquetes

Requisito: Elegir y justificar un gestor de paquetes, documentar la instalación reproducible y registrar la versión de Node.js.

Archivo y símbolo: [docs/instalacion.md](instalacion.md), `package.json` y `package-lock.json`. La instalación se realiza desde la raíz del proyecto; no requiere cambios en la interfaz.

Prueba o captura: Se verificó la presencia de `package.json` y `package-lock.json` en el repositorio. Versión de Node.js informada: `v24.21.0`. Comando de instalación: `npm ci`; su resultado local aún no se ha verificado.

Qué aprendí: npm permite reproducir la instalación a partir del archivo de bloqueo. Se eligió por su integración con Node.js y por conservar el gestor y el lockfile existentes. Los equivalentes en pnpm y Yarn requieren sus propios lockfiles. Commit de documentación: `dd3f383872bcc6c51117cdc81e74facbaf5ca26e`.

Pendiente: Ejecutar `npm ci` y registrar el resultado de la instalación local.

## Módulo 4 · Primer proyecto React y Vite

Requisito: Crear un componente React reutilizable para el catálogo, comunicar la selección mediante props, cambiar el título, comprobar HMR y generar `dist`.

Archivo y símbolo: `labs/vite/src/TarjetaHeroe.tsx` (`TarjetaHeroe`, props `heroe` y `onReclutar`) y `labs/vite/src/App.tsx` (`App`, estado `seleccionado`). El componente se utiliza dentro de `heroes.map`; al pulsar Reclutar se muestra el nombre seleccionado. El título es NEXO · Central de héroes.

Prueba o captura: Revisión estática del código integrado: se pasa `heroe` y `onReclutar={setSeleccionado}`, se conserva la clave por id y se muestra el nombre mediante el estado. El entorno de comprobación no pudo acceder a GitHub por Git (fallo DNS), por lo que no se verificaron la instalación, HMR, typecheck ni build. Comandos para verificar localmente: `npm ci`, `npm run dev`, `npm run typecheck` y `npm run build`.

Qué aprendí: Las props permiten reutilizar componentes y comunicar eventos del hijo al padre; `useState` actualiza la interfaz al seleccionar un héroe. Se conservaron los retratos y clases CSS del catálogo para no perder el diseño existente. Commits: `2c830a277756200f9e8d5ddf1c67e4fd9bc65c08` (componente) y `16148bfd5abe21124dd974e8787a55c95b865931` (integración).

Pendiente: Ejecutar la aplicación, seleccionar un héroe, modificar el título con el servidor de desarrollo activo y comprobar HMR sin recarga completa; ejecutar typecheck y build, verificar `dist` y registrar los resultados reales.

## Módulo 3 · TypeScript profundizado

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Funciones flecha y anónimas

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Recorrer arrays y objetos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Spread y rest

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · JavaScript moderno

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Funciones síncronas y asíncronas

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Hooks desde cero

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Gestión de estado global

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Formatos de intercambio

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Componentes UI modernos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Tooling y flujo de desarrollo

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Testing frontend

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Meta-frameworks

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Arquitecturas de rendering

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Servicios web

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · REST API

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Autenticación y autorización

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Formularios complejos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · APIs type-safe

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · GraphQL

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Reactividad y signals

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · WebAssembly

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Performance web

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Desarrollo asistido por IA

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · CI/CD y DevOps

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Despliegue en producción

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Profesionalización frontend

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:
