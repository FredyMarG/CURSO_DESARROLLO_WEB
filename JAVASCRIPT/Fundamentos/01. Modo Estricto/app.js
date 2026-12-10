/**
 * ==============================================================================
 * JAVASCRIPT (FUNDAMENTOS): EL MODO ESTRICTO ("use strict")
 * Archivo: app.js
 * Lógica Interactiva, Simuladores Sloppy vs Strict, Consola Virtual y Navegación
 * Documentación pedagógica línea por línea para fines de estudio y aprendizaje
 * ==============================================================================
 */

// --- ESTADO GLOBAL DE LA APLICACIÓN ---
// Objeto que almacena el estado reactivo de la presentación y configuraciones del usuario
const AppState = {
    // Índice de la diapositiva actualmente visible (inicia en 1: Portada)
    currentSlide: 1,
    // Cantidad total de diapositivas en la presentación
    totalSlides: 11,
    // Booleano: true para modo diapositivas (slides), false para modo documento continuo
    isPresentationMode: true,
    // Indicador heredado de configuración visual (sin audio en la interfaz).
};

// Indicador heredado de configuración visual (sin audio en la interfaz).
// Indicador heredado de configuración visual (sin audio en la interfaz).

// --- MÓDULO DE TOAST NOTIFICATIONS (Alertas flotantes) ---
// Muestra una notificación temporal en la esquina inferior con un mensaje y un icono
function showToast(message, icon = "✔") { // Define función reutilizable
    const toast = document.getElementById("toastNotification"); // Declara e inicializa variable local
    const toastMsg = document.getElementById("toastMsg"); // Declara e inicializa variable local
    const toastIcon = document.getElementById("toastIcon"); // Declara e inicializa variable local

    if (!toast || !toastMsg) return; // Evalúa condición lógica

    toastMsg.textContent = message; // Actualiza contenido en el DOM
    if (toastIcon) toastIcon.textContent = icon; // Evalúa condición lógica

    // Aplica classList.add("active") sobre toast para actualizar su estado visual en el DOM.
    toast.classList.add("active");
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        // Aplica classList.remove("active") sobre toast para actualizar su estado visual en el DOM.
        toast.classList.remove("active");
    }, 2800);
}

// --- MÓDULO DE CONTROLADOR DE PRESENTACIÓN ---
// Gestiona el ciclo de vida de las diapositivas, transiciones, teclado y controles
// Los retos solicitan el salto al motor común, sin un segundo controlador.
class PresentationController {
    static goToSlide(slideNum) {
        window.AcademySlides.goToSlide(slideNum); // Abre la práctica indicada.
    }
}

// --- MÓDULO 1: DEMOSTRACIÓN DE DIRECTIVA INTRODUCTORIA (SLIDE 2) ---
function initSlide2Demo() { // Define función reutilizable
    const btnTest = document.getElementById("btnTestStrictIntro"); // Declara e inicializa variable local
    const consoleOut = document.getElementById("console-output-1"); // Declara e inicializa variable local
    const status = document.getElementById("testStrictIntroStatus"); // Declara e inicializa variable local

    if (!btnTest || !consoleOut) return; // Evalúa condición lógica

    btnTest.addEventListener("click", () => { // Registra escuchador de evento en el DOM
        let resultado = ""; // Declara e inicializa variable local
        try { // Inicia bloque protegido contra errores
            // Evaluamos una función en modo estricto que intenta asignar sin declarar
            const funcionEstricta = new Function(`
                "use strict";
                usuarioSinDeclarar = "Elena";
            `);
            funcionEstricta();
        } catch (error) {
            resultado = error.name + ": " + error.message;
        }

        consoleOut.innerHTML = `
            <div><span style="color:#64748b">&gt;</span> <span style="color:#f43f5e; font-weight:700;">¡EXCEPCIÓN LANZADA POR EL MOTOR!</span></div>
            <div><span style="color:#64748b">&gt;</span> <span style="color:#fcd34d">${resultado}</span></div>
            <div><span style="color:#64748b">&gt;</span> <span style="color:#34d399">Resultado: Se impidió la creación accidental de 'window.usuarioSinDeclarar'.</span></div>
        `;

        if (status) { // Evalúa condición lógica
            status.textContent = "✔ ReferenceError capturado con éxito"; // Actualiza contenido en el DOM
            status.style.color = "#34d399";
        }
    });

    document.querySelectorAll(".btn-copy-code").forEach((btn) => {
        btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            const targetId = btn.getAttribute("data-target"); // Declara e inicializa variable local
            const codeEl = document.getElementById(targetId); // Declara e inicializa variable local
            if (codeEl) { // Evalúa condición lógica
                navigator.clipboard.writeText(codeEl.innerText).then(() => {
                    btn.textContent = "¡Copiado!"; // Actualiza contenido en el DOM
                    showToast("Código copiado al portapapeles", "📋");
                    setTimeout(() => { btn.textContent = "Copiar"; }, 2000); // Actualiza contenido en el DOM
                });
            }
        });
    });
}

