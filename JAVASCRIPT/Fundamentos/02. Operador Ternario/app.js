/**
 * ==============================================================================
 * ⚡ JAVASCRIPT MASTER LEVEL: EL OPERADOR TERNARIO (? :)
 * ==============================================================================
 * Archivo: app.js
 * Propósito: Motor interactivo de la presentación web, simuladores y playground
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
    activeScenario: "tarifa",
    // Estado del interruptor en la analogía de la luz (Slide 8: 'on' o 'off')
    activeSwitchState: "on"
};

// --- MÓDULO DE EFECTOS DE SONIDO SINTETIZADOS (Web Audio API) ---
// Clase estática que genera efectos de sonido procedimentales sin requerir archivos mp3 externos


// --- PRESETS DE CÓDIGO PARA EL PLAYGROUND (SLIDE 9 & RETOS) ---
// Diccionario que contiene los códigos interactivos listos para ejecutar en el editor virtual
const CodePresets = {
    // Preset 1: Asignación directa inmutable con const
    "preset-ternary-1": `// ==========================================
// 1. ASIGNACIÓN DIRECTA INMUTABLE CON 'const'
// ==========================================

const puntaje = 85;

// El operador ternario devuelve un valor evaluado inmediatamente
const resultado = puntaje >= 60 ? "Aprobado ✅" : "Reprobado ❌";

console.log("Puntaje obtenido :", puntaje);
console.log("Resultado final  :", resultado);`,

    // Preset 2: Evaluación de Truthy y Falsy (Coerción)
    "preset-ternary-2": `// ==========================================
// 2. EVALUACIÓN DE VALORES TRUTHY Y FALSY
// ==========================================

const probarCoercion = (valor, etiqueta) => {
    const estado = valor ? "Truthy (Verdadero)" : "Falsy (Falso)";
    console.log(\`\${etiqueta} ➔ \${estado}\`);
};

probarCoercion(0, "Número 0");
probarCoercion("", "String vacío ''");
probarCoercion(null, "Valor null");
probarCoercion(undefined, "Valor undefined");
probarCoercion(NaN, "Valor NaN");
probarCoercion("Hola", "String 'Hola'");
probarCoercion([], "Array vacío []");
probarCoercion({}, "Objeto vacío {}");`,

    // Preset 3: Inyección en Template Literals (${ ? : })
    "preset-ternary-3": `// ==========================================
// 3. INYECCIÓN EN TEMPLATE LITERALS (\${ ? : })
// ==========================================

const carrito1 = 1;
const carrito2 = 5;

// Podemos calcular dinámicamente plurales dentro del texto:
const mensaje1 = \`Tienes \${carrito1} artículo\${carrito1 === 1 ? "" : "s"} en el pedido.\`;
const mensaje2 = \`Tienes \${carrito2} artículo\${carrito2 === 1 ? "" : "s"} en el pedido.\`;

console.log("Caso singular :", mensaje1);
console.log("Caso plural   :", mensaje2);`,

    // Preset 4: Función Flecha con Retorno Ternario
    "preset-ternary-4": `// ==========================================
// 4. FUNCIÓN FLECHA CON RETORNO TERNARIO
// ==========================================

// Retorno implícito de una sola línea combinando flecha y ternario:
const clasificarTemperatura = temp => 
    temp > 30 ? "Calor intenso 🔥" : "Clima agradable ⛅";

console.log("35°C :", clasificarTemperatura(35));
console.log("22°C :", clasificarTemperatura(22));`,

    // Preset 5: Condición Compuesta con Paréntesis Legibles
    "preset-ternary-5": `// ==========================================
// 5. CONDICIÓN COMPUESTA CON PARÉNTESIS
// ==========================================

const salario = 4500;
const historialLimpio = true;
const antiguedadMeses = 24;

// Los paréntesis delimitan de forma cristalina la pregunta lógica:
const calificaCredito = (salario >= 3000 && historialLimpio && antiguedadMeses >= 12)
    ? "Apto para crédito hipotecario 🏦"
    : "Requisitos insuficientes ⚠️";

console.log("Evaluación crediticia:", calificaCredito);`,

    // Preset 6: Antipatrón Anidado vs. Object Lookup
    "preset-ternary-6": `// ==========================================
// 6. ANTIPATRÓN ANIDADO VS. OBJECT LOOKUP
// ==========================================

const codigoRol = "MOD";

// ❌ Antipatrón anidado (evitar en producción):
const rolAnidado = codigoRol === "ADM" ? "Admin" 
                 : codigoRol === "MOD" ? "Moderador" 
                 : codigoRol === "USR" ? "Usuario" 
                 : "Invitado";
console.log("Antipatrón anidado :", rolAnidado);

// ✅ Solución profesional: Object Lookup (Mapa de Diccionario):
const rolesDiccionario = {
    ADM: "Admin",
    MOD: "Moderador",
    USR: "Usuario"
};
const rolLimpio = rolesDiccionario[codigoRol] || "Invitado";
console.log("Solución limpia    :", rolLimpio);`,

    // Presets de los retos
    "preset-ex-ternary1": `// RETO 1: Número Par o Impar (Junior)
const numero = 7;

// El operador ternario evalúa el residuo (% 2):
const resultado = numero % 2 === 0 ? "Par" : "Impar";

console.log(\`¿El número \${numero} es par o impar?:\`, resultado);
console.log("Prueba con 10 :", 10 % 2 === 0 ? "Par" : "Impar");`,

    "preset-ex-ternary2": `// RETO 2: Optimización de Rol (Semi-Senior)
let rol = "admin";

// Estructura ternaria inmutable:
const acceso = rol === "admin" ? true : false;

console.log(\`Rol "\${rol}" -> Acceso:\`, acceso);
console.log("Simplificación booleana directa:", rol === "admin");`,

    "preset-ex-ternary3": `// RETO 3: obtenerMensajeEnvio con Retorno Implícito (Avanzado)
const obtenerMensajeEnvio = (totalCompra, esPremium) => 
    (totalCompra >= 50 || esPremium) ? "Envío Gratis" : "Costo de envío: $5";

console.log("Compra $30 sin membresía premium  :", obtenerMensajeEnvio(30, false));
console.log("Compra $60 sin membresía premium  :", obtenerMensajeEnvio(60, false));
console.log("Compra $20 con membresía premium  :", obtenerMensajeEnvio(20, true));`
};


// --- CONTROLADOR PRINCIPAL DE LA APLICACIÓN (AppController) ---
class AppController { // Define clase
    static init() {
        // Inicializamos los componentes visuales y escuchadores de eventos


        this.bindEvents();

        this.loadPlaygroundPreset("preset-ternary-1");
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

        // Slide 2: Probar Expresión en Vivo
        const btnTestTernaryIntro = document.getElementById("btnTestTernaryIntro");
        // Obtiene la referencia DOM (statusTernaryIntro) para leer o actualizar su estado en la interfaz.
        const statusTernaryIntro = document.getElementById("testTernaryIntroStatus");
        // Obtiene la referencia DOM (consoleOutput1) para leer o actualizar su estado en la interfaz.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestTernaryIntro && consoleOutput1) {
            // Registra el manejador del evento "click" sobre btnTestTernaryIntro para responder a la interacción sin bloquear el hilo.
            btnTestTernaryIntro.addEventListener("click", () => {
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (statusTernaryIntro) statusTernaryIntro.textContent = "Evaluado con éxito";
                consoleOutput1.innerHTML = `
                    <div class="term-line" style="color: var(--cyan);">&gt; const edad = 20;</div>
                    <div class="term-line" style="color: var(--cyan);">&gt; const estado = edad &gt;= 18 ? "Adulto" : "Menor de edad";</div>
                    <div class="term-line" style="color: var(--emerald);">&gt; estado ➔ "Adulto" (Asignación inmutable limpia)</div>
                `;
                this.showToast("Expresión ternaria evaluada");
            });
        }

        // Slide 3: Probar valores Truthy / Falsy
        const btnCheckTruthy = document.getElementById("btnCheckTruthy");
        // Obtiene la referencia DOM (truthyResult) para leer o actualizar su estado en la interfaz.
        const truthyResult = document.getElementById("truthyResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCheckTruthy && truthyResult) {
            // Registra el manejador del evento "click" sobre btnCheckTruthy para responder a la interacción sin bloquear el hilo.
            btnCheckTruthy.addEventListener("click", () => {
                // Declara la constante evalua con su valor inicial para utilizarla en este bloque lógico.
                const evalua = v => v ? "Truthy ✅" : "Falsy ❌";
                truthyResult.innerHTML = `
                    <code>0 ➔ ${evalua(0)}</code> | 
                    <code>"" ➔ ${evalua("")}</code> | 
                    <code>null ➔ ${evalua(null)}</code><br>
                    <code>"Texto" ➔ ${evalua("Texto")}</code> | 
                    <code>42 ➔ ${evalua(42)}</code> | 
                    <code>[] ➔ ${evalua([])}</code><br>
                    <small style="color: var(--emerald);">El motor evalúa automáticamente según la coerción de verdad o falsedad.</small>
                `;
            });
        }

        // Slide 4: Comparador de Escenarios if/else vs Ternario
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

        // Obtiene la referencia DOM (btnCompareTernaryModes) para leer o actualizar su estado en la interfaz.
        const btnCompareTernaryModes = document.getElementById("btnCompareTernaryModes");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCompareTernaryModes) {
            // Registra el manejador del evento "click" sobre btnCompareTernaryModes para responder a la interacción sin bloquear el hilo.
            btnCompareTernaryModes.addEventListener("click", () => {
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de Precedencia y Flujo
        const precedenceTabs = document.querySelectorAll("[data-flow]");
        precedenceTabs.forEach(tab => {
            // Registra el manejador del evento "click" sobre tab para responder a la interacción sin bloquear el hilo.
            tab.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                precedenceTabs.forEach(t => t.classList.remove("active"));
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

        // Slide 5: Botón Cortocircuito
        const btnTestShortCircuit = document.getElementById("btnTestShortCircuit");
        // Obtiene la referencia DOM (shortCircuitResult) para leer o actualizar su estado en la interfaz.
        const shortCircuitResult = document.getElementById("shortCircuitResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestShortCircuit && shortCircuitResult) {
            // Registra el manejador del evento "click" sobre btnTestShortCircuit para responder a la interacción sin bloquear el hilo.
            btnTestShortCircuit.addEventListener("click", () => {
                // Declara la variable funcionFalsaEjecutada con su valor inicial para utilizarla en este bloque lógico.
                let funcionFalsaEjecutada = false;
                // Declara la constante fnFalsa con su valor inicial para utilizarla en este bloque lógico.
                const fnFalsa = () => { funcionFalsaEjecutada = true; return "Falso"; };
                // Declara la constante valor con su valor inicial para utilizarla en este bloque lógico.
                const valor = true ? "Respuesta Verdadera" : fnFalsa();
                shortCircuitResult.innerHTML = `
                    <code>true ? "Respuesta Verdadera" : fnFalsa(); ➔ "${valor}"</code><br>
                    <span style="color: var(--emerald);">¿Se ejecutó fnFalsa()?: <strong>${funcionFalsaEjecutada}</strong> (Descartada por cortocircuito).</span>
                `;
            });
        }

        // Slide 5: Botón Precedencia
        const btnTestPrecedence = document.getElementById("btnTestPrecedence");
        // Obtiene la referencia DOM (precedenceResult) para leer o actualizar su estado en la interfaz.
        const precedenceResult = document.getElementById("precedenceResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestPrecedence && precedenceResult) {
            // Registra el manejador del evento "click" sobre btnTestPrecedence para responder a la interacción sin bloquear el hilo.
            btnTestPrecedence.addEventListener("click", () => {
                // Declara la constante calc con su valor inicial para utilizarla en este bloque lógico.
                const calc = 100 - 20 > 50 ? "Mayor a 50" : "Menor a 50";
                precedenceResult.innerHTML = `
                    <code>100 - 20 &gt; 50 ? "Mayor a 50" : "Menor a 50" ➔ "${calc}"</code><br>
                    <small>1. Se calculó 100 - 20 = 80.<br>2. Se comparó 80 &gt; 50 = true.<br>3. El ternario eligió la primera opción.</small>
                `;
            });
        }

        // Slide 5: Botón Paréntesis
        const btnTestParentheses = document.getElementById("btnTestParentheses");
        // Obtiene la referencia DOM (parenthesesResult) para leer o actualizar su estado en la interfaz.
        const parenthesesResult = document.getElementById("parenthesesResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestParentheses && parenthesesResult) {
            // Registra el manejador del evento "click" sobre btnTestParentheses para responder a la interacción sin bloquear el hilo.
            btnTestParentheses.addEventListener("click", () => {
                // Declara la constante credito con su valor inicial para utilizarla en este bloque lógico.
                const credito = (750 > 700 && 4000 > 3000) ? "Aprobado 🏦" : "Rechazado ⚠️";
                parenthesesResult.innerHTML = `
                    <code>(750 &gt; 700 &amp;&amp; 4000 &gt; 3000) ? "Aprobado" : "Rechazado" ➔ "${credito}"</code><br>
                    <small style="color: var(--cyan);">Los paréntesis dejan claro dónde termina la condición y empieza el retorno.</small>
                `;
            });
        }

        // Slide 7: Prueba Flecha con Ternario
        const btnTestArrowTernary = document.getElementById("btnTestArrowTernary");
        // Obtiene la referencia DOM (arrowTernaryResult) para leer o actualizar su estado en la interfaz.
        const arrowTernaryResult = document.getElementById("arrowTernaryResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestArrowTernary && arrowTernaryResult) {
            // Registra el manejador del evento "click" sobre btnTestArrowTernary para responder a la interacción sin bloquear el hilo.
            btnTestArrowTernary.addEventListener("click", () => {
                // Declara la constante evaluarNota con su valor inicial para utilizarla en este bloque lógico.
                const evaluarNota = nota => nota >= 90 ? "Sobresaliente 🌟" : "Estándar 👍";
                arrowTernaryResult.innerHTML = `
                    <code>evaluarNota(95) ➔ "${evaluarNota(95)}"</code><br>
                    <code>evaluarNota(75) ➔ "${evaluarNota(75)}"</code><br>
                    <small style="color: var(--emerald);">Retorno implícito limpio y sin necesidad de bloque {} ni palabra return.</small>
                `;
            });
        }

        // Slide 7: Prueba Template con Ternario
        const btnTestTemplateTernary = document.getElementById("btnTestTemplateTernary");
        // Obtiene la referencia DOM (templateTernaryResult) para leer o actualizar su estado en la interfaz.
        const templateTernaryResult = document.getElementById("templateTernaryResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestTemplateTernary && templateTernaryResult) {
            // Registra el manejador del evento "click" sobre btnTestTemplateTernary para responder a la interacción sin bloquear el hilo.
            btnTestTemplateTernary.addEventListener("click", () => {
                // Declara la constante formatear con su valor inicial para utilizarla en este bloque lógico.
                const formatear = n => `Tienes ${n} artículo${n === 1 ? "" : "s"} en el pedido`;
                templateTernaryResult.innerHTML = `
                    <code>formatear(1) ➔ "${formatear(1)}"</code><br>
                    <code>formatear(4) ➔ "${formatear(4)}"</code><br>
                    <small style="color: var(--cyan);">Inyección directa dentro de \${} sin romper la cadena de texto.</small>
                `;
            });
        }

        // Slide 8: Metáfora del Interruptor
        const switchBtns = document.querySelectorAll("[data-switch]");
        switchBtns.forEach(btn => {
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                switchBtns.forEach(b => b.classList.remove("active"));
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                btn.classList.add("active");
                AppState.activeSwitchState = btn.getAttribute("data-switch");
                this.updateSwitchView(AppState.activeSwitchState);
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
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-ternary-1";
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
                const cheatText = `# GUÍA MAESTRA: EL OPERADOR TERNARIO (? :) EN JAVASCRIPT

1. **Sintaxis y Anatomía:**
   condicion ? expresion_si_verdad : expresion_si_falsa;

2. **Expresión vs. Declaración:**
   A diferencia de 'if...else', el ternario devuelve un valor directo y permite usar 'const'.

3. **Inyección en Template Literals:**
   const txt = \`Tienes \${n} item\${n === 1 ? '' : 's'}\`;

4. **Retorno Implícito en Funciones Flecha:**
   const esAdulto = edad => edad >= 18 ? "Sí" : "No";

5. **Reglas de Oro:**
   - Cero anidamiento de ternarios múltiples (usar Object Lookup o switch).
   - Envolver condiciones compuestas entre paréntesis (a && b) ? c : d.
   - Evitar 'condicion ? true : false' redundante (usar directamente la condición).
`;
                navigator.clipboard.writeText(cheatText).then(() => {
                    this.showToast("Chuleta Markdown copiada al portapapeles");
                });
            });
        }
    }

    // Ejecuta la simulación comparativa de escenarios para Slide 4
    static runScenarioSimulation(scenarioKey) {
        // Obtiene la referencia DOM (terminalIfElse) para leer o actualizar su estado en la interfaz.
        const terminalIfElse = document.getElementById("terminalIfElse");
        // Obtiene la referencia DOM (terminalTernary) para leer o actualizar su estado en la interfaz.
        const terminalTernary = document.getElementById("terminalTernary");
        // Obtiene la referencia DOM (feedbackText) para leer o actualizar su estado en la interfaz.
        const feedbackText = document.getElementById("ternaryFeedbackText");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!terminalIfElse || !terminalTernary) return;

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (scenarioKey === "tarifa") {
            terminalIfElse.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; let tarifa;</div>
                <div class="term-line" style="color: var(--amber);">&gt; if (esSocio) {</div>
                <div class="term-line" style="color: var(--amber);">&gt;   tarifa = "$2.00";</div>
                <div class="term-line" style="color: var(--amber);">&gt; } else {</div>
                <div class="term-line" style="color: var(--amber);">&gt;   tarifa = "$10.00";</div>
                <div class="term-line" style="color: var(--amber);">&gt; } // 6 líneas + variable mutable let</div>
            `;
            terminalTernary.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const tarifa = esSocio ? "$2.00" : "$10.00";</div>
                <div class="term-line" style="color: var(--cyan);">&gt; // 1 sola línea + inmutable con const ✅</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Tarifa:</strong> El operador ternario condensa la evaluación y garantiza inmutabilidad con <code>const</code>.";
        } else if (scenarioKey === "descuento") {
            terminalIfElse.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; let desc;</div>
                <div class="term-line" style="color: var(--amber);">&gt; if (total &gt; 100) { desc = 0.20; } else { desc = 0.05; }</div>
            `;
            terminalTernary.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const descuento = total &gt; 100 ? 0.20 : 0.05;</div>
                <div class="term-line" style="color: var(--cyan);">&gt; totalConDesc = total * (1 - descuento);</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Descuento por Volumen:</strong> Cálculo directo sin estados intermedios mutables.";
        } else if (scenarioKey === "autenticacion") {
            terminalIfElse.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; let ruta;</div>
                <div class="term-line" style="color: var(--amber);">&gt; if (autenticado) { ruta = "/dashboard"; } else { ruta = "/login"; }</div>
            `;
            terminalTernary.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const destino = autenticado ? "/dashboard" : "/login";</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Autenticación:</strong> Muy común en routers modernos de React y Next.js.";
        } else if (scenarioKey === "tema") {
            terminalIfElse.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; let claseTema;</div>
                <div class="term-line" style="color: var(--amber);">&gt; if (esModoNoche) { claseTema = "dark"; } else { claseTema = "light"; }</div>
            `;
            terminalTernary.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const claseTema = esModoNoche ? "dark" : "light";</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Tema Visual:</strong> Asignación directa e inmediata para atributos HTML o clases CSS.";
        }
    }

    // Actualiza la visualización de la analogía del interruptor en el Slide 8
    static updateSwitchView(switchState) {
        // Obtiene la referencia DOM (titleRight) para leer o actualizar su estado en la interfaz.
        const titleRight = document.getElementById("switchTitleRight");
        // Obtiene la referencia DOM (subRight) para leer o actualizar su estado en la interfaz.
        const subRight = document.getElementById("switchSubRight");
        // Obtiene la referencia DOM (avatarRight) para leer o actualizar su estado en la interfaz.
        const avatarRight = document.getElementById("switchAvatarRight");
        // Obtiene la referencia DOM (itemsRight) para leer o actualizar su estado en la interfaz.
        const itemsRight = document.getElementById("switchItemsRight");
        // Obtiene la referencia DOM (statusRight) para leer o actualizar su estado en la interfaz.
        const statusRight = document.getElementById("switchStatusRight");
        // Obtiene la referencia DOM (bannerText) para leer o actualizar su estado en la interfaz.
        const bannerText = document.getElementById("switchBannerText");
        // Obtiene la referencia DOM (bannerIcon) para leer o actualizar su estado en la interfaz.
        const bannerIcon = document.getElementById("switchBannerIcon");

        // Obtiene la referencia DOM (itemsLeft) para leer o actualizar su estado en la interfaz.
        const itemsLeft = document.getElementById("switchItemsLeft");
        // Obtiene la referencia DOM (statusLeft) para leer o actualizar su estado en la interfaz.
        const statusLeft = document.getElementById("switchStatusLeft");

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (switchState === "on") {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">El interruptor se presiona hacia arriba</div>
                <div class="ws-item">condicion = true</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusLeft) statusLeft.textContent = "El circuito eléctrico queda cerrado";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarRight) avatarRight.textContent = "💡";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleRight) titleRight.textContent = "Bombilla Encendida";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subRight) subRight.textContent = "Expresión 1 Retornada";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">La bombilla ilumina la habitación al 100%</div>
                <div class="ws-item highlight-item">Retorno inmediato: "Luz Encendida"</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusRight) statusRight.textContent = "Bifurcación resuelta: la rama falsa se descarta";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerIcon) bannerIcon.textContent = "💡";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerText) {
                bannerText.innerHTML = "<strong>Interruptor ARRIBA (true):</strong> Se evalúa y devuelve únicamente la primera expresión ('Luz Encendida')."; // Actualiza contenido en el DOM
            }
        } else {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">El interruptor se presiona hacia abajo</div>
                <div class="ws-item">condicion = false</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusLeft) statusLeft.textContent = "El circuito eléctrico queda abierto";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarRight) avatarRight.textContent = "🌑";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleRight) titleRight.textContent = "Habitación a Oscuras";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subRight) subRight.textContent = "Expresión 2 Retornada";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">No hay corriente, bombilla apagada</div>
                <div class="ws-item highlight-item">Retorno inmediato: "Luz Apagada"</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusRight) statusRight.textContent = "Bifurcación resuelta: la rama verdadera se descarta";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerIcon) bannerIcon.textContent = "🌑";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerText) {
                bannerText.innerHTML = "<strong>Interruptor ABAJO (false):</strong> Se evalúa y devuelve únicamente la segunda expresión ('Luz Apagada')."; // Actualiza contenido en el DOM
            }
        }
    }
}

// Inicializamos la aplicación interactiva cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    AppController.init();
});
