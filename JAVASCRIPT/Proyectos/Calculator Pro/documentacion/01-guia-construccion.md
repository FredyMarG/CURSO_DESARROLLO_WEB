# Guía de construcción — 01. Calculator Pro

**Tecnología:** JavaScript · **Nivel:** Fundamentos · **Proyecto de integración de funciones**

## 1. Propósito, objetivos y prerrequisitos
Construye una calculadora de ejecución inmediata sin eval(), con suma, resta, multiplicación, división y resto, historial y memoria de sesión. La operación pendiente, la entrada y el resultado son estados separados.

- Prerrequisitos obligatorios: variables, tipos, operadores, condicionales, funciones (M01–M12; [Funciones](../../../Documentacion/apuntes/Fundamentos/FUNCIONES.md)) y [arreglos básicos (M09)](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md) para el historial.
- Objetivos: validar datos antes de operar; aplicar switch y funciones; modelar estado; predecir resultados y errores; comparar una evaluación inmediata con una expresión algebraica.
- La interfaz DOM, escucha de clic/teclado y exportación CommonJS son adaptadores preparados: **no se exige construirlos en Fundamentos**. La reconstrucción del DOM es una extensión después de DOM/eventos. Node.js solo es una alternativa auxiliar para ejecutar pruebas; la consola del navegador basta. La fábrica con cierre, la expresión regular y la copia con spread de la solución se muestran como recursos preparados; no son requisitos para acreditar M12. Puedes resolver con variables y arreglos, funciones declaradas y un estado explícito. La fábrica aislada es una ampliación de M59.

## 2. Arquitectura, sintaxis y decisiones
[logic.js](../logic.js) expone `operar(a, operador, b)` y `crearCalculadora()`. La primera separa validación y cálculo; la segunda conserva el estado de una sesión. [app.js](../app.js) envía acciones del usuario al modelo y pinta un snapshot sin modificar su aritmética. [index.html](../index.html) declara los botones, el resultado focable, la memoria, las regiones de feedback y el historial; la plantilla CSS/JS y la navegación son compartidas. [rubrica.json](../rubrica.json) conserva la evaluación ponderada. Los datos se mantienen durante la visita; no hay almacenamiento entre recargas.

```text
Números/operador -> acción -> estado (entrada, pendiente, memoria)
                                     |
                         operar(a, operador, b)
                             |               |
                           éxito            error
                             |               |
                    resultado/historial     mensaje
                             \---------------/
                                  snapshot -> pantalla
```

Analogía: la calculadora es una libreta en la que se escribe el primer número, se marca una operación, se escribe el segundo y se calcula. El historial es el registro de cuentas terminadas; memoria es otra casilla, no el historial. `2 + 3 * 4 =` produce 20 (ejecución inmediata), no 14 (precedencia matemática). No uses eval(): una cadena de cálculo no debe ejecutarse como JS.

### Contrato
- `operar` acepta números o cadenas decimales finitas; rechaza booleanos, null, cadenas vacías, operadores desconocidos y el resultado no finito. `%` devuelve el resto, no un porcentaje. Se conserva el redondeo visual a ocho decimales; Number no es aritmética decimal exacta.
- `crearCalculadora().action(nombre, valor?)` aplica digit/operator/equal/clear/sign/memoryAdd/memoryRecall/memoryClear. `snapshot()` devuelve datos de consulta y copia del historial, no un DOM. Una operación no se registra si falta el segundo operando o si falla. Cambiar el operador antes del segundo operando conserva el primero.
- C elimina el cálculo pendiente; MC elimina memoria, MR la recupera, M+ suma el valor mostrado a memoria. Recargar comienza una sesión nueva.
- La pantalla se enfoca con Tab; Enter sobre un botón activa ese botón de forma nativa. Los atajos actúan dentro de la calculadora, no afectan enlaces externos de la academia.

## 3. Modalidad guiada
Desde una copia de aprendizaje, en Git Bash (no sobreescribas la solución original):

```bash
mkdir -p "JAVASCRIPT/Proyectos/Calculator Pro/documentacion"
cd "JAVASCRIPT/Proyectos/Calculator Pro"
touch index.html logic.js app.js rubrica.json documentacion/01-guia-construccion.md
```

Conserva los recursos relativos de la academia. Puedes abrir la demostración publicada o la copia local por file://; no requiere servidor ni conexión para el cálculo.

