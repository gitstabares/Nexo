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

Requisito: Unificar el estado de carga mediante una unión discriminada, validar el catálogo con Zod y rechazar un coste de tipo texto.

Archivo y símbolo: `packages/dominio/estado.ts` (`EstadoCarga<T>`, `esObjeto`), `packages/dominio/catalogo.ts` (`validarCatalogo`), `labs/vite/src/App.tsx` (estado `carga` y alerta de error), `labs/vite/src/fixtures/catalogo.ts` (fixtures válido e inválido). Zod 3.25.76 se añadió a `package.json` y `package-lock.json`.

Prueba o captura: Revisión estática: el esquema exige números para coste y estadísticas, y el fixture inválido contiene `coste: "100"`. En desarrollo, abrir `/?fixture=valido` debe mostrar el catálogo y `/?fixture=invalido` debe mostrar una alerta que identifica `heroes.0.coste`. No se ejecutaron estas pruebas: `npm view` falló con EAI_AGAIN y Git no pudo resolver github.com. El lockfile se actualizó manualmente sin inventar el hash de integridad de Zod.

Qué aprendí: TypeScript restringe los estados posibles mediante el discriminante `estado`, pero los datos externos requieren validación en tiempo de ejecución. Se eligió `safeParse` sin coerción para rechazar valores de tipo incorrecto; los fixtures solo se activan en desarrollo. Commits: `6ecf5d39e5713c9d288ae156aee2179bdd3addbf` (estado), `94efffd2887bb9f571d6dda9ec133aa634956184` (validación), `99f8584dc44bba80f246657acb35cad7592a37fe` (integración).

Pendiente: Ejecutar `npm install --package-lock-only` para completar y comprobar el lockfile, `npm ci`, `npm run typecheck`, `npm run build` y comprobar ambos fixtures con `npm run dev`. Registrar resultados reales.

## Módulo 3 · Funciones flecha y anónimas

Requisito: Implementar un filtro por nombre sin distinguir mayúsculas, utilizar callbacks de filtros y eventos e identificar una decisión sobre cierre léxico o `this`.

Archivo y símbolo: `packages/dominio/filtrar.ts` (`filtrarHeroes`), `labs/vite/src/App.tsx` (estado `busqueda`, `heroesFiltrados`, callback `onChange`) y `tests/dominio/filtrar.test.mjs`. El campo Buscar héroe por nombre controla el catálogo, el contador y el mensaje de resultados vacíos.

Prueba o captura: Se ejecutó `node --experimental-strip-types --test tests/dominio/filtrar.test.mjs` sobre una copia local de la implementación y las pruebas, con Node v22.16.0: 5 pruebas aprobadas, 0 fallidas (BRUMA, búsqueda vacía, nombre inexistente, espacios y coincidencias parciales, catálogo original sin mutación). También se ejecutó `tsc --noEmit --strict --target ES2020 packages/dominio/filtrar.ts` con TypeScript 5.8.3 sin errores. La comprobación visual y el build completo no se ejecutaron; Git no pudo resolver github.com desde el entorno local.

Qué aprendí: `filter` recibe un callback que captura la constante `busqueda` mediante cierre léxico. Las funciones flecha no crean su propio `this`; aquí no se necesita contexto de objeto. Se normaliza el texto una sola vez y se usa `includes` para admitir coincidencias parciales sin mutar el catálogo. En React, el callback `onChange` actualiza el estado y el catálogo se deriva de él. Commits: `c0ec6523529a04f5d1276a8019eeb84ee2d86f94` (filtro), `92d25373019c30a9226662dd94f98baf0992ff20` (pruebas), `e05d077f3501d47f7e3b4a2a3109767009348ac9` (integración).

Pendiente: Comprobar la búsqueda en el navegador con `npm run dev`, ejecutar `npm run typecheck` y `npm run build` del proyecto completo y registrar resultados. No se ejecutó el editor de pruebas de la guía docente; las cinco pruebas se realizaron con Node.

## Módulo 3 · Recorrer arrays y objetos

Requisito: Combinar map, filter, find, some/every y reduce para catálogo, requisitos y coste; recorrer estadísticas sin duplicar marcado.

Archivo y símbolo: `packages/dominio/resumir.ts` (`resumirEquipo`), `labs/vite/src/App.tsx` (`equipo`, `resumen`, `reclutar`, `cumpleRoles`), `labs/vite/src/TarjetaHeroe.tsx` (`Object.entries`) y `tests/dominio/resumir.test.mjs`. La sección Mi equipo muestra coste, potencia, roles, integrantes y comprobación local de roles requeridos. Reclutar evita duplicados y Retirar usa filter.

Prueba o captura: En una copia local del módulo y las pruebas, `node --experimental-strip-types --test tests/dominio/resumir.test.mjs` con Node v22.16.0 dio 4 aprobadas y 0 fallidas: equipo vacío, coste 90 y potencia 211 con tres héroes, roles únicos y redondeo al final. `tsc --noEmit --strict --target ES2020 packages/dominio/resumir.ts` con TypeScript 5.8.3 terminó sin errores. No se ejecutó el editor docente ni la aplicación completa.

Qué aprendí: reduce acumula coste y estadísticas, map transforma elementos, Set elimina duplicados conservando el orden, find localiza miembros y every/some comprueban los requisitos. Se redondea después de sumar todas las estadísticas para evitar errores acumulados. Object.entries permite renderizar una sola estructura para las tres estadísticas. Se eligió una selección local de roles requeridos, sin asumir requisitos de una misión real ni alterar la API. Commits: `a35f3bad7ac6d64a6978ee89f4f23acf5593190c` (resumen), `ce22411210c7c8b31d7a247f1030c9973e11ab8d` (pruebas), `7062212e464ac4ca3b07841369ae2be167483b69` (equipo), `cb5129315b73f618f28f9b517e2da09cd99e7626` (estadísticas).

Pendiente: Comprobar en el navegador reclutar, retirar, roles requeridos y estadísticas; ejecutar `npm run typecheck` y `npm run build` del proyecto completo y registrar los resultados reales.

## Módulo 3 · Spread y rest

Requisito: Actualizar equipos sin mutar el estado, limitar el reclutamiento a cuatro héroes distintos, agregar créditos mediante rest e incluir una prueba que detecte mutaciones accidentales.

Archivo y símbolo: `packages/dominio/reclutar.ts` (`reclutar`, `sumarCreditos`), `labs/vite/src/App.tsx` (`manejarReclutamiento`, `setEquipo`, contador y avisos de reclutamiento) y `tests/dominio/reclutar.test.mjs`. El botón Reclutar usa la función de dominio y el coste total se calcula con `sumarCreditos(...equipo.map(heroe => heroe.coste))`.

Prueba o captura: Sobre una copia local del módulo y las pruebas, `node --experimental-strip-types --test tests/dominio/reclutar.test.mjs` con Node v22.16.0 dio 6 aprobadas y 0 fallidas: inmutabilidad mediante Object.freeze, duplicados por ID, cuarto integrante permitido, quinto rechazado, suma 20 + 30 + 40 = 90 y suma vacía = 0. `tsc --noEmit --strict --target ES2020 packages/dominio/reclutar.ts` con TypeScript 5.8.3 terminó sin errores. No se ejecutó el editor docente ni se verificó la interfaz real.

Qué aprendí: spread crea un array nuevo cuando se admite un héroe, mientras rest agrupa argumentos de longitud variable para reduce. Devolver la referencia original cuando se rechaza un reclutamiento evita cambios innecesarios del estado. Se decidió mostrar avisos de duplicado y límite en la interfaz y mantener la validación definitiva en la función de dominio. Commits: `3aaae5f4103ef96f8b0fcf455fea25be13b19ba0` (funciones), `2e3e5c3a5f9acf2c18ab228f9ba46382a6d88628` (pruebas), `d457e18dcbab1d35854bf06102155e24978e92a5` (integración).

Pendiente: Comprobar en el navegador el reclutamiento, los avisos y la suma de créditos; ejecutar `npm run typecheck` y `npm run build` del proyecto completo y registrar los resultados reales.

## Módulo 3 · JavaScript moderno

Requisito: Separar módulos ES, utilizar destructuring, optional chaining, nullish coalescing e import dinámico con un propósito verificable.

Archivo y símbolo: `packages/dominio/etiqueta.ts` (`etiquetaMision`), `labs/vite/src/misionesDemo.ts` (`misionesDemo`), `labs/vite/src/App.tsx` (`cargarMisiones`, `misiones?.estado`, `etiqueta`) y `tests/dominio/etiqueta.test.mjs`. La sección Misión de práctica muestra nombre, presupuesto y saldo; el botón Cargar misiones de práctica solicita el módulo dinámicamente y permite elegir escenarios locales.

Prueba o captura: Sobre una copia local del módulo y las pruebas, `node --experimental-strip-types --test tests/dominio/etiqueta.test.mjs` con Node v22.16.0 dio 5 aprobadas y 0 fallidas: misión ausente, presupuesto cero, nombre vacío, propiedades nulas y propiedades ausentes. `tsc --noEmit --strict --target ES2020 packages/dominio/etiqueta.ts` con TypeScript 5.8.3 terminó sin errores. La interfaz real, el editor docente y la descarga del módulo en Network no se comprobaron.

Qué aprendí: El destructuring extrae propiedades de `mision ?? {}`; `??` conserva cero y cadenas vacías, a diferencia de `||`. Optional chaining permite consultar el estado de misiones antes de cargarlo. Se decidió separar escenarios de práctica de la API docente y cargar su módulo bajo demanda mediante `import()`, con estados de carga y error. Commits: `5322c8098ff71952e49d49f119fe247088bbca5d` (etiqueta), `1780df338636340a2a14dd3c4c41a0fae77717d2` (módulo), `129668868c5eeee6d6874577ea92d1b303949e5d` (pruebas), `4419933eb9255f33a64742e69771df60d062ccbd` (integración).

Pendiente: Ejecutar `npm run dev`, abrir Network con caché desactivada, comprobar que `misionesDemo.ts` se solicita al pulsar Cargar misiones de práctica y verificar los escenarios de presupuesto cero y nombre vacío. Ejecutar `npm run typecheck` y `npm run build` y registrar resultados reales.

## Módulo 3 · Funciones síncronas y asíncronas

Requisito: Implementar puntuación síncrona, carga asíncrona con Promise.all, AbortController, gestión de errores y reintento; demostrar una petición cancelada.

