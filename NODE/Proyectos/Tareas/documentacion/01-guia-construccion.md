# Guía de construcción — 01. Gestor de tareas

**Tecnología:** NODE · **Nivel:** Avanzado

## 1. Propósito del proyecto
Proyecto integrador de HTTP y persistencia.

## 2. Archivos reales del proyecto
- `data/eventos.ndjson`
- `data/tareas.json`
- `Guia_Completa_Tareas.pdf`
- `Guia_Completa_Tareas_new.pdf`
- `package.json`
- `public/app.js`
- `public/index.html`
- `public/styles.css`
- `rubrica.json`
- `src/bus.js`
- `src/index.js`
- `src/server.js`

## 3. Flujo de construcción paso a paso
1. Abre el punto de entrada principal (`public/index.html y src/server.js`) e inspecciona la estructura HTML y los selectores o módulos existentes.
2. Implementa las reglas y comportamientos específicos de **01. Gestor de tareas** (Proyecto integrador de HTTP y persistencia.).
3. Verifica la interacción completa, los estados de foco y la ausencia de desbordamientos horizontales entre `320 px` y `1920 px`.

## 4. Ejecución y pruebas locales
- `npm run test` → `node --test`
- `npm run start` → `node src/index.js`
- `npm run dev` → `node --watch src/index.js`
- `npm run web` → `node src/server.js`

## 5. Criterios de verificación (`rubrica.json`)
- Contrasta tu implementación con los cuatro criterios ponderados definidos en `../rubrica.json`.
- Confirma `0` errores en consola y `0` peticiones fallidas de recursos locales.