// --- MÓDULO 2: COMPROBACIÓN DE MODO ESTRICTO EN CLASES ES6 (SLIDE 3) ---
function initSlide3Demo() { // Define función reutilizable
    const btnCheck = document.getElementById("btnCheckAutoStrict"); // Declara e inicializa variable local
    const resultBox = document.getElementById("autoStrictResult"); // Declara e inicializa variable local

    if (!btnCheck || !resultBox) return; // Evalúa condición lógica

    btnCheck.addEventListener("click", () => { // Registra escuchador de evento en el DOM
        // En una clase ES6, el modo estricto se activa automáticamente sin necesidad de escribir "use strict";
        class PruebaClase { // Define clase
            metodoVerificador() {
                // Si 'this' en una función suelta o llamada no vinculada es undefined, estamos en strict mode
                return (function() { return this; })(); // Retorna el resultado de la función
            }
        }

        const instancia = new PruebaClase(); // Declara e inicializa variable local
        const esStrict = instancia.metodoVerificador() === undefined; // Declara e inicializa variable local

        resultBox.innerHTML = `
            <span style="color:#34d399; font-weight:700;">¡MODO ESTRICTO CONFIRMADO EN CLASES ES6!</span><br>
            El cuerpo de las clases de JavaScript siempre se ejecuta bajo <code>"use strict"</code> por especificación oficial de ECMAScript.<br>
            <code>this sin vincular: <strong>undefined</strong></code> (Es estricto: <strong>${esStrict}</strong>).
        `;
    });
}

// --- MÓDULO 3: SIMULADOR DE ERRORES SILENCIOSOS (SLIDE 4) ---
class SilentErrorsSimulator { // Define clase
    static init() {
        this.currentCase = "readonly";
        this.propButtons = document.querySelectorAll(".sim-prop-btn"); // Obtiene referencia al elemento del DOM
        this.btnCompare = document.getElementById("btnCompareErrorModes"); // Obtiene referencia al elemento del DOM
        this.termSloppy = document.getElementById("terminalSloppy"); // Obtiene referencia al elemento del DOM
        this.termStrict = document.getElementById("terminalStrict"); // Obtiene referencia al elemento del DOM
        this.feedback = document.getElementById("strictFeedbackText"); // Obtiene referencia al elemento del DOM

        this.cases = {
            "readonly": {
                title: "1. Modificar propiedad de solo lectura (writable: false)",
                sloppy: `const user = {};\nObject.defineProperty(user, "id", { value: 101, writable: false });\nuser.id = 999;\n// user.id sigue siendo 101. ¡Falla en silencio total!`,
                strict: `const user = {};\nObject.defineProperty(user, "id", { value: 101, writable: false });\nuser.id = 999;\n// ❌ TypeError: Cannot assign to read only property 'id'`,
                explanation: "En Sloppy Mode, reasignar 'user.id' simplemente no hace nada y no avisa. En Strict Mode, detiene el hilo con TypeError."
            },
            "frozen": {
                title: "2. Agregar propiedades a un objeto congelado (Object.freeze)",
                sloppy: `const config = { host: "localhost" };\nObject.freeze(config);\nconfig.puerto = 8080;\n// config.puerto no se agrega. Sin avisos ni errores.`,
                strict: `const config = { host: "localhost" };\nObject.freeze(config);\nconfig.puerto = 8080;\n// ❌ TypeError: Cannot add property puerto, object is not extensible`,
                explanation: "Un objeto congelado rechaza mutaciones. Sloppy Mode oculta el fallo; Strict Mode lo evidencia al instante."
            },
            "primitive": {
                title: "3. Asignar valores a valores primitivos (NaN = 5)",
                sloppy: `NaN = 5;\nundefined = true;\n// JavaScript ignora la asignación en silencio absoluto.`,
                strict: `NaN = 5;\n// ❌ TypeError: Cannot assign to read only property 'NaN' of object '#<Window>'`,
                explanation: "Intentar sobrescribir identificadores globales inmutables es detenido con TypeError en Strict Mode."
            },
            "delete": {
                title: "4. delete en propiedades no configurables (delete Object.prototype)",
                sloppy: `const resultado = delete Object.prototype;\n// Devuelve false y continúa como si nada.`,
                strict: `delete Object.prototype;\n// ❌ TypeError: Cannot delete property 'prototype' of function Object()`,
                explanation: "Borrar propiedades del sistema protegidas lanza TypeError en lugar de un falso booleano 'false'."
            }
        };

        this.bindEvents();
        this.updateView();
    }

