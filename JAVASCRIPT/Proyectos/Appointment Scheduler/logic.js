// Validación y detección de solapamientos horarios
/**
 * Lógica pura del Planificador de Citas (JS Mid)
 * Detecta solapamientos horarios y valida rangos de inicio < fin.
 */
(function (root) {
  "use strict";

  // Función haySolapamiento(citas, nueva): ejecuta esta operación dentro de logic.js.
  function haySolapamiento(citas, nueva) {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return citas.some(c =>
      c.id !== nueva.id &&
      c.fecha === nueva.fecha &&
      nueva.inicio < c.fin &&
      nueva.fin > c.inicio
    );
  }

  // Función crearCita(citas, { titulo, fecha, inicio, fin, categoria }): ejecuta esta operación dentro de logic.js.
  function crearCita(citas, { titulo, fecha, inicio, fin, categoria }) {
    // Declara la constante cleanTitle con su valor inicial para utilizarla en este bloque lógico.
    const cleanTitle = String(titulo || "").trim();
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!cleanTitle || !fecha || !inicio || !fin) throw new Error("Completa todos los campos.");
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (inicio >= fin) throw new Error("La hora de fin debe ser mayor a la hora de inicio.");
    // Declara la constante nueva con su valor inicial para utilizarla en este bloque lógico.
    const nueva = { id: String(Date.now() + Math.random()), titulo: cleanTitle, fecha, inicio, fin, categoria: categoria || "General" };
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (haySolapamiento(citas, nueva)) {
      // Lanza un error explícito para señalar una condición inválida al bloque llamador.
      throw new Error(`Existe un solapamiento horario el ${fecha} entre ${inicio} y ${fin}.`);
    }
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return [...citas, nueva].sort((a, b) => (a.fecha + a.inicio).localeCompare(b.fecha + b.inicio));
  }

  // Declara la constante api con su valor inicial para utilizarla en este bloque lógico.
  const api = { haySolapamiento, crearCita };
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SchedulerLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
