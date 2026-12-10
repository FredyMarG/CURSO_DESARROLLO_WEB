// Funciones puras de Calculator Pro sin eval() con validación de división por cero
(function (root) {
  "use strict";

  // Función operar (recibiendo (a, operador, b)): encapsula esta lógica de Calculator Pro.
  function operar(a, operador, b) {
    // Asigna a numA el resultado de Number(a) para su uso en Calculator Pro.
    const numA = Number(a);
    // Asigna a numB el resultado de Number(b) para su uso en Calculator Pro.
    const numB = Number(b);
    // Valida la ausencia o falsedad de Number.isFinite(numA) || !Number.isFinite(nu para cortar el flujo de forma segura.
    if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
      // Propaga el error (new Error("Entrada numérica inválida.")) para que lo capture el bloque try/catch superior.
      throw new Error("Entrada numérica inválida.");
    }
    // Evalúa (operador) para seleccionar el caso coincidente sin múltiples if/else anidados.
    switch (operador) {
      case "+": return Number((numA + numB).toFixed(8));
      case "-": return Number((numA - numB).toFixed(8));
      case "*": return Number((numA * numB).toFixed(8));
      case "/":
        // Comprueba la igualdad estricta (numB === 0) throw new Error("No se puede dividir) evitando coerciones implícitas.
        if (numB === 0) throw new Error("No se puede dividir por cero.");
        // Retorna Number((numA / numB).toFixed(8)) como salida de la función actual.
        return Number((numA / numB).toFixed(8));
      case "%":
        // Comprueba la igualdad estricta (numB === 0) throw new Error("Módulo por cero no ) evitando coerciones implícitas.
        if (numB === 0) throw new Error("Módulo por cero no permitido.");
        // Retorna Number((numA % numB).toFixed(8)) como salida de la función actual.
        return Number((numA % numB).toFixed(8));
      default:
        // Propaga el error (new Error(`Operador no soportado: ${operador}) para que lo capture el bloque try/catch superior.
        throw new Error(`Operador no soportado: ${operador}`);
    }
  }

  // Constante api: construye el objeto de configuración o estado para Calculator Pro.
  const api = { operar };
  // Verifica el tipo en tiempo de ejecución (typeof module !== "undefined" && module.exports) para evitar errores de tipo.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CalcProLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
