# 02. API de catálogo

Nivel: Intermedio. Prerrequisito: [14. HTTP y APIs](../../../../Intermedio/14.%20HttpApi/index.html), JSON, funciones y módulos. Duración orientativa: 90 minutos.

## Objetivo y alcance

Publica una API HTTP local de productos con rutas, parámetros, respuestas JSON y códigos de estado. El proyecto se ejecuta localmente, sin paquetes externos ni datos personales.

Node.js es el entorno de ejecución; `node:http` ofrece el servidor nativo. Express simplifica enrutamiento, pero no reemplaza el aprendizaje de métodos, códigos y cabeceras. TypeScript y motores de datos son ampliaciones, no requisitos para este catálogo. El JSON se carga al iniciar el módulo y queda en memoria: editar el archivo exige reiniciar para ver los cambios. La API es de solo lectura.

## Construcción paso a paso

1. Crea `productos.json` con dos registros, IDs positivos distintos, `nombre` y `categoria`. En `package.json` define `scripts.start` igual a `node servidor.cjs`.
2. En `servidor.cjs`, importa `node:http` y el JSON. Define `responder(res, estado, datos)`: declara estado, `Content-Type: application/json; charset=utf-8`, serializa con `JSON.stringify` y finaliza con `res.end`. No intentes escribir otra respuesta después.
3. Crea el servidor con `http.createServer((req,res) => ...)`. Usa `new URL(req.url, 'http://localhost').pathname` en un `try`; si el análisis falla, devuelve 400. La base interpreta rutas relativas, no hace red.
4. Distingue `/productos` de `/productos/:id`: reconoce IDs positivos completos con una expresión regular y compara su texto exacto. No conviertas `1abc` al número 1. Si la ruta o producto no existe, responde 404. Si existe, valida el método: GET devuelve 200 con arreglo u objeto; cualquier otro método, 405 con `Allow: GET`.
5. Exporta `crearServidor`; solo inicia `listen(3001, '127.0.0.1')` cuando `require.main === module`. Permite probar la fábrica desde otro módulo sin iniciar un puerto por importarla. Atiende el evento `error`.
6. Ejecuta `npm start` y verifica los comandos con curl desde otra terminal Git Bash. Compara cabeceras, cuerpo y código, no solo el mensaje.

```text
Cliente → ruta y recurso → no existe: 404
                       → existe, método no admitido: 405 + Allow
                       → existe, GET: 200 + JSON
```

## Ejecución desde Git Bash

Desde la raíz de la academia:

```bash
cd NODE/Proyectos/Intermedio/api-catalogo
npm start
```

En otra terminal Git Bash:

```bash
curl -i http://127.0.0.1:3001/productos
curl -i http://127.0.0.1:3001/productos/1
curl -i http://127.0.0.1:3001/productos/99
curl -i -X POST http://127.0.0.1:3001/productos
curl -i -X POST http://127.0.0.1:3001/no-existe
curl -i 'http://127.0.0.1:3001/productos/2?origen=prueba'
curl -i http://127.0.0.1:3001/productos/1abc
```

Detén el proceso con Ctrl+C. `-i` muestra cabeceras y cuerpo. Una respuesta 404 o 405 es un intercambio HTTP válido; curl sin `--fail` puede terminar con salida 0. El catálogo no permite escritura ni autenticación.

## Resultado esperado

```text
GET /productos → 200
GET /productos/1 → 200
GET /productos/99 → 404
POST /productos → 405
POST /no-existe → 404
GET /productos/2?origen=prueba → 200
GET /productos/1abc → 404
```

La colección es un arreglo, el registro individual un objeto. Los errores contienen `error`; solo 405 incluye `Allow: GET`. Todas estas respuestas tienen tipo JSON UTF-8. Repite el GET de colección después del POST y comprueba que no cambió. Predice primero cada resultado y compara con el simulador sin red.

## Modalidades

- Guiada: reproduce los pasos y explica cada línea.
- Semiguiada: Agrega un filtro por categoría mediante searchParams: define si distingue mayúsculas, devuelve arreglo vacío si no hay coincidencias y conserva las respuestas de error.
- Autónoma: Diseña una API de consulta de libros con búsqueda y filtros; documenta sus rutas, verifica colección vacía, ID encontrado, ID ausente y método no permitido. Justifica cuándo usarías un framework, sin exigirlo.

## Pistas progresivas

1. Identifica entrada, transformación y salida.
2. Usa node:http y new URL(req.url, 'http://localhost') para separar la ruta de sus parámetros.
3. Analiza la ruta, localiza el recurso, valida el método y serializa una única respuesta. Prueba primero GET y después cada error de ruta y método.
4. Solucionario separado: [servidor.cjs](../servidor.cjs), [productos.json](../productos.json), [package.json](../package.json).

## Errores frecuentes y verificación

Si el puerto está ocupado, detén el proceso anterior; no expongas este servidor educativo a Internet. Comprueba los encabezados JSON y no interpretes un 404 como éxito. Si el puerto no responde, primero comprueba que el proceso esté escuchando. El encabezado JSON no serializa objetos: esa es la responsabilidad de JSON.stringify. Un POST que cambie datos en memoria no sería persistencia.

## Evaluación

- Crear un servidor HTTP nativo enlazado a la interfaz local.
- Implementar colección y búsqueda por identificador con respuestas JSON.
- Responder correctamente a rutas inexistentes y métodos no admitidos.
- Documentar pruebas HTTP y distinguir datos en memoria de persistencia.

Entrega c1: comando de arranque y explicación de loopback (25); c2: GET 200 de colección y registro (35); c3: 404 sin Allow y 405 con Allow, incluido POST a ruta ausente (25); c4: pruebas HTTP y explicación de datos en memoria frente al archivo (15). Una búsqueda por mapa es alternativa válida si conserva el contrato. Registra el comando, resultado real y explicación propia. Consulta la [rúbrica](../rubrica.json). La página estática presenta una referencia, no ejecuta el proceso Node.js.

Referencias: [HTTP nativo](https://nodejs.org/docs/latest-v24.x/api/http.html), [URL](https://nodejs.org/docs/latest-v24.x/api/url.html), [HTTP 404](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status/404), [HTTP 405](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status/405).