    static bindEvents() {
        this.propButtons.forEach((btn) => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Ejecuta la instrucción (this.propButtons.forEach((b) => b.classList.remove("acti…) manteniendo el flujo del módulo.
                this.propButtons.forEach((b) => b.classList.remove("active"));
                // Aplica classList.add("active") sobre btn para actualizar su estado visual en el DOM.
                btn.classList.add("active");
                this.currentCase = btn.getAttribute("data-error-case");
                this.updateView();
            });
        });

        if (this.btnCompare) { // Evalúa condición lógica
            this.btnCompare.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.updateView(true);
                showToast("Comparación Sloppy vs Strict ejecutada", "⚡");
            });
        }
    }

    static updateView(animate = false) {
        const data = this.cases[this.currentCase]; // Declara e inicializa variable local
        if (!data) return; // Evalúa condición lógica

        if (this.termSloppy) { // Evalúa condición lógica
            this.termSloppy.innerHTML = `<pre style="font-family:var(--font-mono); color:#fcd34d;">${data.sloppy}</pre>`; // Actualiza contenido en el DOM
        }
        if (this.termStrict) { // Evalúa condición lógica
            this.termStrict.innerHTML = `<pre style="font-family:var(--font-mono); color:#34d399;">${data.strict}</pre>`; // Actualiza contenido en el DOM
        }
        if (this.feedback) { // Evalúa condición lógica
            this.feedback.innerHTML = `<strong>${data.title}:</strong> ${data.explanation}`; // Actualiza contenido en el DOM
        }
    }
}

