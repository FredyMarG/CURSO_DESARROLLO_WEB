// Validación y detección de solapamientos horarios
/**
 * Lógica pura del Planificador de Citas (JS Mid)
 * Detecta solapamientos horarios y valida rangos de inicio < fin.
 */
(function (root) {
  "use strict";

  // Función haySolapamiento (recibiendo (citas, nueva)): encapsula esta lógica de Appointment Scheduler.
  function haySolapamiento(citas, nueva) {
    // Entrega citas.some(c => al invocador.
    return citas.some(c =>
      c.id !== nueva.id &&
      c.fecha === nueva.fecha &&
      nueva.inicio < c.fin &&
      nueva.fin > c.inicio
    );
  }

  // Función crearCita (recibiendo (citas, { titulo, fecha, inicio, fin, categoria })): encapsula esta lógica de Appointment Scheduler.
  function crearCita(citas, { titulo, fecha, inicio, fin, categoria }) {
    // Prepara cleanTitle con el valor derivado de String(titulo || "").trim().
    const cleanTitle = String(titulo || "").trim();
    // Corta la ejecución temprana si falta cleanTitle || !fecha || !inicio || !fin para evitar referencias nulas.
    if (!cleanTitle || !fecha || !inicio || !fin) throw new Error("Completa todos los campos.");
    // Bifurca la lógica cuando se cumple (inicio >= fin) throw new Error("La hora de f).
    if (inicio >= fin) throw new Error("La hora de fin debe ser mayor a la hora de inicio.");
    // Constante nueva: construye el objeto de configuración o estado para Appointment Scheduler.
    const nueva = { id: String(Date.now() + Math.random()), titulo: cleanTitle, fecha, inicio, fin, categoria: categoria || "General" };
    // Bifurca la lógica cuando se cumple (haySolapamiento(citas, nueva).
    if (haySolapamiento(citas, nueva)) {
      // Lanza una excepción controlada para interrumpir el flujo con un diagnóstico claro.
      throw new Error(`Existe un solapamiento horario el ${fecha} entre ${inicio} y ${fin}.`);
    }
    // Entrega [...citas, nueva].sort((a, b) => (a.fecha +  al invocador.
    return [...citas, nueva].sort((a, b) => (a.fecha + a.inicio).localeCompare(b.fecha + b.inicio));
  }

  // Constante api: construye el objeto de configuración o estado para Appointment Scheduler.
  const api = { haySolapamiento, crearCita };
  // Compara valor y tipo sin coerción implícita (typeof module !== "undefined" && module.expo).
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SchedulerLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
