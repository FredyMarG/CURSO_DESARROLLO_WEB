# Guía de construcción — 03. Gestor de tareas

**Tecnología:** NODE · **Nivel:** Avanzado

## 1. Propósito y prerrequisitos

Construir un gestor de tareas que mantiene las mismas reglas de negocio desde una terminal y desde HTTP. Usa JavaScript y Node nativo, no Express, TypeScript, Prisma, MongoDB ni un servicio externo. Al terminar podrás explicar y reconstruir la separación entre CLI, servidor, dominio, persistencia y bus de eventos; comprobar un ciclo CRUD real; distinguir la respuesta HTTP del efecto sobre el archivo; diagnosticar entradas y datos inválidos; y verificar la interfaz con teclado y foco.

**Antes de comenzar:** completa módulos 06 (módulos ESM), 08 (JSON), 09 (asincronía), 10 (archivos), 11 (Process), 12 (eventos/streams), 13 (UUID), 14 (HTTP) y 15 (pruebas). El navegador utiliza DOM y Fetch del curso JavaScript; no implementa el backend de Node. La etapa base no exige el laboratorio de bases de datos ni la extensión de pedidos.

## 2. Archivos reales y responsabilidades

| Ruta | Responsabilidad |
| --- | --- |
| `src/index.js` | Convierte argumentos CLI en llamadas del dominio y comunica errores con código de salida. |
| `src/server.js` | Traduce método, ruta y JSON HTTP a las mismas operaciones; valida bytes, origen local y respuestas. |
| `src/tareas.js` | Reglas de crear, listar, completar y eliminar; genera ID único, valida texto y resuelve prefijos. |
| `src/storage.js` | Lee la lista, valida registros, serializa operaciones, escribe un temporal y reemplaza el JSON. |
| `src/bus.js` | EventEmitter recibe hechos del dominio y solicita append del historial NDJSON. |
| `data/tareas.json` | Instantánea de tareas; en el repositorio está vacía inicialmente. |
| `data/eventos.ndjson` | Bitácora de hechos; cada línea es un objeto JSON independiente. |
| `public/index.html`, `public/app.js`, `public/styles.css` | Interfaz, cliente Fetch y estilo histórico de la demo; la interfaz vigente usa la hoja compartida. |
| `tests/tareas.test.js` | Pruebas nativas de reglas, HTTP, bytes UTF-8, persistencia y recuperación en carpetas temporales. |
| `package.json`, `rubrica.json` | Scripts del proyecto y criterios ponderados de aceptación. |
| `Guia_Completa_Tareas.pdf`, `Guia_Completa_Tareas_new.pdf` | Material PDF conservado; contrasta instrucciones antiguas con esta guía vigente. |

```text
CLI (argv) ─┐
            ├──> tareas.js ──> storage.js ──> tareas.json
HTTP (req) ─┘         │
                        └──> EventEmitter ──> storage.js ──> eventos.ndjson
Navegador (fetch) ──> HTTP; no abre directamente los archivos privados.
```

## 3. Modalidad guiada — Construcción paso a paso

Trabaja en una copia local de práctica de la carpeta, conserva las fuentes y usa una carpeta de datos desechable para no alterar tus tareas. Puedes reconstruir las piezas en otra copia, en este orden. No copies toda la solución al comenzar: coteja cada archivo de referencia tras lograr su primera prueba.