// --- MÓDULO 4: RENDIMIENTO Y OPTIMIZACIÓN (SLIDE 5) ---
function initSlide5Optimization() { // Define función reutilizable
    const tabs = document.querySelectorAll(".char-tab-btn"); // Declara e inicializa variable local
    const views = document.querySelectorAll(".char-detail-view"); // Declara e inicializa variable local

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            const perfId = tab.getAttribute("data-perf"); // Declara e inicializa variable local

            // Ejecuta la instrucción (tabs.forEach((t) => t.classList.remove("active"));) manteniendo el flujo del módulo.
            tabs.forEach((t) => t.classList.remove("active"));
            // Ejecuta la instrucción (views.forEach((v) => v.classList.remove("active"));) manteniendo el flujo del módulo.
            views.forEach((v) => v.classList.remove("active"));

            // Aplica classList.add("active") sobre tab para actualizar su estado visual en el DOM.
            tab.classList.add("active");
            const targetView = document.getElementById(`perf-view-${perfId}`); // Declara e inicializa variable local
            if (targetView) targetView.classList.add("active"); // Evalúa condición lógica
        });
    });

    // 5.1 eval() Aislamiento
    const btnEval = document.getElementById("btnTestEvalIsolation"); // Declara e inicializa variable local
    const evalResult = document.getElementById("evalIsolationResult"); // Declara e inicializa variable local
    if (btnEval && evalResult) { // Evalúa condición lógica
        btnEval.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            // Demostración de eval() aislado
            const testFn = new Function(`
                "use strict";
                eval("var variableEnEval = 'Secreta';");
                return typeof variableEnEval; // ¿Se filtró al exterior?
            `);
            const tipo = testFn(); // Declara e inicializa variable local

            evalResult.innerHTML = `
                <strong style="color:#34d399">typeof variableEnEval fuera de eval(): "${tipo}"</strong><br>
                En Modo Estricto, eval() no contamina las variables locales circundantes.<br>
                <small style="color:#94a3b8">El motor V8 puede optimizar en memoria sin miedo a alteraciones dinámicas.</small>
            `;
        });
    }

    // 5.2 arguments desvinculado
    const btnArgs = document.getElementById("btnTestArgumentsIndependence"); // Declara e inicializa variable local
    const argsResult = document.getElementById("argumentsIndependenceResult"); // Declara e inicializa variable local
    if (btnArgs && argsResult) { // Evalúa condición lógica
        btnArgs.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            // Asigna a testFn el resultado de new Function(` para su uso en Modo estricto ("use strict").
            const testFn = new Function(`
                "use strict";
                function demo(a) {
                    a = 999;
                    return { param: a, argCero: arguments[0] };
                }
                return demo(10);
            `);
            const res = testFn(); // Declara e inicializa variable local

            argsResult.innerHTML = `
                Parámetro modificado <code>a</code>: <strong style="color:#38bdf8">${res.param}</strong> | 
                <code>arguments[0]</code> original: <strong style="color:#34d399">${res.argCero}</strong><br>
                <span style="color:#94a3b8">¡Son totalmente independientes! No se gasta memoria ni ciclos de reloj sincronizándolos en caliente.</span>
            `;
        });
    }

    // 5.3 Rechazo de with
    const btnWith = document.getElementById("btnTestWithBlock"); // Declara e inicializa variable local
    const withResult = document.getElementById("withBlockResult"); // Declara e inicializa variable local
    if (btnWith && withResult) { // Evalúa condición lógica
        btnWith.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            let errorMsg = ""; // Declara e inicializa variable local
            try { // Inicia bloque protegido contra errores
                // Intentamos compilar un bloque with en strict mode
                new Function('"use strict"; with ({}) {}');
            } catch (e) {
                errorMsg = e.name + ": " + e.message;
            }

            withResult.innerHTML = `
                <strong style="color:#f43f5e">¡Sintaxis Prohibida Rechazada!</strong><br>
                <code>${errorMsg}</code><br>
                <small style="color:#94a3b8">Al eliminar 'with', el compilador sabe con certeza a qué objeto pertenece cada variable antes de ejecutar.</small>
            `;
        });
    }
}