Archivo y símbolo: `packages/dominio/cargar.ts` (`cargarJSON`), `packages/dominio/puntuacion.ts` (`puntuarEquipo`), `packages/dominio/resumir.ts` (`resumirEquipo`), `labs/vite/src/App.tsx` (efecto de carga, `peticionActual`, `cancelarCarga` y reintento), `labs/vite/public/reglas-practica.json` y `tests/dominio/cargar.test.mjs`. La interfaz muestra potencia, objetivo de práctica, botón Cancelar carga y alerta con Reintentar. Se mantiene la validación del catálogo con Zod.

Prueba o captura: En una copia local de los módulos y las pruebas, `node --experimental-strip-types --test tests/dominio/cargar.test.mjs` con Node v22.16.0 dio 5 aprobadas y 0 fallidas: JSON 200, rechazo 404, identidad de AbortSignal, cancelación HTTP real y puntuación. La cuarta prueba abrió un servidor HTTP local, esperó a recibir la petición y ejecutó `abort()`; se comprobó el rechazo `AbortError`. `tsc --noEmit --strict --target ES2020 packages/dominio/cargar.ts packages/dominio/puntuacion.ts` con TypeScript 5.8.3 terminó sin errores. El editor docente y la interfaz completa no se ejecutaron; Git no pudo resolver github.com en el entorno local.

Qué aprendí: La puntuación es una función síncrona pura; fetch es asíncrona y el genérico de cargarJSON no valida datos. Promise.all coordina dos peticiones concurrentes y se usa una señal compartida para cancelarlas. Se abortan peticiones pendientes al desmontar, reintentar o fallar una carga. Se eligió un objetivo local de práctica de 200 puntos, no una misión de la API docente, y se conserva la carga dinámica del módulo de misiones. Commits: `41e1a7dee4d0262320169432c93a5d79216cd159` (carga), `99f1cf8b68577023658e76bf6956f368a1a4bf05` (puntuación), `1ef1f31c2512aefb993508802539db8907e77c09` (pruebas), `8e0288a25fd2dccc8ed9e072ec76fa7127d28cdc` (integración), `201326671b84479edd7c08e66dd926183fcddd31` (compatibilidad de imports) y `2c7553926e35290ca2ed15fab46d49e854565103` (evitar cálculo duplicado).

Pendiente: Ejecutar `npm run dev`, ralentizar la red desde Network, cancelar una carga y comprobar la alerta y el reintento; ejecutar `npm run typecheck` y `npm run build` del proyecto completo. Registrar los resultados reales.

## Módulo 4 · Hooks desde cero

Requisito: Implementar estado, efectos con limpieza, useReducer, Context y hooks propios; demostrar cancelación al desmontar el catálogo y justificar cualquier memoización mediante medición.

Archivo y símbolo: `labs/vite/src/useCatalogo.ts` (`useCatalogo`, `reintentar`, `cancelar`), `packages/dominio/equipoReducer.ts` (`equipoReducer`, `AccionEquipo`), `labs/vite/src/EquipoContext.tsx` (`EquipoProvider`, `useEquipo`), `labs/vite/src/App.tsx` (`App`, `Catalogo`, montaje condicional) y `tests/dominio/equipoReducer.test.mjs`. El catálogo consume el hook y conserva validación Zod, fixtures, carga concurrente y reintento. El proveedor permanece montado al desmontar el catálogo para conservar el equipo.

Prueba o captura: Se ejecutó `node --experimental-strip-types --test tests/dominio/equipoReducer.test.mjs` en una copia local con Node v22.16.0: 3 aprobadas, 0 fallidas (reclutamiento inmutable, duplicados/límite, retirada). La comprobación `tsc --noEmit --strict --target ES2020 --module ESNext --moduleResolution bundler --allowImportingTsExtensions packages/dominio/equipoReducer.ts` con TypeScript 5.8.3 terminó sin errores. No se ejecutó la interfaz ni el editor docente: Git no pudo resolver github.com. La cancelación al desmontar queda implementada, no comprobada en Network en este paso.

Qué aprendí: useEffect limpia las peticiones con AbortController y evita actualizar el estado tras cancelar; useRef conserva el controlador activo; el contador de intento vuelve a disparar el efecto. useReducer centraliza transiciones puras del equipo y Context comparte estado y dispatch. No se añade memoización sin mediciones de React Profiler. Commits: `dc008c6be06102637438326945fd52d6e00a2376` (hook), `81df49dc11e4f277bcca6fbb7b5f2cae08e31c83` (reducer), `e5af8af5a49ae546f381ff2bc2093c48c5bd3a0b` (Context), `9fee10c7f4ce4f3834ac483b24dda59ec69bde02` (pruebas), `571c88b5df68a2a6514968b8fd8317f32dde0731` (integración).

Pendiente: Ejecutar `npm run dev`, ralentizar Network, desmontar el catálogo durante una petición y verificar cancelación; remontar y verificar nueva carga, cancelar manualmente y reintentar, comprobar persistencia del equipo durante el desmontaje, ejecutar `npm run typecheck` y `npm run build`. Registrar resultados reales.

## Módulo 5 · Gestión de estado global

Requisito: Gestionar el equipo con Context y reducer, separar estado remoto, local y URL, y mantener consistencia al guardar, eliminar y recargar.

Archivo y símbolo: `packages/dominio/equipoReducer.ts` (`Accion`, `equipoReducer`), `packages/dominio/persistenciaEquipo.ts` (`recuperarEquipo`), `labs/vite/src/EquipoContext.tsx` (`EquipoProvider`, `useEquipo`) y `labs/vite/src/App.tsx` (`cambiarBusqueda`, equipo derivado del catálogo, acciones añadir, retirar y vaciar). El catálogo remoto sigue en useCatalogo; selección y avisos son locales, la búsqueda usa el parámetro q, y Context persiste IDs en localStorage.

Prueba o captura: En una copia local de los módulos y pruebas, `node --experimental-strip-types --test tests/dominio/equipoReducer.test.mjs` con Node v22.16.0 dio 6 aprobadas y 0 fallidas: añadir sin mutar, retirar sin mutar, duplicados/límite, vaciar, recuperación tras serializar y retirar/vaciar, y datos persistidos inválidos. `tsc --noEmit --strict --target ES2020 --module ESNext --moduleResolution bundler --allowImportingTsExtensions packages/dominio/equipoReducer.ts packages/dominio/persistenciaEquipo.ts` con TypeScript 5.8.3 terminó sin errores. No se verificó localStorage real ni la interfaz; Git no pudo resolver github.com en el entorno de ejecución.

Qué aprendí: Normalizar por IDs evita duplicar datos del servidor; coste, potencia y roles se derivan del catálogo actualizado. El reducer es puro y la persistencia se realiza mediante un efecto. Se eligió guardado automático local, sin implementar escritura en la API docente de solo lectura. Los IDs ausentes del catálogo se conservan y se pueden retirar explícitamente. La búsqueda usa replaceState y escucha popstate, sin generar una entrada de historial por tecla. Commits: `86cd909a5e952e0da1b9da8e95918628c72d4fd4` (reducer), `155cba89c17e08ff410cc57e8c2424e626e43a90` (recuperación), `bcabf95d8c6b21005de752148ee86a01230bb8a4` (Context), `9531c2399c1e0cc37444cb7a1af2f96c65fa1ca3` (interfaz), `5472cc50ab8fc7bed1337e7d8942c88270dbda46` (pruebas).

Pendiente: Comprobar en el navegador reclutar, retirar, vaciar, recargar, persistencia real y búsqueda por URL; ejecutar el editor docente, `npm run typecheck` y `npm run build` del proyecto completo y registrar resultados reales.

## Módulo 5 · Formatos de intercambio

Requisito: Usar JSON para recursos, URLSearchParams para filtros compartibles y FormData para un formulario; documentar validación y límites.

Archivo y símbolo: `packages/dominio/filtros.ts` (`serializarFiltros`, `leerFiltros`, `validarFormularioFiltros`), `labs/vite/src/App.tsx` (`aplicarFiltros`, `enviarFiltros`, formulario y filtrado conjunto), `packages/dominio/catalogo.ts` (Zod), `labs/vite/src/useCatalogo.ts` (carga JSON) y `tests/dominio/filtros.test.mjs`. La URL usa nombre y rol, admite q antiguo y conserva otros parámetros. El formulario permite aplicar y limpiar filtros.

Prueba o captura: En una copia local del módulo y pruebas, `node --experimental-strip-types --test tests/dominio/filtros.test.mjs` con Node v22.16.0 dio 6 aprobadas y 0 fallidas: caracteres especiales, claves, vacíos, compatibilidad y longitud URL, FormData válido e inválido. `tsc --noEmit --strict --target ES2020 --lib ES2020,DOM packages/dominio/filtros.ts` con TypeScript 5.8.3 terminó sin errores. No se ejecutó la interfaz ni el editor docente; git ls-remote falló por DNS de github.com.

Qué aprendí: JSON representa datos estructurados, no funciones ni ciclos; parsear no valida el esquema, por eso se conserva Zod para el catálogo y comprobaciones de reglas. URLSearchParams codifica caracteres automáticamente, devuelve cadenas y tiene límites prácticos de longitud; no debe incluir secretos. Se limita cada filtro a 120 caracteres al leer URL y se comprueba el rol al enviar el formulario; un rol desconocido en una URL no produce coincidencias. FormData admite textos y archivos, no valida por sí solo; se exige exactamente un texto por campo y longitud máxima de 120, permitiendo cadenas vacías. Se eligió un formulario local sin enviar datos a la API de solo lectura, pushState al aplicar filtros y popstate para navegación. Commits: `fe2c78cb7a662cf2803a8bf3035d8ac239d89064` (funciones), `dd6b94b0b1e1c009714db465f53b1c3b8def66ac` (pruebas), `059ad4dbe772ce8ee7a33c45267861bed55ceb95` (integración).

Pendiente: Verificar en navegador el formulario, filtros compartibles, recarga, atrás/adelante, limpieza y caracteres especiales; ejecutar editor docente, `npm run typecheck` y `npm run build` completos y registrar resultados reales.

## Módulo 4 · Componentes UI modernos

Requisito: Implementar EstadoCatalogo con carga, error, vacío y lista accesibles; reutilizar tarjeta, filtros, formulario, aviso y diálogo; comprobar teclado, foco, contraste y diseño a 360, 768 y 1440 px.

