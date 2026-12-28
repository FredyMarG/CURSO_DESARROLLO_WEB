/* Calculator Pro: operaciones numéricas sin eval y estado independiente del DOM.
 * Responsabilidades: validar operandos/resultados, encadenar operaciones, memoria y registro de sesión.
 * Dependencias: solo JavaScript; la exportación dual permite pruebas auxiliares fuera del navegador. */
(function (root) {
  "use strict";

  // Acepta un número finito o una cadena decimal convertible (no null, booleanos, arreglos ni espacios).
  function numero(value) {
    if (typeof value !== "number" && (typeof value !== "string" || !value.trim() || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value.trim()))) {
      throw new Error("Entrada numérica inválida."); // Evita coerciones sorprendentes, incluso Number('') === 0.
    }
    const n = Number(value); // Convierte la representación decimal en Number.
    if (!Number.isFinite(n)) throw new Error("Entrada numérica inválida."); // Infinity y NaN no son operandos válidos.
    return n; // El resto de la lógica usa números, no concatena texto.
  }

  // Evalúa solo operadores permitidos; no ejecuta texto arbitrario como código.
  function operar(a, operador, b) {
    const numA = numero(a); // Valida el primer operando antes del cálculo.
    const numB = numero(b); // Valida el segundo operando independientemente.
    let result; // Conserva el resultado bruto para distinguir desbordamiento de redondeo.
    switch (operador) {
      case "+": result = numA + numB; break; // Suma aritmética, no concatenación.
      case "-": result = numA - numB; break; // Resta del primero menos el segundo.
      case "*": result = numA * numB; break; // Producto de ambos valores.
      case "/":
        if (numB === 0) throw new Error("No se puede dividir por cero."); // Evita Infinity o NaN por divisor cero.
        result = numA / numB; break; // División real de Number.
      case "%":
        if (numB === 0) throw new Error("Módulo por cero no permitido."); // % obtiene resto, no porcentaje.
        result = numA % numB; break;
      default: throw new Error("Operador no soportado: " + operador); // El conjunto de operadores es cerrado.
    }
    if (!Number.isFinite(result)) throw new Error("El resultado excede el rango numérico."); // Una entrada finita puede producir Infinity.
    return Number(result.toFixed(8)); // Aproxima a ocho decimales como decisión de presentación; no es aritmética decimal exacta.
  }

  // Cada instancia tiene estado y memoria de sesión propios: no usa localStorage ni depende de la página.
  function crearCalculadora() {
    let current = "0"; // Cadena editable para admitir el punto decimal mientras se escribe.
    let previous = null; // Operando izquierdo o null si no hay operación pendiente.
    let pending = null; // Operador seleccionado.
    let fresh = true; // La siguiente cifra debe iniciar una entrada nueva.
    let right = false; // Distingue "operador seleccionado" de "segundo operando introducido".
    let memory = 0; // Registro numérico de memoria de esta sesión.
    let error = ""; // Último fallo visible, separado del resultado.
    const history = []; // Operaciones completadas en orden inverso, sin persistencia al recargar.

    function reset() {
      current = "0"; previous = null; pending = null; fresh = true; right = false; error = ""; // C limpia cálculo, no memoria ni historial.
    }
    function digit(d) {
      if (typeof d !== "string" || !/^[0-9.]$/.test(d)) return; // Solo procesa teclado decimal admitido.
      error = ""; // Corregir la entrada despeja el mensaje anterior.
      if (fresh) { current = "0"; fresh = false; } // No añade dígitos al resultado previo.
      if (d === "." && current.includes(".")) return; // Impide más de un separador decimal.
      current = d === "." ? current + d : current === "0" ? d : current === "-0" ? "-" + d : current + d;
      if (pending) right = true; // Ahora sí existe un segundo operando.
    }
    function complete() {
      if (!pending || !right) return false; // No calcula con un segundo operando implícito.
      const result = operar(previous,pending,current); // Puede lanzar diagnóstico de dominio o rango.
      history.unshift(previous + " " + pending + " " + current + " = " + result); // Registra la operación realmente ejecutada.
      current = String(result); // La vista recibe la representación textual del resultado.
      previous = null; pending = null; right = false; fresh = true; // El resultado puede reutilizarse o sustituirse.
      return true;
    }
    function choose(operator) {
      if (!["+", "-", "*", "/", "%"].includes(operator)) return; // El controlador no decide reglas aritméticas.
      error = "";
      if (pending && !right) { pending = operator; return; } // Cambiar operador antes de escribir no descarta el primer operando.
      if (pending && right) complete(); // Calculadora de ejecución inmediata, no de precedencia algebraica.
      previous = numero(current); // Reutiliza el resultado visible o la entrada actual.
      pending = operator; fresh = true; right = false; // Espera explícitamente el segundo operando.
    }
    function action(name,value) {
      try {
        if (name === "digit") digit(value);
        else if (name === "operator") choose(value);
        else if (name === "clear") reset();
        else if (name === "equal") {
          error = ""; // Buscar resultado después de corregir datos despeja errores.
          if (pending && !right) error = "Introduce el segundo operando.";
          else complete();
        } else if (name === "sign") {
          error = "";
          if (fresh && pending && !right) { current = "-0"; fresh = false; right = true; } // Permite escribir el operando negativo.
          else {
            current = current.startsWith("-") ? current.slice(1) : "-" + current; // Invierte el signo sin convertir la cadena editable.
            if (current === "-0") fresh = false; // Desde cero permite empezar a introducir un número negativo, incluido un operando pendiente.
            // Si era un resultado o una memoria recuperada, la próxima cifra sigue reemplazándolo.
          }
        } else if (name === "memoryAdd") {
          error = ""; memory = operar(memory,"+",current); // Valida también el desbordamiento de memoria.
        } else if (name === "memoryRecall") {
          error = ""; current = String(memory); fresh = true; if (pending) right = true; // MR puede actuar como operando.
        } else if (name === "memoryClear") {
          error = ""; memory = 0; // MC no borra el cálculo actual.
        }
      } catch (failure) {
        reset(); // Descarta una operación inválida sin escribir historia ni memoria incorrecta.
        error = failure.message; // Conserva el diagnóstico en lugar de fingir un resultado.
      }
      return snapshot(); // Facilita comprobar la transición sin inspeccionar variables internas.
    }
    function snapshot() {
      return {current,previous,pending,memory,error,history:[...history]}; // Copia el historial para impedir mutación externa accidental.
    }
    return {action,snapshot}; // Contrato único del estado de calculadora.
  }

  const api = { operar, crearCalculadora }; // Conserva operar para consumidores previos y añade el caso integrador.
  if (typeof module !== "undefined" && module.exports) module.exports = api; // Prueba auxiliar CommonJS.
  else root.CalcProLogic = api; // Consumidor del navegador, sin dependencias.
})(typeof globalThis !== "undefined" ? globalThis : this);