// --- MÓDULO 5: PROBADOR DE PALABRAS RESERVADAS (SLIDE 6) ---
function initSlide6ReservedWords() { // Define función reutilizable
    // Constante reservedList: inicializa el arreglo de elementos ([).
    const reservedList = [
        "implements", "interface", "let", "package", 
        "private", "protected", "public", "static", "yield"
    ];

    const input = document.getElementById("reservedWordInput"); // Declara e inicializa variable local
    const btnTest = document.getElementById("btnTestReservedWord"); // Declara e inicializa variable local
    const resultBox = document.getElementById("rwTesterResult"); // Declara e inicializa variable local

    // Función evaluadora
    const evaluateWord = (word) => {
        const cleanWord = word.trim(); // Declara e inicializa variable local
        if (!cleanWord) return; // Evalúa condición lógica

        if (reservedList.includes(cleanWord)) { // Evalúa condición lógica
            resultBox.innerHTML = `
                <strong style="color:#f43f5e;">❌ PALABRA RESERVADA EN MODO ESTRICTO</strong><br>
                <code>var ${cleanWord} = 10;</code> lanzará inmediatamente:<br>
                <em>SyntaxError: Unexpected strict mode reserved word '${cleanWord}'</em><br>
                <small style="color:#94a3b8">Protegida por ECMAScript para garantizar compatibilidad con ES6+ y TypeScript.</small>
            `;
        } else {
            resultBox.innerHTML = `
                <strong style="color:#34d399;">✅ IDENTIFICADOR VÁLIDO</strong><br>
                <code>let ${cleanWord} = 10;</code> es una variable legal y permitida en Modo Estricto.
            `;
        }
    };

    if (btnTest && input) { // Evalúa condición lógica
        // Registra el manejador del evento "click" sobre btnTest para responder a la interacción sin bloquear el hilo.
        btnTest.addEventListener("click", () => evaluateWord(input.value));
        input.addEventListener("keydown", (e) => { // Registra escuchador de evento en el DOM
            if (e.key === "Enter") evaluateWord(input.value); // Evalúa condición lógica
        });
    }

    // Clic en las etiquetas sugeridas
    document.querySelectorAll(".rw-tag").forEach((tag) => {
        tag.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            const word = tag.getAttribute("data-word"); // Declara e inicializa variable local
            if (input) input.value = word; // Evalúa condición lógica
            evaluateWord(word);
        });
    });
}

// --- MÓDULO 6: METÁFORA DEL CORRECTOR LEGAL (SLIDE 8) ---
class LegalEditorSimulator { // Define clase
    static init() {
        this.buttons = document.querySelectorAll(".tool-picker .tool-btn"); // Obtiene referencia al elemento del DOM
        this.bannerText = document.getElementById("analogyBannerText"); // Obtiene referencia al elemento del DOM
        this.bannerIcon = document.getElementById("analogyBannerIcon"); // Obtiene referencia al elemento del DOM

        this.statusSloppy = document.getElementById("status-sloppy-desc"); // Obtiene referencia al elemento del DOM
        this.statusStrict = document.getElementById("status-strict-desc"); // Obtiene referencia al elemento del DOM

        this.actions = {
            "typo": {
                sloppy: "El firmante 'CarlosPerez' se guardó como 'CarlosPerezz' global en window. Nadie avisó. El contrato es inválido.",
                strict: "ReferenceError inmediato en el renglón 14: 'CarlosPerezz no está definido'. Se corrige en 2 segundos.",
                banner: "✍️ Errata tipográfica: En modo descuidado se crea una variable global fantasma. En modo estricto la ejecución se detiene con alarma.",
                icon: "🚨"
            },
            "override": {
                sloppy: "Intentaste modificar la cláusula inmutable (writable: false). La máquina no escribió el cambio pero dijo que todo estaba OK. Sorpresa legal posterior.",
                strict: "TypeError: Cannot assign to read only property. El editor bloquea la pluma y protege el contrato original.",
                banner: "🔒 Modificación de regla inmutable: Sloppy Mode falla en silencio; Strict Mode defiende los datos con excepciones reales.",
                icon: "🛡️"
            },
            "duplicate": {
                sloppy: "Dos cláusulas con el mismo identificador: la segunda sobrescribe a la primera sin dejar rastro de la original.",
                strict: "SyntaxError: Duplicate parameter name not allowed. La máquina rechaza compilar hasta que nombres las cosas con claridad.",
                banner: "📋 Parámetros duplicados: Estrictamente prohibido en funciones con 'use strict'.",
                icon: "⚠️"
            }
        };

        this.bindEvents();
        this.selectAction("typo");
    }