Archivo y símbolo: `labs/vite/src/EstadoCatalogo.tsx` (`Props`, `EstadoCatalogo`), `labs/vite/src/ui.tsx` (`Aviso`, `Formulario`, `Filtros`, `Dialogo`), `labs/vite/src/TarjetaHeroe.tsx` (tarjeta existente reutilizada), `labs/vite/src/tokens.css`, `labs/vite/src/style.css`, `labs/vite/src/App.tsx` y `tests/ui/estadoCatalogo.test.mjs`. El catálogo usa los cuatro estados reales y botones por ID; los filtros conservan FormData y URL; el diálogo confirma el vaciado del equipo.

Prueba o captura: Se prepararon cuatro pruebas de HTML y callbacks mediante `npm run test:ui`. No se ejecutaron: el entorno no tiene React ni ReactDOM instalados y `git ls-remote` falló por DNS de github.com. No se pulsó Comprobar mi código en el editor docente. Revisión estática: botones nativos, role=status/alert, foco visible, diálogo modal con Escape y devolución de foco, rejilla de 1/2/4 columnas a 360/768/1440 px. No se verificó el comportamiento real en navegador.

Qué aprendí: El renderizado condicional separa los estados y los callbacks deben pasarse como funciones (https://react.dev/learn/conditional-rendering y https://react.dev/learn/responding-to-events). Se conservaron las props del ejercicio y se usaron botones nativos; el diálogo utiliza showModal y foco inicial en Cancelar, con restauración al cerrar. Se decidió conservar la paleta original mediante tokens CSS y añadir confirmación antes de vaciar el equipo. Commits: `c0b2562fb169781030c1a29ef36b1f079e7d27d0` (EstadoCatalogo), `40b5d33eadb2c3d3ffa4b3645739771acda4e64f` (UI), `fc6afc375b68eef4818ec0a3f3be8da6c234ee68` (tokens), `333af96582e008adc69355918475d58a3e9147ad` (integración), `b99402ef344b5e0f5a717c133ff746e15e25b701` (CSS), `d1c4df0708d90a83eabe37e8ed1dcef6a45d35e4` (comando de pruebas).

Pendiente: Pegar EstadoCatalogo en editor docente y ejecutar Comprobar mi código; instalar dependencias y ejecutar `npm run test:ui`, `npm run typecheck` y `npm run build`; comprobar los cuatro estados, ratón, Tab, Enter, Espacio, Escape, foco, contraste y ausencia de desbordamiento a 360, 768 y 1440 px. Registrar resultados reales.

**Paso 31 · Tokens semánticos y tema de formación.** Archivo: `packages/estilos/semanticos.css` (`:root` y `.tema-formacion`), basado en `packages/estilos/primitivos.css`. Los primitivos nombran los valores de la paleta; los semánticos nombran su función. Un componente que consume `var(--color-acento)` no necesita conocer el color concreto. La cascada y la herencia de propiedades personalizadas permiten cambiar únicamente acento, hover y foco dentro de `.tema-formacion` a los primitivos dorados, sin repetir reglas ni crear variantes del componente. Consultado MDN: https://developer.mozilla.org/es/docs/Web/CSS/Using_CSS_custom_properties .

Prueba del paso 31: comprobación estática en JavaScript del CSS recuperado de GitHub: 18 declaraciones globales y 3 sobrescrituras exactas, 21 referencias existentes en primitivos.css, sin duplicados dentro de cada selector ni valores literales. Acento global #c9ee85, formación #dfc48a y hover/foco #f3db9f. Commit `98473eb3533c3d569a2f20c71545aff2fb77ad90`. Pendientes editor docente y comprobación visual tras importar ambos archivos en la aplicación; no se modificaron los componentes ni sus estilos en este ejercicio.

## Módulo 3 · Tooling y flujo de desarrollo

Requisito: Configurar los seis scripts solicitados, ESLint, Prettier, Vitest, alias y variables por ambiente sin secretos; evidenciar revisión de PR.

Archivo y símbolo: `package.json` (scripts y dependencias), `eslint.config.js`, `.prettierrc.json`, `.prettierignore`, `vitest.config.ts`, `tests/dominio/tooling.vitest.test.ts`, `tsconfig.json`, `labs/vite/vite.config.ts`, `labs/vite/src/App.tsx`, `.env.example` y `.gitignore`. El alias @dominio se utiliza en App y en las pruebas de Vitest; se conserva la API pública de catálogo.

Prueba o captura: Se revisó el contrato de scripts y JSON mediante lectura y JSON.parse del archivo. El entorno dispone de Node v22.16.0 y npm 10.9.2; `npm view vitest version --fetch-retries=0 --fetch-timeout=5000` falló con EAI_AGAIN al resolver registry.npmjs.org. No se instalaron dependencias ni se ejecutaron los seis scripts, no se actualizó package-lock.json y no se aplicó Prettier a todo el repositorio. Las tres pruebas de Vitest se prepararon, no se declaran aprobadas. Se revisarán archivos y commits mediante comparación de rama antes de integrar el PR; esto no constituye aprobación independiente ni CI aprobada.

Qué aprendí: npm run ejecuta scripts locales; vitest run no usa watch y && impide compilar si falla TypeScript. ESLint usa Flat Config, Prettier separa formato y Vitest utiliza un patrón explícito para no ejecutar las pruebas de Node ni Playwright con el runner equivocado. Se eligió Vitest 4.1 por soporte de Vite 8, un alias coherente entre TS/Vite/Vitest y archivos .env por modo ignorados por Git. Las variables VITE_* son públicas. Referencias: https://docs.npmjs.com/cli/using-npm/scripts y https://vite.dev/config/. Commits: `e80663e6851346831fda9c015a0b5ae48be17e6a` (scripts), `caa38ca3c5ce82b4a5ea0b5ddaa37a549f9ffcb9` (lint), `f6bfe9aa729c2c605361c8d295d9f7b236d1507c` (formato), `9438f22285b599cf85b7a80f7ebd6dbbca5d0` (Vitest), `25a03b0147c2ae223fc838a64dfcb158b7a45d53` (alias), `532426d3d4d8cd1553b17039e42dd2dd539613c0` (ambientes).

Pendiente: Ejecutar `npm install` para regenerar y guardar package-lock.json antes de usar npm ci; ejecutar `npm run format`, revisar diff, corregir lint y ejecutar los seis scripts, pruebas Node/UI, comprobar que build falla ante error TS y probar variables por modo. Ejecutar editor docente y registrar resultados reales y revisión independiente del PR si se requiere.

## Módulo 3 · Testing frontend

Requisito: Comprobar el contrato del reducer, incluyendo añadir, retirar, vaciar, duplicados, límite e inmutabilidad; preparar pruebas de componentes y recorrido E2E con autorización negativa.

Archivo y símbolo: `tests/equipo.contrato.ts` (`probarReducer`), `tests/equipo.test.ts` (Vitest contra equipoReducer y seis variantes defectuosas), `tests/ui/estadoCatalogo.vitest.test.tsx` (carga, error, reintento, vacío y selección), `vitest.config.ts` (incluye equipo.test.ts) y `tests/e2e/recorrido.spec.ts` (recorrido existente de sesión, creación, persistencia, edición y eliminación; nuevo caso sin sesión). No se modifica la interfaz de producción.

Prueba o captura: Se ejecutaron siete comprobaciones equivalentes con node:test sobre una copia local del contrato y del reducer real, con Node v22.16.0: 7 aprobadas, 0 fallidas (correcto, duplicados, quinto, mutación, retirada, vaciado y excepción). `tsc --noEmit --strict --target ES2020 tests/equipo.contrato.ts packages/dominio/equipoReducer.ts` terminó sin errores con TypeScript 5.8.3. En un directorio de prueba con el mismo script, npm test falló con `vitest: not found`; npm view vitest version falló con EAI_AGAIN. No se ejecutaron Vitest, editor docente ni Playwright. El E2E de sesión requiere la aplicación Next.js y la API v2 de pasos posteriores.

Qué aprendí: Una prueba útil verifica resultados y ausencia de mutación mediante una copia previa; variantes deliberadamente defectuosas comprueban la capacidad de detectar fallos. Se usa un adaptador de acciones para respetar el contrato amplio del editor sin cambiar el reducer real. Se conservó el recorrido docente existente y se añadió una prueba de acceso sin sesión independiente de credenciales; no demuestra autorización del servidor por sí sola. Referencia: https://vitest.dev/guide/. Commits: `eae9a72552939884aa280646e7882b24ef19c8d1` (contrato), `782025f170f82085bf23bd011063770727d649f8` (Vitest), `cf7defdc1b397f056d4361116a97e77e21080dbe` (UI), `29e064de33893375d8fe556fe2607ab85c567a09` (configuración), `25e56b270859b419bbc6bb1e5736060219e20750` (E2E negativo).

Pendiente: Ejecutar npm test con dependencias instaladas, editor docente, typecheck y build. Ejecutar Playwright contra la app Next.js cuando existan sesión y equipos de API v2, con cuenta de prueba propia y sin guardar secretos; verificar también rechazo de operaciones no autorizadas en servidor.

## Módulo 4 · Meta-frameworks

Requisito: Crear apps/web con Next.js y copiar el esqueleto docente; implementar rutaHeroe y EnlaceHeroe, rutas dinámicas, layout, loading, error y not-found; comparar arquitecturas.

Archivo y símbolo: `apps/web/components/EnlaceHeroe.tsx` (`rutaHeroe`, `EnlaceHeroe`), `apps/web/app/catalogo/page.tsx`, `apps/web/app/heroes/[id]/page.tsx`, `apps/web/app/layout.tsx`, `apps/web/app/loading.tsx`, `apps/web/app/error.tsx`, `apps/web/app/not-found.tsx`, `apps/web/app/heroes/[id]/not-found.tsx` y `tests/ui/enlaceHeroe.vitest.test.tsx`. El catálogo contiene un enlace de demostración a /heroes/73, identificado como dato de práctica, y conserva los marcadores de la plantilla para API v2 y pasos posteriores.

Prueba o captura: Se revisó el código y se prepararon nueve casos de Vitest (tres IDs válidos, cinco inválidos y HTML del enlace). No se ejecutaron Vitest, editor docente, navegación, typecheck ni build. `npm view create-next-app version --fetch-retries=0 --fetch-timeout=5000` falló con EAI_AGAIN en registry.npmjs.org (Node v22.16.0, npm 10.9.2). Por ello no se ejecutó create-next-app: se preparó manualmente una estructura equivalente con manifiesto Next 16/React 19 y copia de los blobs de la plantilla en la rama, sin generar lockfile de apps/web.

Qué aprendí: Next.js App Router ofrece rutas por archivos, layouts compartidos y componentes servidor/cliente, a diferencia del laboratorio Vite CSR que requiere configurar navegación y carga manualmente. Se conserva Vite y se prepara Next.js para consumir la API docente v2, sin implementar backend ni autenticación todavía. Se utiliza params asíncrono y notFound para IDs inválidos; el 404 de héroes inexistentes queda para el paso 17. Referencia: https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes. Commit de estructura: `12f1b1d7fbfa689d5e2369941f159d4a19b500e5`.

Pendiente: Ejecutar el generador en una carpeta temporal si se exige evidencia de create-next-app (no sobrescribir apps/web); instalar dependencias en apps/web, generar y versionar su lockfile, ejecutar dev/typecheck/build, comprobar /catalogo, /heroes/73, recarga directa y /heroes/0, ejecutar Vitest y editor docente. Registrar resultados reales.

## Módulo 4 · Arquitecturas de rendering

Requisito: Cargar el catálogo en servidor con no-store, normalizar URL y propagar errores; demostrar SSG, SSR, RSC y CSR y explicar HTML e hidratación.

Archivo y símbolo: `apps/web/lib/catalogoServidor.ts` (`cargarCatalogoServidor`), `apps/web/app/catalogo/page.tsx` (RSC/SSR), `apps/web/components/CatalogoCliente.tsx` (filtros hidratados y URL), `apps/web/app/informacion/page.tsx` (SSG), `apps/web/components/PlanificadorCliente.tsx` (CSR), `apps/web/context/equipo.tsx` (reducer), `apps/web/app/formacion/[id]/page.tsx`, `apps/web/components/Cabecera.tsx` y `tests/dominio/catalogoServidor.vitest.test.ts`. Se conservan loading.tsx y error.tsx del paso 15.

Prueba o captura: En copia local de cargarCatalogoServidor se ejecutaron cuatro pruebas equivalentes con node:test y Node v22.16.0: 4 aprobadas, 0 fallidas (URL con/sin barra, no-store, JSON recibido, HTTP 503 y propagación del mismo error de red). `tsc --noEmit --strict --target ES2020` sobre el módulo terminó sin errores con TS 5.8.3. `npm view next version --fetch-retries=0 --fetch-timeout=5000` falló con EAI_AGAIN. No se ejecutaron Vitest, editor docente, Next build ni navegador; tampoco se verificó la forma real de la respuesta v2.

Qué aprendí: SSG genera información al compilar; SSR solicita catálogo en servidor por petición con no-store; RSC separa carga y validación del código cliente. El HTML inicial del catálogo debe contener nombres, roles y costes; los filtros se hidratan y operan sobre props. Formación renderiza un aviso inicial y obtiene datos en useEffect, con limpieza y reintento. El layout tiene también componentes cliente incluso en la página estática. Se decidió agregar /informacion, reutilizar Zod y reducer, y mantener pendientes las operaciones remotas y la integración completa de misiones. Referencias: https://nextjs.org/docs/app/api-reference/functions/fetch y https://nextjs.org/docs/app/getting-started/server-and-client-components. Commits: `59316fc2cab6eb1fb39e625197a9d001d488498a` (carga), `4a0baf0585649ea9724e5d2e0291b917dfbe3543` (SSR), `113d56f2754c29776f9b2a2d4685c13ba91ab80d` (SSG), `8a16d55a2bafe9436cc9db02c62da20e016a4249` (CSR), `d087dd9a947b25e4f5294bceadd09a31f94c6281` (reducer), `bf715aa1912fe631f6f95a925d98941db9991ba0` (Vitest).

Corrección del checkpoint: El usuario informó que se esperaba 400 y se obtenía undefined. El Error original solo incluía el status en message; se añadió la propiedad numérica status con Object.assign, conservando la instancia de Error y la propagación del error de red. Se ampliaron las pruebas Vitest para 400, 404 y 503 y se ejecutaron seis comprobaciones equivalentes con node:test en una copia local (Node v22.16.0): 6 aprobadas, 0 fallidas; tsc --noEmit --strict --target ES2020 catalogoServidor.ts terminó sin errores. Vitest y el editor docente no se ejecutaron en esta corrección. Commits: `a82d23b8049234c3edf968d852f2f1f0c151787b` (corrección), `84da6be2187e58100c1c3a6115a1df3768fb3c03` (regresión).

Pendiente: Instalar dependencias, ejecutar Vitest y editor docente, build y typecheck de Next.js; verificar salida estática/dinámica, HTML de respuesta completo, filtros sin nueva petición de catálogo, Network del planificador, carga/error/reintento, contrato de API v2 y registro de resultados reales.

## Módulo 5 · Servicios web

Requisito: Implementar GET paginado, GET detalle y POST de equipos autenticado, conservando JSON y errores HTTP/red; conectar catálogo, detalle y formulario.

Archivo y símbolo: `apps/web/lib/servicios.ts` (`obtenerHeroes`, `obtenerHeroe`, `crearEquipo`, `solicitar`), `apps/web/lib/paginaHeroes.ts` (`interpretarPagina`), `apps/web/app/catalogo/page.tsx`, `apps/web/components/CatalogoCliente.tsx`, `apps/web/app/heroes/[id]/page.tsx`, `apps/web/components/FormularioEquipo.tsx`, `apps/web/components/PanelEquipo.tsx` y `tests/dominio/servicios.vitest.test.ts`. El catálogo SSR muestra resultados paginados y filtros cliente por página; detalle usa ID y notFound ante 404; el formulario usa la sesión en memoria y muestra carga, resultado y errores.

Prueba o captura: En copia local exacta de servicios.ts se ejecutaron nueve pruebas equivalentes con node:test y Node v22.16.0: 9 aprobadas, 0 fallidas (GET página completa, GET detalle, POST JSON/Bearer, HTTP 400/401/403/409/503 y error de red original en los tres servicios). No se ejecutaron Vitest, editor docente, navegador, typecheck completo ni build. No se realizaron peticiones POST reales ni se verificó la respuesta real de la API. La guía docente no fue accesible desde la consulta web; se siguió el contrato suministrado en el enunciado.

Qué aprendí: fetch no rechaza por HTTP no exitoso; se comprueba ok y se conserva status numérico en Error, además de message. Los servicios retornan JSON intacto; la interfaz valida por separado. Se eligió conservar SSR y paginación por URL, filtrar la página actual, aceptar el detalle mínimo id/nombre y mostrar estadísticas si existen. El POST solo se habilita con sesión real, sin token ficticio ni almacenamiento persistente; tras fallo se advierte verificar si hubo creación antes de reintentar. Autenticación queda para paso 19. Referencia: https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch. Commits: `804a81ffe81676e42f7dd2de2dee2ecd53974dcf` (servicios), `9d2d49c0d6e81f52a06cb3ab4ead37162ab2ca7e` (pruebas), `468da8f075d65c16bce8d2bcb134edb42f9b1041` (detalle), `45d4f430896a64dea9585dff414d77bff96e9cad` (tarjetas), `60f29c248eb7d426d790ec19479568a9d89f7889` (formulario).

Corrección del checkpoint: El usuario informó que la prueba exige conservar error.mensaje de la API. Se modificó solicitar para leer el JSON de error, priorizar error.mensaje y admitir mensaje en la raíz, conservar status numérico y exponer el texto en message y mensaje de una instancia de Error. Si no hay JSON válido se conserva el mensaje HTTP; los errores de conexión siguen propagándose. Se añadieron pruebas de regresión Vitest y se ejecutaron nueve comprobaciones con node:test sobre una copia exacta de servicios.ts (Node v22.16.0): 9 aprobadas, 0 fallidas; seis combinaciones de formato de mensaje y servicio, cuerpo no JSON, error de red y JSON exitoso. Vitest y editor docente pendientes. Commits: `eaa4cbc938d8ab59b7c57976bd70b776b342ed2f` y `77bb414ef2c88aafddec0b75a71ea636f28be92a`.

Pendiente: Ejecutar Vitest y editor docente, verificar contrato real de paginación, navegación, detalle, estados loading/error/reintento, typecheck/build de Next.js y formulario con cuenta propia una vez implementado el inicio de sesión; registrar resultados reales.

## Módulo 5 · REST API

Requisito: Implementar doce métodos CRUD privados de equipos y asignaciones, con token, JSON, errores y DELETE sin cuerpo; reconsultar después de escribir.

Archivo y símbolo: `apps/web/lib/operaciones.ts` (doce exports y solicitar), `apps/web/components/GestorRecursos.tsx` (listas, consulta, formulario POST/PUT/PATCH, eliminación y recarga), `apps/web/app/equipos/page.tsx` y `tests/dominio/operaciones.vitest.test.ts`. Se conserva el catálogo paginado y detalle del paso 17.

Prueba o captura: Se ejecutaron 19 pruebas equivalentes con node:test en una copia local funcionalmente equivalente del módulo, Node v22.16.0: 19 aprobadas, 0 fallidas. Doce casos de URL, verbo, token, cuerpo, resultado y DELETE sin llamar json; cinco códigos HTTP comprobados en los doce métodos, error de red en todos y fallback sin JSON. npm view vitest version falló con EAI_AGAIN. No se ejecutaron Vitest, editor docente, navegador ni build. No se enviaron escrituras a la API real.

Qué aprendí: GET no envía cuerpo, POST/PUT/PATCH envían JSON, DELETE 204 no se parsea; los errores conservan status, message y mensaje original. El gestor reconsulta tras escribir y distingue fallo de recarga de fallo de escritura. La guía https://frontend-ucaldas-yanethm.fly.dev/guias/nexo-servicios-estudiante.md no fue accesible; se respetó el contrato del enunciado y se eligió un formulario JSON provisional para no inventar campos de asignación. La sesión real se completa en paso 19 y la validación de formularios y respuestas en pasos 20/21. Commits: `80979c182a34cf2e13940655dd9acb86150e0575` (operaciones), `b33ddc841bb7b7e9746fbd0baad4ba06db32451a` (gestor), `12d35374f2f90e5771bf883fa6efcad2434df770` (ruta), `f705848c2350be2bf2bf8903a7d344c2531388c6` (pruebas).

Pendiente: Confirmar cuerpos de asignación con la guía, ejecutar editor docente, Vitest, typecheck/build y CRUD real con cuenta propia tras implementar sesión. Verificar 401/403 y 409 de servidor, recarga y persistencia; no repetir automáticamente escrituras de resultado incierto.

## Módulo 5 · Autenticación y autorización

Requisito: Consumir registro, login, me y logout; conservar token en memoria, manejar carga y errores, limpiar sesión ante 401 y comprobar revocación.

Archivo y símbolo: `apps/web/lib/autenticacion.ts` (cuatro métodos), `apps/web/context/sesion.tsx` (SesionProveedor, useSesion), `apps/web/app/ingresar/page.tsx` (formulario), `apps/web/components/Cabecera.tsx` (Salir), `apps/web/components/GestorRecursos.tsx` y `FormularioEquipo.tsx` (401), `apps/web/app/coordinacion/page.tsx` (rol), `tests/dominio/autenticacion.vitest.test.ts`.

Prueba o captura: Se ejecutó `node --experimental-strip-types --test /tmp/nexo-auth19/test.mjs` con Node v22.16.0 sobre copia funcionalmente equivalente del módulo: 9 aprobadas, 0 fallidas. Registro, login, me, logout sin JSON, errores HTTP 400/401/403/409 y red en los cuatro métodos. Se preparó además una prueba Vitest de revocación simulada, no ejecutada. No se ejecutaron Vitest, editor docente, navegador, typecheck ni build, ni peticiones reales de registro/login/logout. La guía docente no fue accesible desde la consulta web.

Qué aprendí: El token se mantiene en Context exclusivamente en memoria; al recargar se exige ingresar de nuevo. Un 401 de las operaciones privadas implementadas limpia solo la sesión del token afectado, y un error de red al salir conserva la sesión para reintentar. El rol viene de la API y la restricción de interfaz no reemplaza la autorización del servidor. Se consulta me al guardar sesión; el formulario completo de validación queda para paso 20. Commits: `1257fdf5d6903908da479eddf1fa5645f558d3d7` (servicios), `311ec85525da29eb1f83f687b357a12ac6635178` (Context), `beef907486c83fd15f415296fec443221756ad8d` (acceso), `9386f983f8e2cbd49d1c8001272e16ac76430118` (logout), `c1c50580f9470e11765446b0b2e0b1fb20a83da7` (pruebas).

Pendiente: Ejecutar Vitest, editor docente, typecheck/build y navegador. Con cuenta de prueba propia, comprobar GET /equipos con token válido, POST /auth/logout y nuevo GET /equipos con el mismo token revocado (esperado 401); no registrar token ni clave en evidencias. Verificar fallo de red al salir y permisos de coordinación reales.


### Publicación de misiones desde coordinación

Requisito: Permitir al usuario autenticado con rol coordinador publicar una misión desde una interfaz con nombre, lugar, presupuesto de 1 a 1000, objetivo de potencia de 1 a 400 y roles requeridos sin duplicar; enviar POST /misiones con el token Bearer.

Archivo y símbolo: `apps/web/app/coordinacion/page.tsx` (formulario, validación cliente, alternancia de roles y solicitud autenticada), `apps/web/app/coordinacion/page.module.css` (estilos con tokens).

Prueba o captura: revisión estática del formulario y del request: incluye Authorization Bearer desde el contexto de sesión, cuerpo JSON con nombre, lugar, presupuesto, objetivo y rolesRequeridos, controles de rango, feedback de publicación y manejo de error HTTP/red. No se ejecutaron build, pruebas automatizadas, navegador ni POST real a la API. El listado de lugares está limitado provisionalmente a Puerto Cristal, único valor confirmado por la referencia visual.

Qué aprendí: La protección de ruta por rol se mantiene y la API debe aplicar autorización también en servidor. El formulario transforma los valores numéricos de input a enteros antes de enviar y mantiene la selección de roles como array sin entradas repetidas.

Pendiente: confirmar el contrato real de creación y el catálogo de lugares de la API; ejecutar typecheck/build, comprobar respuestas 201/400/401/403, captura visual y envío real con una cuenta coordinadora de prueba sin guardar credenciales ni token en evidencias.

## Módulo 5 · Formularios complejos

Requisito: Validar nombre recortado de 3 a 60 caracteres e integrantes de 2 a 4 IDs enteros positivos únicos; leer FormData; integrar React Hook Form, zodResolver, campos dinámicos, reglas de presupuesto/roles y errores de servidor.

Archivo y símbolo: `apps/web/lib/formulario.ts` (equipoSchema, leerFormulario), `apps/web/lib/reglasEquipo.ts` (validarReglasEquipo), `apps/web/components/FormularioEquipo.tsx` (useForm, Controller, zodResolver, envío validado y errores), `apps/web/components/PanelEquipo.tsx`, `apps/web/components/PlanificadorCliente.tsx`, `apps/web/app/formacion/[id]/page.tsx`, `apps/web/package.json` y `tests/dominio/formulario.vitest.test.ts`. El formulario comparte los IDs del Context y el catálogo del planificador, y usa crearEquipo con sesión activa.

Prueba o captura: `node --experimental-strip-types --test /tmp/nexo20/test.mjs` con Node v22.16.0 sobre copia local de validarReglasEquipo: 3 aprobadas, 0 fallidas (presupuesto exacto y rol cubierto, presupuesto excedido y rol faltante, ID desconocido). `npm view zod@3.25.76 version --fetch-retries=0 --fetch-timeout=5000` falló con EAI_AGAIN; Zod no está instalado ni en caché. Se prepararon pruebas Vitest del esquema y FormData, pero no se ejecutaron. No se ejecutaron editor docente, navegador, typecheck/build ni POST real.

Qué aprendí: safeParse permite discriminar éxito y error; getAll conserva todos los integrantes; Controller permite gestionar number[] sin convertirlo a objetos. Se añadieron react-hook-form y @hookform/resolvers al manifiesto de apps/web, sin cambiar Zod 3 existente. Las reglas usan presupuesto y roles de la misión si la respuesta del catálogo los contiene y supera validación; si faltan, se bloquea el guardado hasta obtener datos válidos, sin inventar requisitos. Se conserva status y mensaje de API y limpieza de sesión ante 401. Referencias: https://zod.dev/api, https://developer.mozilla.org/en-US/docs/Web/API/FormData/getAll, https://react-hook-form.com/docs/useform. Commits: `330d9febd4b0cacbef63ed62164584fed03e3e5b` (esquema), `ddc6b95cc4878e136ebc2e7ad3864a671a7b6911` (reglas), `bb117c8fc8d996f3f267940f33c6f6618e210a60` (formulario), `9c59bb9c45c1adbfd189b48eb5b9469ca8423771` (sincronización y bloqueo), `4c381d090a1c3ce10c4916d7621e7cb245bbc213` (pruebas).

Pendiente: Instalar dependencias y generar lockfile de apps/web, ejecutar Vitest, editor docente, typecheck/build y comprobar campos dinámicos, errores, sincronización Context y envío real. Confirmar estructura de misiones en API docente; integrar consulta de misión del paso 22 si no viene en catálogo. Los errores de servidor se muestran globalmente; queda pendiente mapear errores de campos según contrato real.

## Módulo 5 · APIs type-safe

Requisito: Validar todos los campos de Equipo en runtime y distinguir formato inválido, HTTP y red antes de renderizar.

Archivo y símbolo: `apps/web/lib/respuestaEquipo.ts` (Equipo, esEquipo, interpretarEquipo), `apps/web/lib/clienteEquipo.ts` (guardarEquipo, ResultadoGuardado), `apps/web/components/FormularioEquipo.tsx` y `tests/dominio/respuestaEquipo.vitest.test.ts`.

Prueba o captura: Casos Vitest preparados para campos ausentes, tipos alterados, números no finitos, identidad del objeto y rechazo HTTP 400 simulado. No se ejecutaron Vitest, typecheck completo ni editor docente.

Qué aprendí: El JSON externo es unknown hasta superar un type guard; una unión discriminada permite renderizar únicamente recursos válidos y distinguir errores sin aserciones inseguras. Se conserva el servicio HTTP anterior. Commits: `0cc0d23b2ce036e7a442af5945e79ccb97a49c91`, `cfb5fa3b7cd10080ea6a97a6d880cd658af14879`, `0b39090176c4f4e3334dcafce07f8e6c9639815a`, `395ffcd03c7decfe7068b3da50fa10b84c5d04a6`. Referencia: https://www.typescriptlang.org/docs/handbook/2/narrowing.html.

Pendiente: Ejecutar Vitest, editor docente, typecheck/build y comprobar un rechazo de la API real con cuenta propia.

## Módulo 5 · GraphQL

Requisito: Consultar misión, lugar y héroes mediante variables GraphQL, ejecutar mutación autenticada de asignación y reconsultar lista; manejar errors incluso con HTTP 200.

Archivo y símbolo: `apps/web/lib/consultas.ts` (consultarMision, asignarEquipo, solicitarGraphQL), `apps/web/components/DetalleMision.tsx` (consulta y validación antes de renderizar), `apps/web/components/AsignarEquipo.tsx` (selección, mutación, lista, reconsulta), `apps/web/app/formacion/[id]/page.tsx`, `apps/web/components/PanelEquipo.tsx`, `apps/web/components/FormularioEquipo.tsx` (aviso de guardado) y `tests/dominio/consultas.vitest.test.ts`.

Prueba o captura: `node --experimental-strip-types --test /tmp/nexo22/test.mjs` con Node v22.16.0 sobre copia exacta de consultas.ts: 7 aprobadas, 0 fallidas. Comprueba URL, POST, variables, selección de campos mediante expresiones regulares, Bearer, retorno, HTTP 200 con data y errors, misión null, HTTP 403, error de red y ausencia de data. No se ejecutó contra un motor/esquema GraphQL ni la API docente real. npm view vitest version falló con EAI_AGAIN. Vitest, editor docente, navegador y build pendientes.

Qué aprendí: Una consulta GraphQL puede usar POST sin modificar datos; se seleccionan campos y se pasan variables separadas. HTTP 200 puede contener errors; se rechaza incluso con data parcial. Se reutiliza REST para listar equipos/asignaciones, validar recursos y reconsultar tras asignar. El botón se bloquea tras fallo hasta reconsultar para evitar duplicados. El esquema docente y guía no fueron accesibles; se respetó la selección exacta del enunciado, sin inventar campos de presupuesto/roles ni implementar resolvers. Se conserva el bloqueo del paso 20 si faltan requisitos de misión en el catálogo. Referencia: https://graphql.org/learn/queries/. Commits: `9d2b32a2ca5ec7877f8f40bf334c804beaa7ae05` (servicios), `e9f2d47adb7417caeb189bbed28714e033b8344e` (detalle), `745b703fe5110d00f03d3d3427256c3b458de78b` (asignar), `015aaddca4c350401e441a6412b8d646644e9141` (pruebas).

Pendiente: Confirmar esquema real, ejecutar editor docente y Vitest, typecheck/build y recorrido autenticado con cuenta propia; comprobar errores reales, formato REST de asignaciones y requisitos completos de misión. El diálogo accesible del briefing queda pendiente.

## Módulo 4 · Reactividad y signals

Requisito: Crear laboratorio independiente con signal, computed, operaciones inmutables, presupuestos independientes y comparación medida con React Context.

Archivo y símbolo: `labs/signals/src/presupuesto.ts` (crearPresupuesto), `labs/signals/src/App.tsx` (SaldoSignals, PotenciaSignals, ListaSignals, ReactDemo y Mediciones con Profiler), `labs/signals/tests/presupuesto.test.mjs` y `labs/signals/README.md`. El laboratorio muestra saldo y potencia derivados y controles de reclutamiento y retirada.

Prueba o captura: Se prepararon tres pruebas Node sobre saldo, notificaciones mediante subscribe, inmutabilidad y presupuestos independientes. No se ejecutaron: `npm view @preact/signals-core version --fetch-retries=0 --fetch-timeout=5000` devolvió EAI_AGAIN con Node v22.16.0; no hay paquete en caché. No se verificaron editor docente, typecheck, build ni navegador. Secuencia esperada (no medición): 100, 75, 45, 70 de saldo. Se instrumentó Profiler para contar commits posteriores al montaje y duración de render; no se obtuvieron cifras reales.

Qué aprendí: computed sigue las dependencias leídas sin copiar estado con useEffect; Context también permite derivar durante el render y conviene para sesión y estado compartido. Signals permite suscripciones finas, pero el beneficio depende de la carga y debe medirse. Se decidió usar Vite independiente, React 18 y datos ficticios (potencia = doble del coste), mantener Next.js intacto y aislar el lector de mediciones para evitar contaminar los contadores. Referencia: https://github.com/preactjs/signals/tree/main/packages/core. Commits: `9b5b2861725332fb93a34ff77f64d73e5d2981e7` (contrato), `895b0a38865ae43c8b4aceec313e6c464e2d73a0` (laboratorio), `2adff0fedca0320f88a6f147e25495f25320aaf2` (pruebas), `a9a015b54198d42e86b2c55c49f6c8d32fa1b976` (mediciones aisladas).

Pendiente: Instalar dependencias y versionar lockfile de labs/signals, ejecutar npm test, typecheck, build, editor docente y navegador; repetir secuencia idéntica en ambas columnas y registrar commits y ms reales del Profiler.

## Módulo 6 · WebAssembly

Requisito: Exportar media f64 sin redondeo, cargar WASM mediante instantiateStreaming, fallback JS, paridad y medición incluyendo carga y transferencia.

Archivo y símbolo: `wasm/potencia.wat`, `labs/vite/public/potencia.wasm`, `packages/dominio/puntuacion.ts` (mediaJS, puntuarEquipo), `labs/vite/src/potenciaWasm.ts` (cargarMotor), `labs/vite/src/App.tsx` (motor, medición y simulación de fallo), `tests/dominio/potenciaWasm.test.mjs` y `wasm/README.md`.

Prueba o captura: Node v22.16.0, `node --experimental-strip-types --test tests/dominio/potenciaWasm.test.mjs` sobre copia local funcionalmente equivalente con binario idéntico: 3 aprobadas, 0 fallidas. Media de 60,61,61 = 60.666666666666664; paridad de 100 equipos y redondeo final, carga streaming con Response simulada y fallback HTTP 404, MIME incorrecto, binario inválido y red. TypeScript estricto del motor y puntuación sin errores. No se ejecutó wat2wasm porque no está instalado: se ensambló manualmente un binario equivalente de 57 bytes y se ejecutó realmente en Node. No se verificó editor docente, navegador, compilación completa ni mediciones de transferencia real.

Qué aprendí: La media se conserva como f64 hasta sumar y redondear al final. Ambas implementaciones usan la misma fórmula; la interfaz empieza con JS y cambia a WASM si carga correctamente. Se mide cálculo incluyendo cruces JS/WASM y carga desde fetch hasta instanciación, sin asumir ventaja de rendimiento. Referencias: https://developer.mozilla.org/en-US/docs/WebAssembly/Guides/Understanding_the_text_format y https://developer.mozilla.org/en-US/docs/WebAssembly/Reference/JavaScript_interface/instantiateStreaming_static. Commits: `4f66173ddc23f45d98f8b535f34ec219e078e803` (módulo y motor), `eb0136553336c2729ef39891e9bb34f872003200` (interfaz), `6a63794116257c71facab2f06428751b3895d04d` (pruebas).

Pendiente: Regenerar con `wat2wasm wasm/potencia.wat -o labs/vite/public/potencia.wasm`, comprobar editor docente, ejecutar pruebas en repositorio, typecheck/build y registrar mediciones reales repetidas en navegador incluyendo transferencia; verificar fallo y recuperación desde interfaz.

## Módulo 6 · Performance web

Requisito: Deduplicar cargas de catálogo, reutilizar éxito, invalidar y reintentar sin carreras; comparar rendimiento antes/después.

Archivo y símbolo: `apps/web/lib/cacheCatalogo.ts` (crearCacheCatalogo), `apps/web/lib/catalogoPublico.ts` (cachePagina), `apps/web/app/catalogo/page.tsx`, `apps/web/app/catalogo/acciones.ts`, `apps/web/components/ActualizarCatalogo.tsx`, `apps/web/components/RetratoHeroe.tsx`, `apps/web/components/CatalogoCliente.tsx`, `tests/dominio/cacheCatalogo.test.mjs`, `docs/performance.md`.

Prueba o captura: Node v22.16.0, `node --experimental-strip-types --test tests/dominio/cacheCatalogo.test.mjs` sobre copia local del módulo exacto y pruebas equivalentes: 5 aprobadas, 0 fallidas. `tsc --noEmit --strict --target ES2020 apps/web/lib/cacheCatalogo.ts` sin errores (TS 5.8.3). Medición controlada con carga simulada de 20 ms: dos lecturas simultáneas, una posterior y otra tras invalidar: sin caché 4 cargas y 61.03 ms; con caché 2 cargas y 40.78 ms. Una sola ejecución, no API real. npm view next falló EAI_AGAIN; no se ejecutó Next, Lighthouse, editor ni build.

Qué aprendí: Conservar la promesa exitosa evita duplicar peticiones; comprobar identidad impide que un rechazo antiguo borre la nueva. Se usa caché pública por página limitada a 32 entradas por instancia, no privada ni distribuida. Actualizar invalida y revalida la ruta. Se añadió carga diferida de retratos atlas y dimensiones reservadas; no se recomprimieron imágenes. Lighthouse mide LCP, CLS y TBT de laboratorio; TBT no equivale a INP. Se documentó protocolo de tres corridas por versión y análisis de bundle, sin inventar resultados. Commits: `43c4736b2fbd5c8d49e8f973f7d85590ca7c59fd`, `8fd75d3fb98a81a84618202596f26f0fa5286007`, `355a028c669747a5348f016da113f7f549192849`, `18160621732adab01d7c37bdc7107e4e8a4c250e`.

Pendiente: Comprobar editor, integración, typecheck/build, Network y registros de servidor, tres auditorías Lighthouse por versión, medianas y análisis real del bundle e imágenes; datos de campo LCP/INP/CLS si existen. Verificar funcionamiento del atlas y actualización SSR.

## Módulo 6 · Desarrollo asistido por IA

Archivo y símbolo: `packages/dominio/normalizarIds.ts`, `persistenciaEquipo.ts`, `tests/dominio/normalizarIds.test.mjs`, `docs/ia.md`.
Prueba o captura: cinco pruebas preparadas; ejecución y editor pendientes de confirmar.
Qué aprendí: rechazar coerción y duplicados; normalizar selección importada sin ocultar errores del formulario. Tres usos de IA documentados, dos con observaciones humanas comunicadas. Commit `ab1308457132226a31ed007337dad9664a38b3fc`.
Pendiente: ejecutar pruebas y confirmar revisión humana.

## Módulo 6 · CI/CD y DevOps

Archivo y símbolo: `.github/workflows/ci.yml`, jobs verificar, web, signals y habilitar-despliegue. Los cinco comandos del checkpoint se ejecutan en orden, con Node 22 y sin ignorar errores.

Prueba o captura: GitHub registró la ejecución https://github.com/gitstabares/Nexo/actions/runs/47747580278 para el commit `c13cabae01a1a8b906d5414b7c2f1c8031440d13`; estado inicialmente queued. No se confirma resultado verde o rojo ni aprobación del editor.

Qué aprendí: npm ci requiere lockfile, los jobs independientes pueden correr en paralelo y needs condiciona el despliegue al éxito de todos. El job de despliegue es provisional y no publica nada. Referencia: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax.

Pendiente: generar y versionar lockfiles de apps/web y labs/signals; corregir fallos reales, guardar enlaces a ejecución roja y verde, configurar checks obligatorios en main y conectar proveedor de despliegue en paso 28.

## Módulo 6 · Despliegue en producción

Archivo y símbolo: `scripts/comprobarPublicacion.ts` (comprobarPublicacion), `scripts/publicacion.mjs` (CLI), `tests/dominio/publicacion.test.mjs` y `docs/despliegue.md`.

Prueba o captura: 8 pruebas Node v22.16.0 sobre copias exactas, 8 aprobadas y 0 fallidas; typecheck estricto del módulo sin errores. HTTP simulado; no certifica publicación. Commit del módulo `ff8a9de7886b96cca9cedc050dcdd13f988f565d`.

Qué aprendí: fetch conserva status HTTP aunque no sea 200; se captura red por petición para no perder la otra respuesta. CLI devuelve código no cero ante fallo. Vercel requiere apps/web y acceso a dominio compartido. Se conserva el bloqueo de publicación hasta checks verdes; PR #29 abierto, sin conexión Vercel confirmada. La guía docente no estuvo accesible.

Pendiente: editor docente, resolver CI, conectar Vercel, publicar y registrar URL/commit reales, humo, login/CRUD/rutas y ensayo de rollback.

## Módulo 6 · Profesionalización frontend

Requisito: comprobar estructura de las 29 evidencias, reproducibilidad y preparación de entrega.

Archivo y símbolo: `packages/dominio/revisarEntrega.ts` (Evidencia, revisarEntrega), `tests/dominio/revisarEntrega.test.mjs`, `scripts/revisarEntrega.mjs` y `docs/entrega.md`.

Prueba o captura: 7 pruebas Node sobre copias exactas y typecheck estricto aprobados; commit d1ff8b72c9add37bdf9105a43d8531bdb2ef8a4f. CI base #21 sobre main 1b7365d5fd0f5943f0ef92ab8160b2686512af48 confirma instalación, lint, typecheck, builds, 58 pruebas Node raíz, 11 archivos Vitest y 3 pruebas Signals. No equivale a E2E ni aprobación docente.

Qué aprendí: Map agrupa sin sobrescribir duplicados, filter ordena por el universo 1–29 y every valida campos recortados. La estructura no certifica pruebas, licencias ni publicación. Referencias: https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Map ; https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter ; https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/every .

Pendiente: ejecutar editor docente, revisión independiente del README, feedback real y defensa ensayada; publicación Next.js, recorrido autenticado, mediciones y licencia explícita de recursos. Las pruebas de los pasos 19 y 25 se acreditan ahora mediante CI #21; no se toman como verificadas las antiguas ejecuciones locales o cifras no corroboradas.

### Índice estructurado de entrega

Las rutas 1–28 se comprobaron en el árbol Git de la base; la 29 en el commit del módulo. La evidencia de cada fila distingue pruebas aprobadas de verificaciones pendientes. Referencia base: `1b7365d5fd0f5943f0ef92ab8160b2686512af48`; [CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025). No afirmar que el commit final tiene CI verde hasta consultarlo.

| Paso | Ruta | Símbolo | Prueba |
| --- | --- | --- | --- |
| 1 | `package.json` | scripts / package-lock.json | npm ci raíz aprobado en CI ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 2 | `labs/vite/src/TarjetaHeroe.tsx` | TarjetaHeroe | Build Vite aprobado; HMR y selección visual pendientes ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 3 | `packages/dominio/catalogo.ts` | validarCatalogo | Typecheck y build raíz aprobados; fixture visual pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 4 | `packages/dominio/filtrar.ts` | filtrarHeroes | 5 casos Node aprobados ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 5 | `packages/dominio/resumir.ts` | resumirEquipo | 4 casos Node aprobados ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 6 | `packages/dominio/reclutar.ts` | reclutar, sumarCreditos | 6 casos Node aprobados ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 7 | `packages/dominio/etiqueta.ts` | etiquetaMision | 5 casos Node aprobados ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 8 | `packages/dominio/cargar.ts` | cargarJSON | 5 casos Node aprobados, incluida cancelación HTTP local ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 9 | `labs/vite/src/useCatalogo.ts` | useCatalogo | Build raíz y 6 casos de equipoReducer aprobados; desmontaje visual pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 10 | `packages/dominio/equipoReducer.ts` | equipoReducer | 6 casos Node aprobados; localStorage en navegador pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 11 | `packages/dominio/filtros.ts` | serializarFiltros, leerFiltros, validarFormularioFiltros | 6 casos Node aprobados ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 12 | `labs/vite/src/EstadoCatalogo.tsx` | EstadoCatalogo | 3 casos Vitest UI aprobados; teclado real pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 13 | `package.json` | scripts | 3 casos tooling Vitest y lint/typecheck/build aprobados ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 14 | `tests/equipo.contrato.ts` | probarReducer | 7 casos Vitest aprobados; E2E pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 15 | `apps/web/components/EnlaceHeroe.tsx` | rutaHeroe, EnlaceHeroe | 9 casos Vitest aprobados ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 16 | `apps/web/lib/catalogoServidor.ts` | cargarCatalogoServidor | 6 casos Vitest aprobados; SSR en red real pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 17 | `apps/web/lib/servicios.ts` | obtenerHeroes, obtenerHeroe, crearEquipo | 12 casos Vitest aprobados con red simulada ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 18 | `apps/web/lib/operaciones.ts` | solicitar y operaciones CRUD | 19 casos Vitest aprobados con red simulada ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 19 | `apps/web/lib/autenticacion.ts` | registrar, login, me, logout | 10 casos Vitest aprobados; revocación real pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 20 | `apps/web/lib/formulario.ts` | equipoSchema, leerFormulario | 15 casos Vitest aprobados; envío real pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 21 | `apps/web/lib/respuestaEquipo.ts` | esEquipo, interpretarEquipo | 28 casos Vitest aprobados ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 22 | `apps/web/lib/consultas.ts` | consultarMision, asignarEquipo | 7 casos Vitest aprobados con red simulada ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 23 | `labs/signals/src/presupuesto.ts` | crearPresupuesto | 3 casos Node aprobados y build; Profiler real pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 24 | `labs/vite/src/potenciaWasm.ts` | cargarMotor | 3 casos Node aprobados; mediciones navegador pendientes ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 25 | `apps/web/lib/cacheCatalogo.ts` | crearCacheCatalogo | 5 casos Node aprobados; Lighthouse y mediciones previas no confirmadas ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 26 | `packages/dominio/normalizarIds.ts` | normalizarIds | 5 casos Node aprobados; revisión humana adicional pendiente ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 27 | `.github/workflows/ci.yml` | verificar, web, signals, habilitar-despliegue | 4 jobs aprobados en main; publicación no automática ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 28 | `scripts/comprobarPublicacion.ts` | comprobarPublicacion | 8 casos Node HTTP simulado aprobados; publicación Next.js y humo real pendientes ([CI #21](https://github.com/gitstabares/Nexo/actions/runs/47750845025)) |
| 29 | `packages/dominio/revisarEntrega.ts` | revisarEntrega | 7 casos Node locales aprobados y tsc estricto; commit d1ff8b72c9add37bdf9105a43d8531bdb2ef8a4f |

## Módulo 6 · Tokens primitivos: la paleta de NEXO

Requisito: declarar los 18 colores y las dos familias tipográficas de referencia como propiedades personalizadas en una sola regla :root.

Archivo y símbolo: `packages/estilos/primitivos.css`, `:root`, variables `--nexo-*`. No se importan ni consumen directamente en componentes: el siguiente paso define los tokens semánticos.

Prueba o captura: verificación estática del contenido recuperado de GitHub mediante JavaScript: una sola regla :root, 18 colores con sus valores exactos, dos familias con los respaldos indicados, 20 nombres únicos y ningún duplicado. Commit `feff01bc33569e1d61fce0e31b74d000f604863b`.

Qué aprendí: separar los valores primitivos de los roles semánticos permite mantener una paleta común y cambiar su uso sin modificar componentes. Referencia: https://developer.mozilla.org/es/docs/Web/CSS/Using_CSS_custom_properties .

Pendiente: pulsar Comprobar mi código en el editor docente e inspeccionar el botón de la referencia NEXO en DevTools para verificar el color computado #c9ee85 (rgb(201, 238, 133)). No se ha comprobado el navegador ni la carga de archivos tipográficos.

## Módulo 6 · Escalas de texto, espacio y movimiento

Requisito: definir escalas de texto y espacio en rem, tipografía fluida con clamp(), alturas de línea sin unidad, interletrado en em, radios en px, sombras, contenedor y movimiento.

Archivo y símbolo: `packages/estilos/escalas.css`, única regla `:root`, 31 propiedades personalizadas. Commit `6d9eb25416e82b7779da91e068077f8fc0c30365`.

Prueba o captura: verificación estática en JavaScript del archivo recuperado de GitHub: 31 nombres únicos y no vacíos, 13 conversiones exactas de px a rem, dos clamp() con límites y vw indicados, cuatro radios en px, tres duraciones en ms, sombra elevada y curva exactas. Cálculo con raíz de 20px: texto-sm 16.25px y espacio-5 30px; no es medición en navegador.

Qué aprendí: rem usa el tamaño de fuente raíz, em el tamaño de fuente del elemento en letter-spacing, clamp(min, preferido, max) limita el crecimiento fluido. Referencia consultada: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp . El enunciado aportado inicialmente contenía 0.12em para interletra-etiqueta. El usuario comunicó el rechazo del editor docente: se espera 0.2em. Se corrigió ese token a 0.2em. Posteriormente el usuario aportó el archivo corregido manualmente: radio-sm 6px, radio-lg 14px, sombra-dialogo 0 30px 100px #0008, duracion-rapida 180ms y duracion-lenta 450ms. Se sincronizó el CSS con esos valores, conservando los demás tokens. Commit `35c399d28b7450b5f063b67ed39b510f9f2337fb`. Pendiente confirmar aprobación completa del editor docente.

Pendiente: pulsar Comprobar mi código; integrar los archivos de tokens en el paso 33 y comprobar tamaño predeterminado 20px y comportamiento fluido en navegador. No se modifica la interfaz en este paso.

## Módulo 6 · Estilos base globales

Requisito: aplicar los tokens compartidos al documento y títulos, foco visible, clases reutilizables y preferencias de movimiento; migrar el laboratorio Vite sin perder comportamiento.

Archivo y símbolo: `packages/estilos/base.css` (body, h1–h3, :focus-visible, .kicker, .boton-primario, .superficie, prefers-reduced-motion); `labs/vite/src/main.tsx` importa primitivos, escalas, semanticos y base en ese orden, seguido del CSS de distribución específico del laboratorio. `labs/vite/src/App.tsx`, `TarjetaHeroe.tsx`, `EstadoCatalogo.tsx` y `ui.tsx` aplican clases reutilizables; la misión de práctica usa tema-formacion. `labs/vite/src/style.css` ya no importa tokens.css ni repite colores o tamaños tipográficos literales. El archivo histórico tokens.css queda sin importar.

Prueba o captura: comprobación estática mediante JavaScript de todas las referencias var() de base.css y style.css contra las declaraciones existentes: ninguna referencia ausente. Se verificaron las escalas corregidas por el usuario. Commit de integración `ab8d899300d03132e55bcc067e0b87045832220f`. El usuario aportó base.css corregido manualmente: font-weight 700 y padding var(--espacio-4) var(--espacio-5) en .boton-primario. Se sincronizaron ambos cambios y se verificó el contenido recuperado; commit `b8a7904dae55c59b2a21cd46ffcae7b61db772c5`. CI nuevo, editor docente y navegador pendientes.

Qué aprendí: separar reglas base de distribución evita duplicaciones y permite que el mismo botón herede el acento dorado. Se conserva CSS específico para rejillas, controles, retratos, alertas y diálogo; se distinguen botones secundarios y primarios. Se conserva mínimo táctil de 44px y breakpoints estructurales en px. Referencias: https://developer.mozilla.org/es/docs/Web/CSS/:focus-visible y https://developer.mozilla.org/es/docs/Web/CSS/@media/prefers-reduced-motion .

Pendiente: confirmar aprobación del editor docente, verificar navegador con Tab y preferencias de movimiento reducido, comprobar acento verde #c9ee85 y dorado #dfc48a, comprobar tamaño de fuente predeterminado 20px (texto base 20px, espacio-5 30px), probar catálogo a 360/768/1440px, diálogo y formularios. No se acredita descarga de fuentes ni se ha migrado Next.js todavía.

## Módulo 6 · Contraste comprobable de la paleta

Requisito: calcular luminancia relativa y contraste WCAG 2.2 sin librerías, validar hexadecimales y proteger los pares semánticos de la paleta.

Archivo y símbolo: `packages/estilos/contraste.ts` (luminancia, contraste, cumpleAA), `tests/contraste.test.ts` (resuelve los tokens de primitivos.css y semanticos.css, incluida formación), `vitest.config.ts` (incluye el archivo solicitado), `tsconfig.json` (incluye TypeScript de estilos). Commits `82b944dd2c6a0c075054cf4e50fb8c85c9c879c6` y `f35c879fb9d807055ce51371e13ac7339bb12122`.

Prueba o captura: cálculo numérico en JavaScript: texto/superficie 14.03, suave/superficie 9.98, tenue/superficie 7.51, lima/fondo 13.82, texto sobre lima 12.43, texto sobre oro 9.61, oro/fondo 10.68. Borde/fondo 1.71, borde fuerte/fondo 4.74 y borde fuerte/superficie 4.21. Gris #777777 sobre blanco 4.48. Caso #6e7978 sobre blanco: razón 4.4975956603938485, se muestra 4.50 pero no cumple AA. Las 17 pruebas Vitest están preparadas; ejecución del nuevo CI pendiente de confirmación.

Qué aprendí: linealizar sRGB antes de ponderar los canales, calcular razón simétrica y redondear solo para presentación; comparar el valor sin redondear para AA según WCAG 2.2. El borde decorativo #304243 no alcanza 3:1 sobre el fondo #0c181a; los campos necesitan un límite identificable cuando ese borde aporta información visual necesaria. Por ello usan --color-borde-fuerte (#6d897a), que supera 3:1 tanto sobre fondo como sobre superficie. El criterio 1.4.11 para componentes no es el umbral 4.5:1 para texto normal. Referencias: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html ; https://www.w3.org/TR/WCAG22/#dfn-relative-luminance ; https://www.w3.org/TR/WCAG22/#non-text-contrast .

Pendiente: ejecutar Comprobar mi código, confirmar nuevo CI y verificar contraste computado en la interfaz real, foco y estados interactivos. Estos pares opacos no certifican toda la accesibilidad de la aplicación.

## Módulo 6 · Tokens en la app Next.js

Requisito: conectar los cuatro CSS compartidos a Next.js y las familias tipográficas mediante next/font sin redefinir colores.

Archivo y símbolo: `apps/web/app/globals.css` (imports primitivos, escalas, semanticos y base; variables de fuente); `apps/web/app/layout.tsx` (DM_Sans, Space_Grotesk, dmSans.variable, spaceGrotesk.variable en html); `apps/web/next.config.ts` (turbopack.root existente apunta a la raíz); `apps/web/app/esqueleto.css` (distribución provisional y controles con tokens); `apps/web/app/page.tsx` (enlace de formación con boton-primario). No existe page.module.css en el árbol revisado. Commit `c61bb9f0a2d24b84fdf364ec6f0e6041e3729c4c`.

Prueba o captura: CI del paso 34, ejecución https://github.com/gitstabares/Nexo/actions/runs/47753938654, confirmó 17 pruebas de contraste y tres jobs aprobados; PR #37 integrado. Compilación del paso 35 pendiente de confirmar en su propio CI; next/font/google descarga las fuentes durante build. No se ha realizado comparación visual con la referencia.

Qué aprendí: CSS global se importa desde RootLayout; las variables de next/font en html se resuelven junto con los tokens compartidos. Se eligieron fuentes variables con subset latin y display swap; Next aloja los archivos en el propio despliegue. Se conserva la configuración Turbopack y se eliminan respaldos de colores duplicados del esqueleto, manteniendo controles legibles en fondo oscuro. Referencias consultadas: https://nextjs.org/docs/app/getting-started/fonts y https://nextjs.org/docs/app/getting-started/css .

Pendiente: editor docente, confirmar npm run build de apps/web en CI, revisar fuentes computadas, fondo #0c181a y botón #c9ee85 (dorado en formación si usa boton-primario), comparar referencia en navegador y revisar licencia de fuentes para cualquier redistribución externa. El esqueleto conserva distribución provisional hasta la migración de componentes.

## Módulo 6 · Componentes que solo usan tokens

Requisito: CSS Modules con colores, tipografía, espacios, sombras y transiciones mediante tokens; selección, tema de formación y movimiento reducido.

Archivo y símbolo: `apps/web/components/TarjetaHeroe.module.css` (tarjeta, seleccionada, cuerpo, rol, nombre y estadisticas), `TarjetaHeroe.tsx` (TarjetaHeroe, useEquipo, EnlaceHeroe, RetratoHeroe). CatalogoCliente y PlanificadorCliente reutilizan la tarjeta. Cabecera, Pendiente, PanelEquipo y formularios también se migraron a módulos CSS; estructura.css conserva reglas comunes de página y controles en lugar de esqueleto.css. Commit de integración `b3f73b44530bc7ab3ac94ec07148122f8d289270`.

Prueba o captura: verificación estática de los módulos contra los tokens existentes; la tarjeta corregida se recuperó de GitHub y contiene 28 referencias var() válidas, sin hexadecimales ni referencias directas a primitivos. CI del paso 35 aprobado (https://github.com/gitstabares/Nexo/actions/runs/47754187246), PR #38 integrado. Nuevo CI y captura comparativa con la referencia pendientes.

Qué aprendí: CSS Modules aíslan clases mientras las propiedades personalizadas se heredan. La corrección manual aportada por el usuario establece superficie activa en selección, borde de acento, padding espacio-5, rol texto-suave y margen del nombre espacio-1/0/espacio-4. Se eliminó una declaración duplicada y se conservaron los estilos de estadísticas, enlace y hover seleccionado para no perder funcionalidad. Commit `7da57a28c8789ead7dff3b89eedbe7321fab48df`. La clase tema-formacion cambia el acento a dorado sin reglas específicas por tarjeta; prefers-reduced-motion anula la traslación y base.css desactiva las transiciones. Referencia: https://nextjs.org/docs/app/getting-started/css#css-modules .

Pendiente: confirmar editor docente, CI, reclutamiento y retirada de hasta cuatro héroes, navegación a expediente, hover, selección, tema dorado y movimiento reducido en navegador; obtener capturas reales junto a la referencia. No se afirma que se haya probado visualmente.

## Integración de campaña y formación

Archivo y símbolo: apps/web/app/page.tsx (Campana), apps/web/components/MisionesCampana.tsx (selección y briefing), apps/web/lib/misiones.ts y misionesServidor.ts (validación y consulta), PlanificadorCliente.tsx (filtros), PanelEquipo.tsx (saldo, potencia y roles), apps/web/vercel.json (instalación raíz y app). Commit b349f964dbb7e45c033a7b0590534f5affa875ec.

Decisión: se implementó la estructura visible del mapa docente aportado (cabecera, portada, misiones y briefing), preservando los tokens y tema dorado. Las URL de la referencia y guía no pudieron abrirse; la portada usa una composición tipográfica con gradiente, no una imagen de la referencia. No se inventan misiones: se usa el catálogo docente validado; si falla, se muestra estado de error. Se mantiene GraphQL, REST, autenticación y validaciones de guardado existentes.

Prueba o captura: pendiente CI de integración, captura comparativa de referencia y prueba real de API y despliegue. PR #39 del paso 36 integrado tras CI aprobado, ejecución https://github.com/gitstabares/Nexo/actions/runs/47754688980. La configuración de instalación reproduce la doble instalación de CI para resolver zod desde packages/dominio.

Corrección de integración: se volvió a consultar la URL exacta de referencia y API, ambas inaccesibles desde el entorno. Formación ahora carga un único catálogo validado en servidor, selecciona la misión por ID y pasa héroes y misión juntos al planificador y panel; evita la segunda petición cliente y los requisitos ausentes. Se reorganizaron portada, cuadrícula de misiones, briefing y panel lateral adaptable. No se afirma equivalencia visual ni disponibilidad de datos reales. CI previo #81 aprobado; nuevo CI pendiente.

### Ajuste con HTML de referencia aportado por el usuario

Se inspeccionaron campana.html (6 tarjetas) y sala-de-mando.html (18 agentes, coordenadas de atlas 6×3, cuatro plazas, filtros y requisitos). Se reconstruyó la campaña con imagen guardianes.png, título, cinta, tarjetas y diálogo de briefing; sala de mando con escenario, selección compartida, retratos y cuerpos completos, medidores, filtros y panel. Las imágenes usan las tres URL docentes aportadas. Se preservaron tokens, CSS Modules, sesión, API v2 y operaciones de guardado. Los textos de ambientación y coordenadas proceden del HTML; cifras e identificadores de negocio proceden de la API. Commits 1b8248cad33722f60487cc0c076851d717a0d43e y f7200298758d071a85d8cc1cbb2ce5d5244327e0. No se dispone del CSS original ni del fondo del cuartel; gradiente con tokens como alternativa. No se ha comprobado carga real de imágenes, coincidencia visual ni CI de esta revisión. El PR #40 ya estaba integrado; se reutiliza la rama sincronizada con main y se crea un nuevo PR.

### Imágenes y ajuste de cabecera

Se sustituyen los fondos de atlas en atributos style y el img nativo por AtlasImagen con next/image, src centralizado y recortes geométricos. Se añade ciudad-misiones.png a las seis tarjetas según el orden escenario-1 a escenario-6 del HTML aportado. La distribución del atlas 3×2 es una hipótesis provisional: no se ha podido abrir el PNG ni la hoja CSS docente. Los atlas usan unoptimized para compartir una única URL de imagen sin variantes innecesarias; portada con optimización estándar. Se elimina El reto de la cabecera y se diseña el contador dinámico como insignia redonda con tokens. Se ajustan alineación, tarjetas, foco y responsive. Pendientes build, comprobación de recortes e inspección comparativa real.
