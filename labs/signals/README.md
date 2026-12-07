# Laboratorio de signals

Desde esta carpeta: npm install, npm test, npm run typecheck, npm run dev.
Compara las columnas con las acciones reclutar 25, reclutar 30, retirar 1.
El saldo esperado es 100 → 75 → 45 → 70; la potencia ficticia es 0 → 50 → 110 → 60.
Pulsa Leer mediciones y registra commits y ms del Profiler en desarrollo. Recarga antes de repetir; el panel de lectura tiene estado independiente para no renderizar las columnas al capturar.
Context deriva valores durante renderizado, signals mediante computed; ninguno requiere sincronizar estado derivado con useEffect. Context conviene para sesión y estado compartido de baja frecuencia; signals puede facilitar dependencias finas de valores derivados. No hay una ventaja universal de rendimiento.
Datos locales ficticios, sin API ni modificación del proyecto Next.js.
