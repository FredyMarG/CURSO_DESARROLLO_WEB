# Guía de construcción — 04. Inventory Manager

**Tecnología:** JavaScript · **Nivel:** Intermedio · **Integración:** listas, objetos y eventos

## 1. Objetivos y prerrequisitos

Administra productos con SKU, nombre, precio y stock; registra entradas/salidas de una unidad desde la interfaz y calcula el valor total. Practica identidad normalizada, validación de reglas, actualización sin mutar, resultados y recuperación. Prerrequisitos: [funciones M12](../../../Documentacion/apuntes/Fundamentos/FUNCIONES.md), [arreglos M09](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md), [DOM M18](../../../Documentacion/apuntes/Fundamentos/DOM.md), [eventos M19](../../../Documentacion/apuntes/Intermedio/EVENTOS.md) y [datos estructurados M35](../../../Documentacion/apuntes/Intermedio/DATOS%20ESTRUCTURADOS%20%28JSON%29.md) (objetos/colecciones); la API de actualización inmutable puede reconstruirse con bucles y copias básicas. La solución usa spread y map para mostrar una implementación, sin exigir la ampliación M58 de copias anidadas. No requiere base de datos, HTTP, persistencia, framework ni Node.js.

## 2. Modelo y archivos

- [logic.js](../logic.js): `crearProducto(lista, datos)` normaliza y valida; `ajustarStock(lista, sku, delta)` verifica existencia, rango y devuelve una lista nueva; `valorTotalInventario(lista)` calcula una aproximación monetaria.
- [app.js](../app.js): convierte los campos numéricos mediante valueAsNumber (ausencia es NaN, no 0), confirma únicamente cambios válidos, renderiza texto y restaura foco por SKU y acción. [index.html](../index.html) contiene el formulario, lista, estado, errores y pruebas integradas; [rubrica.json](../rubrica.json) mantiene los criterios.
- El estado se reinicia al recargar; pruebas integradas de ejemplo no alteran el inventario.

```text
alta -> SKU normalizado + precio/stock válidos + no duplicado
                                 |
ajuste -> encontrar SKU -> stock + delta -> validar rango
                                 |
                         valorar inventario
                                 |
                     nueva lista o error sin cambio
```

Analogía: cada SKU es una etiqueta única de almacén; normalizar espacios exteriores y mayúsculas impide que " a " y "A" se traten como productos distintos. Stock representa unidades enteras seguras (0 a Number.MAX_SAFE_INTEGER), delta es un entero seguro no cero. Precio no negativo y finito; el valor total no puede ser infinito. `Number` aproxima decimales; toFixed(2) es una decisión de presentación, no un sistema contable exacto ni una base transaccional.

## 3. Modalidad guiada

En Git Bash dentro de una copia separada:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Inventory Manager/documentacion"
cd "JAVASCRIPT/Proyectos/Inventory Manager"
touch index.html logic.js app.js rubrica.json documentacion/01-guia-construccion.md
```

1. Modela una lista de objetos con sku, nombre, precio, stock. Normaliza el SKU, valida nombre no vacío, comprueba existencia con un bucle/some.
2. Comprueba que Number.isFinite(precio) y precio >= 0, que Number.isSafeInteger(stock) y stock >= 0. Un campo vacío no equivale a precio cero.
3. Registra un objeto nuevo solo si pasa todas las reglas, incluyendo valor total finito. No mutar el arreglo de origen facilita comprobar que los errores no alteran estado.
4. Ajusta stock: encuentra la fila; calcula siguiente stock; si sale de rango, rechaza. Si es válido, crea copia de esa fila; mantiene otras filas. Delta de 0, fraccionario o SKU inexistente debe fallar.
5. Calcula valor como suma de precio por unidades. Compara valores previstos antes de consultar el resultado. La interfaz usa toFixed(2) para mostrar dos decimales.
6. Conecta submit y botones mediante eventos. El texto, incluyendo datos de usuario, se presenta con nodos y textContent. La interfaz confirma alta, muestra stock bajo, actualiza valoración, conserva los campos si falla y conserva el foco de la acción de ajuste cuando se reconstruye la fila. Ejecuta prueba de ejemplo y comprueba que no cambia datos reales de la sesión.

### Ejemplo ejecutable desde la consola de la demostración

```javascript
const {crearProducto,ajustarStock,valorTotalInventario} = InventoryLogic;
const inicial = [];
const productos = crearProducto(inicial,{sku:" a ",nombre:"Producto",precio:12.5,stock:2});
const salida = ajustarStock(productos,"A",-1);
console.log(productos[0].sku, productos[0].stock, salida[0].stock, inicial.length); // A 2 1 0
console.log(valorTotalInventario(salida)); // 12.5
try { ajustarStock(salida,"A",-2); } catch (error) { console.log(error.message); }
try { crearProducto(productos,{sku:"a",nombre:"Otro",precio:5,stock:1}); } catch (error) { console.log(error.message); }
```

| Caso | Resultado esperado |
| --- | --- |
| " a " y después "A" | Primera alta A; segunda rechazada |
| Precio/stock cero explícito | Permitido |
| Campo numérico vacío | Rechazado, no convierte a cero |
| Stock fraccionario o > MAX_SAFE_INTEGER | Error |
| Stock 0, salida -1 | Error; lista y total intactos |
| SKU inexistente o delta 0 | Error |
| Precio muy grande y multiplicación infinita | Error; no muestra Infinity como valoración |
| Nombre `<b>literal</b>` | Texto, no etiqueta |
| Ajustar una fila | Actualiza total, preserva foco |
| Recargar | Inventario de ejemplo inicial |

## 4. Modalidad semiguiada y ayudas

Reconstruye primero la lógica a partir de tabla y contratos:
1. Conceptual: identidad única normalizada, unidades enteras y operación completa antes de confirmar.
2. Herramienta: trim, toUpperCase, some, map, Number.isSafeInteger, Number.isFinite, toFixed y textContent.
3. Procedimiento: validar entradas, buscar SKU, calcular nuevo stock, evaluar valoración, retornar nueva lista; ante error no asignar.
4. Solución razonada: [modelo](../logic.js) y [adaptador](../app.js). Una alternativa válida construye una nueva lista con for y copia cada fila necesaria; comparar coste y claridad. La exactitud financiera requeriría unidades monetarias enteras, redondeo definido y otros límites, como ampliación opcional.

## 5. Modalidad autónoma y rúbrica

Simula una tienda de ejemplo con tres SKUs, movimientos válidos y errores. Entrega predicción y resultados de cada movimiento, demuestra que una entrada inválida no cambia stock/total, que el foco se restaura y que la valoración concuerda. Evalúa reglas 35; DOM/estado 25; errores 20; código/legibilidad/pruebas y reflujo 20. Verifica teclado, consola, recursos locales y los siete anchos 320, 375, 390, 768, 1024, 1366 y 1920. Persistencia real y transacciones no son parte de esta práctica.

## 6. Resumen y referencias

Normalizar no crea identidad global; el SKU es único dentro de la lista. `map` puede construir una lista nueva, `Number.isSafeInteger` comprueba que la unidad entera es representable inequívocamente, `valueAsNumber` devuelve NaN para entradas numéricas inválidas/ausentes. Evitar estados parciales y preservar reglas en el modelo. Referencias opcionales: [MDN Number.isSafeInteger](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger), [MDN map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [valueAsNumber](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/valueAsNumber). La práctica funciona con file:// usando recursos locales.
