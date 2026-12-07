# Medición de performance

## Comparación reproducible
Antes: commit b237c7bb97eb589e54a5ca98a282ef598a86425c (verificar que corresponde a la base del PR). Después: rama feature/performance-web. Usar dos worktrees, misma versión Node y lockfiles, misma API y mismo equipo. Compilar y ejecutar npm run build y npm start desde apps/web; no comparar dev con producción.

En Chrome DevTools Network, desactivar caché HTTP, conservar registro, abrir /catalogo?pagina=1, navegar a página 2 y volver a 1, pulsar Actualizar. La caché del servidor no aparece como fetch de API en Network del navegador: contar también líneas [catalogo público] en consola del servidor. En la base, instrumentar obtenerHeroes con el mismo contador/temporizador. Reiniciar servidor entre series. No confundir prefetch de Next con peticiones a API. Anotar número de cargas, tiempos del servidor y tiempo de interacción mostrado. La caché en memoria solo comparte datos dentro de una instancia, no entre procesos. Está limitada a 32 páginas y no contiene tokens ni datos privados.

## Lighthouse
Realizar tres auditorías móviles por versión en la misma URL, viewport, throttling, versión Chrome/Lighthouse y configuración de almacenamiento. Reiniciar servidor y perfil de navegador para cada corrida fría; medir navegación caliente por separado. Guardar informes y mediana de cada métrica. No hay datos de campo disponibles en esta ejecución.

| Versión | Corrida | LCP ms | CLS | TBT ms | Puntuación | Peticiones | Transferencia KB |
|---|---|---|---|---|---|---|---|
| Antes | 1 | pendiente | pendiente | pendiente | pendiente | pendiente | pendiente |
| Antes | 2 | pendiente | pendiente | pendiente | pendiente | pendiente | pendiente |
| Antes | 3 | pendiente | pendiente | pendiente | pendiente | pendiente | pendiente |
| Después | 1 | pendiente | pendiente | pendiente | pendiente | pendiente | pendiente |
| Después | 2 | pendiente | pendiente | pendiente | pendiente | pendiente | pendiente |
| Después | 3 | pendiente | pendiente | pendiente | pendiente | pendiente | pendiente |

LCP y CLS se observan en laboratorio; TBT diagnostica bloqueo del hilo principal, no equivale a INP. Para INP de campo usar CrUX o RUM (percentil 75), si existen datos suficientes. No atribuir mejoras a caché sin mediciones.

## Imágenes y bundle
Los retratos del atlas usan loading=lazy, decoding=async y dimensiones reservadas. No se modifica ni recomprime el atlas docente; medir su transferencia y verificar coordenadas. Para Next 16.1+ ejecutar npx next experimental-analyze --output desde apps/web, comparar salida y cadenas de imports de ambas versiones; en versiones anteriores usar analizador compatible. Registrar tamaños de JS transferido y módulos dominantes. No hay análisis generado todavía.
