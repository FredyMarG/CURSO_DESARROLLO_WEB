/**
 * ==============================================================================
 * 🕰️ JAVASCRIPT (INTERMEDIO): EL OBJETO DATE EN JAVASCRIPT
 * ==============================================================================
 * Archivo: app.js
 * Propósito: Motor interactivo de la presentación web, simuladores de tiempo y playground
 * Documentación pedagógica línea por línea para fines de estudio y aprendizaje
 * ==============================================================================
 */

// Activamos el modo estricto en el archivo para garantizar ejecución segura y sin errores silenciosos
"use strict"; // Activa el modo estricto de JavaScript

// --- ESTADO GLOBAL DE LA APLICACIÓN ---
// Objeto que almacena el estado reactivo de la presentación y configuraciones del usuario
const AppState = {
    // Índice de la diapositiva actualmente visible (inicia en 1: Portada)
    currentSlide: 1,
    // Cantidad total de diapositivas en la presentación (13 diapositivas)
    totalSlides: 11,
    // Booleano: true para modo diapositivas (slides), false para modo documento continuo
    isPresentationMode: true,
    activeScenario: "diaSemana",
    // Estado del reloj astronómico en la analogía (Slide 8: 'snapshot' o 'wheels')
    activeClockState: "snapshot"
};



// --- PRESETS DE CÓDIGO PARA EL PLAYGROUND (SLIDE 9 & RETOS) ---
// Diccionario que contiene los códigos interactivos listos para ejecutar en el editor virtual
const CodePresets = {
    // Preset 1: Desglose completo de los 7 métodos Getters
    "preset-date-1": `// ==========================================
// 1. DESGLOSE DE LOS 7 MÉTODOS GETTERS
// ==========================================

const ahora = new Date();

console.log("Instancia completa       :", ahora.toString());
console.log("1. getDate() [Día 1-31]  :", ahora.getDate());
console.log("2. getDay() [Semana 0-6] :", ahora.getDay(), "(0 = Domingo)");
console.log("3. getMonth() [Mes 0-11] :", ahora.getMonth(), "(0 = Enero)");
console.log("4. getFullYear() [YYYY]  :", ahora.getFullYear());
console.log("5. getHours() [0-23]     :", ahora.getHours());
console.log("6. getMinutes() [0-59]   :", ahora.getMinutes());
console.log("7. getSeconds() [0-59]   :", ahora.getSeconds());`,

    // Preset 2: Extracción y formateo práctico (Fecha + Hora)
    "preset-date-2": `// ==========================================
// 2. EXTRACCIÓN Y FORMATEO PRÁCTICO
// ==========================================

const fechaActual = new Date();

const diaMes = fechaActual.getDate();
const mes = fechaActual.getMonth() + 1; // Se suma 1 porque Enero es 0
const anio = fechaActual.getFullYear();

const horas = fechaActual.getHours();
const minutos = fechaActual.getMinutes();
const segundos = fechaActual.getSeconds();

console.log(\`Fecha: \${diaMes}/\${mes}/\${anio} - Hora: \${horas}:\${minutos}:\${segundos}\`);`,

    // Preset 3: Comparativa: Trampas (getDays / getYear) vs. Estándar Moderno
    "preset-date-3": `// ==========================================
// 3. TRAMPAS DE APUNTES VS. ESTÁNDAR MODERNO
// ==========================================

const fecha = new Date("2026-10-29T14:30:00");

// ⚠️ OBSOLETO: getYear() resta 1900 al año actual (Efecto Y2K)
console.log("⚠️ getYear() obsoleto    :", fecha.getYear(), "(Devuelve 126 en vez de 2026)");
console.log("✅ getFullYear() moderno :", fecha.getFullYear(), "(4 dígitos completos)");

// ⚠️ CONFUSO: getMonth() sin sumar 1 muestra Octubre como mes 9
console.log("⚠️ getMonth() crudo      :", fecha.getMonth());
console.log("✅ getMonth() + 1        :", fecha.getMonth() + 1);

// ❌ ERROR: getDays() en plural no existe (es getDay() en singular)
console.log("¿Existe fecha.getDays?   :", typeof fecha.getDays);
console.log("✅ fecha.getDay()        :", fecha.getDay(), "(4 = Jueves)");`,

    // Preset 4: Reloj Digital con String.prototype.padStart(2, "0")
    "preset-date-4": `// ==========================================
// 4. RELOJ DIGITAL CON .padStart(2, "0")
// ==========================================

// Probamos con una hora cuyos números son menores a 10 (08:05:09):
const muestra = new Date("2026-10-29T08:05:09");

const sinFormato = \`\${muestra.getHours()}:\${muestra.getMinutes()}:\${muestra.getSeconds()}\`;

const h = String(muestra.getHours()).padStart(2, "0");
const m = String(muestra.getMinutes()).padStart(2, "0");
const s = String(muestra.getSeconds()).padStart(2, "0");
const conPadStart = \`\${h}:\${m}:\${s}\`;

console.log("Sin padStart (⚠️) :", sinFormato);
console.log("Con padStart (✅) :", conPadStart);`,

    // Preset 5: Nombres de días y meses con Arrays indexados en 0
    "preset-date-5": `// ==========================================
// 5. TRADUCCIÓN DE DÍAS Y MESES CON ARRAYS
// ==========================================

const hoy = new Date();

// Como getDay() y getMonth() empiezan en 0, coinciden con los índices del Array:
const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

console.log("Índice getDay()   :", hoy.getDay(), "➔", dias[hoy.getDay()]);
console.log("Índice getMonth() :", hoy.getMonth(), "➔", meses[hoy.getMonth()]);
console.log(\`Hoy es \${dias[hoy.getDay()]}, \${hoy.getDate()} de \${meses[hoy.getMonth()]} de \${hoy.getFullYear()}\`);`,

    // Preset 6: Unix Epoch y diferencia entre new Date() y Date()
    "preset-date-6": `// ==========================================
// 6. UNIX EPOCH Y 'new Date()' VS 'Date()'
// ==========================================

const instancia = new Date();
const sinNew = Date(); // Sin la palabra 'new'

console.log("Milisegundos desde 1 Ene 1970 UTC :", instancia.getTime());
console.log("Fecha origen Unix Epoch (0 ms)    :", new Date(0).toUTCString());
console.log("Con 'new Date()' (typeof)         :", typeof instancia, "| getDate():", instancia.getDate());
console.log("Sin 'new' -> Date() (typeof)      :", typeof sinNew, "| getDate:", typeof sinNew.getDate);`,

    // Presets de los 3 Retos del Curso
    "preset-ex-date1": `// RETO NIVEL 1 (Junior): Fecha en formato "DD/MM/YYYY"
const hoy = new Date();

const dia = hoy.getDate();
const mes = hoy.getMonth() + 1; // Sumamos 1 porque enero es 0
const anio = hoy.getFullYear(); // Evitamos getYear() para obtener los 4 dígitos

const fechaFormateada = \`\${dia}/\${mes}/\${anio}\`;
console.log("Fecha actual (DD/MM/YYYY):", fechaFormateada);`,

    "preset-ex-date2": `// RETO NIVEL 2 (Semi-Senior): Función obtenerNombreDia(fecha)
function obtenerNombreDia(fecha) {
    // El índice 0 corresponde obligatoriamente a Domingo
    const diasSemana = [
        "Domingo",
        "Lunes",
        "Martes",
        "Miércoles",
        "Jueves",
        "Viernes",
        "Sábado"
    ];

    const indiceDia = fecha.getDay();
    return diasSemana[indiceDia];
}

const miFecha = new Date();
console.log("Hoy es:", obtenerNombreDia(miFecha));
console.log("29 de Octubre de 2026 es:", obtenerNombreDia(new Date("2026-10-29T12:00:00")));`,

    "preset-ex-date3": `// RETO NIVEL 3 (Avanzado): Función flecha relojDigital() con padStart
const relojDigital = () => {
    const ahora = new Date();

    const horas = String(ahora.getHours()).padStart(2, "0");
    const minutos = String(ahora.getMinutes()).padStart(2, "0");
    const segundos = String(ahora.getSeconds()).padStart(2, "0");

    return \`\${horas}:\${minutos}:\${segundos}\`;
};

console.log("Hora exacta en Reloj Digital:", relojDigital());`
};


