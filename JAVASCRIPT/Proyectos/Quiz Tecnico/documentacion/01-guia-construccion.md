# Guía de construcción — 07. Quiz Técnico

**Tecnología:** JavaScript · **Nivel:** Intermedio

## Objetivos y prerrequisitos

Construye un cuestionario con banco de 15 preguntas explicadas, examen de 15 segundos por pregunta, estudio sin límite y refuerzo de errores anteriores. Registra aciertos, racha, puntos y Top 5 local, distingue recuperación de datos y persistencia real.

Prerrequisitos: [arreglos M09](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md), [funciones M12](../../../Documentacion/apuntes/Fundamentos/FUNCIONES.md), [DOM M18](../../../Documentacion/apuntes/Fundamentos/DOM.md), [eventos M19](../../../Documentacion/apuntes/Intermedio/EVENTOS.md). La parte de temporización, JSON y persistencia es un adaptador suministrado para reconstruir después de [temporizadores M31](../../../Documentacion/apuntes/Intermedio/TEMPORIZADORES.md), [JSON M35](../../../Documentacion/apuntes/Intermedio/DATOS%20ESTRUCTURADOS%20%28JSON%29.md) y [LocalStorage M49](../../../Documentacion/apuntes/Avanzado/LOCALSTORAGE.md), no un requisito inicial. Las preguntas de HTML/CSS/JS avanzado son repaso y exploración complementaria, no prerrequisito ni certificación.

## Modelo y archivos

- [logic.js](../logic.js): puntuación, pool de preguntas, racha, registro de errores, ranking y recuperación.
- [app.js](../app.js): banco, DOM, temporizador, modos y almacenamiento; claves históricas `curso_quiz_tecnico_top5_v1` y `curso_quiz_tecnico_missed_v1`.
- [index.html](../index.html): interfaz del cuestionario, feedback, explicación, ranking; [rubrica.json](../rubrica.json).

Cada respuesta correcta aporta diez puntos, más cinco desde la tercera respuesta consecutiva correcta. Un error o vencimiento reinicia la racha sin restar puntos. Se informa proporción de aciertos por separado del puntaje: los bonos no significan que se acertaron más preguntas. El ranking histórico ordena por puntos absolutos, no compara proporcionalmente temas con distinta cantidad; los registros nuevos incluyen tema y número de preguntas. En refuerzo se seleccionan IDs pendientes del tema; si ninguno queda, se informa que se ofrece práctica general. Solo examen completo permite guardar puntaje, una vez por intento. Piensa en los modos como rutas diferentes del mismo banco; intento → respuesta válida/agotada → explicación → siguiente o resultados. Reiniciar desecha solo el intento, no los datos históricos.

## Modalidad guiada

En Git Bash dentro de una copia separada:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Quiz Tecnico/documentacion"
cd "JAVASCRIPT/Proyectos/Quiz Tecnico"
touch index.html logic.js app.js rubrica.json documentacion/01-guia-construccion.md
```

1. Representa cada pregunta con ID estable, tema, enunciado, opciones, posición correcta y explicación. Filtra por tema y modo sin cambiar el banco.
2. Modela el estado del intento: puntos, aciertos, respondidas y racha. Implementa una transición pura; bloquea respuestas repetidas en la capa de eventos. El valor -1 representa vencimiento.
3. Muestra opciones mediante textContent, desactívalas al contestar, anuncia explicación y devuelve foco al siguiente control solo cuando se desactiva la opción enfocada; si vence el tiempo mientras se usa otro control, no robes ese foco. El resultado usa aciertos/total, no puntos con bonos.
4. En examen, fija una fecha límite monotónica con performance.now. El intervalo solo refresca el tiempo mostrado; si una respuesta llega después del plazo, vence aunque el callback se retrase. Cancela e invalida temporizadores al cambiar de pregunta/modo/tema. Estudio y refuerzo no cuentan segundos.
5. Identifica preguntas pendientes sin duplicarlas, quita las acertadas. Valida ranking y pendientes recuperados antes de recorrerlos, conserva registros válidos y no sobrescribe un original dañado. Informa si los cambios solo duran la sesión.
6. Guarda Top 5 en un intento final de examen; usa nombres ficticios y no datos personales. Revisa el contexto de cada entrada, ya que los puntos de temas de distinta longitud no son comparables como porcentaje.

### Ejemplo literal en consola

```javascript
let estado=QuizLogic.empty();
for(const opcion of [1,1,1,0,-1]){
  estado=QuizLogic.evaluate(estado,opcion,1,4).state;
}
console.log(JSON.stringify(estado)); // {"score":35,"streak":0,"correct":3,"answered":5}
const r=QuizLogic.recover('["a","a","x"]',"missed",["a"]);
console.log(r.value.join(","),r.rejected); // a 2
console.log(QuizLogic.recover("null","rank").error); // true
```

| Caso | Resultado |
| --- | --- |
| Tres aciertos consecutivos | 35 puntos, 3 aciertos |
| Fallo / vencimiento | Racha 0, no otorga puntos |
| Doble clic | Una transición como máximo |
| Cambio de modo antes del vencimiento | Temporizador anterior no modifica el intento nuevo |
| Refuerzo sin pendientes | Mensaje de práctica general |
| JSON null, objeto o fila incorrecta | Recuperación válida parcial, original protegido |
| Ranking | Cinco mejores por puntos, una escritura por intento |
| Nombre con HTML | Texto literal |

## Modalidad semiguiada

1. **Concepto:** estado de intento no equivale al banco; puntuación no equivale a porcentaje de aciertos.
2. **Herramienta:** filter, map, sort sobre copia, setInterval + clearInterval, performance.now, JSON y textContent.
3. **Procedimiento:** cargar datos validados > seleccionar preguntas > resolver transición una vez > actualizar UI > guardar acción explícita.
4. **Solución razonada:** [modelo](../logic.js) y [adaptador preparado](../app.js). Puedes sustituir filter por bucles; el reloj y persistencia suministrados son independientes del modelo.

## Modalidad autónoma

Reconstruye los tres modos, con respuestas correctas/incorrectas, timeout, cambio de modo, ranking y recuperación. Adjunta predicciones y resultados observados; demuestra no duplicar puntaje ni modificar datos dañados. Modelo y transiciones 35, interfaz/estado/foco 25, errores y recuperación/temporizador 20, guía/código/pruebas y siete anchos (320, 375, 390, 768, 1024, 1366, 1920) 20. Verifica teclado y consola. No se acredita dominio por completar el quiz.

## Resumen y fuentes

[setInterval](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval), [performance.now](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now), [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse), [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). Preservar las claves y distinguir memoria de persistencia permite una demostración local aun con almacenamiento restringido.