    static bindEvents() {
        this.buttons.forEach((btn) => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Ejecuta la instrucción (this.buttons.forEach((b) => b.classList.remove("active")…) manteniendo el flujo del módulo.
                this.buttons.forEach((b) => b.classList.remove("active"));
                // Aplica classList.add("active") sobre btn para actualizar su estado visual en el DOM.
                btn.classList.add("active");
                const action = btn.getAttribute("data-action"); // Declara e inicializa variable local
                this.selectAction(action);
            });
        });
    }

    static selectAction(actionKey) {
        const item = this.actions[actionKey]; // Declara e inicializa variable local
        if (!item) return; // Evalúa condición lógica

        if (this.statusSloppy) this.statusSloppy.textContent = item.sloppy; // Evalúa condición lógica
        if (this.statusStrict) this.statusStrict.textContent = item.strict; // Evalúa condición lógica

        if (this.bannerText) this.bannerText.textContent = item.banner; // Evalúa condición lógica
        if (this.bannerIcon) this.bannerIcon.textContent = item.icon; // Evalúa condición lógica

    }
}

// --- MÓDULO 7: PLAYGROUND & CONSOLA VIRTUAL EN VIVO (SLIDE 9) ---
class PlaygroundManager { // Define clase
    static init() {
        this.editor = document.getElementById("liveCodeEditor"); // Obtiene referencia al elemento del DOM
        this.consoleContainer = document.getElementById("consoleLogsContainer"); // Obtiene referencia al elemento del DOM
        this.presetSelect = document.getElementById("codePresetSelect"); // Obtiene referencia al elemento del DOM
        this.btnRun = document.getElementById("btnRunEditorCode"); // Obtiene referencia al elemento del DOM
        this.btnClear = document.getElementById("btnClearConsole"); // Obtiene referencia al elemento del DOM
        this.btnReset = document.getElementById("btnResetCode"); // Obtiene referencia al elemento del DOM

        this.presets = {
            "preset-strict-1": `// 1. Variable sin declarar (ReferenceError en Modo Estricto)
"use strict";

let saldoBancario = 500;

try {
    // Errata tipográfica al actualizar el saldo:
    saldoBancariio = 600;
} catch (error) {
    console.error("Error detectado:", error.name, "->", error.message);
}

console.log("Saldo legítimo intacto:", saldoBancario);`,

            "preset-strict-2": `// 2. Objeto Congelado (TypeError explícito)
"use strict";

const configuracion = {
    entorno: "producción",
    version: "2.1.0"
};

// Congelamos el objeto para evitar alteraciones:
Object.freeze(configuracion);

try {
    // Intentamos modificar una propiedad congelada:
    configuracion.version = "3.0.0";
} catch (error) {
    console.error("Seguridad activada:", error.name, "->", error.message);
}

console.log("Versión actual en memoria:", configuracion.version);`,

            "preset-strict-3": `// 3. Contexto 'this' en funciones libres
"use strict";

function obtenerContexto() {
    // En modo normal devolvería el objeto global Window.
    // En Modo Estricto 'this' es de forma segura undefined:
    return this;
}

console.log("¿Valor de 'this' en función suelta?:", obtenerContexto()); // undefined
console.log("¿Evitó contaminar window?:", typeof window !== "undefined" ? true : "Entorno seguro");`,

            "preset-strict-4": `// 4. Parámetros duplicados y números octales obsoletos
"use strict";

// Literales octales modernos con prefijo 0o:
const permisoLectura = 0o755;
console.log("Permiso octal interpretado en decimal:", permisoLectura);

// Las funciones con nombres duplicados arrojan SyntaxError al compilar
function calcularTotal(subtotal, descuento) {
    return subtotal - descuento;
}

console.log("Total calculado:", calcularTotal(100, 15));`,

            "preset-ex-strict1": `// RETO NIVEL 1: Erratas Tipográficas
"use strict";
let contadorVisitas = 10;

try {
    // Comete la errata a propósito para observar el ReferenceError:
    contadoorVisitas = 11;
} catch (e) {
    console.error("Atrapado con éxito:", e.name, "->", e.message);
}

console.log("Visitas reales:", contadorVisitas);`,

            "preset-ex-strict2": `// RETO NIVEL 2: Captura de TypeError en Object.freeze()
"use strict";

const configuracionServidor = { puerto: 8080 };
Object.freeze(configuracionServidor);

try {
    configuracionServidor.puerto = 3000;
} catch (err) {
    console.error("Modo Estricto impidió la alteración:", err.name, "-", err.message);
}

console.log("Puerto asegurado:", configuracionServidor.puerto);`,

            "preset-ex-strict3": `// RETO NIVEL 3: Refactorización de Código Heredado
"use strict";

// Refactorizado: sin parámetros duplicados, sin palabras reservadas y con octales ES6+
function procesarPedido(id, precio, cantidad) {
    const impuestoBase = 0.19;
    const paqueteEnvio = "Envío Express";
    const codigoDescuento = 0o15; // 13 en decimal
    
    const subtotal = precio * cantidad;
    return (subtotal + (subtotal * impuestoBase)) - codigoDescuento;
}

console.log("Pedido procesado limpiamente:", procesarPedido(101, 50, 2));`
        };

        this.bindEvents();
        this.loadPreset("preset-strict-1");
    }

