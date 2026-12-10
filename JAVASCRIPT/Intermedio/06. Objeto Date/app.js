/**
 * ==============================================================================
 * 🕰️ JAVASCRIPT MASTER LEVEL: EL OBJETO DATE EN JAVASCRIPT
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
    // Cantidad total de diapositivas en la presentación (10 diapositivas)
    totalSlides: 11,
    // Booleano: true para modo diapositivas (slides), false para modo documento continuo
    isPresentationMode: true,
    // Booleano: true si los efectos de sonido sintetizados están activos
    activeScenario: "diaSemana",
    // Estado del reloj astronómico en la analogía (Slide 8: 'snapshot' o 'wheels')
    activeClockState: "snapshot"
};

// --- MÓDULO DE EFECTOS DE SONIDO SINTETIZADOS (Web Audio API) ---
// Clase estática que genera efectos de sonido procedimentales sin requerir archivos mp3 externos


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
        // Obtiene la referencia DOM (toast) para leer o actualizar su estado en la interfaz.
        const toast = document.getElementById("toastNotification");
        // Obtiene la referencia DOM (toastMsg) para leer o actualizar su estado en la interfaz.
        const toastMsg = document.getElementById("toastMsg");
        // Obtiene la referencia DOM (toastIcon) para leer o actualizar su estado en la interfaz.
        const toastIcon = document.getElementById("toastIcon");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!toast || !toastMsg) return;

        toastMsg.textContent = message; // Actualiza contenido en el DOM
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (toastIcon) {
            toastIcon.textContent = isError ? "⚠️" : "✔"; // Actualiza contenido en el DOM
        }

        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        toast.classList.add("active");
        setTimeout(() => {
            // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
            toast.classList.remove("active");
        }, 3000);
    }

    // Carga un preset de código en el textarea del Playground
    static loadPlaygroundPreset(presetKey) {
        // Obtiene la referencia DOM (textarea) para leer o actualizar su estado en la interfaz.
        const textarea = document.getElementById("liveCodeEditor");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!textarea) return;
        const code = CodePresets[presetKey] || "// Código no disponible";
        textarea.value = code;

        // Obtiene la referencia DOM (select) para leer o actualizar su estado en la interfaz.
        const select = document.getElementById("codePresetSelect");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (select && CodePresets[presetKey]) {
            select.value = presetKey;
        }
    }

    // Ejecuta el código del Playground capturando la consola virtual
    static runPlaygroundCode() {
        // Obtiene la referencia DOM (textarea) para leer o actualizar su estado en la interfaz.
        const textarea = document.getElementById("liveCodeEditor");
        // Obtiene la referencia DOM (logsContainer) para leer o actualizar su estado en la interfaz.
        const logsContainer = document.getElementById("consoleLogsContainer");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!textarea || !logsContainer) return;

        // Declara la constante codeToRun con su valor inicial para utilizarla en este bloque lógico.
        const codeToRun = textarea.value;
        logsContainer.innerHTML = ""; // Actualiza contenido en el DOM

        // Función auxiliar para agregar líneas al panel de consola virtual
        const appendVirtualLog = (type, args) => {
            // Crea dinámicamente un elemento DOM en line para insertarlo sin inyectar HTML inseguro.
            const line = document.createElement("div");
            line.className = `log-line ${type}-line`;
            // Crea dinámicamente un elemento DOM en timeSpan para insertarlo sin inyectar HTML inseguro.
            const timeSpan = document.createElement("span");
            timeSpan.className = "log-time";
            timeSpan.textContent = `[${new Date().toLocaleTimeString()}]`; // Actualiza contenido en el DOM
            line.appendChild(timeSpan);

            // Declara la constante contentText con su valor inicial para utilizarla en este bloque lógico.
            const contentText = args.map(arg => {
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (arg instanceof Date) {
                    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
                    return arg.toString();
                }
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (typeof arg === "object" && arg !== null) {
                    try { // Inicia bloque protegido contra errores
                        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
                        return JSON.stringify(arg, null, 2);
                    } catch (e) {
                        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
                        return String(arg);
                    }
                }
                // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
                return String(arg);
            }).join(" ");

            // Declara la constante textNode con su valor inicial para utilizarla en este bloque lógico.
            const textNode = document.createTextNode(" " + contentText);
            line.appendChild(textNode);
            logsContainer.appendChild(line);
            logsContainer.scrollTop = logsContainer.scrollHeight;
        };

        // Guardamos los métodos originales de console
        const originalLog = console.log;
        // Declara la constante originalError con su valor inicial para utilizarla en este bloque lógico.
        const originalError = console.error;
        // Declara la constante originalWarn con su valor inicial para utilizarla en este bloque lógico.
        const originalWarn = console.warn;
        // Declara la constante originalInfo con su valor inicial para utilizarla en este bloque lógico.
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
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Declara la constante targetId con su valor inicial para utilizarla en este bloque lógico.
                const targetId = btn.getAttribute("data-target");
                // Obtiene la referencia DOM (codeEl) para leer o actualizar su estado en la interfaz.
                const codeEl = document.getElementById(targetId);
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
        // Obtiene la referencia DOM (statusDateIntro) para leer o actualizar su estado en la interfaz.
        const statusDateIntro = document.getElementById("testDateIntroStatus");
        // Obtiene la referencia DOM (consoleOutput1) para leer o actualizar su estado en la interfaz.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestDateIntro && consoleOutput1) {
            // Registra el manejador del evento "click" sobre btnTestDateIntro para responder a la interacción sin bloquear el hilo.
            btnTestDateIntro.addEventListener("click", () => {
                // Instancia Date en la constante ahora para gestionar su ciclo de vida o datos.
                const ahora = new Date();
                // Declara la constante dia con su valor inicial para utilizarla en este bloque lógico.
                const dia = ahora.getDate();
                // Declara la constante mes con su valor inicial para utilizarla en este bloque lógico.
                const mes = ahora.getMonth() + 1;
                // Declara la constante anio con su valor inicial para utilizarla en este bloque lógico.
                const anio = ahora.getFullYear();
                // Declara la constante h con su valor inicial para utilizarla en este bloque lógico.
                const h = String(ahora.getHours()).padStart(2, "0");
                // Declara la constante m con su valor inicial para utilizarla en este bloque lógico.
                const m = String(ahora.getMinutes()).padStart(2, "0");
                // Declara la constante s con su valor inicial para utilizarla en este bloque lógico.
                const s = String(ahora.getSeconds()).padStart(2, "0");

                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
        // Obtiene la referencia DOM (allGettersResult) para leer o actualizar su estado en la interfaz.
        const allGettersResult = document.getElementById("allGettersResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCheckAllGetters && allGettersResult) {
            // Registra el manejador del evento "click" sobre btnCheckAllGetters para responder a la interacción sin bloquear el hilo.
            btnCheckAllGetters.addEventListener("click", () => {
                // Instancia Date en la constante d para gestionar su ciclo de vida o datos.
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
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                scenarioBtns.forEach(b => b.classList.remove("active"));
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                btn.classList.add("active");
                AppState.activeScenario = btn.getAttribute("data-scenario");
            });
        });

        // Obtiene la referencia DOM (btnCompareDateModes) para leer o actualizar su estado en la interfaz.
        const btnCompareDateModes = document.getElementById("btnCompareDateModes");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCompareDateModes) {
            // Registra el manejador del evento "click" sobre btnCompareDateModes para responder a la interacción sin bloquear el hilo.
            btnCompareDateModes.addEventListener("click", () => {
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de Flujo de Extracción y Formateo
        const flowTabs = document.querySelectorAll("[data-flow]");
        flowTabs.forEach(tab => {
            // Registra el manejador del evento "click" sobre tab para responder a la interacción sin bloquear el hilo.
            tab.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                flowTabs.forEach(t => t.classList.remove("active"));
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                tab.classList.add("active");
                // Declara la constante viewId con su valor inicial para utilizarla en este bloque lógico.
                const viewId = `flow-view-${tab.getAttribute("data-flow")}`;
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                document.querySelectorAll(".char-detail-view").forEach(v => v.classList.remove("active"));
                // Obtiene la referencia DOM (targetView) para leer o actualizar su estado en la interfaz.
                const targetView = document.getElementById(viewId);
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (targetView) targetView.classList.add("active");
            });
        });

        // Slide 5.1: Botón Árbol Completo de Extracción
        const btnTestExtractionTree = document.getElementById("btnTestExtractionTree");
        // Obtiene la referencia DOM (extractionTreeResult) para leer o actualizar su estado en la interfaz.
        const extractionTreeResult = document.getElementById("extractionTreeResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestExtractionTree && extractionTreeResult) {
            // Registra el manejador del evento "click" sobre btnTestExtractionTree para responder a la interacción sin bloquear el hilo.
            btnTestExtractionTree.addEventListener("click", () => {
                // Instancia Date en la constante d para gestionar su ciclo de vida o datos.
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
        // Obtiene la referencia DOM (padStartResult) para leer o actualizar su estado en la interfaz.
        const padStartResult = document.getElementById("padStartResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestPadStart && padStartResult) {
            // Registra el manejador del evento "click" sobre btnTestPadStart para responder a la interacción sin bloquear el hilo.
            btnTestPadStart.addEventListener("click", () => {
                padStartResult.innerHTML = `
                    <span style="color: var(--amber);">⚠️ Sin padStart:</span> <code>"8:5:9"</code> (Difícil de leer y desalineado)<br>
                    <span style="color: var(--emerald);">✅ Con .padStart(2, "0"):</span> <code>"08:05:09"</code> (Estándar profesional HH:MM:SS)
                `;
            });
        }

        // Slide 5.3: Botón Arrays Indexados en Cero
        const btnTestArrayNames = document.getElementById("btnTestArrayNames");
        // Obtiene la referencia DOM (arrayNamesResult) para leer o actualizar su estado en la interfaz.
        const arrayNamesResult = document.getElementById("arrayNamesResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestArrayNames && arrayNamesResult) {
            // Registra el manejador del evento "click" sobre btnTestArrayNames para responder a la interacción sin bloquear el hilo.
            btnTestArrayNames.addEventListener("click", () => {
                // Instancia Date en la constante d para gestionar su ciclo de vida o datos.
                const d = new Date();
                // Declara la constante dias con su valor inicial para utilizarla en este bloque lógico.
                const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
                // Declara la constante meses con su valor inicial para utilizarla en este bloque lógico.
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
        // Obtiene la referencia DOM (dayArrayResult) para leer o actualizar su estado en la interfaz.
        const dayArrayResult = document.getElementById("dayArrayResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestDayArray && dayArrayResult) {
            // Registra el manejador del evento "click" sobre btnTestDayArray para responder a la interacción sin bloquear el hilo.
            btnTestDayArray.addEventListener("click", () => {
                // Declara la constante dias con su valor inicial para utilizarla en este bloque lógico.
                const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
                // Instancia Date en la constante hoy para gestionar su ciclo de vida o datos.
                const hoy = new Date();
                dayArrayResult.innerHTML = `
                    <code>hoy.getDay() ➔ ${hoy.getDay()} ➔ "${dias[hoy.getDay()]}"</code><br>
                    <small style="color: var(--emerald);">El arreglo comienza con "Domingo" en la posición [0].</small>
                `;
            });
        }

        // Slide 7: Generar Marca de Reloj Digital HH:MM:SS
        const btnTestDigitalClock = document.getElementById("btnTestDigitalClock");
        // Obtiene la referencia DOM (digitalClockResult) para leer o actualizar su estado en la interfaz.
        const digitalClockResult = document.getElementById("digitalClockResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestDigitalClock && digitalClockResult) {
            // Registra el manejador del evento "click" sobre btnTestDigitalClock para responder a la interacción sin bloquear el hilo.
            btnTestDigitalClock.addEventListener("click", () => {
                // Instancia Date en la constante d para gestionar su ciclo de vida o datos.
                const d = new Date();
                // Declara la constante h con su valor inicial para utilizarla en este bloque lógico.
                const h = String(d.getHours()).padStart(2, "0");
                // Declara la constante m con su valor inicial para utilizarla en este bloque lógico.
                const m = String(d.getMinutes()).padStart(2, "0");
                // Declara la constante s con su valor inicial para utilizarla en este bloque lógico.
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
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                clockBtns.forEach(b => b.classList.remove("active"));
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                btn.classList.add("active");
                AppState.activeClockState = btn.getAttribute("data-clock");
                this.updateClockView(AppState.activeClockState);
            });
        });

        // Slide 9: Playground select preset
        const codePresetSelect = document.getElementById("codePresetSelect");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (codePresetSelect) {
            // Registra el manejador del evento "change" sobre codePresetSelect para responder a la interacción sin bloquear el hilo.
            codePresetSelect.addEventListener("change", (e) => {
                this.loadPlaygroundPreset(e.target.value);
            });
        }

        // Slide 9: Botón restaurar preset
        const btnResetCode = document.getElementById("btnResetCode");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnResetCode) {
            // Registra el manejador del evento "click" sobre btnResetCode para responder a la interacción sin bloquear el hilo.
            btnResetCode.addEventListener("click", () => {
                // Declara la constante currentPreset con su valor inicial para utilizarla en este bloque lógico.
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-date-1";
                this.loadPlaygroundPreset(currentPreset);
                this.showToast("Código restaurado");
            });
        }

        // Slide 9: Botón ejecutar código
        const btnRunEditorCode = document.getElementById("btnRunEditorCode");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnRunEditorCode) {
            // Registra el manejador del evento "click" sobre btnRunEditorCode para responder a la interacción sin bloquear el hilo.
            btnRunEditorCode.addEventListener("click", () => {
                this.runPlaygroundCode();
            });
        }

        // Slide 9: Botón limpiar consola
        const btnClearConsole = document.getElementById("btnClearConsole");
        // Obtiene la referencia DOM (logsContainer) para leer o actualizar su estado en la interfaz.
        const logsContainer = document.getElementById("consoleLogsContainer");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnClearConsole && logsContainer) {
            // Registra el manejador del evento "click" sobre btnClearConsole para responder a la interacción sin bloquear el hilo.
            btnClearConsole.addEventListener("click", () => {
                logsContainer.innerHTML = '<div class="log-line info-line"><span class="log-time">[Consola lista]</span> Consola limpiada.</div>'; // Actualiza contenido en el DOM
            });
        }

        // Slide 10: Botones "Cargar en Playground" de los retos
        document.querySelectorAll("[data-load-preset]").forEach(btn => {
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Declara la constante presetKey con su valor inicial para utilizarla en este bloque lógico.
                const presetKey = btn.getAttribute("data-load-preset");
                this.loadPlaygroundPreset(presetKey);
                this.goToSlide(9); // Salta al playground
                this.showToast("Reto cargado en el Playground");
            });
        });

        // Slide 10: Botones "Ver Solución"
        document.querySelectorAll("[data-sol]").forEach(btn => {
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Declara la constante solId con su valor inicial para utilizarla en este bloque lógico.
                const solId = btn.getAttribute("data-sol");
                // Obtiene la referencia DOM (solBox) para leer o actualizar su estado en la interfaz.
                const solBox = document.getElementById(solId);
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (solBox) {
                    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                    solBox.classList.toggle("active");
                    btn.textContent = solBox.classList.contains("active") ? "Ocultar Solución" : "Ver Solución"; // Actualiza contenido en el DOM
                }
            });
        });

        // Slide 10: Reiniciar presentación
        const btnRestart = document.getElementById("btnRestartPresentation");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnRestart) {
            // Registra el manejador del evento "click" sobre btnRestart para responder a la interacción sin bloquear el hilo.
            btnRestart.addEventListener("click", () => {
                this.goToSlide(1);
            });
        }

        // Slide 10: Copiar chuleta rápida en markdown
        const btnCopySummaryCheat = document.getElementById("btnCopySummaryCheat");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCopySummaryCheat) {
            // Registra el manejador del evento "click" sobre btnCopySummaryCheat para responder a la interacción sin bloquear el hilo.
            btnCopySummaryCheat.addEventListener("click", () => {
                // Declara la constante cheatText con su valor inicial para utilizarla en este bloque lógico.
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
        // Obtiene la referencia DOM (terminalTraps) para leer o actualizar su estado en la interfaz.
        const terminalTraps = document.getElementById("terminalTraps");
        // Obtiene la referencia DOM (terminalModern) para leer o actualizar su estado en la interfaz.
        const terminalModern = document.getElementById("terminalModern");
        // Obtiene la referencia DOM (feedbackText) para leer o actualizar su estado en la interfaz.
        const feedbackText = document.getElementById("dateFeedbackText");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!terminalTraps || !terminalModern) return;

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (scenarioKey === "diaSemana") {
            terminalTraps.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; const dia = fecha.getDays();</div>
                <div class="term-line" style="color: var(--rose);">&gt; ❌ Uncaught TypeError: fecha.getDays is not a function</div>
            `;
            terminalModern.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const diaSemana = fecha.getDay(); // En singular</div>
                <div class="term-line" style="color: var(--cyan);">&gt; // Devuelve 0 (Domingo) a 6 (Sábado) ✅</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>getDate() vs. getDay():</strong> Usa <code>getDate()</code> para el número del mes (1-31) y <code>getDay()</code> para el día de la semana (0-6).";
        }
    }

    // Actualiza la visualización de la analogía del Reloj Astronómico en el Slide 8
    static updateClockView(clockState) {
        // Obtiene la referencia DOM (titleRight) para leer o actualizar su estado en la interfaz.
        const titleRight = document.getElementById("clockTitleRight");
        // Obtiene la referencia DOM (subRight) para leer o actualizar su estado en la interfaz.
        const subRight = document.getElementById("clockSubRight");
        // Obtiene la referencia DOM (avatarRight) para leer o actualizar su estado en la interfaz.
        const avatarRight = document.getElementById("clockAvatarRight");
        // Obtiene la referencia DOM (itemsRight) para leer o actualizar su estado en la interfaz.
        const itemsRight = document.getElementById("clockItemsRight");
        // Obtiene la referencia DOM (statusRight) para leer o actualizar su estado en la interfaz.
        const statusRight = document.getElementById("clockStatusRight");
        // Obtiene la referencia DOM (bannerText) para leer o actualizar su estado en la interfaz.
        const bannerText = document.getElementById("clockBannerText");
        // Obtiene la referencia DOM (bannerIcon) para leer o actualizar su estado en la interfaz.
        const bannerIcon = document.getElementById("clockBannerIcon");

        // Obtiene la referencia DOM (itemsLeft) para leer o actualizar su estado en la interfaz.
        const itemsLeft = document.getElementById("clockItemsLeft");
        // Obtiene la referencia DOM (statusLeft) para leer o actualizar su estado en la interfaz.
        const statusLeft = document.getElementById("clockStatusLeft");

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (clockState === "snapshot") {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Al hacer const foto = new Date(), tomas una foto del reloj</div>
                <div class="ws-item">Las agujas dentro de esa variable quedan fijas en ese instante</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusLeft) statusLeft.textContent = "Para saber la hora 5 segundos después, debes tomar una nueva foto";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarRight) avatarRight.textContent = "🕰️";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleRight) titleRight.textContent = "2. Mirar las Agujas en la Foto";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subRight) subRight.textContent = "getHours(), getMinutes() y getSeconds()";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Llamar a getHours() es observar dónde quedó la aguja de las horas</div>
                <div class="ws-item highlight-item">Llamar a getMinutes() o getSeconds() lee el minutero y segundero</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusRight) statusRight.textContent = "Lectura directa e instantánea sin alterar la fotografía original";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerIcon) bannerIcon.textContent = "📸";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerText) {
                bannerText.innerHTML = "<strong>La Fotografía Instantánea:</strong> <code>new Date()</code> captura y congela las agujas del reloj en el milisegundo exacto en que fue invocado."; // Actualiza contenido en el DOM
            }
        } else {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">El reloj tiene dos rueditas mecánicas para Mes y Día de Semana</div>
                <div class="ws-item">Ambas rueditas fueron fabricadas empezando desde el número 0</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusLeft) statusLeft.textContent = "Posición 0 = Enero (en meses) y Posición 0 = Domingo (en semana)";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarRight) avatarRight.textContent = "⚙️";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleRight) titleRight.textContent = "2. Rueditas Indexadas en Cero";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subRight) subRight.textContent = "getMonth() (0-11) y getDay() (0-6)";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">getMonth() lee la ruedita de meses (0 = Enero ... 11 = Diciembre)</div>
                <div class="ws-item highlight-item">getDay() lee la ruedita semanal (0 = Domingo ... 6 = Sábado)</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusRight) statusRight.textContent = "Mientras tanto, la ventanilla getDate() sí cuenta del 1 al 31";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerIcon) bannerIcon.textContent = "⚙️";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
