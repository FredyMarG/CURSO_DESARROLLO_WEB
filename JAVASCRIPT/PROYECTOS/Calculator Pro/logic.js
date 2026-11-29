// Funciones puras de Calculator Pro sin eval() con validación de división por cero
(function (root) {
  "use strict";

  function operar(a, operador, b) {
    const numA = Number(a);
    const numB = Number(b);
    if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
      throw new Error("Entrada numérica inválida.");
    }
    switch (operador) {
      case "+": return Number((numA + numB).toFixed(8));
      case "-": return Number((numA - numB).toFixed(8));
      case "*": return Number((numA * numB).toFixed(8));
      case "/":
        if (numB === 0) throw new Error("No se puede dividir por cero.");
        return Number((numA / numB).toFixed(8));
      case "%":
        if (numB === 0) throw new Error("Módulo por cero no permitido.");
        return Number((numA % numB).toFixed(8));
      default:
        throw new Error(`Operador no soportado: ${operador}`);
    }
  }

  const api = { operar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CalcProLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
