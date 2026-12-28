# Guía de construcción — 15. Spreadsheet Lite

**Tecnología:** JavaScript vanilla · **Nivel:** Avanzado

## Objetivos y prerrequisitos

Implementa una hoja de cálculo de 4 columnas y 5 filas. Distingue texto original, valor calculado, dependencias, ciclos y errores. Construye un parser de gramática limitada sin ejecutar código del usuario. Conserva las celdas durante la sesión y gestiona almacenamiento local sin perder el foco.

Repasa [funciones](../../../Fundamentos/08.%20Funciones/index.html), [arrays](../../../Fundamentos/05.%20Arrays/index.html), [DOM](../../../Fundamentos/13.%20Dom/index.html), [eventos](../../../Intermedio/06.%20Eventos/index.html), [JSON](../../../Intermedio/13.%20Datos%20Estructurados%20%28JSON%29/index.html), [expresiones regulares](../../../Intermedio/14.%20Expresiones%20Regulares/index.html), [Local Storage](../../../Avanzado/16.%20Local%20Storage/index.html). La recursión y las expresiones regulares se utilizan como herramientas para recorrer referencias y reconocer patrones; empieza con el ejemplo de esta guía antes de escribir el motor.

## Archivos y ejecución

- [index.html](../index.html): tabla con encabezados, estados y editores.
- [app.js](../app.js): construye la tabla una vez, gestiona foco, confirma edición y conserva datos originales.
- [logic.js](../../Data%20Analytics%20Studio/logic.js): motor puro compartido con Data Analytics Studio, separado de la vista.
- [rubrica.json](../rubrica.json): criterios objetivos.

Abre el proyecto desde el portal por HTTP local (no necesita red externa ni cuentas). Los cambios se conservan por origen bajo curso_spreadsheet_v1. No hay sincronización ni copia fuera de ese navegador; una copia incompatible no se sobrescribe automáticamente.

## Modelo mental: texto, expresión y resultado

El texto original de A4 es `=SUM(A1:A3)`, no el número 50. Al enfocar la celda, edita la fórmula; fuera de ella, observa el resultado. El motor lee referencias del mapa y vuelve a evaluarlas después de cambiar los datos. Piensa en un grafo: cada fórmula señala sus dependencias y no puede depender de sí misma, directa o indirectamente.

```javascript
const raw = { A1: "10", A2: "25", A3: "15", A4: "=SUM(A1:A3)" };
const references = ["A1", "A2", "A3"];
const result = references.reduce((sum, id) => sum + Number(raw[id]), 0);
console.log(raw.A4, result); // =SUM(A1:A3) 50
raw.A2 = "5";
console.log(references.reduce((sum, id) => sum + Number(raw[id]), 0)); // 30
```

Flujo: tecla/edición → mapa de datos originales → parser → evalúa dependencias → resultado o token de error → actualiza valores sin eliminar elementos. El mapa persistido conserva las fórmulas; se recupera antes de renderizar.

## Sintaxis, alcance y errores

| Entrada o caso | Resultado |
|---|---|
| `25`, `-0.5`, `1e2` | Número decimal finito |
| `Hola` | Texto literal |
| `=A1` | Resultado de la referencia |
| `=A1+B1`, `=A1*2`, `=4+-3` | Una sola operación aritmética; vacíos referenciados valen cero |
| `=SUM(A1:A3)`, `=SUM(A3:A1)` | Mismo rango rectangular, suma sus números |
| `=AVERAGE(A1:A3)`, `=MIN(A1:A3)`, `=MAX(A1:A3)` | Media, mínimo y máximo |
| `=COUNT(A1:A3)` | Cuenta resultados numéricos, excluye texto y vacíos |
| `=A1/0` | `#DIV/0!` |
| `=A1` dentro de A1 | `#CICLO!` |
| `=A1+E1` | `#REF!` |
| `=1+2*3`, `=alert(1)`, aritmética con texto o resultado infinito | `#ERROR!` |