// --- CONTROLADOR PRINCIPAL DE LA APLICACIÓN (AppController) ---
class AppController { // Define clase
    static init() {
        // Inicializamos los componentes visuales y escuchadores de eventos


        this.bindEvents();

        this.loadPlaygroundPreset("preset-date-1");
    }

    // Genera las bolitas (dots) de la barra inferior de navegación


    // Genera las tarjetas clicables dentro del modal de Visión General (Overview Grid)


    // Actualiza el estado visual: diapositivas activas, barra de progreso e indicadores


    // Salta a una diapositiva específica
    static goToSlide(slideNum) {
        // Delega el salto solicitado por un reto al motor común.
        window.AcademySlides.goToSlide(slideNum);
    }





    // Alterna entre modo presentación (diapositivas) y modo documento corrido


    // Alterna sonido On/Off


    // Abre el modal Overview


    // Cierra el modal Overview


    // Alterna pantalla completa


    // Muestra una notificación flotante (Toast)
    static showToast(message, isError = false) {
        // Referencia el nodo "toastNotification" en toast para leer entradas o reflejar cambios en pantalla.
        const toast = document.getElementById("toastNotification");
        // Referencia el nodo "toastMsg" en toastMsg para leer entradas o reflejar cambios en pantalla.
        const toastMsg = document.getElementById("toastMsg");
        // Referencia el nodo "toastIcon" en toastIcon para leer entradas o reflejar cambios en pantalla.
        const toastIcon = document.getElementById("toastIcon");
        // Corta la ejecución temprana si falta toast || !toastMsg para evitar referencias nulas.
        if (!toast || !toastMsg) return;

        toastMsg.textContent = message; // Actualiza contenido en el DOM
        // Bifurca la lógica cuando se cumple (toastIcon).
        if (toastIcon) {
            toastIcon.textContent = isError ? "⚠️" : "✔"; // Actualiza contenido en el DOM
        }

        // Muestra la notificación emergente activando su estado visible.
        toast.classList.add("active");
        setTimeout(() => {
            // Oculta la notificación emergente tras expirar su temporizador.
            toast.classList.remove("active");
        }, 3000);
    }

