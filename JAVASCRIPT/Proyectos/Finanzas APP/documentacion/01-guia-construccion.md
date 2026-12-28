# Guía de construcción — 05. Finanzas APP

**Tecnología:** JavaScript · **Nivel:** Intermedio

## 1. Objetivo y prerrequisitos

Construye un registro educativo de ingresos y gastos en unidades enteras con balance, historial, filtros, búsqueda, gráfico de distribución, exportación CSV y recuperación de datos. No es asesoría financiera ni un sistema contable; usa ejemplos ficticios y no datos sensibles.

Prerrequisitos: [arreglos M09](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md), [funciones M12](../../../Documentacion/apuntes/Fundamentos/FUNCIONES.md), [DOM M18](../../../Documentacion/apuntes/Fundamentos/DOM.md), [eventos M19](../../../Documentacion/apuntes/Intermedio/EVENTOS.md) y [JSON M35](../../../Documentacion/apuntes/Intermedio/DATOS%20ESTRUCTURADOS%20%28JSON%29.md). El adaptador suministra Canvas, Blob/URL y persistencia; no se exige reconstruir esas APIs para practicar los modelos de este nivel. [LocalStorage M49](../../../Documentacion/apuntes/Avanzado/LOCALSTORAGE.md) permite profundizar después.

## 2. Modelo

- [logic.js](../logic.js): analiza montos, valida fila y total, incorpora una fila sin mutar, recupera filas almacenadas.
- [app.js](../app.js): eventos, filtros, búsqueda, gráfico, formato, CSV, almacenamiento y restauración. Clave histórica `transacciones`; datos de práctica en el navegador, no cuenta bancaria.
- [index.html](../index.html) formulario, resumen, gráfico y leyenda textual; [rubrica.json](../rubrica.json) criterios específicos.

La unidad del ejercicio es entera: `50.000` equivale a 50000 (punto de miles). Solo admite dígitos o grupos de tres dígitos tras el punto, no montos fraccionarios ni signos. El tipo ingreso/gasto determina el signo contable del simulador; no se convierte `-12` en 12, ni `1.2` en 12. Se usa Number.isSafeInteger y se limita la suma de ingresos y gastos para no perder unidades. El balance es ingresos menos gastos. El indicador de ahorro se calcula como porcentaje de ingresos si existen y se aproxima al entero, truncado a 0 cuando hay déficit; el saldo conserva el déficit.

```text
entrada → validar formato → validar movimiento y total
                                   |
                     error ← inválido / válido → nueva lista
                                            |
                 resumen y gráfico ← modelo → filtros, historial y CSV
```

## 3. Modalidad guiada

En Git Bash, en una copia separada con recursos de la academia:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Finanzas APP/documentacion"
cd "JAVASCRIPT/Proyectos/Finanzas APP"
touch index.html logic.js app.js rubrica.json documentacion/01-guia-construccion.md
```

1. Representa los movimientos por id, concepto, monto, tipo, categoría y fecha. Valida los tipos y la identidad única. Para interpretar montos sin aprender expresiones regulares, verifica cada dígito y separador con bucles.
2. Suma ingresos y gastos por separado. Comprueba el rango seguro de la suma antes de confirmar. Devuelve la lista nueva con un registro al comienzo; compara antes/después.
3. Representa el balance y porcentajes como texto. Canvas es una representación complementaria preparada, no sustituye la leyenda ni los valores.
4. Conecta formulario y búsqueda. Los datos de usuario se escriben como texto, no HTML; filtrar no modifica registros ni totales. Al agregar, limpia filtro, muestra el movimiento y devuelve foco. Eliminar requiere una acción clara.
5. Observa recuperación JSON: ausencia no es corrupción, validación individual evita que una fila dañada rompa toda la vista. Los registros recuperables se muestran, la copia original dañada no se sobrescribe; ante bloqueo el estado se conserva solo en memoria. Una visita o búsqueda no equivale a escribir.
6. Exporta datos ficticios: las celdas de texto se entrecomillan y duplican comillas internas; se antepone apóstrofo al texto que podría interpretarse como fórmula. CSV sigue siendo texto; no abrir archivos no confiables como fórmulas. Verifica que limpiado requiere confirmación y que deshacer restaura la lista antes de otro cambio.

### Ejemplo literal en consola

```javascript
const {parsearMonto,agregar,totales} = FinanzasLogic;
const base = [];
const a = agregar(base,{id:"a",concepto:"Ingreso de ejemplo",monto:parsearMonto("50.000"),tipo:"ingreso"});
const b = agregar(a,{id:"b",concepto:"Gasto de ejemplo",monto:parsearMonto("20000"),tipo:"gasto"});
console.log(base.length,a.length,b.length,JSON.stringify(totales(b))); // 0 1 2 {"ingresos":50000,"gastos":20000,"balance":30000,"ahorro":60}
try { parsearMonto("-12"); } catch (error) { console.log(error.message); }
```

| Caso | Resultado |
| --- | --- |
| 50.000 y 50000 | 50000 |
| 1.2, -12, 12abc, vacío | Error, no modifica historial |
| Monto 0 o mayor a MAX_SAFE_INTEGER | Error |
| Suma de movimientos fuera del rango seguro | Error, sin cambio parcial |
| Ingreso 50.000, gasto 20.000 | Balance 30.000, ahorro 60% |
| Solo gastos | Balance negativo, ahorro 0% |
| Concepto con etiquetas HTML | Texto literal |
| Filtro sin coincidencias | Historial vacío a la vista; totales globales intactos |
| JSON inválido o filas con montos incorrectos | Mensaje y preservación del original; cambios solo en sesión |
| Exportar texto con =SUM(...) | Texto CSV protegido, no fórmula deliberada |
| Limpiar, confirmar, deshacer | Recupera el historial si no intervino otra edición |

## 4. Modalidad semiguiada

1. **Concepto:** diferenciar representación textual de cantidad y operación completa de cambio parcial.
2. **Herramienta:** Number.isSafeInteger, reduce o for...of, filter, JSON, textContent.
3. **Procedimiento:** validar, sumar y comprobar dominio, retornar nuevo arreglo, actualizar vista con el mismo modelo.
4. **Solución razonada:** consulta [modelo](../logic.js) y [adaptador](../app.js). También puedes sumar con reduce o validar caracteres con un bucle. Explica por qué se limita a enteros y cómo conservar entradas ante fallos.

## 5. Modalidad autónoma

Reconstruye con tres ingresos y tres gastos ficticios y casos de error. Demuestra tus predicciones y los resultados observados, el filtro que no elimina datos, recuperación, CSV, foco y deshacer. Modelo/totales 35, DOM/estado 25, validaciones y recuperación 20, pruebas/guía/código/reflujo 20. Verifica siete anchos (320,375,390,768,1024,1366,1920), consola limpia, teclado y recursos locales. La exactitud monetaria fraccionaria de un sistema profesional es una ampliación posterior, no requisito.

## 6. Resumen y referencias

Validar antes de modificar, usar montos enteros dentro de rango seguro, separar estado y presentación, y no confundir la respuesta inmediata con persistencia confirmada. [MDN Number.isSafeInteger](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger), [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse), [Canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API), [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). El núcleo no depende de red; si file:// impide almacenamiento, se informa la modalidad de sesión.