1. **Configuración:** crea `package.json` con `"type": "module"` para que los .js interpreten `import/export`. Comprueba que Node está instalado con `node -v`. Los scripts npm son atajos, no dependencias del runtime.
2. **Persistencia:** en `storage.js`, calcula las rutas desde `import.meta.url` y permite una ruta temporal mediante `TAREAS_DATA_DIR`. Si el archivo no existe, devuelve []. Si existe, analiza JSON, comprueba que sea arreglo y que IDs sean únicos. No trates un archivo corrupto como lista vacía. Separa escritura temporal del archivo público; cierra y renombra en el mismo directorio. La cola de dominio incluye la lectura, modificación y escritura completa, no solo la última llamada. Una segunda cola de E/S coordina las lecturas y el renombre de la instantánea dentro del mismo proceso; en Windows un archivo abierto por un lector puede impedir el reemplazo (EPERM). No reutilices la cola de dominio dentro de sí misma para evitar esperas circulares.
3. **Dominio:** en `tareas.js`, valida una descripción textual, crea un registro con `randomUUID()`, `completada: false` y fecha ISO. Implementa `listar` leyendo el almacén, `completar` cambiando únicamente el registro seleccionado y `eliminar` retirándolo. Prioriza ID exacto y rechaza prefijos con varias coincidencias. Tras guardar, emite el hecho correspondiente. Ejecuta las pruebas de dominio antes de añadir HTTP.
4. **Eventos y CLI:** conecta `bus.js` con `EventEmitter` y un append por evento. Encadena lectura y escritura del historial para no leer una línea mientras se está añadiendo. En `index.js`, toma `process.argv.slice(2)`, elige `add/list/done/delete` y llama al dominio. Un fallo de entrada produce código 1 sin cortar el proceso con `process.exit()`.
5. **HTTP nativo:** en `server.js`, crea el servidor con `http.createServer` y escucha en `127.0.0.1` solo al ejecutar el archivo directamente. Lee el cuerpo como bytes, limita 1 000 000 bytes y decodifica UTF-8 solo al reunir los fragmentos. Rechaza JSON o UTF-8 inválido; identifica el método y la ruta; reutiliza las funciones del dominio. Devuelve JSON con estado y Content-Type. No expongas ruta de archivo ni contenido dañado en un 500.
6. **Interfaz:** en `public/index.html` usa formulario, lista y mensajes accesibles; en `app.js` usa Fetch y muestra descripciones mediante textContent. En Pages o file:// el formulario está deshabilitado: no hay servidor ni persistencia simulada. En servidor local abre la raíz del puerto que imprime Node. El consumidor no concede al navegador acceso directo a los archivos privados.
7. **Pruebas:** valida por separado reglas de dominio, API, archivos, evento y feedback. Ejecuta el servidor solo durante la demostración; las pruebas importan el módulo sin arrancar el puerto fijo y usan una carpeta y un puerto efímeros.

### Ejecuta la CLI en Git Bash

Desde `NODE/Proyectos/Tareas`:

```bash
node -v
npm test
CARPETA_PRACTICA="$(mktemp -d)"
if command -v cygpath >/dev/null 2>&1; then
  export TAREAS_DATA_DIR="$(cygpath -m "$CARPETA_PRACTICA")"
else
  export TAREAS_DATA_DIR="$CARPETA_PRACTICA"
fi
node src/index.js add "Practicar Node.js"
node src/index.js list
cat "$CARPETA_PRACTICA/tareas.json"
cat "$CARPETA_PRACTICA/eventos.ndjson"
```

Resultado: aparece un ID generado y un registro con `completada: false`; la bitácora contiene `tarea:creada`. Copia el ID completo (o prefijo único mostrado por la CLI) y sustitúyelo en los comandos siguientes; no escribas los símbolos de ejemplo literalmente.

```bash
node src/index.js done ID_DE_LA_TAREA
node src/index.js list
node src/index.js delete ID_DE_LA_TAREA
node src/index.js list
cat "$CARPETA_PRACTICA/eventos.ndjson"
```

Comprueba que se añadió un evento de completado y uno de eliminado para el mismo ID, y la lista queda vacía. `npm run start -- add "Otra tarea"` es una alternativa a ejecutar `node src/index.js`. `npm run dev` usa el modo observación de Node para la CLI; `npm run web` inicia la interfaz.

### Ejecuta y contrasta HTTP real

En la misma terminal (mantiene `TAREAS_DATA_DIR`), ejecuta `PORT=0 npm run web`. La consola imprime el puerto real asignado. Abre esa dirección en el navegador. En otra terminal Git Bash asigna BASE al puerto impreso; aquí 3000 es solo un ejemplo:

```bash
BASE="http://127.0.0.1:3000"
curl -i "$BASE/api/tareas"
curl -i -H "Content-Type: application/json" -d '{"descripcion":"Practicar HTTP"}' "$BASE/api/tareas"
curl -i "$BASE/api/eventos"
```

Usa el ID de la respuesta 201 para ejecutar `curl -i -X PATCH "$BASE/api/tareas/ID_DE_LA_TAREA"` y luego `curl -i -X DELETE "$BASE/api/tareas/ID_DE_LA_TAREA"`. Repite DELETE: debe responder 404, sin eliminar otra tarea. Prueba también el formulario de la raíz, su mensaje y la lista actualizada. Detén el servidor con Ctrl+C antes de retirar la carpeta temporal; conserva o elimina solo esa carpeta de práctica y ejecuta `unset TAREAS_DATA_DIR`.

## 4. Contrato, errores y límites de la práctica