1. Escribe una función que reciba tres parámetros. Decide cómo convertir explícitamente una cadena numérica; para el núcleo de Fundamentos prueba primero valores Number. La validación de cadenas está preparada: la expresión regular permite signo, cifras, un punto decimal y exponente, no otros formatos. No uses `Number` sin descartar vacío, tipo no permitido y valores no finitos. Comprueba `Number.isFinite`.
2. Selecciona con switch uno de cinco operadores. Para / y % con segundo operando cero, lanza un Error. Tras el cálculo comprueba si el resultado es finito y aplica el redondeo de interfaz. Compara 0.1 + 0.2 sin y con redondeo.
3. Crea variables de estado (entrada textual inicial 0, operando izquierdo null y operador nulo), además de funciones que las actualicen. Si todavía no has estudiado cierres, usa variables de sesión explícitas; la fábrica preparada las mantiene separadas para cada instancia. Al escoger operación, conserva el primer valor, espera el segundo y evita que reemplazar un operador borre el dato anterior. Después de =, una nueva cifra inicia un cálculo nuevo; una nueva operación reutiliza el resultado. Al encadenar, aplica la operación anterior antes de guardar la siguiente.
4. Controla punto decimal único y cambio de signo. Guarda solo operaciones resueltas en el historial. Añade memoria numérica con M+, MR y MC. No confundas C con MC.
5. Para practicar Fundamentos, llama las funciones desde consola de una página con `logic.js` cargado. Puedes utilizar la interfaz preparada después de contrastar resultados. Como extensión DOM (M18/M19), conecta botones con action y pinta snapshot mediante textContent, sin eval ni estilos propios.
6. Comprueba errores y recupera un cálculo nuevo. Con la pantalla enfocada, introduce teclas y operadores (Enter o =); verifica que Tab sigue navegando, Enter en botones no dispara otra operación y Escape limpia cálculo. Comprueba reflujo en 320, 375, 390, 768, 1024, 1366 y 1920 px.

### Ejemplos reproducibles (consola del navegador de la demostración)
```javascript
const { operar, crearCalculadora } = CalcProLogic;
console.log(operar(7, "+", 2)); // 9
console.log(operar("5.5", "%", 2)); // 1.5
console.log(operar(0.1, "+", 0.2)); // 0.3 con el redondeo elegido
try { operar(1, "/", 0); } catch (error) { console.log(error.message); }
const calc = crearCalculadora();
calc.action("digit", "2");
calc.action("operator", "+");
calc.action("digit", "3");
calc.action("operator", "*");
calc.action("digit", "4");
console.log(calc.action("equal").current); // "20"
```

Varía operandos y operador, compara / con % y revisa los mensajes de error. No exijas introducir expresiones algebraicas completas.

| Caso | Resultado esperado |
| --- | --- |
| 2 + 3 = | 5 y una entrada de historial |
| 2 + - 3 = | -1 (cambio de operador antes del segundo) |
| 2 + = | Mensaje de segundo operando, sin historial nuevo |
| 1 / 0 = | Error, sin cálculo falso; el siguiente número permite recuperar |
| 1.2.3 | "1.23": se ignora segundo punto |
| 0.1 + 0.2 | 0.3 con aproximación elegida |
| Number.MAX_VALUE * 2 | Error de resultado fuera de rango |
| "" / null / true como operando | Entrada inválida en la API |
| M+ de 5, C, MR, MC | MR muestra 5, MC borra memoria sin borrar historial |
| Después de resultado (también tras cambiar su signo), introducir una cifra | Comienza nueva entrada sin anexarla al resultado |

## 4. Modalidad semiguiada y pistas
Reconstruye el modelo primero. La interfaz suministrada sirve para probar, pero no es requisito escribir DOM antes de M18/M19.

- Conceptual: separa estado de entrada, operador pendiente, resultado y memoria.
- Herramienta: Number.isFinite, switch, toFixed, arreglo de historial y funciones que devuelven estado.
- Procedimiento: valida ambos operandos, calcula solo si está completo, confirma historial y reinicia el estado pendiente; en error, no confirmes.
- Solución razonada: [logic.js](../logic.js) contiene función pura y fábrica; [app.js](../app.js) es adaptador independiente. Una alternativa válida utiliza un objeto de estado y funciones que devuelven uno nuevo sin cierre léxico. Justifica el redondeo y no ejecutes texto arbitrario.

## 5. Modalidad autónoma y rúbrica
Un usuario debe calcular cantidades y revisar resultados sin confundir resto con porcentaje. Implementa y prueba cinco operaciones, reemplazo de operador, encadenamiento, negativos, punto decimal y memoria. Añade dos casos límite inéditos y justifica el resultado. La rúbrica distingue lógica (35), interacción/separación del adaptador (25), errores (20) y legibilidad, evidencia reproducible y reflujo (20). En Fundamentos se evalúa el modelo; después de M18/M19, la reconstrucción de la interfaz es ampliación. Registra entradas, salidas y qué alternativa explorarías. No se acredita dominio solo por usar la calculadora publicada.

## 6. Resumen, referencia y lecturas opcionales
`Number.isFinite(n)`: comprueba valor numérico finito; `Number(texto)`: convierte explícitamente; `switch(op)`: selecciona caso; `toFixed(8)`: redondea a texto decimal; `Error`: comunica un caso inválido; `action`: cambia estado; `snapshot`: permite consultar. Una calculadora de ejecución inmediata no interpreta precedencia. Evita eval, entradas no finitas y asumir que Number representa todos los decimales exactamente.

Referencias: [MDN Number.isFinite](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite), [MDN operadores aritméticos](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators), [MDN Number.toFixed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed). Consulta en línea opcional; lo esencial está en este documento y en los archivos locales.
