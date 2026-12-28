# Guía de construcción — 08. Algorithm Visualizer

**Tecnología:** JavaScript · **Nivel:** Intermedio

## Objetivo y prerrequisitos

Visualiza las comparaciones e intercambios de Bubble, Selection, Insertion y Quick Sort, más búsqueda lineal y binaria. Contrasta el resultado numérico sin depender de barras o colores, y cancela una ejecución en curso sin alterar el conjunto restaurado.

Prerrequisitos: [arreglos M09](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md), [bucles for M11](../../../Documentacion/apuntes/Fundamentos/FOR.md), [funciones M12](../../../Documentacion/apuntes/Fundamentos/FUNCIONES.md), [DOM M18](../../../Documentacion/apuntes/Fundamentos/DOM.md), [eventos M19](../../../Documentacion/apuntes/Intermedio/EVENTOS.md). Primero reconstruye el algoritmo sin temporizadores; el adaptador suministra Promise/espera asíncrona y las instantáneas. El adaptador es suministrado: profundiza luego con [temporizadores M31](../../../Documentacion/apuntes/Intermedio/TEMPORIZADORES.md), [promesas M33](../../../Documentacion/apuntes/Intermedio/PROMESAS.md) y [async/await M34](../../../Documentacion/apuntes/Intermedio/ASYNC%20Y%20AWAIT.md), sin convertirlos en prerrequisitos implícitos.

## Archivos y decisiones

- [logic.js](../logic.js) calcula sobre una copia de los valores finitos, registra instantáneas independientes, cuenta comparaciones e intercambios reales entre posiciones distintas.
- [app.js](../app.js) muestra estas instantáneas a la velocidad elegida, con un identificador de ejecución. Al reiniciar, generar otro conjunto o cambiar algoritmo, invalida la ejecución anterior. Comprueba identidad antes **y después** de cada espera.
- [index.html](../index.html) controles, barras, valores textuales y resultado; [rubrica.json](../rubrica.json) criterios.

| Algoritmo | Principio | Complejidad temporal típica |
| --- | --- | --- |
| Bubble Sort | Intercambia vecinos desordenados | O(n²); esta variante recorre todas las pasadas |
| Selection Sort | Coloca el mínimo del tramo pendiente | O(n²) |
| Insertion Sort | Inserta en un prefijo ordenado | O(n²) peor caso, O(n) si ya está ordenado |
| Quick Sort | Particiona por pivote y recurre | O(n log n) promedio, O(n²) peor caso |
| Lineal | Recorre hasta una coincidencia | O(n) peor caso |
| Binaria | Descarta mitad de un intervalo ordenado | O(log n) peor caso de búsqueda |

Por ejemplo, Bubble sobre [3,1,2] compara 3 con 1 e intercambia para obtener [1,3,2]; compara 3 con 2 e intercambia [1,2,3]; en la última pasada comprueba 1 con 2 sin intercambiar. En Quick, el pivote define dos tramos estrictamente menores en longitud: si quedan cero o un elemento, se retorna; si no, se divide y llama a la misma función sobre cada tramo. Para estudiar, puede probarse con índices dibujados en papel antes de escribir recursión.

La complejidad teórica se refiere al algoritmo puro en su forma habitual. Esta visualización guarda copias por paso, así que usa memoria adicional. Quick Sort usa pila recursiva; no todos los ordenamientos por intercambio son estables. La búsqueda binaria requiere orden: si la muestra llega desordenada, se ordena explícitamente antes, con costo adicional, y el índice del resultado pertenece a la copia ordenada. Entre duplicados, la binaria devuelve una coincidencia, no necesariamente la primera.

## Modalidad guiada

En Git Bash, dentro de una copia separada:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Algorithm Visualizer/documentacion"
cd "JAVASCRIPT/Proyectos/Algorithm Visualizer"
touch index.html logic.js app.js rubrica.json documentacion/01-guia-construccion.md
```

1. Con un arreglo pequeño, copia los valores antes de ordenarlos. Implementa Bubble comparando vecinos; anota una comparación por cada par evaluado y un intercambio por cada operación entre dos índices distintos (aunque sus valores sean iguales).
2. Repite con Selection (mínimo restante), Insertion (prefijo) y Quick (pivote, tramos decrecientes). Para cada paso guarda una copia del arreglo, no una referencia mutable a la misma lista.
3. Implementa búsqueda lineal. Para binaria, valida orden y compara objetivo con el índice central; actualiza límites inclusivos. No uses `Number("")` para interpretar una entrada ausente.
4. Presenta cada instantánea con texto, índices y estados además de barras. Separa velocidad y algoritmo; el cálculo no debe depender del ritmo de pantalla.
5. Al ejecutar, asigna un identificador nuevo. Tras cada espera verifica que sigue vigente antes de renderizar o confirmar. Reinicia durante una comparación y comprueba que el estado inicial no vuelve a cambiar. Conserva opción aleatoria y cambio de algoritmo.

### Ejemplo reproducible en consola

```javascript
const data=[3,1,2,1];
const r=AlgorithmLogic.trace(data,"bubble");
console.log(data.join(","),r.values.join(",")); // 3,1,2,1 1,1,2,3
const linear=AlgorithmLogic.trace([8,2,5],"linear",5);
const binary=AlgorithmLogic.trace([8,2,5],"binary",5);
console.log(linear.found,binary.found,binary.prepared); // 2 1 true
try { AlgorithmLogic.targetValue(""); } catch(error) { console.log(error.message); } // Escribe un valor de búsqueda.
```

| Caso | Resultado |
| --- | --- |
| [], [1], [3,1,2,1] | Orden correcto, arreglo original intacto |
| Valores repetidos | Se conservan todas las ocurrencias |
| Objetivo ausente | Índice -1 |
| Objetivo vacío/no finito | Error, no se inicia búsqueda |
| Binaria sobre muestra no ordenada | Copia ordenada y preparación explícita |
| Reiniciar/aleatorio/cambiar durante una espera | Vista nueva permanece, no hay entrega tardía |
| Texto visible y foco | No se depende del color |

## Modalidad semiguiada

1. **Concepto:** invariante del prefijo/sufijo y límites de búsqueda; una instantánea no es una referencia al estado vivo.
2. **Herramienta:** bucles, función que copia el arreglo, comparaciones estrictas, identificador de ejecución y comprobación de vigencia.
3. **Procedimiento:** validar > copiar > calcular pasos > reproducir > comprobar vigencia tras espera > entregar resultado.
4. **Solución razonada:** [modelo](../logic.js), [adaptador suministrado](../app.js). También puedes usar un generador para emitir pasos o paso manual sin temporizador; conserva reglas y predicciones.

## Modalidad autónoma

Reconstruye los seis algoritmos; demuestra orden, duplicados, búsqueda presente/ausente, preparación binaria y cancelación en mitad de una comparación. Usa conjuntos pequeños y ficticios. Contrasta resultados esperados, código comentado, teclado, foco, consola y siete anchos (320, 375, 390, 768, 1024, 1366, 1920). Modelo/algoritmos 35, interfaz/estado 25, validación/cancelación 20, guía/código/pruebas/reflujo 20. No requiere red ni almacenamiento.

## Fuentes y resumen

[Array.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort), [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise), [setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout). El dato original, la copia de cálculo y las instantáneas de presentación son distintos; reproducir un paso tardío no autoriza modificar una ejecución nueva.
