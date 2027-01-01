# Acta de validación humana — Node.js · Estándar Maestro V1.0

**Estado al 1 de enero de 2027.** El propietario confirmó la ejecución y el funcionamiento de las tres pruebas. Falta documentar los detalles del entorno y las observaciones por nivel.

Contenido técnico de referencia: [`6a3cef1c8fb8f1ca970fe81b8f1258397e67d78b`](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/commit/6a3cef1c8fb8f1ca970fe81b8f1258397e67d78b), CI y Pages comprobados en [la conciliación](AUDITORIAS.md#conciliacion-v1-humana-node-01--2026-12-30). El contenido de las actividades, rutas y progresión no se modifica con esta acta. Antes de efectuar las comprobaciones, confirmar el SHA vigente en main y los trabajos CI/Pages correspondientes; puede usarse una copia del SHA (sin necesidad de realizar un pull definitivo). Las tres validaciones proceden de la lista existente en la matriz Node, no de requisitos nuevos. Node nativo es el núcleo; no se exige instalar Express, TypeScript, PostgreSQL, Prisma, MongoDB, Mongoose ni Jest para acreditar estas tres validaciones.

## ACEPTACION-GENERAL-NODE-01 · 2026-12-30

El propietario respondió literalmente «Aprobado node» el 30 de diciembre de 2026 a las 07:29:46 (Colombia), en la conversación «Cierre Git a JavaScript», después de que se le solicitaran Narrador de Windows, depurador real con breakpoint y evidencia de dominio práctico por nivel. La respuesta acredita su aprobación general del curso. No identifica el SHA probado por él, no confirma separadamente la ejecución física ni describe resultados de esas tres comprobaciones. Por ello se registra la aprobación tal como fue expresada, sin convertirla en evidencia individual ni atribuir resultados que no comunicó.

Base remota exacta `b1ec4029290b0c30bb889b030d4b5608fd3497eb`. [CI push 52734625016](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52734625016) y [Pages 52734625159](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52734625159) completados exitosamente. Se comprueban los siete trabajos individuales de esa base, y se conserva la conciliación CONCILIACION-V1-HUMANA-NODE-01. El contenido del curso no cambió entre la base técnica y el acta. [Detalle de trabajos y limitaciones](AUDITORIAS.md#aceptacion-general-node-01--2026-12-30). Las casillas de prueba permanecen sin marcar hasta confirmar la ejecución y los resultados; no se exige repetir pruebas ya realizadas, solo comunicar el resultado real.

## 1. Narrador de Windows

- [ ] Abrir [el curso Node.js](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/NODE/index.html), activar Narrador (Win+Ctrl+Enter) y usar Tab, Shift+Tab y Enter. Recorrer los tres niveles, abrir/cerrar una [práctica](../../NODE/Ejercicios/index.html), volver de la [documentación](../../NODE/Documentacion/index.html) y calificar una [evaluación](../../NODE/Evaluaciones/index.html).
- Resultado esperado: nombres y estados comprensibles, foco utilizable y anuncio del resultado/feedback. Indicar si se escuchó el resultado y si el foco quedó disponible. Si hay fallo, indicar pantalla y paso. Comprobar el menú nativo Windows en este mismo recorrido cuando corresponda.

## 2. Depurador real

- [ ] En [Instalación](../../NODE/Principiante/03.%20Instalacion/index.html) y su [guía](../../NODE/Documentacion/apuntes/INSTALACION.md), seguir la actividad de versiones y depuración. En una carpeta de práctica fuera del repositorio, crear un archivo JavaScript de dos líneas:

```js
const cantidad = 3;
console.log(cantidad * 3500);
```

Poner un breakpoint en `console.log`, ejecutar con F5 y seleccionar Node.js. Inspeccionar `cantidad = 3` antes de continuar; continuar y comprobar `10500`. Registrar versión de Node (por ejemplo, `node --version`) y observaciones reales de ambas etapas. El simulador no sustituye esta prueba.

## 3. Dominio autónomo por nivel

- [ ] **Principiante:** [reto de cotización](../../NODE/Ejercicios/Retos/principiante.mjs). Probar 3 → 10500, distinguir número 3 de texto "3" y explicar qué valida el rango.
- [ ] **Intermedio:** [laboratorio de lectura y validación JSON](../../NODE/Laboratorios/Intermedio/02-lectura-validacion-json/index.html). Con datos ficticios, reproducir una lectura válida y otra de JSON mal formado siguiendo la página (`node solucion.cjs inventario.json` y `node solucion.cjs incorrecto.json`, en la carpeta de práctica). Comparar resultado y error/código de salida; explicar la diferencia entre error de lectura, sintaxis y contrato.
- [ ] **Avanzado:** [Pedidos](../../NODE/Proyectos/Tareas/pedidos/index.html), [dominio](../../NODE/Proyectos/Tareas/pedidos/dominio.js) y [pruebas](../../NODE/Proyectos/Tareas/pedidos/pruebas-nativas.test.js). Repetir una compra con el mismo ID controlado (no dos ejecuciones CLI que generen UUID distintos), comprobar conflicto, conservación del pedido anterior y confirmación solo tras guardar; explicar qué regla pertenece al dominio frente al adaptador/repositorio. Se admite una solución autónoma equivalente.

Para el dominio, registrar entrada, resultado y explicación breve por nivel. No basta visitar la actividad ni indicar un porcentaje de quiz. No instalar servicios de terceros ni modificar material de la academia para realizar las pruebas.

## Registro del propietario

El 1 de enero de 2027, al revisar las tres comprobaciones pendientes, el propietario indicó «confirma las evidencias humamans, ya lo probe» y después «todo funciona, avancemos». La fecha corresponde al mensaje. El SHA de la auditoría no se atribuye al equipo del propietario. Las casillas anteriores describen el protocolo y quedan pendientes de cotejo detallado. No hace falta repetir la ejecución para aportar las observaciones.

| Evidencia | Resultado / observación |
|---|---|
| Aprobación general | «Aprobado node» — 2026-12-30 07:29:46 (Colombia) |
| SHA y fecha efectivamente verificados por el propietario | Pendiente de confirmación específica |
| Narrador y foco | Funcionamiento confirmado por el propietario. Falta detalle de la observación. |
| Depurador (versión, valor detenido, salida) | Funcionamiento confirmado por el propietario. Falta detalle de la observación. |
| Dominio Principiante | Funcionamiento confirmado por el propietario. Falta detalle de la observación. |
| Dominio Intermedio | Funcionamiento confirmado por el propietario. Falta detalle de la observación. |
| Dominio Avanzado | Funcionamiento confirmado por el propietario. Falta detalle de la observación. |

El propietario puede responder por chat con las observaciones o salida textual/capturas sin secretos. Si alguna comprobación falla, especificar la ruta y el paso. Conservar acta JS y cierres previos independientes. No emitir «Haz el pull definitivo» por esta acta sin completar.
