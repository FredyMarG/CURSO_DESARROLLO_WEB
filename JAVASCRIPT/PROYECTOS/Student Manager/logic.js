// Funciones puras de cálculo y clasificación académica
/**
 * Lógica pura del Gestor de Estudiantes (JS Junior)
 * Funciona tanto en navegador como en Node.js para pruebas unitarias.
 */
(function (root) {
  "use strict";

  function calcularPromedio(notas) {
    if (!Array.isArray(notas) || notas.length === 0) return 0;
    for (const n of notas) {
      if (!Number.isFinite(n) || n < 0 || n > 10) {
        throw new Error(`Nota fuera de rango (0-10): ${n}`);
      }
    }
    const suma = notas.reduce((acc, n) => acc + n, 0);
    return Number((suma / notas.length).toFixed(2));
  }

  function clasificarEstudiante(promedio) {
    if (promedio >= 9) return "Sobresaliente";
    if (promedio >= 7) return "Aprobado";
    return "Requiere refuerzo";
  }

  function agregarEstudiante(lista, { nombre, materia, notas }) {
    const cleanName = String(nombre || "").trim();
    const cleanSubject = String(materia || "").trim();
    if (!cleanName || !cleanSubject) throw new Error("Nombre y materia son obligatorios.");
    const promedio = calcularPromedio(notas);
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

  const api = { calcularPromedio, clasificarEstudiante, agregarEstudiante };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.StudentLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
