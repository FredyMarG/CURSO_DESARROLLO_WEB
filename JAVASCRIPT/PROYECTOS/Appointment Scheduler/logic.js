// Validación y detección de solapamientos horarios
/**
 * Lógica pura del Planificador de Citas (JS Mid)
 * Detecta solapamientos horarios y valida rangos de inicio < fin.
 */
(function (root) {
  "use strict";

  function haySolapamiento(citas, nueva) {
    return citas.some(c =>
      c.id !== nueva.id &&
      c.fecha === nueva.fecha &&
      nueva.inicio < c.fin &&
      nueva.fin > c.inicio
    );
  }

  function crearCita(citas, { titulo, fecha, inicio, fin, categoria }) {
    const cleanTitle = String(titulo || "").trim();
    if (!cleanTitle || !fecha || !inicio || !fin) throw new Error("Completa todos los campos.");
    if (inicio >= fin) throw new Error("La hora de fin debe ser mayor a la hora de inicio.");
    const nueva = { id: String(Date.now() + Math.random()), titulo: cleanTitle, fecha, inicio, fin, categoria: categoria || "General" };
    if (haySolapamiento(citas, nueva)) {
      throw new Error(`Existe un solapamiento horario el ${fecha} entre ${inicio} y ${fin}.`);
    }
    return [...citas, nueva].sort((a, b) => (a.fecha + a.inicio).localeCompare(b.fecha + b.inicio));
  }

  const api = { haySolapamiento, crearCita };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SchedulerLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
