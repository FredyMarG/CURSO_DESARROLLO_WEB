/** M32: presenta callbacks síncronos, diferidos y error-first.
 * Depende de controles de index.html y navegación de slides.js. Datos ficticios locales; sin red. */
(function () {
    "use strict"; // Impide crear globales accidentales.
    const get = (id) => document.getElementById(id); // Busca controles por ID.
    const stage = get("simStage"), code = get("simCode"); // Traza y código ilustrativo.
    const mode = get("cbMode"), name = get("cbName"); // Modo y entrada que el alumno elige.
    // Añade una línea al destino indicado; no interpreta HTML.
    const log = (target, message) => {
        const row = document.createElement("div"); // Nodo independiente de cada paso.
        row.textContent = message; // Trata entradas como texto, no como HTML.
        target.append(row); // Mantiene el orden cronológico de la traza.
    };
    let greetingTimer = null; // Marca ausencia de saludo pendiente. // Identificador de saludo pendiente.
    // Si se cambia el nombre o se repite el ejercicio, el saludo anterior deja de ser vigente.
    function cancelGreeting() {
        if (greetingTimer !== null) clearTimeout(greetingTimer); // Detiene la tarea programada aún no ejecutada.
        greetingTimer = null; // Marca ausencia de saludo pendiente.
    }
    // Recibe la función como valor: solo procesar decide cuándo invocarla.
    function procesar(nombre, callback) {
        if (mode.value === "async") { // Programa una invocación diferida.
            greetingTimer = setTimeout(() => {
                greetingTimer = null; // Marca ausencia de saludo pendiente.
                callback("Hola " + nombre); // Entrega el dato a la función recibida.
            }, 500);
        } else callback("Hola " + nombre); // Entrega el dato a la función recibida.
    }
    // Empieza una prueba con la entrada actual; no evalúa el código mostrado.
    function run() {
        cancelGreeting(); // No deja otra salida pendiente.
        stage.replaceChildren(); // Descarta la traza de la prueba anterior.
        const value = name.value.trim(); // Rechaza espacios sin nombre.
        if (!value) { stage.textContent = "Escribe un nombre."; return; }
        code.textContent = mode.value === "async"
            ? 'function procesar(nombre, cb) { setTimeout(() => cb("Hola " + nombre), 500); }'
            : 'function procesar(nombre, cb) { cb("Hola " + nombre); }';
        code.textContent += "\nprocesar(nombre, mensaje => console.log(mensaje));";
        log(stage, "Inicio"); // Primera instrucción de la traza.
        procesar(value, (message) => log(stage, "Callback: " + message)); // Pasa referencia a una función flecha.
        log(stage, "Fin del código síncrono"); // No espera un callback diferido.
    }
    get("cbRun").addEventListener("click", run); // No invoca run durante la suscripción.
    [mode, name].forEach((element) => element.addEventListener("input", () => {
        cancelGreeting();
        stage.textContent = "Pulsa Ejecutar para probar estos valores.";
    }));

    // Rechaza toda la lista si hay un campo vacío o un número no finito.
    function procesarLista(items, callback) {
        const result = []; // Acumulador nuevo por invocación.
        for (const item of items) result.push(callback(item)); // Invoca una vez por elemento en esta implementación.
        return result; // Devuelve los valores transformados.
    }
    const list = get("numerosInput"), syncOutput = get("syncOutput"); // Entrada y salida independientes del saludo.
    document.querySelectorAll("[data-op]").forEach((button) => {
        button.addEventListener("click", () => {
            const tokens = list.value.split(",").map((value) => value.trim()); // Preserva huecos para detectar datos incompletos.
            const values = tokens.map(Number); // Convierte cada token sin descartar ninguno.
            if (tokens.some((value) => !value) || !values.every(Number.isFinite)) {
                list.setAttribute("aria-invalid", "true"); // Comunica error asociado al campo.
                syncOutput.textContent = "Error: indica números finitos, sin campos vacíos.";
                return;
            }
            list.removeAttribute("aria-invalid");
            const op = button.dataset.op; // Selección declarada por el botón; no evalúa texto.
            const result = op === "filtrar" ? values.filter((n) => n > 5)
                : procesarLista(values, op === "doble" ? (n) => n * 2 : (n) => n ** 2);
            syncOutput.textContent = result.every(Number.isFinite)
                ? "Resultado: [" + result.join(", ") + "]" : "Error: resultado fuera del rango finito.";
        });
    });

    // Datos ficticios indexados por ID; ninguna solicitud sale de la página.
    const users = { 1: { nombre: "Ana García", rol: "Frontend Lead" },
        2: { nombre: "Carlos Ruiz", rol: "Backend Dev" }, 3: { nombre: "Elena Torres", rol: "UI/UX Designer" } };
    const output = get("asyncOutput"), terminal = get("logTerminal"), userInput = get("userIdInput");
    let pending = null; // Solo un paso de consulta está activo.
    function cancelQuery() {
        if (pending !== null) clearTimeout(pending);
        pending = null;
    }
    // Agenda un paso y libera su identificador antes de invocar el callback.
    function later(callback, delay) {
        pending = setTimeout(() => {
            pending = null;
            callback();
        }, delay);
    }
    // Contrato error-first: exactamente uno de error o datos en la respuesta.
    function buscarUsuario(id, callback) {
        later(() => {
            const user = users[id]; // Busca el ID en los tres datos locales.
            if (!user) callback(new Error("Usuario " + id + " no encontrado."), null);
            else callback(null, user);
        }, 600);
    }
    // chain selecciona una consulta simple o tres pasos dependientes.
    function query(chain) {
        cancelQuery();
        terminal.replaceChildren();
        const id = userInput.valueAsNumber; // No convierte vacío o decimal en un ID válido.
        if (!Number.isSafeInteger(id) || id <= 0) { // El ejercicio utiliza enteros positivos representables.
            userInput.setAttribute("aria-invalid", "true");
            output.textContent = "Error: introduce un entero positivo.";
            return;
        }
        userInput.removeAttribute("aria-invalid");
        output.textContent = "Consulta simulada pendiente...";
        buscarUsuario(id, (error, user) => {
            if (error) { output.textContent = error.message; return; }
            if (!chain) { output.textContent = "Encontrado: " + user.nombre + " (" + user.rol + ")"; return; }
            log(terminal, "Paso 1: " + user.nombre);
            later(() => {
                log(terminal, "Paso 2: permisos simulados para " + user.rol);
                later(() => {
                    log(terminal, "Paso 3: sesión simulada");
                    output.textContent = "Cadena completa: " + user.nombre;
                }, 450);
            }, 450);
        });
    }
    get("btnFetchUser").addEventListener("click", () => query(false)); // Consulta de un paso.
    get("btnCallbackHell").addEventListener("click", () => query(true)); // Cadena anidada ilustrativa.
    get("btnClearLog").addEventListener("click", () => {
        cancelQuery();
        terminal.replaceChildren();
        output.textContent = "Sin consulta pendiente.";
    });
    userInput.addEventListener("input", () => {
        cancelQuery();
        terminal.replaceChildren();
        output.textContent = "Pulsa Buscar o Cadena para el nuevo ID.";
    });
    function limpiar() {
        cancelGreeting();
        cancelQuery();
        stage.textContent = "Pulsa Ejecutar para probar el callback.";
        output.textContent = "Sin consulta pendiente.";
    }
    window.addEventListener("pagehide", limpiar); // Limpia tareas al abandonar el documento.
    // La plantilla real mueve los controles a una tarjeta continua (.jr-card);
    // en el modo heredado sí puede existir una sección .slide. No se observa null.
    const slide = stage.closest(".slide");
    if (slide && typeof MutationObserver === "function") {
        new MutationObserver(() => {
            if (!slide.classList.contains("active")) limpiar();
        }).observe(slide, {attributes:true, attributeFilter:["class"]});
    }
    // En ambos modos, al ocultar el documento se descarta toda tarea pendiente.
    document.addEventListener("visibilitychange", () => { if (document.hidden) limpiar(); });
    stage.textContent = "Pulsa Ejecutar para probar el callback.";
})();
