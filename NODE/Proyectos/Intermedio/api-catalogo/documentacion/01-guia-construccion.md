# 02. API de catálogo

Nivel: Intermedio. Prerrequisito: módulo 14. HTTP y APIs. Duración orientativa: 90 minutos.

## Objetivo y alcance

Publica una API HTTP local de productos con rutas, parámetros, respuestas JSON y códigos de estado. El proyecto se ejecuta localmente, sin paquetes externos ni datos personales.

## Construcción paso a paso

1. Define los datos de catálogo en productos.json.
2. Crea una función que escribe el código HTTP, Content-Type y cuerpo JSON.
3. Implementa las rutas GET /productos y GET /productos/:id, y sus errores.
4. Arranca el servidor y comprueba las solicitudes con curl desde otra terminal Git Bash.

## Ejecución desde Git Bash

Desde la raíz de la academia:

```bash
cd NODE/Proyectos/Intermedio/api-catalogo
npm start
```

En otra terminal ejecuta `curl -i http://127.0.0.1:3001/productos`, `curl -i http://127.0.0.1:3001/productos/1`, `curl -i http://127.0.0.1:3001/productos/99` y `curl -i -X POST http://127.0.0.1:3001/productos`. Detén el proceso con Ctrl+C. Los datos se leen de un JSON local; no existe una operación de escritura ni autenticación.

## Resultado esperado

```text
GET /productos → 200
GET /productos/1 → 200
GET /productos/99 → 404
POST /productos → 405
```

## Modalidades

- Guiada: reproduce los pasos y explica cada línea.
- Semiguiada: Agrega un filtro por categoría mediante searchParams y conserva las respuestas de error.
- Autónoma: Diseña una API de consulta de libros con búsqueda y filtros; documenta sus rutas.

## Pistas progresivas

1. Identifica entrada, transformación y salida.
2. Usa node:http y new URL(req.url, 'http://localhost') para separar la ruta de sus parámetros.
3. Implementa las rutas GET /productos y GET /productos/:id, y sus errores.
4. Solucionario separado: [servidor.cjs](../servidor.cjs), [productos.json](../productos.json), [package.json](../package.json).

## Errores frecuentes y verificación

Si el puerto está ocupado, detén el proceso anterior; no expongas este servidor educativo a Internet. Comprueba los encabezados JSON y no interpretes un 404 como éxito.

## Evaluación

- Crear un servidor HTTP nativo enlazado a la interfaz local.
- Implementar colección y búsqueda por identificador con respuestas JSON.
- Responder correctamente a rutas inexistentes y métodos no admitidos.
- Documentar pruebas HTTP y distinguir datos en memoria de persistencia.

Registra el comando, resultado real y explicación propia. Consulta la [rúbrica](../rubrica.json). La página estática presenta una referencia, no ejecuta el proceso Node.js.
