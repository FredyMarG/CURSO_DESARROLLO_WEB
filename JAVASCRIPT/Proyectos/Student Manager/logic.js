// Funciones puras de cálculo y clasificación académica
/**
 * Lógica pura del Gestor de Estudiantes (JS Junior)
 * Funciona tanto en navegador como en Node.js para pruebas unitarias.
 */
(function (root) {
  "use strict";

  // Función calcularPromedio (recibiendo (notas)): encapsula esta lógica de Student Manager.
  function calcularPromedio(notas) {
    // Corta la ejecución temprana si falta Array.isArray(notas) || notas.length == para evitar referencias nulas.
    if (!Array.isArray(notas) || notas.length === 0) return 0;
    // Itera paso a paso sobre la colección o rango hasta agotar la condición.
    for (const n of notas) {
      // Corta la ejecución temprana si falta Number.isFinite(n) || n < 0 || n > 10 para evitar referencias nulas.
      if (!Number.isFinite(n) || n < 0 || n > 10) {
        // Lanza una excepción controlada para interrumpir el flujo con un diagnóstico claro.
        throw new Error(`Nota fuera de rango (0-10): ${n}`);
      }
    }
    // Constante suma: almacena la función flecha que procesa esta acción en Student Manager.
    const suma = notas.reduce((acc, n) => acc + n, 0);
    // Entrega Number((suma / notas.length).toFixed(2)) al invocador.
    return Number((suma / notas.length).toFixed(2));
  }

  // Función clasificarEstudiante (recibiendo (promedio)): encapsula esta lógica de Student Manager.
  function clasificarEstudiante(promedio) {
    // Bifurca la lógica cuando se cumple (promedio >= 9).
    if (promedio >= 9) return "Sobresaliente";
    // Bifurca la lógica cuando se cumple (promedio >= 7).
    if (promedio >= 7) return "Aprobado";
    // Entrega "Requiere refuerzo" al invocador.
    return "Requiere refuerzo";
  }

  // Función agregarEstudiante (recibiendo (lista, { nombre, materia, notas })): encapsula esta lógica de Student Manager.
  function agregarEstudiante(lista, { nombre, materia, notas }) {
    // Prepara cleanName con el valor derivado de String(nombre || "").trim().
    const cleanName = String(nombre || "").trim();
    // Prepara cleanSubject con el valor derivado de String(materia || "").trim().
    const cleanSubject = String(materia || "").trim();
    // Corta la ejecución temprana si falta cleanName || !cleanSubject) throw new E para evitar referencias nulas.
    if (!cleanName || !cleanSubject) throw new Error("Nombre y materia son obligatorios.");
    // Prepara promedio con el valor derivado de calcularPromedio(notas).
    const promedio = calcularPromedio(notas);
    // Entrega [ al invocador.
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
  // Compara valor y tipo sin coerción implícita (typeof module !== "undefined" && module.expo).
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.StudentLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
