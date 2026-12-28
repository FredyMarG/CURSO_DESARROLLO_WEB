# Guía de construcción — 13. Tablero Kanban

**Tecnología:** JavaScript vanilla · **Nivel:** Avanzado

## Objetivos, conceptos y prerrequisitos

Organiza tareas por columnas, aplica prioridad y filtros, conserva una identidad única al mover, admite arrastrar y soltar o botones con teclado, y recupera datos persistidos sin destruir copias incompatibles. Repasa [arrays](../../../Fundamentos/05.%20Arrays/index.html), [funciones](../../../Fundamentos/08.%20Funciones/index.html), [DOM](../../../Fundamentos/13.%20Dom/index.html), [eventos](../../../Intermedio/06.%20Eventos/index.html), [JSON](../../../Intermedio/13.%20Datos%20Estructurados%20%28JSON%29/index.html), [Drag & Drop](../../../Avanzado/13.%20Drag%20%26%20Drop/index.html) y [Local Storage](../../../Avanzado/16.%20Local%20Storage/index.html).

## Archivos y entorno

- [index.html](../index.html): formulario, filtros, tres columnas, regiones de estado.
- [app.js](../app.js): modelo, recuperación, persistencia y adaptador DOM.
- [rubrica.json](../rubrica.json): criterios de evaluación.

Abre con el servidor de la academia. No requiere cuenta ni red. El almacenamiento local pertenece al origen de la página; no se sincroniza entre equipos.

## Modelo mental y ejemplo

Como tarjetas en un tablero físico: mover quita una tarjeta de una columna y añade la misma al destino; no copia la identidad. Filtrar es mirar las tarjetas que coinciden, no borrar las demás.

```javascript
const board={pendiente:[{id:'1',texto:'Estudiar'}],progreso:[]};
const [task]=board.pendiente.splice(0,1);
board.progreso.push(task);
console.log(board.pendiente.length,board.progreso.length,board.progreso[0].id); // 0 1 1
const visible=board.progreso.filter(t=>t.texto.includes('otra'));
console.log(visible.length,board.progreso.length); // 0 1
```

Flujo: entrada → validar → mutar estado → intentar persistir → render y foco. El ID es una cadena única; Date.now puede repetirse en el mismo milisegundo, por eso se añade sufijo al detectar colisión. Una tarea se encuentra en una única columna. La clave histórica kanban_estado se conserva. JSON válido no equivale a estructura válida: comprueba listas, filas, ID y texto. Si hay daño, recupera registros utilizables y protege el original; si falla la escritura, anuncia que los cambios son solo de sesión. No guarda al filtrar ni al renderizar.

## Laboratorio guiado

1. Crea una tarea alta y otra baja; ambas empiezan en Por hacer.
2. Filtra por prioridad y texto; comprueba contadores de visibles y vuelve a todas.
3. Arrastra una tarea a En progreso. Luego pulsa el botón de movimiento con teclado hasta Completado; verifica foco y texto de estado.
4. Recarga y confirma posición persistida; elimina una tarea y vuelve a recargar.
5. En una copia de prueba, coloca JSON incompatible mediante DevTools en la clave indicada. Anota el valor anterior para restaurarlo después. Recupera filas válidas sin sobrescribir la copia.
6. Verifica datos de arrastre inválidos, texto vacío y título literal con etiquetas.

| Caso | Resultado |
|---|---|
| Dos altas en mismo milisegundo | IDs diferentes |
| Filtro sin coincidencia | 0 visibles, datos conservados |
| ID duplicado entre columnas | Solo primera fila válida; original protegido |
| JSON null | Estado recuperable vacío, aviso |
| Arrastre externo sin forma | No cambia datos |
| Botón mover al extremo | Foco en control de la tarjeta movida |
| Eliminar última tarjeta | Foco en formulario, sin fila persistente |

## Modalidades V1.0

**Guiada:** implementa modelo, filtros, render, movimiento por botones, arrastre y persistencia; verifica cada caso.

**Semiguiada:** en carpeta temporal vacía prepara el proyecto con Git Bash. Escribe requisitos y pruebas antes del código.

```bash
mkdir -p "JAVASCRIPT/Proyectos/Tablero Kanban/documentacion"
cd "JAVASCRIPT/Proyectos/Tablero Kanban"
touch index.html app.js rubrica.json documentacion/01-guia-construccion.md
```

**Autónoma:** reconstruye el tablero con tres columnas y prueba deduplicación, IDs, entrada segura, foco, persistencia y filtros sin consultar código. El arrastre nunca es la única forma de mover.

## Ayuda graduada y solución separada

1. Conceptual: una tarjeta tiene una sola identidad.
2. Herramienta: findIndex, splice, push, filter y textContent.
3. Procedimiento: valida origen/destino contra lista cerrada y coloca foco tras render.
4. Solución razonada: consulta [app.js](../app.js) después de intentar; recoverBoard evita duplicados, moverTarea y eliminarTarea modifican solo si existe ID, renderizarTablero proyecta filtros, guardarEstado anuncia medio fallido sin borrar la copia.

## Evaluación y referencia rápida

Predice los resultados de filtro, arrastre malformado y doble alta; justifica la recuperación de datos y demuestra movimiento por teclado. Comprueba la rúbrica, consola, enlaces, y 320, 375, 390, 768, 1024, 1366 y 1920 px. No se acredita dominio solo por CI.

Referencias: [Drag and Drop](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API), [Storage](https://developer.mozilla.org/en-US/docs/Web/API/Storage), [textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent).
