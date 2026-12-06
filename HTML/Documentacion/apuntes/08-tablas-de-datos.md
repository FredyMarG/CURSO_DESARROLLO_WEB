# 08. Tablas de datos

- **Nivel:** Intermedio
- **Prerrequisitos:** Módulos 03 y 05 (listas, jerarquía y semántica).
- **Conexión:** 100 % offline.

## Objetivos de aprendizaje
1. Diferenciar **tablas de datos** de la antigua práctica obsoleta de maquetar páginas con tablas.
2. Estructurar tablas completas con `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>` y `<td>`.
3. Asociar encabezados con `scope="col"` / `scope="row"`, y en tablas complejas con `headers` e `id`.
4. Combinar celdas (`colspan`, `rowspan`) y agrupar columnas (`<colgroup>`, `<col>`).

## Estructura completa de una tabla accesible
```html
<table>
    <caption>Calificaciones del Módulo de HTML5</caption>
    <colgroup>
        <col>
        <col span="2">
    </colgroup>
    <thead>
        <tr>
            <th scope="col">Estudiante</th>
            <th scope="col">Práctica</th>
            <th scope="col">Evaluación</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">Ana</th>
            <td>9.5</td>
            <td>9.0</td>
        </tr>
        <tr>
            <th scope="row">Luis</th>
            <td>8.8</td>
            <td>9.2</td>
        </tr>
    </tbody>
    <tfoot>
        <tr>
            <th scope="row">Promedio</th>
            <td colspan="2">9.13</td>
        </tr>
    </tfoot>
</table>
```
- **`<caption>`:** título visible de la tabla (debe ir inmediatamente después de `<table>`).
- **`<th>` + `scope`:** `scope="col"` indica encabezado de columna; `scope="row"` indica encabezado de fila.
- **`colspan` / `rowspan`:** extienden una celda horizontal o verticalmente.
- **Tablas complejas:** cuando una celda depende de dos niveles de encabezados, usa `id` en cada `<th>` y `headers="id1 id2"` en el `<td>`.

## Tablas de datos vs distribución visual
Las tablas existen **exclusivamente** para datos tabulares (filas y columnas relacionadas). Usar `<table>` para posicionar menús o columnas de diseño confunde a los lectores de pantalla y dificulta el diseño responsivo.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Sustituir `<th>` por `<td>` en negrita; los lectores de pantalla pierden la relación con la columna o fila.
- **Error frecuente 2:** Omitir `<caption>` o poner un título fuera de la tabla sin asociarlo.
- **Buena práctica:** Usar `<thead>`, `<tbody>`, `<tfoot>` y `scope="col"` / `scope="row"` en toda tabla de datos.

## Laboratorio y ejercicio asociados
- **Laboratorio 08:** `HTML/Laboratorios/Intermedio/08-lab-tabla-comparativa-con-scope/index.html`
- **Ejercicio 08:** `HTML/Ejercicios/Intermedio/08-tabla-academica-accesible/index.html`

## Actividad de transferencia

Prepara una tabla de guías con columnas de duración y dificultad, y con un encabezado para cada fila. Lee en voz alta el significado de dos celdas citando sus encabezados asociados.

**Evidencia de dominio.** Si para comprender una celda necesitas adivinar la fila o la columna, revisa las asociaciones de encabezados y el título de la tabla.

## Hoja de referencia

`caption` nombra la tabla, `thead` y `tbody` agrupan filas y `scope` relaciona un encabezado con filas o columnas.

## Comprobación práctica

Usa la tabla del laboratorio. Elige una celda de datos y predice qué dos encabezados deben anunciarse. Corrige una copia que use `td` para el nombre de columna y explica por qué se perdió la asociación.

Contrasta el resultado con la solución separada del laboratorio o ejercicio vinculado arriba.

## Solucionario separado

- **Celda asociada:** en `<tbody><tr><th scope="row">Ana</th><td>9.5</td>...`, el lector anuncia la fila `Ana` y la columna `Práctica` junto al valor `9.5`.
- **Corrección:** al reemplazar `<td>Estudiante</td>` por `<th scope="col">Estudiante</th>` dentro de `<thead>`, se recupera el encabezado de columna.

## Tabla compleja con asociaciones explícitas

```html
<table>
  <caption>Resultados por periodo</caption>
  <thead>
    <tr><th id="alumno" rowspan="2">Alumno</th><th id="p1" colspan="2">Periodo 1</th></tr>
    <tr><th id="practica" headers="p1">Práctica</th><th id="examen" headers="p1">Examen</th></tr>
  </thead>
  <tbody>
    <tr><th id="ana" scope="row" headers="alumno">Ana</th><td headers="ana p1 practica">9</td><td headers="ana p1 examen">8</td></tr>
  </tbody>
</table>
```

Cada id identifica un encabezado único. headers enumera los identificadores de encabezados de la misma tabla. rowspan ocupa dos filas y colspan dos columnas. El 9 corresponde a Ana, periodo 1, práctica. Predice las asociaciones, comprueba el árbol accesible y prueba con lector real. Rompe un identificador en una copia y restáuralo. Si la estructura resulta demasiado compleja, considera dividirla en tablas sencillas.

## Referencias oficiales
- MDN — Conceptos básicos de las tablas HTML: https://developer.mozilla.org/es/docs/Learn/HTML/Tables/Basics
