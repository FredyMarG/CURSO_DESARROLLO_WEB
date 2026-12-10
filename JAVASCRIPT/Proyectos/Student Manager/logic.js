// Funciones puras de cálculo y clasificación académica
/**
 * Lógica pura del Gestor de Estudiantes (JS Junior)
 * Funciona tanto en navegador como en Node.js para pruebas unitarias.
 */
(function (root) {
  "use strict";

  // Función calcularPromedio(notas): ejecuta esta operación dentro de logic.js.
  function calcularPromedio(notas) {
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!Array.isArray(notas) || notas.length === 0) return 0;
    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (const n of notas) {
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!Number.isFinite(n) || n < 0 || n > 10) {
        // Lanza un error explícito para señalar una condición inválida al bloque llamador.
        throw new Error(`Nota fuera de rango (0-10): ${n}`);
      }
    }
    // Declara la constante suma con su valor inicial para utilizarla en este bloque lógico.
    const suma = notas.reduce((acc, n) => acc + n, 0);
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return Number((suma / notas.length).toFixed(2));
  }

  // Función clasificarEstudiante(promedio): ejecuta esta operación dentro de logic.js.
  function clasificarEstudiante(promedio) {
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (promedio >= 9) return "Sobresaliente";
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (promedio >= 7) return "Aprobado";
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return "Requiere refuerzo";
  }

  // Función agregarEstudiante(lista, { nombre, materia, notas }): ejecuta esta operación dentro de logic.js.
  function agregarEstudiante(lista, { nombre, materia, notas }) {
    // Declara la constante cleanName con su valor inicial para utilizarla en este bloque lógico.
    const cleanName = String(nombre || "").trim();
    // Declara la constante cleanSubject con su valor inicial para utilizarla en este bloque lógico.
    const cleanSubject = String(materia || "").trim();
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!cleanName || !cleanSubject) throw new Error("Nombre y materia son obligatorios.");
    // Declara la constante promedio con su valor inicial para utilizarla en este bloque lógico.
    const promedio = calcularPromedio(notas);
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return [
      ...lista,
      {
        id: String(Date.now() + Math.random()),
        nombre: cleanName,
        materia: cleanSubject,
        notas: [...notas],
        promedio,
        estado: clasificarEstudiante(promedio)
      }
    ];
  }

  // Declara la constante api con su valor inicial para utilizarla en este bloque lógico.
  const api = { calcularPromedio, clasificarEstudiante, agregarEstudiante };
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.StudentLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
