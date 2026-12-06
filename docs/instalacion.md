# Instalación de NEXO

Gestor elegido: npm

Motivo: Se eligió npm porque viene integrado con Node.js, es compatible con las dependencias del proyecto NEXO y permite realizar instalaciones reproducibles mediante el archivo `package-lock.json`, garantizando que se utilicen las mismas versiones de las dependencias.

Instalación reproducible con npm: `npm ci`

Equivalente en pnpm: `pnpm install --frozen-lockfile`

Equivalente en Yarn moderno: `yarn install --immutable`

Versión de Node utilizada: `v24.21.0`.

Los equivalentes de pnpm y Yarn requieren sus respectivos archivos de bloqueo previamente generados.