    static bindEvents() {
        if (this.btnRun) { // Evalúa condición lógica
            // Registra el manejador del evento "click" sobre this.btnRun para responder a la interacción sin bloquear el hilo.
            this.btnRun.addEventListener("click", () => this.runCode());
        }
        if (this.btnClear) { // Evalúa condición lógica
            // Registra el manejador del evento "click" sobre this.btnClear para responder a la interacción sin bloquear el hilo.
            this.btnClear.addEventListener("click", () => this.clearConsole());
        }
        if (this.btnReset) { // Evalúa condición lógica
            this.btnReset.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.loadPreset(this.presetSelect.value);
                showToast("Código restaurado", "↺");
            });
        }
        if (this.presetSelect) { // Evalúa condición lógica
            this.presetSelect.addEventListener("change", (e) => { // Registra escuchador de evento en el DOM
                this.loadPreset(e.target.value);
            });
        }
    }

    static loadPreset(key) {
        if (this.editor && this.presets[key]) { // Evalúa condición lógica
            this.editor.value = this.presets[key];
            if (this.presetSelect && this.presets[key] && !key.startsWith("preset-ex")) { // Evalúa condición lógica
                this.presetSelect.value = key;
            }
        }
    }

    static clearConsole() {
        if (this.consoleContainer) { // Evalúa condición lógica
            this.consoleContainer.innerHTML = `
                <div class="log-line info-line">
                    <span class="log-time">[Consola limpia]</span> Lista para nuevas ejecuciones...
                </div>
            `;
        }
    }

    static appendLog(message, type = "normal") {
        if (!this.consoleContainer) return; // Evalúa condición lógica
        const now = new Date(); // Declara e inicializa variable local
        const timeStr = now.toTimeString().split(" ")[0]; // Declara e inicializa variable local

        const line = document.createElement("div"); // Declara e inicializa variable local
        line.className = `log-line log-${type}`;
        line.innerHTML = `<span class="log-time">[${timeStr}]</span> ${message}`; // Actualiza contenido en el DOM
        this.consoleContainer.appendChild(line);
        this.consoleContainer.scrollTop = this.consoleContainer.scrollHeight;
    }

    static runCode() {
        if (!this.editor) return; // Evalúa condición lógica
        const userCode = this.editor.value; // Declara e inicializa variable local
        this.appendLog("--- Ejecutando snippet ---", "info");

        try { // Inicia bloque protegido contra errores
            // Constante customConsole: construye el objeto de configuración o estado para Modo estricto ("use strict").
            const customConsole = {
                log: (...args) => {
                    // Constante formatted: almacena la función flecha que procesa esta acción en Modo estricto ("use strict").
                    const formatted = args.map((arg) => {
                        if (typeof arg === "object" && arg !== null) { // Evalúa condición lógica
                            try { // Inicia bloque protegido contra errores
                                return JSON.stringify(arg, (k, v) => typeof v === "function" ? "[Function]" : v); // Retorna el resultado de la función
                            } catch (e) {
                                return String(arg); // Retorna el resultado de la función
                            }
                        }
                        return String(arg); // Retorna el resultado de la función
                    }).join(" ");
                    this.appendLog(formatted, "normal");
                },
                error: (...args) => {
                    const formatted = args.join(" "); // Declara e inicializa variable local
                    this.appendLog(formatted, "error");
                }
            };

            const runner = new Function("console", userCode); // Declara e inicializa variable local
            runner(customConsole);

            this.appendLog("✔ Ejecución completada.", "success");
        } catch (err) {
            this.appendLog(`❌ Excepción: ${err.name} - ${err.message}`, "error");
        }
    }
}

