// Adaptador DOM de Spreadsheet Lite: edición estable, cálculo con MasterDataLogic,
// y persistencia de celdas originales. Depende de la tabla y los estados de index.html.
(function () {
  "use strict";
  const KEY = "curso_spreadsheet_v1"; // Conserva la clave del proyecto publicado.
  const columns = ["A", "B", "C", "D"]; // El orden define la navegación horizontal de la tabla.
  const coordinates = columns.flatMap(column => [1, 2, 3, 4, 5].map(row => column + row)); // Producto de columnas y filas para validar IDs.
  const allowed = new Set(coordinates); // Lista cerrada de celdas editables.
  const errors = new Set(["#DIV/0!", "#CICLO!", "#ERROR!", "#REF!"]); // Tokens que identifican resultados inválidos de fórmulas.
  const initial = { A1: "10", A2: "25", A3: "15", A4: "=SUM(A1:A3)", B1: "=A4*2" }; // Demuestra dos niveles de dependencia.
  const storage = document.getElementById("sheetStorage"); // Estado del respaldo, distinto del resultado de una celda.
  const status = document.getElementById("sheetStatus"); // Región viva que anuncia una edición confirmada.
  const tbody = document.getElementById("sheetBody"); // Recibe filas una sola vez para preservar el foco.
  const inputs = new Map(); // Reutiliza cada elemento durante toda la sesión.
  let map = Object.create(null); // Las claves de una hoja no se heredan de Object.prototype.
  let writable = true; // Si falla lectura o escritura, esta sesión no reemplazará la copia anterior.
  let editing = null; // ID de la celda que actualmente muestra el contenido original.

  function session(message) { // message explica por qué no se puede prometer persistencia.
    writable = false; // Evita nuevas escrituras que sobrescriban datos no recuperados.
    storage.textContent = message + " Cambios solo en esta sesión."; // Anuncia el alcance real sin depender de color.
  }
  function recover() { // Inicializa el mapa sin modificar el medio persistido.
    try {
      const saved = localStorage.getItem(KEY); // null significa ausencia, no hoja vacía guardada.
      if (saved === null) {
        // La muestra solo se ofrece cuando aún no hay copia; leer no implica escribir.
        Object.assign(map, initial);
        storage.textContent = "Sin copia previa; los cambios se guardarán en este navegador.";
        return;
      }
      const data = JSON.parse(saved); // Puede fallar por contenido dañado, no equivale a falta de datos.
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        session("Copia incompatible conservada.");
        return;
      }
      let incompatible = false; // Marca una copia parcial aunque algunas celdas sí sean recuperables.
      for (const [id, value] of Object.entries(data)) {
        // Se recupera la porción válida, pero no se destruye el respaldo si contiene filas ajenas.
        if (!allowed.has(id) || typeof value !== "string") {
          incompatible = true;
          continue;
        }
        map[id] = value; // Conserva el dato original, incluida su fórmula.
      }
      if (incompatible) session("Copia parcial conservada sin sobrescribir.");
      else storage.textContent = "Copia local recuperada.";
    } catch {
      session("No se pudo leer la copia local.");
    }
  }
  function save() { // Devuelve si la escritura realmente se completó.
    if (!writable) return false; // No destruye una copia cuya integridad no se pudo verificar.
    try {
      localStorage.setItem(KEY, JSON.stringify(map)); // Guarda las fuentes, no sus resultados calculados.
      storage.textContent = "Cambios guardados en este navegador.";
      return true; // Solo después de que el navegador aceptó la escritura.
    } catch {
      session("No se pudo guardar la copia local.");
      return false;
    }
  }

  function updateCells() {
    // Recalcula dependencias sin reconstruir elementos ni reemplazar el valor en edición.
    for (const [id, input] of inputs) {
      const value = window.MasterDataLogic.evalCell(id, map); // Delega la gramática al motor puro compartido.
      if (editing !== id) input.value = String(value); // La edición en curso conserva sus caracteres y selección.
      // El error se identifica por texto y semántica; no se inserta HTML de usuario.
      const formula = (map[id] || "").trim().startsWith("=");
      input.setAttribute("aria-invalid", String(formula && errors.has(value)));
    }
  }

  function commit(id, input) { // id identifica el dato; input contiene la edición, no el valor calculado.
    const previous = map[id] || ""; // Vacío representa una celda sin entrada guardada.
    const raw = input.value.trim(); // Mantiene el convenio de espacios exteriores del motor.
    // Recorrer celdas sin editar no altera el respaldo ni dispara escrituras.
    if (input.value === previous || raw === previous) {
      updateCells();
      return;
    }
    if (raw === "") delete map[id]; // Vaciar una celda elimina su fórmula, no toda la hoja.
    else map[id] = raw; // Almacena la fuente antes de volver a evaluar dependencias.
    const persisted = save(); // La interfaz diferencia fallo de almacenamiento de éxito en memoria.
    updateCells(); // Actualiza incluso celdas que dependen indirectamente de la editada.
    const result = window.MasterDataLogic.evalCell(id, map); // Usa el mismo cálculo que se muestra al salir.
    status.textContent = id + ": " + (result === "" ? "celda vacía" : String(result)) +
      (persisted ? ". Guardada." : ". Cambio de sesión.");
  }

  function createGrid() {
    for (let row = 1; row <= 5; row++) { // Cada fila tiene un encabezado y cuatro editores.
      const tr = document.createElement("tr"); // Fila semántica que agrupa encabezado y datos.
      const th = document.createElement("th"); // Encabezado de fila, no una celda editable.
      th.scope = "row"; // Relaciona el número de fila con sus cuatro celdas.
      th.textContent = String(row); // Identificación visible de fila.
      tr.appendChild(th); // El encabezado precede las celdas que describe.
      for (const column of columns) { // Inserta A, B, C y D en orden de lectura y teclado.
        const id = column + row; // Coordenada estable, por ejemplo A2.
        const td = document.createElement("td"); // Contenedor semántico de la celda.
        const input = document.createElement("input");
        input.type = "text"; // Las fórmulas contienen operadores, no solo dígitos.
        input.dataset.cell = id; // Identidad compartida con el mapa y las pruebas.
        input.setAttribute("aria-label", "Celda " + id); // Distingue editores sin exigir lectura visual.
        input.setAttribute("aria-describedby", "sheetHint"); // Vincula la ayuda común de edición.
        input.autocomplete = "off"; // Evita sugerencias de formulario ajenas a las fórmulas.
        input.spellcheck = false; // Los identificadores de celda no son palabras naturales.
        input.addEventListener("focus", () => {
          editing = id; // Excluye esta celda del reemplazo por resultado mientras tiene foco.
          input.value = map[id] || ""; // Edita el dato, no la cifra calculada.
        });
        input.addEventListener("blur", () => {
          editing = null; // Al salir, la celda puede mostrar de nuevo el valor calculado.
          commit(id, input); // Confirma solo si se cambió la fuente; Tab conserva el foco nativo.
        });
        input.addEventListener("keydown", event => {
          if (event.key === "Enter") {
            event.preventDefault(); // Evita la acción por defecto; resuelve la tecla en la celda.
            commit(id, input); // Conserva el foco y permite seguir editando.
            input.value = map[id] || ""; // Mantiene la fuente visible para continuar editando.
          } else if (event.key === "Escape") {
            event.preventDefault(); // Evita la acción por defecto; resuelve la tecla en la celda.
            input.value = map[id] || "";
            status.textContent = id + ": edición descartada."; // Cancelar no escribe ni cambia dependencias.
          }
          // Tab y Shift+Tab conservan la navegación nativa de los elementos estables.
        });
        inputs.set(id, input); // El recálculo reutiliza este nodo por coordenada.
        td.appendChild(input); // Incluye el editor dentro de su celda.
        tr.appendChild(td); // Conserva el orden natural de tabulación.
      }
      tbody.appendChild(tr); // Monta la fila completa una sola vez.
    }
  }

  recover(); // Carga antes de crear editores para usar las fuentes correctas.
  createGrid(); // Construye nodos estables de la hoja.
  updateCells(); // Presenta los resultados iniciales después de montar la tabla.
})();
