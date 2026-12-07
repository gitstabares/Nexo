# Registro de desarrollo asistido por IA

## 1. Normalización de IDs

Prompt: implementar normalizarIds sin coerción y revisar valor.map(Number).filter(Boolean).

Fragmento rechazado: `valor.map(Number).filter(Boolean)`. Convierte strings y booleanos, admite negativos, decimales e Infinity, no comprueba array ni elimina duplicados.

Corrección: Array.isArray, filtro typeof number y Number.isInteger e id > 0, Set. Se aplica a recuperación de selección, no al formulario.

Prueba: tests/dominio/normalizarIds.test.mjs (preparadas; ejecución pendiente de confirmar). Revisión humana del estudiante pendiente.

## 2. Status HTTP

Prompt: La prueba falló en catalogoServidor, aparentemente esperaba un 400 y recibió undefined.

Fragmento: `throw new Error(...)`. El estudiante detectó el status ausente mediante el comprobador. Corrección: Object.assign con status numérico. Pruebas de regresión en tests/dominio/catalogoServidor.vitest.test.ts; PR #17.

## 3. Mensaje HTTP

Prompt: No pasó la prueba de servicios.ts. Dice que conserva error.mensaje de la API.

Fragmento: `new Error(...)` con mensaje HTTP genérico. El estudiante reportó el fallo. Corrección: leer error.mensaje, conservar status y message. Regresiones en tests/dominio/servicios.vitest.test.ts; PR #19.

No se incluyen credenciales ni datos personales. La revisión técnica asistida no sustituye la revisión humana. No se afirma aprobación posterior del editor.
