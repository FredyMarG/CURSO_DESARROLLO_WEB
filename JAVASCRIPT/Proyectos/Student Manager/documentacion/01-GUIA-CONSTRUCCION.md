# Guía de construcción — 03. Student Manager

**Tecnología:** JavaScript · **Nivel:** Intermedio · **Integración:** datos, funciones y eventos

## 1. Objetivo y conocimientos previos

Construye una lista de estudiantes (nombre, materia y notas de 0 a 10) con cálculo de promedio, clasificación, validación, búsqueda y comprobaciones de comportamiento. Se trabaja con datos de ejemplo en memoria, no con expedientes académicos reales ni con una base de datos.

Prerrequisitos: [arreglos M09](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md), [funciones M12](../../../Documentacion/apuntes/Fundamentos/FUNCIONES.md), [DOM M18](../../../Documentacion/apuntes/Fundamentos/DOM.md) y [eventos M19](../../../Documentacion/apuntes/Intermedio/EVENTOS.md). La función de análisis del texto suministrada usa una expresión regular: no es necesario dominar esa sintaxis para reconstruir el cálculo; puedes verificar cada carácter con un bucle. La exportación CommonJS permite pruebas auxiliares y no exige Node.js.

Resultados de aprendizaje: interpretar entradas sin coerción accidental, separar datos de interfaz, preservar arreglos, calcular y justificar fronteras de clasificación, explicar éxito/error y verificar casos normales y límite con evidencia.

## 2. Estructura y conceptos

- [logic.js](../logic.js): `parsearNotas(texto)` convierte cada parte decimal no vacía; `calcularPromedio(notas)` valida todos los valores y devuelve una aproximación a dos decimales; `clasificarEstudiante(promedio)` aplica los rangos; `agregarEstudiante(lista, datos)` devuelve una lista nueva y copia las notas.
- [app.js](../app.js): gestiona envío, errores, filtro, listado y comprobaciones del modelo; no duplica las reglas.
- [index.html](../index.html): formulario con etiquetas, búsqueda con nombre accesible, resultados, mensajes y pruebas integradas; conserva la plantilla y navegación. [rubrica.json](../rubrica.json): cuatro criterios ponderados.

```text
formulario -> texto separado por comas -> validar cada nota
                |                          |
                | inválido                 | válido
                v                          v
         error sin alta             promedio -> clasificación
                                            |
                                    nueva lista -> render
```

Analogía: cada registro es una ficha con su nota media. Una coma vacía no es una nota de cero. Cero sí es una nota válida cuando fue escrito. Usa punto como separador decimal (8.5), coma como separador de notas (8,9). El modelo conserva por compatibilidad `calcularPromedio([]) === 0` para un arreglo vacío aislado, pero **no guarda un estudiante sin notas**. El promedio mostrado se aproxima a dos decimales y ese mismo valor se clasifica: >= 9 Sobresaliente, >= 7 Aprobado, < 7 Requiere refuerzo. Las fronteras son reglas del simulador, no una política de una institución.

## 3. Modalidad guiada

