// Validación y detección de solapamientos horarios
/**
 * Lógica pura del Planificador de Citas (JS Mid)
 * Detecta solapamientos horarios y valida rangos de inicio < fin.
 */
(function (root) {
  "use strict";

  // Función haySolapamiento (recibiendo (citas, nueva)): encapsula esta lógica de Appointment Scheduler.
  function haySolapamiento(citas, nueva) {
    // Retorna citas.some(c => como salida de la función actual.
    return citas.some(c =>
      c.id !== nueva.id &&
      c.fecha === nueva.fecha &&
      nueva.inicio < c.fin &&
      nueva.fin > c.inicio
    );
  }

  // Función crearCita (recibiendo (citas, { titulo, fecha, inicio, fin, categoria })): encapsula esta lógica de Appointment Scheduler.
  function crearCita(citas, { titulo, fecha, inicio, fin, categoria }) {
    // Normaliza el texto en cleanTitle mediante String(titulo || "").trim().
    const cleanTitle = String(titulo || "").trim();
    // Valida la ausencia o falsedad de cleanTitle || !fecha || !inicio || !fin) thr para cortar el flujo de forma segura.
    if (!cleanTitle || !fecha || !inicio || !fin) throw new Error("Completa todos los campos.");
    // Evalúa la condición (inicio >= fin) throw new Error("La hora de fin debe …) para decidir la rama de ejecución.
    if (inicio >= fin) throw new Error("La hora de fin debe ser mayor a la hora de inicio.");
    // Constante nueva: construye el objeto de configuración o estado para Appointment Scheduler.
    const nueva = { id: String(Date.now() + Math.random()), titulo: cleanTitle, fecha, inicio, fin, categoria: categoria || "General" };
    // Evalúa la condición (haySolapamiento(citas, nueva) para decidir la rama de ejecución.
    if (haySolapamiento(citas, nueva)) {
      // Propaga el error (new Error(`Existe un solapamiento horario el ) para que lo capture el bloque try/catch superior.
      throw new Error(`Existe un solapamiento horario el ${fecha} entre ${inicio} y ${fin}.`);
    }
    // Retorna [...citas, nueva].sort((a, b) => (a.fecha + a.inicio… como salida de la función actual.
    return [...citas, nueva].sort((a, b) => (a.fecha + a.inicio).localeCompare(b.fecha + b.inicio));
  }

  // Constante api: construye el objeto de configuración o estado para Appointment Scheduler.
  const api = { haySolapamiento, crearCita };
  // Verifica el tipo en tiempo de ejecución (typeof module !== "undefined" && module.exports) para evitar errores de tipo.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SchedulerLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
