// Funciones puras de Calculator Pro sin eval() con validación de división por cero
(function (root) {
  "use strict";

  // Función operar (recibiendo (a, operador, b)): encapsula esta lógica de Calculator Pro.
  function operar(a, operador, b) {
    // Prepara numA con el valor derivado de Number(a).
    const numA = Number(a);
    // Prepara numB con el valor derivado de Number(b).
    const numB = Number(b);
    // Corta la ejecución temprana si falta Number.isFinite(numA) || !Number.isFini para evitar referencias nulas.
    if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
      // Lanza una excepción controlada para interrumpir el flujo con un diagnóstico claro.
      throw new Error("Entrada numérica inválida.");
    }
    // Evalúa (operador) para seleccionar el caso coincidente sin múltiples if/else anidados.
    switch (operador) {
      case "+": return Number((numA + numB).toFixed(8));
      case "-": return Number((numA - numB).toFixed(8));
      case "*": return Number((numA * numB).toFixed(8));
      case "/":
        // Compara valor y tipo sin coerción implícita (numB === 0) throw new Error("No se puede div).
        if (numB === 0) throw new Error("No se puede dividir por cero.");
        // Entrega Number((numA / numB).toFixed(8)) al invocador.
        return Number((numA / numB).toFixed(8));
      case "%":
        // Compara valor y tipo sin coerción implícita (numB === 0) throw new Error("Módulo por cero).
        if (numB === 0) throw new Error("Módulo por cero no permitido.");
        // Entrega Number((numA % numB).toFixed(8)) al invocador.
        return Number((numA % numB).toFixed(8));
      default:
        // Lanza una excepción controlada para interrumpir el flujo con un diagnóstico claro.
        throw new Error(`Operador no soportado: ${operador}`);
    }
  }

  // Constante api: construye el objeto de configuración o estado para Calculator Pro.
  const api = { operar };
  // Compara valor y tipo sin coerción implícita (typeof module !== "undefined" && module.expo).
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CalcProLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