// --- MÓDULO 8: RETOS Y SOLUCIONES (SLIDE 10) ---
function initSlide10Exercises() { // Define función reutilizable
    document.querySelectorAll(".btn-ex-solution").forEach((btn) => {
        btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            const targetId = btn.getAttribute("data-sol"); // Declara e inicializa variable local
            const solBox = document.getElementById(targetId); // Declara e inicializa variable local
            if (solBox) { // Evalúa condición lógica
                const isVisible = solBox.classList.contains("visible"); // Declara e inicializa variable local
                // Aplica classList.toggle("visible") sobre solBox para actualizar su estado visual en el DOM.
                solBox.classList.toggle("visible");
                btn.textContent = isVisible ? "Ver Solución" : "Ocultar Solución"; // Actualiza contenido en el DOM
            }
        });
    });

    document.querySelectorAll("[data-load-preset]").forEach((btn) => {
        btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            const presetKey = btn.getAttribute("data-load-preset"); // Declara e inicializa variable local
            PlaygroundManager.loadPreset(presetKey);
            PresentationController.goToSlide(9); // Slide 9: Playground
            showToast("Reto cargado en el Playground. ¡Presiona Ejecutar!", "🚀");
        });
    });

    const btnCopyCheat = document.getElementById("btnCopySummaryCheat"); // Declara e inicializa variable local
    if (btnCopyCheat) { // Evalúa condición lógica
        // Inicializa cheatSheetMarkdown con el valor `# CHULETA MAESTRA — Modo Estricto ("use strict") en JavaScript (referencia inmutable) en Modo estricto ("use strict").
        const cheatSheetMarkdown = `# CHULETA MAESTRA — Modo Estricto ("use strict") en JavaScript

## 1. Regla de Oro
Coloca siempre \`"use strict";\` en la **primera línea** absoluta de tu archivo o de una función. En Clases y Módulos ES6 viene activo de fábrica.

## 2. Errores Silenciosos Eliminados
- Asignar a propiedades \`writable: false\` ➔ \`TypeError\`.
- Asignar a objetos \`Object.freeze()\` ➔ \`TypeError\`.
- Asignar a \`NaN\` o \`undefined\` ➔ \`TypeError\`.
- Usar \`delete\` en propiedades no configurables ➔ \`TypeError\`.

## 3. Prevención de Mala Sintaxis
- Variables sin declarar (\`x = 10\`) ➔ \`ReferenceError\`.
- Parámetros duplicados (\`function(a, b, a)\`) ➔ \`SyntaxError\`.
- Octales con cero inicial (\`0123\`) ➔ \`SyntaxError\` (usar \`0o123\`).
- En funciones libres, \`this\` es de forma segura \`undefined\` (no \`window\`).

## 4. Mayor Rendimiento y Optimización V8
- \`eval()\` aislado en su propio ámbito.
- \`arguments\` y los parámetros de función desvinculados en memoria.
- Bloque \`with\` totalmente prohibido.`;

        btnCopyCheat.addEventListener("click", () => { // Registra escuchador de evento en el DOM
            navigator.clipboard.writeText(cheatSheetMarkdown).then(() => {
                showToast("¡Chuleta en Markdown copiada al portapapeles!", "📋");
            });
        });
    }
}

// --- INICIALIZACIÓN GLOBAL AL CARGAR EL DOM ---
document.addEventListener("DOMContentLoaded", () => { // Registra escuchador de evento en el DOM

    initSlide2Demo();
    initSlide3Demo();
    SilentErrorsSimulator.init();
    initSlide5Optimization();
    initSlide6ReservedWords();
    LegalEditorSimulator.init();
    PlaygroundManager.init();
    initSlide10Exercises();

    console.log("🛡️ Presentación de Modo Estricto cargada con éxito en JavaScript Master Level."); // Imprime salida en consola
});

