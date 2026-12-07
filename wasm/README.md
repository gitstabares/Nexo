# Potencia WASM

Desde la raíz, con WABT instalado: `wat2wasm wasm/potencia.wat -o labs/vite/public/potencia.wasm`.

Ejecuta `node --experimental-strip-types --test tests/dominio/potenciaWasm.test.mjs`. En Vite recluta héroes, mide potencia, simula fallo y recarga el motor. La medida de carga incluye fetch, transferencia, compilación e instanciación; el cálculo incluye cruces JS/WASM. Compara varias repeticiones y no interpretes una sola medición como ventaja universal.

El binario inicial se ensambló manualmente por no disponer de wat2wasm; se valida y ejecuta con WebAssembly de Node. Regenera con WABT para comprobar el fuente.
