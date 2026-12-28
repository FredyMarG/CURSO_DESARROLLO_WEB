# Guía de construcción — 12. Data Analytics Studio

**Tecnología:** JavaScript vanilla · **Nivel:** Intermedio

## Objetivos y prerrequisitos

Lee CSV de dos columnas, con comas, saltos entrecomillados y comillas escapadas. Valida cada registro manteniendo juntos categoría y valor; distingue vacío, invalidez y cero. Calcula cantidad, suma, promedio y extremos solo con registros válidos. Explora datos mediante tabla paginada y gráfico Canvas (equivalente textual completo).

Repasa [arrays](../../../Fundamentos/05.%20Arrays/index.html), [bucles](../../../Fundamentos/06.%20Bucles/index.html), [funciones](../../../Fundamentos/08.%20Funciones/index.html), [cadenas](../../../Fundamentos/10.%20Cadenas%28Metodos%29/index.html), [DOM](../../../Fundamentos/13.%20Dom/index.html), [regulares](../../../Intermedio/14.%20Expresiones%20Regulares/index.html). El adaptador de lectura y dibujo está preparado; estudia después [File Reader](../../../Avanzado/14.%20File%20Reader/index.html), [Canvas](../../../Avanzado/15.%20Canvas/index.html) y [Web Workers](../../../Avanzado/23.%20Web%20Workers/index.html). Worker es una extensión avanzada para procesamiento pesado, no requisito implícito: la demo original no implementaba worker, la solución actual procesa en la ventana.

## Archivos y ejecución

- [index.html](../index.html): entrada local, resumen, tabla y controles.
- [logic.js](../logic.js): parser, modelo y funciones históricas de práctica exportadas para Node y navegador, sin eval.
- [app.js](../app.js): eventos, lectura de archivo, render y Canvas.
- [rubrica.json](../rubrica.json): criterios ponderados.

Abre la página en el servidor local habitual. Importa un CSV local de máximo 1 MiB o edita texto, sin subir archivos ni usar red.

## Modelo mental y ejemplo reproducible

CSV no equivale a separar siempre por comas: como al leer una lista, las comillas delimitan campos que contienen separadores. Hay tres estados: libre, dentro de comillas y cerrado. Forma pares antes de filtrar; filtrar números y categorías por separado desalinearía el gráfico.

```javascript
const result = MasterDataLogic.analyzeCSV('categoria,ventas\n"A, norte",10\nError,x\nB,-5\nC,0');
console.log(result.pairs.map(p=>p.label).join('|')); // A, norte|B|C
console.log(result.summary.count, result.summary.sum, result.summary.avg); // 3 5 1.67
console.log(result.rejected.join(',')); // 3
```

No se convierte vacío a cero; acepta decimales con signo y notación científica finita. Encabezado no es observación. Promedio = suma/cantidad; extremos de una lista vacía no están definidos (N/D). La posición comunicada corresponde al registro CSV, no necesariamente línea física. Tabla y Canvas muestran los mismos 12 registros por página; todos los válidos son accesibles. Eje central = cero, positivos arriba y negativos abajo. Se escala por página, no se comparan alturas entre páginas.

## Laboratorio guiado

1. Analiza la muestra original: cuatro registros, suma 625, promedio 156.25, mínimo 95, máximo 260.
2. Construye un CSV con categoría que incluya coma entre comillas y otra con comillas escapadas.
3. Inserta una fila no numérica entre dos válidas y otra vacía; comprueba valores/categorías y posiciones omitidas.
4. Incluye un negativo y un cero; el signo se conserva en tabla y gráfico.
5. Añade más de 12 filas y navega páginas.
6. Importa un archivo local. Una edición o nuevo análisis debe invalidar lectura pendiente. Una comilla abierta muestra error sin dejar estadísticas antiguas.

| Caso | Resultado |
|---|---|
| Valor 0 | Un valor 0 válido |
| Campo numérico vacío | Registro omitido |
| Categoría entrecomillada con coma | Categoría íntegra |
| Comillas abiertas | Error, sin estadísticas antiguas |
| Todos los números inválidos | 0 válidos, extremos y promedio N/D |
| 13 válidos | Segunda página con un registro |

## Modalidades V1.0

**Guiada:** construye por capas: parser, validación por par, resumen, tabla, Canvas y lectura local. Comprueba la muestra tras cada paso.

**Semiguiada:** en una carpeta temporal vacía, crea archivos y aplica casos de tabla sin copiar la solución.

```bash
mkdir -p "JAVASCRIPT/Proyectos/Data Analytics Studio/documentacion"
cd "JAVASCRIPT/Proyectos/Data Analytics Studio"
touch index.html logic.js app.js rubrica.json documentacion/01-guia-construccion.md
```

**Autónoma:** reproduce desde cero con datos sintéticos; prueba comillas escapadas, negativos, vacío, desalineación, paginación y errores. Tras el módulo avanzado, Worker es ampliación opcional conservando el protocolo de identidad.

## Pistas y solución separada

1. Concepto: conserva el estado de comillas.
2. Herramienta: forma pares antes de filtrar; Number("") produce cero aunque falte dato.
3. Procedimiento: deriva resumen y páginas del mismo conjunto válido; invalida lectura al editar.
4. Solución razonada: compara [modelo](../logic.js) (parseCSV, analyzeCSV, summarizeColumn) y [adaptador](../app.js) (analyze, renderPage, eventos). El modelo se prueba sin DOM; el adaptador proyecta datos. Se conservan funciones históricas de escape y fórmulas, innecesarias para analizar.

## Evaluación y resumen

Demuestra con un caso nuevo por qué filtrar por separado falla, distingue vacío/cero, explica estados del parser y justifica la tabla como alternativa al gráfico. Contrasta rúbrica, consola, teclado, anchos 320, 375, 390, 768, 1024, 1366 y 1920 px. La revisión automática no acredita dominio.

Referencias: [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180), [MDN Canvas](https://developer.mozilla.org/es/docs/Web/API/Canvas_API), [File API](https://developer.mozilla.org/en-US/docs/Web/API/File_API).
