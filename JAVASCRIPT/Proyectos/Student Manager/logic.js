// Funciones puras de cálculo y clasificación académica
/**
 * Lógica pura del Gestor de Estudiantes (JS Junior)
 * Funciona tanto en navegador como en Node.js para pruebas unitarias.
 */
(function (root) {
  "use strict";

  // Función calcularPromedio (recibiendo (notas)): encapsula esta lógica de Student Manager.
  function calcularPromedio(notas) {
    // Comprueba la igualdad estricta (!Array.isArray(notas) || notas.length === 0) evitando coerciones implícitas.
    if (!Array.isArray(notas) || notas.length === 0) return 0;
    // Recorre la secuencia (const n of notas) aplicando la lógica por iteración.
    for (const n of notas) {
      // Valida la ausencia o falsedad de Number.isFinite(n) || n < 0 || n > 10 para cortar el flujo de forma segura.
      if (!Number.isFinite(n) || n < 0 || n > 10) {
        // Propaga el error (new Error(`Nota fuera de rango (0-10): ${n}`)) para que lo capture el bloque try/catch superior.
        throw new Error(`Nota fuera de rango (0-10): ${n}`);
      }
    }
    // Constante suma: almacena la función flecha que procesa esta acción en Student Manager.
    const suma = notas.reduce((acc, n) => acc + n, 0);
    // Retorna Number((suma / notas.length).toFixed(2)) como salida de la función actual.
    return Number((suma / notas.length).toFixed(2));
  }

  // Función clasificarEstudiante (recibiendo (promedio)): encapsula esta lógica de Student Manager.
  function clasificarEstudiante(promedio) {
    // Evalúa la condición (promedio >= 9) para decidir la rama de ejecución.
    if (promedio >= 9) return "Sobresaliente";
    // Evalúa la condición (promedio >= 7) para decidir la rama de ejecución.
    if (promedio >= 7) return "Aprobado";
    // Retorna "Requiere refuerzo" como salida de la función actual.
    return "Requiere refuerzo";
  }

  // Función agregarEstudiante (recibiendo (lista, { nombre, materia, notas })): encapsula esta lógica de Student Manager.
  function agregarEstudiante(lista, { nombre, materia, notas }) {
    // Normaliza el texto en cleanName mediante String(nombre || "").trim().
    const cleanName = String(nombre || "").trim();
    // Normaliza el texto en cleanSubject mediante String(materia || "").trim().
    const cleanSubject = String(materia || "").trim();
    // Valida la ausencia o falsedad de cleanName || !cleanSubject) throw new Error( para cortar el flujo de forma segura.
    if (!cleanName || !cleanSubject) throw new Error("Nombre y materia son obligatorios.");
    // Asigna a promedio el resultado de calcularPromedio(notas) para su uso en Student Manager.
    const promedio = calcularPromedio(notas);
    // Retorna [ como salida de la función actual.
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

  // Constante api: construye el objeto de configuración o estado para Student Manager.
  const api = { calcularPromedio, clasificarEstudiante, agregarEstudiante };
  // Verifica el tipo en tiempo de ejecución (typeof module !== "undefined" && module.exports) para evitar errores de tipo.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.StudentLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