Las cinco funciones aceptan exclusivamente rangos de estas 20 celdas. Las cuatro funciones numéricas omiten vacíos, rechazan etiquetas y devuelven cero para rango vacío de acuerdo con este modelo didáctico; COUNT omite también etiquetas. Los errores se propagan incluso en COUNT. Los resultados aritméticos y SUM/AVERAGE se redondean a dos decimales; los valores que desbordan Number generan error. No es Excel completo: no hay precedencia, funciones arbitrarias ni ejecución de JavaScript. Evita usar `eval()` o `new Function()`. Una cadena que coincide con un token de error se reserva como error al referenciarla.

## Laboratorio guiado

1. Abre la hoja: A4 muestra 50 y B1 muestra 100 en una copia nueva. Enfoca A4; debe mostrar la expresión.
2. Cambia A2 a 5, confirma con Enter; A4 pasa a 30 y B1 a 60. El foco debe permanecer en A2. Recorre A2/B2 con Tab y Shift+Tab.
3. En D1 escribe `=SUM(A3:A1)`; confirma. En D2 escribe `=D1/0`; debe mostrar error al salir. En D3 referencia D2 y comprueba propagación.
4. Introduce un ciclo entre C1/C2 y luego corrígelo. Introduce texto y comprueba COUNT; pega una etiqueta HTML y comprueba que no se ejecuta.
5. Prueba editar y pulsar Escape: al salir, la fórmula anterior permanece. Recarga: los datos originales y resultados permanecen. En perfil desechable, introduce JSON inválido o una fila extra en la clave de almacenamiento; verifica recuperación parcial, mensaje y copia original intacta. Si el navegador deniega almacenamiento, verifica que no se anuncia guardado real.
6. Recorre la región con teclado en 320, 375, 390, 768, 1024, 1366 y 1920 px: ningún borde de página desborda y los cuatro editores de cada fila quedan dentro del ancho visible. La región conserva desplazamiento local de respaldo si una ampliación del navegador lo exige.

## Modalidades de desarrollo (V1.0)

**Guiada:** reproduce mapa y tabla, parser, recorrido recursivo, edición y persistencia, contrastando la tabla de casos tras cada capa.

**Semiguiada:** desde una carpeta temporal vacía, usa Git Bash:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Spreadsheet Lite/documentacion"
cd "JAVASCRIPT/Proyectos/Spreadsheet Lite"
touch index.html app.js rubrica.json documentacion/01-GUIA-CONSTRUCCION.md
```

Construye primero cálculo puro, luego interfaz. Conserva las marcas de error y las fórmulas originales; consulta las pistas cuando te bloquees.

**Autónoma:** implementa una hoja independiente desde cero, con datos sintéticos, prueba ciclo, división por cero, referencias fuera de rango, desbordamiento numérico, cancelación, foco y persistencia tras recarga. No copies el motor: compara las soluciones después.

## Ayuda progresiva y solución separada

1. Concepto: separa el contenido fuente de su representación calculada.
2. Herramienta: Set de ancestros de la recursión, regex para gramática, Map para nodos DOM, eventos focus/blur/keydown, localStorage y JSON.
3. Procedimiento: valida coordenadas; evalúa dependencias en la ruta actual; calcula una única operación; restaura foco sin crear otra tabla; guarda solo cambios.
4. Solución razonada: consulta [evalCell en logic.js](../../Data%20Analytics%20Studio/logic.js) y [app.js](../app.js). El motor retorna tokens en vez de romper interfaz; el adaptador conserva elementos, fórmulas y copia original.

## Evaluación y referencia rápida

Explica por qué la recursión detecta ciclos pero permite repetir una referencia legítima; distingue resultado, fórmula, texto, vacío y error. Demuestra los casos de la rúbrica y justifica por qué no usar eval; mide foco y reflujo, y conserva evidencia de recarga. Aprobar pruebas técnicas no acredita dominio.

Referencias: [Number.isFinite](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite), [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set), [expresiones regulares](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions), [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).

## Contexto conservado de proyectos avanzados

- [Data Analytics Studio](../../Data%20Analytics%20Studio/index.html): parser CSV con comillas dobles, comillas escapadas, saltos internos y distinción de vacío y cero.
- [Offline Productivity PWA](../../Offline%20Productivity%20PWA/index.html): Service Worker con prefijo exclusivo curso-pwa- y alcance ./.
- [Notes Workspace](../../Notes%20Workspace/index.html): IndexedDB, respaldo local y texto seguro.
