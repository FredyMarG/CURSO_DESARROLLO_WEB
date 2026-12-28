# Guía de construcción — 10. CineSearch

**Tecnología:** JavaScript · **Nivel:** Intermedio

## Objetivos y prerrequisitos

Construye búsqueda asíncrona de títulos, tarjetas, filtros, detalles modales, favoritas y lista por ver. Distingue datos, estados de red, resultados de caché, rechazo, cancelación y entrega obsoleta. No necesitas una clave externa ni conexión para aprender la lógica: hay diez títulos locales de ejemplo.

Prerrequisitos: [arreglos](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md), [objetos](../../../Documentacion/apuntes/Fundamentos/OBJETOS%20Y%20DESESTRUCTURACION.md), [DOM](../../../Documentacion/apuntes/Fundamentos/DOM.md) y [eventos](../../../Documentacion/apuntes/Intermedio/EVENTOS.md). Reconstruye primero el catálogo local; las partes de [promesas](../../../Documentacion/apuntes/Intermedio/PROMESAS.md), [async/await](../../../Documentacion/apuntes/Intermedio/ASYNC%20Y%20AWAIT.md), [Fetch](../../../Documentacion/apuntes/Intermedio/FETCH.md), [temporizadores](../../../Documentacion/apuntes/Intermedio/TEMPORIZADORES.md), [JSON](../../../Documentacion/apuntes/Intermedio/DATOS%20ESTRUCTURADOS%20%28JSON%29.md) y [localStorage avanzado](../../../Documentacion/apuntes/Avanzado/LOCALSTORAGE.md) pueden utilizar el adaptador suministrado hasta cursar sus fundamentos.

## Archivos y modelo

- [index.html](../index.html): controles, vistas, estado, resultados y dialog nativo.
- [app.js](../app.js): diez títulos, normalización, almacenamiento, renderizado, proveedores, caché y cancelación.
- [Rúbrica](../rubrica.json) y [CSS global](../../../../RESOURCES%20COURSE/css/academy.css).

Cada título tiene identificador, nombre, tipo y año; ficha y póster son opcionales. OMDb requiere clave para búsqueda remota de películas/series; TVmaze permite consultar series sin clave y combinar con coincidencias locales. Sin acceso remoto se filtran sin conexión los diez registros locales. Los datos de ejemplo no son un catálogo exhaustivo ni calificaciones en vivo. Las claves de las listas son `cinesearch_favorites_v1` y `cinesearch_watchlist_v1`. La clave de OMDb solo se utiliza en la petición de esta sesión, no se persiste; no compartas una clave privada en código o capturas.

## Modalidad guiada

En Git Bash dentro de una copia separada:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Buscador de Peliculas/documentacion"
cd "JAVASCRIPT/Proyectos/Buscador de Peliculas"
touch index.html app.js rubrica.json documentacion/01-guia-construccion.md
```

1. Filtra los títulos locales por nombre, género, director o año. Renderiza con createElement/textContent y añade el selector de tipo para todas las vistas.
2. Usa botones con data-action e ID estable; alterna favoritas y por ver de manera independiente. Valida registros recuperados y elimina duplicados. Si el navegador deniega el almacenamiento o la lista contiene registros incompatibles, conserva los admisibles durante la sesión, comunica la limitación y protege la copia original de esa lista. Relee las listas saludables antes de cambiar la pertenencia.
3. Aplica debounce de 250 ms: cancela el temporizador previo durante cada edición. Invalida y aborta al cambiar texto, no solo cuando comienza la siguiente petición. Borrar restaura el catálogo destacado; OMDb exige tres letras. La identidad de solicitud debe comprobarse después de leer JSON, porque la señal por sí sola no evita todas las entregas tardías.
4. Separa caché de búsqueda por fuente y término, y caché de ficha por ID. Comprueba respuesta HTTP y estructura JSON antes de publicar. Renderiza un esqueleto mientras esperas; si falla la consulta vigente, muestra coincidencias locales. No caches fallos como resultados válidos. Distingue una lista remota vacía válida de una respuesta con forma incorrecta. TVmaze ofrece cadenas/plataformas, no un campo de dirección; no confundas su calificación con IMDb.
5. Abre el diálogo al solicitar detalle, identifica su propia petición y permite cerrarlo aun esperando la red. Si llega una ficha tardía después de cerrar o después de otra selección, descártala. El título accesible del diálogo cambia con el contenido. No reemplaces el foco por una respuesta asíncrona.
6. Genera SVG de respaldo escapando texto XML del nombre y año; permite fuentes HTTPS para pósteres remotos y aplica respaldo cuando falla una imagen. No interpretes títulos ni sinopsis como HTML.

### Ejemplo en consola sin servicios

```javascript
const demo=[{Title:'The Matrix',Type:'movie'},{Title:'Breaking Bad',Type:'series'}];
const result=demo.filter(x=>x.Title.toLowerCase().includes('matrix'));
console.log(result[0].Title); // The Matrix
let generation=0;
const start=()=>++generation;
const canPublish=mine=>mine===generation;
const first=start(), second=start();
console.log(canPublish(first),canPublish(second)); // false true
```

| Comprobación | Resultado |
| --- | --- |
| Buscar Matrix sin conexión | Coincidencia del catálogo demo |
| Escribir otra búsqueda antes de recibir respuesta | Solo la vigente cambia resultados y caché |
| Borrar durante petición | Regresa catálogo destacado, entrega tardía ignorada |
| JSON de lista con null, ID duplicado y un registro válido | Conserva válidos sin duplicados y el original protegido, arranque sin excepción |
| Marcar y desmarcar una favorita | Estado y contador coherentes; foco preservado |
| Guardar con almacenamiento bloqueado | Cambio visible durante sesión, mensaje sin prometer persistencia |
| Abrir detalle remoto y cerrarlo antes de respuesta | No se reabre con entrega tardía |
| Dos fichas, respuesta antigua después de vigente | Únicamente la última se muestra |
| Escape o botón Cerrar | Diálogo cerrado y foco devuelto por el navegador |
| Póster inexistente o URL no permitida | Respaldo local |

## Modalidad semiguiada

- **Concepto:** debounce reduce solicitudes; abort intenta detener una operación; identidad impide que una entrega obsoleta modifique estado.
- **Herramienta:** setTimeout, clearTimeout, AbortController, fetch, Map, Set y textContent.
- **Procedimiento:** validar consulta → cancelar anterior → seleccionar fuente → esperar → comprobar identidad y forma → actualizar vista o usar respaldo.
- **Solución razonada:** [app.js](../app.js). Prueba usando respuestas controladas; no dependas del tiempo de un servicio ni uses una clave real en pruebas.

## Modalidad autónoma

Reconstruye las tres vistas, filtros, listas persistentes, adaptadores de red y detalle cancelable. Verifica con red desconectada y respuestas invertidas. Rúbrica: lógica y cancelación 35; DOM, vistas, foco y estado 25; fallos, almacenamiento y feedback 20; código, documentación, consola y siete anchos (320, 375, 390, 768, 1024, 1366, 1920) 20. Una prueba de simulación no acredita el dominio humano ni disponibilidad de una API comercial.

## Resumen y fuentes

[Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API), [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController), [dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog), [OMDb](https://www.omdbapi.com/), [TVmaze API](https://www.tvmaze.com/api).
