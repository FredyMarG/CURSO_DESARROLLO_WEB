// Funciones puras de Calculator Pro sin eval() con validación de división por cero
(function (root) {
  "use strict";

  // Función operar(a, operador, b): ejecuta esta operación dentro de logic.js.
  function operar(a, operador, b) {
    // Declara la constante numA con su valor inicial para utilizarla en este bloque lógico.
    const numA = Number(a);
    // Declara la constante numB con su valor inicial para utilizarla en este bloque lógico.
    const numB = Number(b);
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
      // Lanza un error explícito para señalar una condición inválida al bloque llamador.
      throw new Error("Entrada numérica inválida.");
    }
    // Selecciona la rama de ejecución según el valor evaluado en la expresión del switch.
    switch (operador) {
      case "+": return Number((numA + numB).toFixed(8));
      case "-": return Number((numA - numB).toFixed(8));
      case "*": return Number((numA * numB).toFixed(8));
      case "/":
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (numB === 0) throw new Error("No se puede dividir por cero.");
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return Number((numA / numB).toFixed(8));
      case "%":
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (numB === 0) throw new Error("Módulo por cero no permitido.");
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return Number((numA % numB).toFixed(8));
      default:
        // Lanza un error explícito para señalar una condición inválida al bloque llamador.
        throw new Error(`Operador no soportado: ${operador}`);
    }
  }

  // Declara la constante api con su valor inicial para utilizarla en este bloque lógico.
  const api = { operar };
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CalcProLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
