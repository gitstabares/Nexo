# Despliegue del frontend NEXO

Estado: pendiente de publicación. No existe URL HTTPS ni commit desplegado confirmado. La ejecución roja de CI del paso 27 sigue bloqueando la promoción a producción: https://github.com/gitstabares/Nexo/actions/runs/47747580278. PR de CI: https://github.com/gitstabares/Nexo/pull/29.

## Configuración de Vercel

Importar gitstabares/Nexo; framework Next.js; Root Directory apps/web; habilitar Include source files outside of the Root Directory para packages/dominio; Node 22 compatible; Install Command npm ci; Build Command npm run build. Configurar NEXT_PUBLIC_NEXO_API=https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2 en Production y Preview. Es URL pública, no secreto. No configurar backend ni base de datos. Antes de publicar, generar lockfiles faltantes, resolver lint y obtener los checks verificar, web y signals verdes. Exigir checks en main y configurar Deployment Checks de Vercel o promoción manual únicamente del commit verificado; no habilitar publicación automática sin esa garantía.

## Prueba de humo

Desde la raíz con Node 24:
```sh
node scripts/publicacion.mjs https://TU-DOMINIO-REAL.vercel.app https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2
```
Con Node 22.16 añadir --experimental-strip-types. El comando devuelve código 0 si ambos status son 200, 1 si alguno falla, 2 si faltan argumentos. No certifica la funcionalidad ni CORS del navegador.

Abrir una sesión nueva del navegador, comprobar /catalogo, /heroes/37 (o ID existente), /formacion/1, /ingresar y /equipos. Iniciar sesión con cuenta propia, crear equipo válido, leer, editar y eliminar únicamente recursos de prueba propios, verificar persistencia tras recargar e ingresar otra vez, cerrar sesión. No registrar token ni clave.

## Rollback

En Vercel Deployments seleccionar la última versión de producción conocida como correcta, comprobar commit y estado Ready, usar Instant Rollback si está disponible. Repetir prueba de humo y recorrido; después corregir mediante PR y desplegar un commit con checks verdes. El rollback del frontend no revierte datos de la API. No se ha ensayado: falta un proyecto publicado con dos versiones verificadas.

| Evidencia | Resultado |
|---|---|
| URL HTTPS | Pendiente |
| Commit desplegado | Pendiente |
| Checks verdes | Pendiente |
| Prueba de humo real | Pendiente |
| Login y CRUD | Pendiente |
| Rollback ensayado | Pendiente |

Referencias: https://vercel.com/docs/monorepos/monorepo-faq ; https://vercel.com/docs/deployments/rollback-production-deployment . La guía docente no estuvo accesible desde la consulta.