    // Carga un preset de código en el textarea del Playground
    static loadPlaygroundPreset(presetKey) {
        // Referencia el nodo "liveCodeEditor" en textarea para leer entradas o reflejar cambios en pantalla.
        const textarea = document.getElementById("liveCodeEditor");
        // Corta la ejecución temprana si falta textarea para evitar referencias nulas.
        if (!textarea) return;
        const code = CodePresets[presetKey] || "// Código no disponible";
        textarea.value = code;

        // Referencia el nodo "codePresetSelect" en select para leer entradas o reflejar cambios en pantalla.
        const select = document.getElementById("codePresetSelect");
        // Bifurca la lógica cuando se cumple (select && CodePresets[presetKey]).
        if (select && CodePresets[presetKey]) {
            select.value = presetKey;
        }
    }

    // Ejecuta el código del Playground capturando la consola virtual
    static runPlaygroundCode() {
        // Referencia el nodo "liveCodeEditor" en textarea para leer entradas o reflejar cambios en pantalla.
        const textarea = document.getElementById("liveCodeEditor");
        // Referencia el nodo "consoleLogsContainer" en logsContainer para leer entradas o reflejar cambios en pantalla.
        const logsContainer = document.getElementById("consoleLogsContainer");
        // Corta la ejecución temprana si falta textarea || !logsContainer para evitar referencias nulas.
        if (!textarea || !logsContainer) return;

        // Captura el valor actual ingresado en el control para procesarlo en codeToRun.
        const codeToRun = textarea.value;
        logsContainer.innerHTML = ""; // Actualiza contenido en el DOM

        // Función auxiliar para agregar líneas al panel de consola virtual
        const appendVirtualLog = (type, args) => {
            // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
            const line = document.createElement("div");
            line.className = `log-line ${type}-line`;
            // Construye un nodo <span> en memoria para renderizar el resultado sin usar innerHTML.
            const timeSpan = document.createElement("span");
            timeSpan.className = "log-time";
            timeSpan.textContent = `[${new Date().toLocaleTimeString()}]`; // Actualiza contenido en el DOM
            line.appendChild(timeSpan);

            // Constante contentText: almacena la función flecha que procesa esta acción en 06. Objeto Date.
            const contentText = args.map(arg => {
                // Bifurca la lógica cuando se cumple (arg instanceof Date).
                if (arg instanceof Date) {
                    // Entrega arg.toString() al invocador.
                    return arg.toString();
                }
                // Compara valor y tipo sin coerción implícita (typeof arg === "object" && arg !== null).
                if (typeof arg === "object" && arg !== null) {
                    try { // Inicia bloque protegido contra errores
                        // Serializa la estructura en memoria a formato JSON válido para almacenamiento o envío.
                        return JSON.stringify(arg, null, 2);
                    } catch (e) {
                        // Entrega String(arg) al invocador.
                        return String(arg);
                    }
                }
                // Entrega String(arg) al invocador.
                return String(arg);
            }).join(" ");

            // Prepara textNode con el valor derivado de document.createTextNode(" " + contentText).
            const textNode = document.createTextNode(" " + contentText);
            line.appendChild(textNode);
            logsContainer.appendChild(line);
            logsContainer.scrollTop = logsContainer.scrollHeight;
        };

        // Guardamos los métodos originales de console
        const originalLog = console.log;
        // Prepara originalError con el valor derivado de console.error.
        const originalError = console.error;
        // Prepara originalWarn con el valor derivado de console.warn.
        const originalWarn = console.warn;
        // Prepara originalInfo con el valor derivado de console.info.
        const originalInfo = console.info;

        try { // Inicia bloque protegido contra errores
            // Sobrescribimos console para interceptar la salida
            console.log = (...args) => { // Imprime salida en consola
                originalLog(...args);
                appendVirtualLog("info", args);
            };
            console.error = (...args) => { // Imprime salida en consola
                originalError(...args);
                appendVirtualLog("error", args);
            };
            console.warn = (...args) => { // Imprime salida en consola
                originalWarn(...args);
                appendVirtualLog("warn", args);
            };
            console.info = (...args) => { // Imprime salida en consola
                originalInfo(...args);
                appendVirtualLog("info", args);
            };

            // Ejecutamos el código con Function para aislar ámbito
            const runFn = new Function(codeToRun);
            runFn();

            AppController.showToast("Código ejecutado con éxito");
        } catch (err) {
            console.error("Excepción:", err.name, "-", err.message); // Imprime salida en consola
            AppController.showToast("Error al ejecutar código", true);
        } finally {
            // Restauramos los métodos originales de console
            console.log = originalLog; // Imprime salida en consola
            console.error = originalError; // Imprime salida en consola
            console.warn = originalWarn; // Imprime salida en consola
            console.info = originalInfo; // Imprime salida en consola
        }
    }

