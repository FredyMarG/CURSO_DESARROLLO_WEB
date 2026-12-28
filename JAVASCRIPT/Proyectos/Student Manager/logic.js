/* Student Manager: cálculo, clasificación y altas académicas en memoria.
 * Dependencias: JavaScript nativo; no usa DOM, red ni almacenamiento persistente. */
(function (root) {
  "use strict";

  // Admite notas decimales separadas por comas; cada separador exige otro valor.
  function parsearNotas(texto) {
    if (typeof texto !== "string" || !texto.trim()) throw new Error("Introduce al menos una nota."); // Distingue dato ausente de cero.
    const partes = texto.split(","); // La coma separa notas; el punto es el separador decimal.
    return partes.map(parte => { // Cada componente debe producir exactamente una nota válida.
      const valor = parte.trim(); // Los espacios alrededor de una nota no alteran su significado.
      if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(valor)) {
        throw new Error("Cada nota debe ser un número decimal; no dejes posiciones vacías."); // Evita Number("") y formatos como 0xA.
      }
      const nota = Number(valor); // Conversión explícita después de validar representación.
      validarNota(nota); // Comparte la misma escala que el cálculo.
      return nota; // map reúne las notas numéricas en un arreglo nuevo.
    });
  }

  function validarNota(nota) { // Reutiliza el límite del simulador en análisis, promedio y clasificación.
    if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
      throw new Error("Nota fuera de rango (0-10): " + nota); // No acepta cadenas, NaN, Infinity ni valores fuera de escala.
    }
  }

  function calcularPromedio(notas) { // Contrato de cálculo separado de la creación de una ficha.
    if (!Array.isArray(notas)) throw new Error("Las notas deben ser un arreglo."); // No inventa un promedio para otro tipo.
    if (notas.length === 0) return 0; // Convención histórica de esta función aislada; un alta exige notas.
    let suma = 0; // Acumulador de las notas válidas, sin cambiar el arreglo recibido.
    for (const nota of notas) { // Lee todas las posiciones, incluidas las ausentes de un arreglo disperso.
      validarNota(nota); // Incluye valores ausentes de arreglos dispersos.
      suma += nota; // Suma numérica, no concatenación.
    }
    return Number((suma / notas.length).toFixed(2)); // Aproxima y vuelve a Number para clasificar con la misma cifra mostrada.
  }

  function clasificarEstudiante(promedio) { // Recibe el mismo valor que se presenta al usuario.
    validarNota(promedio); // Las mismas fronteras rigen una llamada directa.
    if (promedio >= 9) return "Sobresaliente"; // Comprueba primero el rango más alto.
    if (promedio >= 7) return "Aprobado"; // Incluye 7 y excluye 9 por el retorno anterior.
    return "Requiere refuerzo"; // Resto de la escala válida.
  }

  function agregarEstudiante(lista, datos) { // Construye una lista nueva únicamente después de validar el alta.
    if (!Array.isArray(lista) || !datos || typeof datos !== "object") throw new Error("Datos de alta inválidos."); // No desestructura un dato inexistente ni una lista inválida.
    const { nombre, materia, notas } = datos; // Separa campos sin modificar el objeto suministrado.
    const cleanName = typeof nombre === "string" ? nombre.trim() : ""; // No convierte objetos en nombres ficticios.
    const cleanSubject = typeof materia === "string" ? materia.trim() : ""; // Aplica el mismo criterio textual a la materia.
    if (!cleanName || !cleanSubject) throw new Error("Nombre y materia son obligatorios."); // Impide fichas sin identidad académica.
    if (!Array.isArray(notas) || notas.length === 0) throw new Error("Introduce al menos una nota."); // El cero devuelto para [] no es una evaluación.
    const promedio = calcularPromedio(notas); // Valida todo antes de producir un registro.
    let id = 1; // Busca el primer identificador de sesión libre, sin hora ni azar.
    while (lista.some(estudiante => estudiante.id === String(id))) id++; // Avanza mientras el identificador ya exista.
    return [...lista, { // Copia la lista anterior y agrega una sola ficha.
      id: String(id), // Identificador único dentro de la lista actual, no una identidad persistente.
      nombre: cleanName, // Nombre normalizado, no HTML.
      materia: cleanSubject, // Materia normalizada.
      notas: [...notas], // Copia el arreglo para que cambios externos no alteren el registro.
      promedio, // Media calculada una vez, reutilizada por la clasificación.
      estado: clasificarEstudiante(promedio) // Etiqueta consistente con la media mostrada.
    }];
  }

  const api = { parsearNotas, calcularPromedio, clasificarEstudiante, agregarEstudiante }; // Modelo disponible sin adaptador.
  if (typeof module !== "undefined" && module.exports) module.exports = api; // Pruebas auxiliares de Node, no requisito del estudiante.
  else root.StudentLogic = api; // Demostración clásica que funciona con file://.
})(typeof globalThis !== "undefined" ? globalThis : this);