En Git Bash, dentro de una copia separada con los recursos relativos de la academia:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Student Manager/documentacion"
cd "JAVASCRIPT/Proyectos/Student Manager"
touch index.html logic.js app.js rubrica.json documentacion/01-GUIA-CONSTRUCCION.md
```

1. Prueba la entrada "8, 9.5, 7". Divide por comas, elimina espacios, rechaza segmentos vacíos y texto no decimal antes de convertir. Confirma que `Number("")` sería 0; esa conversión no debe ocurrir aquí.
2. Recorre el arreglo, valida tipo/número finito/rango por cada nota y acumula suma. Divide por longitud salvo el caso vacío y aproxima con toFixed(2). Predice 8,9,10 -> 9.
3. Clasifica empezando por la frontera más alta. Verifica 6.99, 7, 8.99, 9, 10 y entradas inválidas. Un error no debe crear una ficha.
4. Normaliza nombre y materia (texto no vacío); evita alta sin notas. Crea un identificador único dentro de la sesión y devuelve un arreglo nuevo con copia de las notas. No mutar el arreglo de origen permite comparar antes/después. El identificador no es global ni persistente.
5. Usa el evento submit para ejecutar estas funciones y actualizar el listado con textContent/createElement. Conserva la entrada ante un fallo, enfoca el campo a corregir y anuncia el alta exitosa. Al registrar con filtro activo, limpiar filtro deja visible el nuevo registro. Al buscar, no elimines fichas.
6. Ejecuta las pruebas integradas, que usan ejemplos independientes, no datos reales. Luego prueba manualmente los casos relacionados con formulario, teclado, contenido literal, filtro, reflujo y estado de sesión.

### Ejemplo reproducible en consola de la demostración

```javascript
const {parsearNotas,calcularPromedio,agregarEstudiante} = StudentLogic;
console.log(calcularPromedio(parsearNotas("8,9,10"))); // 9
console.log(calcularPromedio([])); // 0 (solo función aislada)
const notas = parsearNotas("7, 8");
const base = [];
const lista = agregarEstudiante(base,{nombre:"Ada",materia:"JavaScript",notas});
notas[0] = 0;
console.log(lista[0].promedio, lista[0].estado, lista[0].notas[0], base.length); // 7.5 Aprobado 7 0
try { parsearNotas("8,,9"); } catch (error) { console.log(error.message); }
```

| Caso | Resultado esperado |
| --- | --- |
| 0, 10 | Media 5; se admite cero explícito |
| 8,,9 o 8, | Error, no completa una nota vacía |
| 0xA, texto, -1, 11 | Error de formato o rango |
| [] en calcularPromedio | 0; alta con [] se rechaza |
| 7 y 9 | Aprobado y Sobresaliente, respectivamente |
| Cambiar arreglo original de notas | El registro no cambia |
| Nombre literal con etiquetas HTML | Aparece como texto |
| Buscar y agregar otra ficha | Nueva ficha visible, foco vuelve al nombre |
| Recargar la página | Vuelve al ejemplo inicial |

## 4. Modalidad semiguiada y ayudas

Parte de un archivo vacío, conserva requisitos y pruebas de la sección anterior. Usa ayudas secuenciales:
1. Conceptual: distinguir texto ausente de número 0 y datos originales de la ficha confirmada.
2. Herramienta: split, trim, Number, Number.isFinite, for...of, toFixed, filter, textContent.
3. Procedimiento: validar antes de sumar, decidir clasificación en orden descendente, confirmar solo tras crear el registro y renderizar.
4. Solución razonada: consulta [modelo](../logic.js) y [adaptador](../app.js). Una alternativa válida utiliza un bucle para convertir caracteres o reduce para la suma; demuestra los mismos casos límite sin aceptar coerción vacía. Las pruebas integradas no sustituyen la revisión de la interfaz.

## 5. Modalidad autónoma y rúbrica

Diseña un conjunto de fichas con tres materias, notas de frontera y entradas erróneas; reconstruye el flujo sin copiar la solución. Usa nombres ficticios y justifica el redondeo. Criterios: modelo y fronteras 35; DOM/consulta/foco 25; validación/errores 20; legibilidad, pruebas y responsive 20. Registra resultados previstos y observados, consola limpia, recursos locales, teclado y los anchos 320, 375, 390, 768, 1024, 1366 y 1920. Evidencia adicional voluntaria: cambiar política de clasificación o persistir después de estudiar almacenamiento (no requisito).

## 6. Resumen y fuentes

El modelo es reutilizable sin DOM; la vista representa, no valida por sí sola. Comprobar cada nota, separar error de éxito y no sustituir un dato ausente por cero. `Array.isArray` verifica la colección; `Number.isFinite` verifica número real finito; `filter` obtiene otra vista de los mismos registros; `textContent` evita interpretar HTML.

Referencias opcionales en línea: [MDN split](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split), [Number.isFinite](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite), [MDN evento submit](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event). El modelo y demostración se ejecutan offline desde sus archivos locales; no se requiere persistencia ni infraestructura adicional.

Otros proyectos de integración conservados: [Calculator Pro](../../Calculator%20Pro/index.html), [Object-Oriented RPG](../../Object-Oriented%20RPG/index.html), [Inventory Manager](../../Inventory%20Manager/index.html). Sus propias guías contienen sus reglas y soluciones.