    // Vincula todos los escuchadores de eventos
    static bindEvents() {
        // El motor común gestiona navegación y atajos; conservamos los eventos de las prácticas.
        document.querySelectorAll(".btn-copy-code").forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Prepara targetId con el valor derivado de btn.getAttribute("data-target").
                const targetId = btn.getAttribute("data-target");
                // Referencia el nodo targetId en codeEl para leer entradas o reflejar cambios en pantalla.
                const codeEl = document.getElementById(targetId);
                // Bifurca la lógica cuando se cumple (codeEl).
                if (codeEl) {
                    navigator.clipboard.writeText(codeEl.textContent.trim()).then(() => { // Actualiza contenido en el DOM
                        this.showToast("Código copiado al portapapeles");
                    });
                }
            });
        });

        // ----------------------------------------------------------------------
        // INTERACCIONES ESPECÍFICAS DE SLIDES
        // ----------------------------------------------------------------------

        // Slide 2: Capturar Fecha y Hora Actual en Vivo
        const btnTestDateIntro = document.getElementById("btnTestDateIntro");
        // Referencia el nodo "testDateIntroStatus" en statusDateIntro para leer entradas o reflejar cambios en pantalla.
        const statusDateIntro = document.getElementById("testDateIntroStatus");
        // Referencia el nodo "console-output-1" en consoleOutput1 para leer entradas o reflejar cambios en pantalla.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Bifurca la lógica cuando se cumple (btnTestDateIntro && consoleOutput1).
        if (btnTestDateIntro && consoleOutput1) {
            // Escucha el evento "click" en btnTestDateIntro para actualizar el estado y la vista ante la interacción.
            btnTestDateIntro.addEventListener("click", () => {
                // Obtiene la marca temporal actual en ahora para formatear o medir el instante.
                const ahora = new Date();
                // Prepara dia con el valor derivado de ahora.getDate().
                const dia = ahora.getDate();
                // Prepara mes con el valor derivado de ahora.getMonth() + 1.
                const mes = ahora.getMonth() + 1;
                // Prepara anio con el valor derivado de ahora.getFullYear().
                const anio = ahora.getFullYear();
                // Prepara h con el valor derivado de String(ahora.getHours()).padStart(2, "0").
                const h = String(ahora.getHours()).padStart(2, "0");
                // Prepara m con el valor derivado de String(ahora.getMinutes()).padStart(2, "0").
                const m = String(ahora.getMinutes()).padStart(2, "0");
                // Prepara s con el valor derivado de String(ahora.getSeconds()).padStart(2, "0").
                const s = String(ahora.getSeconds()).padStart(2, "0");

                // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
                if (statusDateIntro) statusDateIntro.textContent = "Instanciado con éxito";
                consoleOutput1.innerHTML = `
                    <div class="term-line" style="color: var(--cyan);">&gt; const fechaActual = new Date(); // Epoch: ${ahora.getTime()} ms</div>
                    <div class="term-line" style="color: var(--emerald);">&gt; Fecha: ${dia}/${mes}/${anio} - Hora: ${h}:${m}:${s}</div>
                `;
                this.showToast("Marca temporal capturada en vivo");
            });
        }

        // Slide 3: Extraer los 7 Métodos Getters en Tiempo Real
        const btnCheckAllGetters = document.getElementById("btnCheckAllGetters");
        // Referencia el nodo "allGettersResult" en allGettersResult para leer entradas o reflejar cambios en pantalla.
        const allGettersResult = document.getElementById("allGettersResult");
        // Bifurca la lógica cuando se cumple (btnCheckAllGetters && allGettersResult).
        if (btnCheckAllGetters && allGettersResult) {
            // Escucha el evento "click" en btnCheckAllGetters para actualizar el estado y la vista ante la interacción.
            btnCheckAllGetters.addEventListener("click", () => {
                // Obtiene la marca temporal actual en d para formatear o medir el instante.
                const d = new Date();
                allGettersResult.innerHTML = `
                    <code>getDate(): ${d.getDate()}</code> |
                    <code>getDay(): ${d.getDay()}</code> |
                    <code>getMonth(): ${d.getMonth()} (+1 = ${d.getMonth() + 1})</code> |
                    <code>getFullYear(): ${d.getFullYear()}</code><br>
                    <code>getHours(): ${d.getHours()}</code> |
                    <code>getMinutes(): ${d.getMinutes()}</code> |
                    <code>getSeconds(): ${d.getSeconds()}</code><br>
                    <small style="color: var(--emerald);">Los 7 valores fueron extraídos de la instancia actual new Date() en tu navegador.</small>
                `;
            });
        }

        // Slide 4: Comparador de Trampas vs Estándar Moderno
        const scenarioBtns = document.querySelectorAll("[data-scenario]");
        scenarioBtns.forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                scenarioBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeScenario = btn.getAttribute("data-scenario");
            });
        });

        // Referencia el nodo "btnCompareDateModes" en btnCompareDateModes para leer entradas o reflejar cambios en pantalla.
        const btnCompareDateModes = document.getElementById("btnCompareDateModes");
        // Bifurca la lógica cuando se cumple (btnCompareDateModes).
        if (btnCompareDateModes) {
            // Escucha el evento "click" en btnCompareDateModes para actualizar el estado y la vista ante la interacción.
            btnCompareDateModes.addEventListener("click", () => {
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de Flujo de Extracción y Formateo
        const flowTabs = document.querySelectorAll("[data-flow]");
        flowTabs.forEach(tab => {
            // Escucha el evento "click" en tab para actualizar el estado y la vista ante la interacción.
            tab.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                flowTabs.forEach(t => t.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                tab.classList.add("active");
                // Prepara viewId con el valor derivado de `flow-view-${tab.getAttribute("data-flow")}`.
                const viewId = `flow-view-${tab.getAttribute("data-flow")}`;
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                document.querySelectorAll(".char-detail-view").forEach(v => v.classList.remove("active"));
                // Referencia el nodo viewId en targetView para leer entradas o reflejar cambios en pantalla.
                const targetView = document.getElementById(viewId);
                // Marca visualmente este control como activo tras la selección.
                if (targetView) targetView.classList.add("active");
            });
        });

        // Slide 5.1: Botón Árbol Completo de Extracción
        const btnTestExtractionTree = document.getElementById("btnTestExtractionTree");
        // Referencia el nodo "extractionTreeResult" en extractionTreeResult para leer entradas o reflejar cambios en pantalla.
        const extractionTreeResult = document.getElementById("extractionTreeResult");
        // Bifurca la lógica cuando se cumple (btnTestExtractionTree && extractionTreeResul).
        if (btnTestExtractionTree && extractionTreeResult) {
            // Escucha el evento "click" en btnTestExtractionTree para actualizar el estado y la vista ante la interacción.
            btnTestExtractionTree.addEventListener("click", () => {
                // Obtiene la marca temporal actual en d para formatear o medir el instante.
                const d = new Date();
                extractionTreeResult.innerHTML = `
                    <span style="color: var(--cyan);">📅 Calendario:</span> <code>getDate()=${d.getDate()} | getMonth()=${d.getMonth()} | getFullYear()=${d.getFullYear()}</code><br>
                    <span style="color: var(--emerald);">📆 Semana:</span> <code>getDay()=${d.getDay()}</code> &nbsp;|&nbsp;
                    <span style="color: var(--amber);">⌚ Reloj 24h:</span> <code>${d.getHours()}h : ${d.getMinutes()}m : ${d.getSeconds()}s</code>
                `;
            });
        }

        // Slide 5.2: Botón padStart(2, "0")
        const btnTestPadStart = document.getElementById("btnTestPadStart");
        // Referencia el nodo "padStartResult" en padStartResult para leer entradas o reflejar cambios en pantalla.
        const padStartResult = document.getElementById("padStartResult");
        // Bifurca la lógica cuando se cumple (btnTestPadStart && padStartResult).
        if (btnTestPadStart && padStartResult) {
            // Escucha el evento "click" en btnTestPadStart para actualizar el estado y la vista ante la interacción.
            btnTestPadStart.addEventListener("click", () => {
                padStartResult.innerHTML = `
                    <span style="color: var(--amber);">⚠️ Sin padStart:</span> <code>"8:5:9"</code> (Difícil de leer y desalineado)<br>
                    <span style="color: var(--emerald);">✅ Con .padStart(2, "0"):</span> <code>"08:05:09"</code> (Estándar profesional HH:MM:SS)
                `;
            });
        }

        // Slide 5.3: Botón Arrays Indexados en Cero
        const btnTestArrayNames = document.getElementById("btnTestArrayNames");
        // Referencia el nodo "arrayNamesResult" en arrayNamesResult para leer entradas o reflejar cambios en pantalla.
        const arrayNamesResult = document.getElementById("arrayNamesResult");
        // Bifurca la lógica cuando se cumple (btnTestArrayNames && arrayNamesResult).
        if (btnTestArrayNames && arrayNamesResult) {
            // Escucha el evento "click" en btnTestArrayNames para actualizar el estado y la vista ante la interacción.
            btnTestArrayNames.addEventListener("click", () => {
                // Obtiene la marca temporal actual en d para formatear o medir el instante.
                const d = new Date();
                // Constante dias: inicializa el arreglo de elementos (["Domingo", "Lunes", "Martes", "Miércole…).
                const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
                // Constante meses: inicializa el arreglo de elementos (["Enero", "Febrero", "Marzo", "Abril", "…).
                const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
                arrayNamesResult.innerHTML = `
                    <code>dias[${d.getDay()}] ➔ "${dias[d.getDay()]}"</code> |
                    <code>meses[${d.getMonth()}] ➔ "${meses[d.getMonth()]}"</code><br>
                    <small style="color: var(--emerald);">Los índices 0-6 y 0-11 encajan de forma directa sin sumar ni restar nada.</small>
                `;
            });
        }

        // Slide 7: Obtener Día de la Semana en Vivo
        const btnTestDayArray = document.getElementById("btnTestDayArray");
        // Referencia el nodo "dayArrayResult" en dayArrayResult para leer entradas o reflejar cambios en pantalla.
        const dayArrayResult = document.getElementById("dayArrayResult");
        // Bifurca la lógica cuando se cumple (btnTestDayArray && dayArrayResult).
        if (btnTestDayArray && dayArrayResult) {
            // Escucha el evento "click" en btnTestDayArray para actualizar el estado y la vista ante la interacción.
            btnTestDayArray.addEventListener("click", () => {
                // Constante dias: inicializa el arreglo de elementos (["Domingo", "Lunes", "Martes", "Miércole…).
                const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
                // Obtiene la marca temporal actual en hoy para formatear o medir el instante.
                const hoy = new Date();
                dayArrayResult.innerHTML = `
                    <code>hoy.getDay() ➔ ${hoy.getDay()} ➔ "${dias[hoy.getDay()]}"</code><br>
                    <small style="color: var(--emerald);">El arreglo comienza con "Domingo" en la posición [0].</small>
                `;
            });
        }

        // Slide 7: Generar Marca de Reloj Digital HH:MM:SS
        const btnTestDigitalClock = document.getElementById("btnTestDigitalClock");
        // Referencia el nodo "digitalClockResult" en digitalClockResult para leer entradas o reflejar cambios en pantalla.
        const digitalClockResult = document.getElementById("digitalClockResult");
        // Bifurca la lógica cuando se cumple (btnTestDigitalClock && digitalClockResult).
        if (btnTestDigitalClock && digitalClockResult) {
            // Escucha el evento "click" en btnTestDigitalClock para actualizar el estado y la vista ante la interacción.
            btnTestDigitalClock.addEventListener("click", () => {
                // Obtiene la marca temporal actual en d para formatear o medir el instante.
                const d = new Date();
                // Prepara h con el valor derivado de String(d.getHours()).padStart(2, "0").
                const h = String(d.getHours()).padStart(2, "0");
                // Prepara m con el valor derivado de String(d.getMinutes()).padStart(2, "0").
                const m = String(d.getMinutes()).padStart(2, "0");
                // Prepara s con el valor derivado de String(d.getSeconds()).padStart(2, "0").
                const s = String(d.getSeconds()).padStart(2, "0");
                digitalClockResult.innerHTML = `
                    <code>relojDigital() ➔ "${h}:${m}:${s}"</code><br>
                    <small style="color: var(--cyan);">Pulsa varias veces para ver avanzar el segundero formateado a 2 dígitos.</small>
                `;
            });
        }

        // Slide 8: Metáfora del Reloj Astronómico de Pared
        const clockBtns = document.querySelectorAll("[data-clock]");
        clockBtns.forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                clockBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeClockState = btn.getAttribute("data-clock");
                this.updateClockView(AppState.activeClockState);
            });
        });

        // Slide 9: Playground select preset
        const codePresetSelect = document.getElementById("codePresetSelect");
        // Bifurca la lógica cuando se cumple (codePresetSelect).
        if (codePresetSelect) {
            // Escucha el evento "change" en codePresetSelect para actualizar el estado y la vista ante la interacción.
            codePresetSelect.addEventListener("change", (e) => {
                this.loadPlaygroundPreset(e.target.value);
            });
        }

        // Slide 9: Botón restaurar preset
        const btnResetCode = document.getElementById("btnResetCode");
        // Bifurca la lógica cuando se cumple (btnResetCode).
        if (btnResetCode) {
            // Escucha el evento "click" en btnResetCode para actualizar el estado y la vista ante la interacción.
            btnResetCode.addEventListener("click", () => {
                // Captura el valor actual ingresado en el control para procesarlo en currentPreset.
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-date-1";
                this.loadPlaygroundPreset(currentPreset);
                this.showToast("Código restaurado");
            });
        }

        // Slide 9: Botón ejecutar código
        const btnRunEditorCode = document.getElementById("btnRunEditorCode");
        // Bifurca la lógica cuando se cumple (btnRunEditorCode).
        if (btnRunEditorCode) {
            // Escucha el evento "click" en btnRunEditorCode para actualizar el estado y la vista ante la interacción.
            btnRunEditorCode.addEventListener("click", () => {
                this.runPlaygroundCode();
            });
        }

        // Slide 9: Botón limpiar consola
        const btnClearConsole = document.getElementById("btnClearConsole");
        // Referencia el nodo "consoleLogsContainer" en logsContainer para leer entradas o reflejar cambios en pantalla.
        const logsContainer = document.getElementById("consoleLogsContainer");
        // Bifurca la lógica cuando se cumple (btnClearConsole && logsContainer).
        if (btnClearConsole && logsContainer) {
            // Escucha el evento "click" en btnClearConsole para actualizar el estado y la vista ante la interacción.
            btnClearConsole.addEventListener("click", () => {
                logsContainer.innerHTML = '<div class="log-line info-line"><span class="log-time">[Consola lista]</span> Consola limpiada.</div>'; // Actualiza contenido en el DOM
            });
        }

        // Slide 10: Botones "Cargar en Playground" de los retos
        document.querySelectorAll("[data-load-preset]").forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Prepara presetKey con el valor derivado de btn.getAttribute("data-load-preset").
                const presetKey = btn.getAttribute("data-load-preset");
                this.loadPlaygroundPreset(presetKey);
                this.goToSlide(9); // Salta al playground
                this.showToast("Reto cargado en el Playground");
            });
        });

        // Slide 10: Botones "Ver Solución"
        document.querySelectorAll("[data-sol]").forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Prepara solId con el valor derivado de btn.getAttribute("data-sol").
                const solId = btn.getAttribute("data-sol");
                // Referencia el nodo solId en solBox para leer entradas o reflejar cambios en pantalla.
                const solBox = document.getElementById(solId);
                // Bifurca la lógica cuando se cumple (solBox).
                if (solBox) {
                    // Ejecuta esta operación dentro del flujo interactivo (solBox.classList.toggle("active");).
                    solBox.classList.toggle("active");
                    btn.textContent = solBox.classList.contains("active") ? "Ocultar Solución" : "Ver Solución"; // Actualiza contenido en el DOM
                }
            });
        });

        // Slide 10: Reiniciar presentación
        const btnRestart = document.getElementById("btnRestartPresentation");
        // Bifurca la lógica cuando se cumple (btnRestart).
        if (btnRestart) {
            // Escucha el evento "click" en btnRestart para actualizar el estado y la vista ante la interacción.
            btnRestart.addEventListener("click", () => {
                this.goToSlide(1);
            });
        }

        // Slide 10: Copiar chuleta rápida en markdown
        const btnCopySummaryCheat = document.getElementById("btnCopySummaryCheat");
        // Bifurca la lógica cuando se cumple (btnCopySummaryCheat).
        if (btnCopySummaryCheat) {
            // Escucha el evento "click" en btnCopySummaryCheat para actualizar el estado y la vista ante la interacción.
            btnCopySummaryCheat.addEventListener("click", () => {
                // Prepara cheatText con el valor derivado de `# GUÍA MAESTRA: EL OBJETO DATE EN JAVASCRIP….
                const cheatText = `# GUÍA MAESTRA: EL OBJETO DATE EN JAVASCRIPT

1. **Instanciación Obligatoria:**
   \`const ahora = new Date();\` (Almacena milisegundos desde el 1 de enero de 1970 UTC).

2. **Los 7 Métodos de Extracción (Getters):**
   - \`getDate()\`: Día del mes (\`1\` al \`31\`).
   - \`getDay()\`: Día de la semana (\`0\` Domingo a \`6\` Sábado). ¡En singular!
   - \`getMonth()\`: Mes del año (\`0\` Enero a \`11\` Diciembre). Sumar \`+ 1\` para formato numérico.
   - \`getFullYear()\`: Año completo de 4 dígitos (ej. \`2026\`). Nunca usar el obsoleto \`getYear()\`.
   - \`getHours()\`, \`getMinutes()\`, \`getSeconds()\`: Hora (0-23), minutos (0-59) y segundos (0-59).

3. **Formateo de Reloj Digital con padStart:**
   \`\`\`javascript
   const min = String(ahora.getMinutes()).padStart(2, "0");
   \`\`\`

4. **Traducción con Arreglos:**
   \`\`\`javascript
   const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
   const nombreHoy = dias[ahora.getDay()];
   \`\`\`
`;
                navigator.clipboard.writeText(cheatText).then(() => {
                    this.showToast("Chuleta Markdown copiada al portapapeles");
                });
            });
        }
    }

    // Ejecuta la simulación comparativa entre Trampas y Estándar Moderno en el Slide 4
    static runScenarioSimulation(scenarioKey) {
        // Referencia el nodo "terminalTraps" en terminalTraps para leer entradas o reflejar cambios en pantalla.
        const terminalTraps = document.getElementById("terminalTraps");
        // Referencia el nodo "terminalModern" en terminalModern para leer entradas o reflejar cambios en pantalla.
        const terminalModern = document.getElementById("terminalModern");
        // Referencia el nodo "dateFeedbackText" en feedbackText para leer entradas o reflejar cambios en pantalla.
        const feedbackText = document.getElementById("dateFeedbackText");
        // Corta la ejecución temprana si falta terminalTraps || !terminalModern para evitar referencias nulas.
        if (!terminalTraps || !terminalModern) return;

        // Compara valor y tipo sin coerción implícita (scenarioKey === "diaSemana").
        if (scenarioKey === "diaSemana") {
            terminalTraps.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; const dia = fecha.getDays();</div>
                <div class="term-line" style="color: var(--rose);">&gt; ❌ Uncaught TypeError: fecha.getDays is not a function</div>
            `;
            terminalModern.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const diaSemana = fecha.getDay(); // En singular</div>
                <div class="term-line" style="color: var(--cyan);">&gt; // Devuelve 0 (Domingo) a 6 (Sábado) ✅</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText) feedbackText.innerHTML = "<str).
            if (feedbackText) feedbackText.innerHTML = "<strong>getDays() vs. getDay():</strong> En apuntes suele escribirse con 's' al final por error, pero en JavaScript oficial es singular: <code>getDay()</code>.";
        } else if (scenarioKey === "anio") {
            terminalTraps.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; const anio = new Date("2026-10-29").getYear();</div>
                <div class="term-line" style="color: var(--rose);">&gt; // Devuelve: 126 (Porque calcula 2026 - 1900) ⚠️</div>
            `;
            terminalModern.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const anio = new Date("2026-10-29").getFullYear();</div>
                <div class="term-line" style="color: var(--cyan);">&gt; // Devuelve: 2026 (Año completo de 4 dígitos) ✅</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText) feedbackText.innerHTML = "<str).
            if (feedbackText) feedbackText.innerHTML = "<strong>getYear() vs. getFullYear():</strong> <code>getYear()</code> está desaprobado por el Efecto Y2K; usa siempre <code>getFullYear()</code>.";
        } else if (scenarioKey === "mes") {
            terminalTraps.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; // Fecha: 29 de Octubre de 2026</div>
                <div class="term-line" style="color: var(--rose);">&gt; fecha.getMonth(); ➔ Devuelve 9 (Parece Septiembre) ⚠️</div>
            `;
            terminalModern.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; // Ajustado para lectura humana (1 a 12):</div>
                <div class="term-line" style="color: var(--cyan);">&gt; fecha.getMonth() + 1; ➔ Devuelve 10 (Octubre) ✅</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Indexación del Mes:</strong> Como Enero es el mes <code>0</code>, recuerda sumar <code>+ 1</code> cuando armes cadenas numéricas como <code>DD/MM/YYYY</code>.";
        } else if (scenarioKey === "diaMes") {
            terminalTraps.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; // Queriendo mostrar "29 de octubre":</div>
                <div class="term-line" style="color: var(--rose);">&gt; fecha.getDay(); ➔ Devuelve 4 (Día de la semana, no del mes) ❌</div>
            `;
            terminalModern.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; // Método correcto para el número del calendario (1-31):</div>
                <div class="term-line" style="color: var(--cyan);">&gt; fecha.getDate(); ➔ Devuelve 29 ✅</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText) feedbackText.innerHTML = "<str).
            if (feedbackText) feedbackText.innerHTML = "<strong>getDate() vs. getDay():</strong> Usa <code>getDate()</code> para el número del mes (1-31) y <code>getDay()</code> para el día de la semana (0-6).";
        }
    }

    // Actualiza la visualización de la analogía del Reloj Astronómico en el Slide 8
    static updateClockView(clockState) {
        // Referencia el nodo "clockTitleRight" en titleRight para leer entradas o reflejar cambios en pantalla.
        const titleRight = document.getElementById("clockTitleRight");
        // Referencia el nodo "clockSubRight" en subRight para leer entradas o reflejar cambios en pantalla.
        const subRight = document.getElementById("clockSubRight");
        // Referencia el nodo "clockAvatarRight" en avatarRight para leer entradas o reflejar cambios en pantalla.
        const avatarRight = document.getElementById("clockAvatarRight");
        // Referencia el nodo "clockItemsRight" en itemsRight para leer entradas o reflejar cambios en pantalla.
        const itemsRight = document.getElementById("clockItemsRight");
        // Referencia el nodo "clockStatusRight" en statusRight para leer entradas o reflejar cambios en pantalla.
        const statusRight = document.getElementById("clockStatusRight");
        // Referencia el nodo "clockBannerText" en bannerText para leer entradas o reflejar cambios en pantalla.
        const bannerText = document.getElementById("clockBannerText");
        // Referencia el nodo "clockBannerIcon" en bannerIcon para leer entradas o reflejar cambios en pantalla.
        const bannerIcon = document.getElementById("clockBannerIcon");

        // Referencia el nodo "clockItemsLeft" en itemsLeft para leer entradas o reflejar cambios en pantalla.
        const itemsLeft = document.getElementById("clockItemsLeft");
        // Referencia el nodo "clockStatusLeft" en statusLeft para leer entradas o reflejar cambios en pantalla.
        const statusLeft = document.getElementById("clockStatusLeft");

        // Compara valor y tipo sin coerción implícita (clockState === "snapshot").
        if (clockState === "snapshot") {
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Al hacer const foto = new Date(), tomas una foto del reloj</div>
                <div class="ws-item">Las agujas dentro de esa variable quedan fijas en ese instante</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusLeft) statusLeft.textContent = "Para saber la hora 5 segundos después, debes tomar una nueva foto";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "🕰️";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "2. Mirar las Agujas en la Foto";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "getHours(), getMinutes() y getSeconds()";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Llamar a getHours() es observar dónde quedó la aguja de las horas</div>
                <div class="ws-item highlight-item">Llamar a getMinutes() o getSeconds() lee el minutero y segundero</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Lectura directa e instantánea sin alterar la fotografía original";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "📸";
            // Bifurca la lógica cuando se cumple (bannerText).
            if (bannerText) {
                bannerText.innerHTML = "<strong>La Fotografía Instantánea:</strong> <code>new Date()</code> captura y congela las agujas del reloj en el milisegundo exacto en que fue invocado."; // Actualiza contenido en el DOM
            }
        } else {
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">El reloj tiene dos rueditas mecánicas para Mes y Día de Semana</div>
                <div class="ws-item">Ambas rueditas fueron fabricadas empezando desde el número 0</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusLeft) statusLeft.textContent = "Posición 0 = Enero (en meses) y Posición 0 = Domingo (en semana)";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "⚙️";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "2. Rueditas Indexadas en Cero";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "getMonth() (0-11) y getDay() (0-6)";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">getMonth() lee la ruedita de meses (0 = Enero ... 11 = Diciembre)</div>
                <div class="ws-item highlight-item">getDay() lee la ruedita semanal (0 = Domingo ... 6 = Sábado)</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Mientras tanto, la ventanilla getDate() sí cuenta del 1 al 31";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "⚙️";
            // Bifurca la lógica cuando se cumple (bannerText).
            if (bannerText) {
                bannerText.innerHTML = "<strong>Las Rueditas en Cero:</strong> Tanto <code>getMonth()</code> como <code>getDay()</code> arrancan en la posición <code>0</code>, encajando directo con los índices de un Array."; // Actualiza contenido en el DOM
            }
        }
    }
}

// Inicializamos la aplicación interactiva cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    AppController.init();
});