| Solicitud o condición | Resultado y criterio |
| --- | --- |
| GET /api/tareas, GET /api/eventos | 200 con arreglo JSON; el historial no equivale a la lista actual. |
| POST /api/tareas con Content-Type application/json y descripción válida | 201, ID generado y estado persistido. |
| PATCH /api/tareas/ID, DELETE /api/tareas/ID | 200 si la coincidencia es exacta o el prefijo único; 400 si es ambiguo; 404 si no existe. |
| Cuerpo JSON o UTF-8 inválido, descripción vacía | 400, sin escritura. |
| Cuerpo mayor de 1 MB decimal (1 000 000 bytes) | 413; no se guarda. |
| POST sin Content-Type application/json | 415; no se interpreta un formulario arbitrario como JSON. |
| Host ajeno al laboratorio o escritura con Origin no local | 403; no muta. CORS limita lectura, no es autenticación. |
| Ruta inexistente o método no implementado | 404 según este contrato del gestor (no promete 405). |
| Fichero JSON dañado o con IDs duplicados | 500 genérico; no se reemplazan los bytes dañados. |
| PORT no numérico | Arranque rechazado; PORT=0 solicita uno libre y muestra el asignado. |

**Límites:** el servidor escucha en loopback y es una práctica sin cuentas. El control de origen y de Host reduce accesos inesperados del navegador, pero no autentica procesos locales; no lo publiques en Internet. El reemplazo en el mismo directorio ofrece una instantánea anterior o nueva en sistemas locales que admiten esa operación; no garantiza durabilidad con cortes de energía. La cola solo coordina un proceso: no uses simultáneamente CLI y servidor sobre el mismo JSON. El registro de eventos es asíncrono y no tiene transacción con la lista; un error de bitácora no revierte una tarea guardada. Bases de datos y frameworks permanecen como ampliación.

## 5. Modalidad semiguiada — Diagnóstico y transferencia

1. En la copia aislada ejecuta las pruebas de dominio y HTTP: `node --test tests/tareas.test.js`. Explica por qué una solicitud con emoji dividido en dos chunks debe conservar exactamente la cadena. No te limites al estado 201: compara el texto persistido.
2. Predice el resultado de leer un archivo mientras otro método lo reemplaza. Consulta la prueba de lecturas simultáneas, que exige la lista anterior o nueva completa. Distingue error de parseo de colección vacía y justifica el temporal exclusivo.
3. Ejecuta una variante de las pruebas que compruebe el estado del archivo después de un 400, un 413 y un 403. No necesitas un navegador externo ni credenciales reales. Comprueba que no se modifica ninguna tarea y que la próxima solicitud válida funciona.
4. Comprueba la interfaz a 320, 375, 390, 768, 1024, 1366 y 1920 px; usa Tab/Shift+Tab y Enter para crear, completar y eliminar. La lista se actualiza y el foco retorna al campo de tarea después de una acción correcta. Verifica mensajes de error y estado; prueba la vista estática en Pages por separado.

## 6. Modalidad autónoma — Elige una decisión de dominio

Sin copiar una solución nueva, diseña una operación que permita volver a abrir una tarea completada. Define los estados, la petición y el error, implementa una regla nativa dentro de la misma cola y prueba que un ID inexistente, uno ambiguo y un fallo de persistencia no producen mutaciones accidentales. Explica qué adaptador (CLI/HTTP) cambia y qué responsabilidad permanece en el dominio. No es necesario ampliar el proyecto publicado; realiza la variante en tu copia.

### Pistas progresivas

1. **Concepto:** una operación exitosa modifica exactamente un registro; un error no es una lista vacía.
2. **Herramienta:** usa el método de búsqueda por ID, la cola que envuelve toda la operación, `node:test` y `node:assert/strict`.
3. **Procedimiento:** crea dos IDs controlados, invierte el orden, prueba prefijo ambiguo, aplica a un ID exacto y compara la instantánea antes y después.
4. **Solucionario razonado:** conserva el contrato de buscar, cambia `completada` a false únicamente dentro de la operación encolada, guarda antes de emitir un nuevo hecho y verifica que las otras tareas son idénticas. En caso de fallo, propaga el rechazo y permite que la cola continúe. Una variante válida puede exigir IDs completos en HTTP si documenta el contrato y prueba el comportamiento.

### Rúbrica y entrega

Contrasta la [rúbrica](../rubrica.json) original, que conserva sus ponderaciones. Entrega en la carpeta temporal:

| Criterio | Peso | Evidencia verificable |
| --- | ---: | --- |
| c1 · API REST nativa | 30 | Tabla de peticiones GET/POST/PATCH/DELETE, estados, cuerpo y caso inválido; no Express. |
| c2 · JSON y NDJSON | 30 | Instantánea antes/después y eventos para el mismo ID; prueba concurrente y diagnóstico sin sobrescribir corrupción. |
| c3 · EventEmitter y pruebas | 20 | Salida real de `npm test`, caso de prefijo ambiguo y explicación de separación. |
| c4 · Interfaz accesible | 20 | Recorrido de formulario/lista/feedback, foco, siete resoluciones y diferencia Pages/servidor. |

Ejecuta `npm test`, comprueba errores de consola y peticiones locales faltantes. No certifiques dominio por una suite verde: explica por qué funciona y reconstruye la variante autónoma sin el solucionario. Los resultados de la extensión de pedidos no sustituyen esta rúbrica.

## Reto de integración · Identificar una tarea sin modificar otra

Después de estudiar promesas, archivos, HTTP y pruebas, compara el comportamiento de la terminal y de la API. Trabaja con el almacén temporal de las pruebas. Conserva intactos tus datos personales.

1. Predice qué registro seleccionaría una búsqueda con `findIndex` si recibe `abc` y los identificadores son `abc1` y `abc2`. Invierte el orden del arreglo. Si cambia la respuesta, el orden del archivo está decidiendo por el usuario.
2. Ejecuta `npm test` en la carpeta del proyecto. Busca el caso de prefijo ambiguo. Comprueba que ambas operaciones rechazan la solicitud antes de guardar y que las dos tareas conservan sus valores.
3. Completa la segunda mediante su ID exacto. Elimínala y prueba de nuevo el prefijo. Ahora hay una sola coincidencia. Explica por qué una operación fallida no debe bloquear las siguientes escrituras.

| Solicitud | Resultado esperado | Evidencia |
|---|---|---|
| Prefijo compartido | 400 | El cliente debe precisar el ID y la lista no cambia |
| ID ausente | 404 | Repetir el borrado no elimina otro registro |
| Prefijo único | 200 | El ID devuelto corresponde a la tarea elegida |

**Solución razonada.** Busca primero un ID exacto. Si no existe, cuenta los candidatos antes de escribir. Cero implica ausencia, uno permite continuar y varios requieren aclaración. La búsqueda cuesta tiempo lineal. Para una API con muchos clientes conviene exigir el ID completo, ya que un prefijo único hoy puede ser ambiguo mañana. La cola del ejemplo ordena operaciones dentro de un proceso y no coordina varios servidores.

**Entrega.** Presenta una prueba que invierta el orden de los registros y verifique el contenido completo antes y después del rechazo. Añade una prueba de recuperación tras el error. Justifica por qué comprobar solo el código HTTP dejaría pasar una escritura accidental.


## Ampliación integradora · Pedidos y arquitectura (después de HTTP y Testing)

La [práctica Pedidos](../pedidos/index.html) reutiliza la API de catálogo y combina entrada CLI (Yargs), logging (Winston), adaptadores HTTP Fetch/Axios, reglas de negocio, repositorio en memoria y nuevo repositorio en archivo. La fábrica `prepararPedido` recibe sus dependencias. La CLI permite escoger el almacenamiento con `--archivo`; sin la opción, usa memoria.

- **Guiada:** usa un directorio temporal y ejecuta dos solicitudes sucesivas con clientes distintos. Comprueba que aparecen dos registros en el JSON.
- **Semiguiada:** ejecuta las pruebas nativas (incluyen colisión, recuperación, JSON corrupto y lectura en otro proceso); introduce un archivo incorrecto y registra el error sin pérdida del contenido.
- **Autónoma:** diseña la futura implementación SQL del mismo contrato, explicando clave única y transacciones. No declares implementada una base de datos que solo has diseñado.

Desde la carpeta `NODE/Proyectos/Tareas/pedidos`, `node --test repositorio.test.js` no necesita paquetes externos. El flujo completo de la CLI requiere la instalación reproducible del package-lock existente y el servidor local de catálogo. No uses concurrencia entre procesos sobre el mismo JSON: la cola pertenece a una única instancia. El reemplazo del archivo no garantiza durabilidad ante cortes de energía. Criterios de transferencia: dominio desacoplado, persistencia entre reinicios, rechazo sin corrupción y explicación de limitaciones. Esta ampliación no sustituye ni cambia las ponderaciones de la rúbrica original del gestor.

## Extensión complementaria después del núcleo nativo

El proyecto principal funciona con JavaScript, HTTP y almacenamiento local. La carpeta `extension/` es una aplicación de práctica separada. Aprende primero el módulo 14 (`node:http`), el 15 (`node:test`) y el 16 (identidad y permisos). Las guías de Testing y Autenticación explican el puente hacia Express, TypeScript, Jest y almacenamiento externo, con memoria como primera opción. Aprender SQL o el modelo documental precede al uso de Prisma o Mongoose. No se exige instalar herramientas o motores externos para validar el gestor nativo. Conserva las evidencias de las ampliaciones por separado y no las confundas con requisitos de la rúbrica.
