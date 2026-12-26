/**
 * ==============================================================================
 * ⚡ JAVASCRIPT (FUNDAMENTOS): EL OPERADOR TERNARIO (? :)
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
    // Cantidad total de diapositivas en la presentación (13 diapositivas)
    totalSlides: 11,
    // Booleano: true para modo diapositivas (slides), false para modo documento continuo
    isPresentationMode: true,
    activeScenario: "tarifa",
    // Estado del interruptor en la analogía de la luz (Slide 8: 'on' o 'off')
    activeSwitchState: "on"
};



// --- PRESETS DE CÓDIGO PARA EL PLAYGROUND (SLIDE 9 & RETOS) ---
// Diccionario que contiene los códigos interactivos listos para ejecutar en el editor virtual
const CodePresets = {
    // Preset 1: Inicialización directa con const
    "preset-ternary-1": `// ==========================================
// 1. INICIALIZACIÓN DIRECTA CON 'const'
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

// Expresión ternaria:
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

            // Constante contentText: almacena la función flecha que procesa esta acción en 02. Operador Ternario.
            const contentText = args.map(arg => {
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

        // Slide 2: Probar Expresión en Vivo
        const btnTestTernaryIntro = document.getElementById("btnTestTernaryIntro");
        // Referencia el nodo "testTernaryIntroStatus" en statusTernaryIntro para leer entradas o reflejar cambios en pantalla.
        const statusTernaryIntro = document.getElementById("testTernaryIntroStatus");
        // Referencia el nodo "console-output-1" en consoleOutput1 para leer entradas o reflejar cambios en pantalla.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Bifurca la lógica cuando se cumple (btnTestTernaryIntro && consoleOutput1).
        if (btnTestTernaryIntro && consoleOutput1) {
            // Escucha el evento "click" en btnTestTernaryIntro para actualizar el estado y la vista ante la interacción.
            btnTestTernaryIntro.addEventListener("click", () => {
                // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
                if (statusTernaryIntro) statusTernaryIntro.textContent = "Evaluado con éxito";
                consoleOutput1.innerHTML = `
                    <div class="term-line" style="color: var(--cyan);">&gt; const edad = 20;</div>
                    <div class="term-line" style="color: var(--cyan);">&gt; const estado = edad &gt;= 18 ? "Adulto" : "Menor de edad";</div>
                    <div class="term-line" style="color: var(--emerald);">&gt; estado ➔ "Adulto" (Inicialización de const)</div>
                `;
                this.showToast("Expresión ternaria evaluada");
            });
        }

        // Slide 3: Probar valores Truthy / Falsy
        const btnCheckTruthy = document.getElementById("btnCheckTruthy");
        // Referencia el nodo "truthyResult" en truthyResult para leer entradas o reflejar cambios en pantalla.
        const truthyResult = document.getElementById("truthyResult");
        // Bifurca la lógica cuando se cumple (btnCheckTruthy && truthyResult).
        if (btnCheckTruthy && truthyResult) {
            // Escucha el evento "click" en btnCheckTruthy para actualizar el estado y la vista ante la interacción.
            btnCheckTruthy.addEventListener("click", () => {
                // Constante evalua: almacena la función flecha que procesa esta acción en 02. Operador Ternario.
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
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                scenarioBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeScenario = btn.getAttribute("data-scenario");
            });
        });

        // Referencia el nodo "btnCompareTernaryModes" en btnCompareTernaryModes para leer entradas o reflejar cambios en pantalla.
        const btnCompareTernaryModes = document.getElementById("btnCompareTernaryModes");
        // Bifurca la lógica cuando se cumple (btnCompareTernaryModes).
        if (btnCompareTernaryModes) {
            // Escucha el evento "click" en btnCompareTernaryModes para actualizar el estado y la vista ante la interacción.
            btnCompareTernaryModes.addEventListener("click", () => {
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de Precedencia y Flujo
        const precedenceTabs = document.querySelectorAll("[data-flow]");
        precedenceTabs.forEach(tab => {
            // Escucha el evento "click" en tab para actualizar el estado y la vista ante la interacción.
            tab.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                precedenceTabs.forEach(t => t.classList.remove("active"));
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

        // Slide 5: Botón Cortocircuito
        const btnTestShortCircuit = document.getElementById("btnTestShortCircuit");
        // Referencia el nodo "shortCircuitResult" en shortCircuitResult para leer entradas o reflejar cambios en pantalla.
        const shortCircuitResult = document.getElementById("shortCircuitResult");
        // Bifurca la lógica cuando se cumple (btnTestShortCircuit && shortCircuitResult).
        if (btnTestShortCircuit && shortCircuitResult) {
            // Escucha el evento "click" en btnTestShortCircuit para actualizar el estado y la vista ante la interacción.
            btnTestShortCircuit.addEventListener("click", () => {
                // Bandera booleana funcionFalsaEjecutada (false) que controla el estado activo de esta operación.
                let funcionFalsaEjecutada = false;
                // Constante fnFalsa: almacena la función flecha que procesa esta acción en 02. Operador Ternario.
                const fnFalsa = () => { funcionFalsaEjecutada = true; return "Falso"; };
                // Prepara valor con el valor derivado de true ? "Respuesta Verdadera" : fnFalsa().
                const valor = true ? "Respuesta Verdadera" : fnFalsa();
                shortCircuitResult.innerHTML = `
                    <code>true ? "Respuesta Verdadera" : fnFalsa(); ➔ "${valor}"</code><br>
                    <span style="color: var(--emerald);">¿Se ejecutó fnFalsa()?: <strong>${funcionFalsaEjecutada}</strong> (Descartada por cortocircuito).</span>
                `;
            });
        }

        // Slide 5: Botón Precedencia
        const btnTestPrecedence = document.getElementById("btnTestPrecedence");
        // Referencia el nodo "precedenceResult" en precedenceResult para leer entradas o reflejar cambios en pantalla.
        const precedenceResult = document.getElementById("precedenceResult");
        // Bifurca la lógica cuando se cumple (btnTestPrecedence && precedenceResult).
        if (btnTestPrecedence && precedenceResult) {
            // Escucha el evento "click" en btnTestPrecedence para actualizar el estado y la vista ante la interacción.
            btnTestPrecedence.addEventListener("click", () => {
                // Prepara calc con el valor derivado de 100 - 20 > 50 ? "Mayor a 50" : "Menor a 50".
                const calc = 100 - 20 > 50 ? "Mayor a 50" : "Menor a 50";
                precedenceResult.innerHTML = `
                    <code>100 - 20 &gt; 50 ? "Mayor a 50" : "Menor a 50" ➔ "${calc}"</code><br>
                    <small>1. Se calculó 100 - 20 = 80.<br>2. Se comparó 80 &gt; 50 = true.<br>3. El ternario eligió la primera opción.</small>
                `;
            });
        }

        // Slide 5: Botón Paréntesis
        const btnTestParentheses = document.getElementById("btnTestParentheses");
        // Referencia el nodo "parenthesesResult" en parenthesesResult para leer entradas o reflejar cambios en pantalla.
        const parenthesesResult = document.getElementById("parenthesesResult");
        // Bifurca la lógica cuando se cumple (btnTestParentheses && parenthesesResult).
        if (btnTestParentheses && parenthesesResult) {
            // Escucha el evento "click" en btnTestParentheses para actualizar el estado y la vista ante la interacción.
            btnTestParentheses.addEventListener("click", () => {
                // Prepara credito con el valor derivado de (750 > 700 && 4000 > 3000) ? "Aprobado 🏦" :….
                const credito = (750 > 700 && 4000 > 3000) ? "Aprobado 🏦" : "Rechazado ⚠️";
                parenthesesResult.innerHTML = `
                    <code>(750 &gt; 700 &amp;&amp; 4000 &gt; 3000) ? "Aprobado" : "Rechazado" ➔ "${credito}"</code><br>
                    <small style="color: var(--cyan);">Los paréntesis dejan claro dónde termina la condición y empieza el retorno.</small>
                `;
            });
        }

        // Slide 7: Prueba Flecha con Ternario
        const btnTestArrowTernary = document.getElementById("btnTestArrowTernary");
        // Referencia el nodo "arrowTernaryResult" en arrowTernaryResult para leer entradas o reflejar cambios en pantalla.
        const arrowTernaryResult = document.getElementById("arrowTernaryResult");
        // Bifurca la lógica cuando se cumple (btnTestArrowTernary && arrowTernaryResult).
        if (btnTestArrowTernary && arrowTernaryResult) {
            // Escucha el evento "click" en btnTestArrowTernary para actualizar el estado y la vista ante la interacción.
            btnTestArrowTernary.addEventListener("click", () => {
                // Constante evaluarNota: almacena la función flecha que procesa esta acción en 02. Operador Ternario.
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
        // Referencia el nodo "templateTernaryResult" en templateTernaryResult para leer entradas o reflejar cambios en pantalla.
        const templateTernaryResult = document.getElementById("templateTernaryResult");
        // Bifurca la lógica cuando se cumple (btnTestTemplateTernary && templateTernaryRes).
        if (btnTestTemplateTernary && templateTernaryResult) {
            // Escucha el evento "click" en btnTestTemplateTernary para actualizar el estado y la vista ante la interacción.
            btnTestTemplateTernary.addEventListener("click", () => {
                // Constante formatear: almacena la función flecha que procesa esta acción en 02. Operador Ternario.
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
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                switchBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeSwitchState = btn.getAttribute("data-switch");
                this.updateSwitchView(AppState.activeSwitchState);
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
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-ternary-1";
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
                // Prepara cheatText con el valor derivado de `# GUÍA MAESTRA: EL OPERADOR TERNARIO (? :) ….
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
        // Referencia el nodo "terminalIfElse" en terminalIfElse para leer entradas o reflejar cambios en pantalla.
        const terminalIfElse = document.getElementById("terminalIfElse");
        // Referencia el nodo "terminalTernary" en terminalTernary para leer entradas o reflejar cambios en pantalla.
        const terminalTernary = document.getElementById("terminalTernary");
        // Referencia el nodo "ternaryFeedbackText" en feedbackText para leer entradas o reflejar cambios en pantalla.
        const feedbackText = document.getElementById("ternaryFeedbackText");
        // Corta la ejecución temprana si falta terminalIfElse || !terminalTernary para evitar referencias nulas.
        if (!terminalIfElse || !terminalTernary) return;

        // Compara valor y tipo sin coerción implícita (scenarioKey === "tarifa").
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
                <div class="term-line" style="color: var(--cyan);">&gt; // 1 sola línea + const no reasignable ✅</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Tarifa:</strong> El operador ternario condensa la evaluación y permite inicializar <code>const</code>, que impide reasignar el identificador, no mutar objetos.";
        } else if (scenarioKey === "descuento") {
            terminalIfElse.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; let desc;</div>
                <div class="term-line" style="color: var(--amber);">&gt; if (total &gt; 100) { desc = 0.20; } else { desc = 0.05; }</div>
            `;
            terminalTernary.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const descuento = total &gt; 100 ? 0.20 : 0.05;</div>
                <div class="term-line" style="color: var(--cyan);">&gt; totalConDesc = total * (1 - descuento);</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Descuento por Volumen:</strong> Cálculo directo sin estados intermedios mutables.";
        } else if (scenarioKey === "autenticacion") {
            terminalIfElse.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; let ruta;</div>
                <div class="term-line" style="color: var(--amber);">&gt; if (autenticado) { ruta = "/dashboard"; } else { ruta = "/login"; }</div>
            `;
            terminalTernary.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const destino = autenticado ? "/dashboard" : "/login";</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Autenticación:</strong> Muy común en routers modernos de React y Next.js.";
        } else if (scenarioKey === "tema") {
            terminalIfElse.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; let claseTema;</div>
                <div class="term-line" style="color: var(--amber);">&gt; if (esModoNoche) { claseTema = "dark"; } else { claseTema = "light"; }</div>
            `;
            terminalTernary.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const claseTema = esModoNoche ? "dark" : "light";</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Tema Visual:</strong> Asignación directa e inmediata para atributos HTML o clases CSS.";
        }
    }

    // Actualiza la visualización de la analogía del interruptor en el Slide 8
    static updateSwitchView(switchState) {
        // Referencia el nodo "switchTitleRight" en titleRight para leer entradas o reflejar cambios en pantalla.
        const titleRight = document.getElementById("switchTitleRight");
        // Referencia el nodo "switchSubRight" en subRight para leer entradas o reflejar cambios en pantalla.
        const subRight = document.getElementById("switchSubRight");
        // Referencia el nodo "switchAvatarRight" en avatarRight para leer entradas o reflejar cambios en pantalla.
        const avatarRight = document.getElementById("switchAvatarRight");
        // Referencia el nodo "switchItemsRight" en itemsRight para leer entradas o reflejar cambios en pantalla.
        const itemsRight = document.getElementById("switchItemsRight");
        // Referencia el nodo "switchStatusRight" en statusRight para leer entradas o reflejar cambios en pantalla.
        const statusRight = document.getElementById("switchStatusRight");
        // Referencia el nodo "switchBannerText" en bannerText para leer entradas o reflejar cambios en pantalla.
        const bannerText = document.getElementById("switchBannerText");
        // Referencia el nodo "switchBannerIcon" en bannerIcon para leer entradas o reflejar cambios en pantalla.
        const bannerIcon = document.getElementById("switchBannerIcon");

        // Referencia el nodo "switchItemsLeft" en itemsLeft para leer entradas o reflejar cambios en pantalla.
        const itemsLeft = document.getElementById("switchItemsLeft");
        // Referencia el nodo "switchStatusLeft" en statusLeft para leer entradas o reflejar cambios en pantalla.
        const statusLeft = document.getElementById("switchStatusLeft");

        // Compara valor y tipo sin coerción implícita (switchState === "on").
        if (switchState === "on") {
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">El interruptor se presiona hacia arriba</div>
                <div class="ws-item">condicion = true</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusLeft) statusLeft.textContent = "El circuito eléctrico queda cerrado";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "💡";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "Bombilla Encendida";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "Expresión 1 Retornada";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">La bombilla ilumina la habitación al 100%</div>
                <div class="ws-item highlight-item">Retorno inmediato: "Luz Encendida"</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Bifurcación resuelta: la rama falsa se descarta";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "💡";
            // Bifurca la lógica cuando se cumple (bannerText).
            if (bannerText) {
                bannerText.innerHTML = "<strong>Interruptor ARRIBA (true):</strong> Se evalúa y devuelve únicamente la primera expresión ('Luz Encendida')."; // Actualiza contenido en el DOM
            }
        } else {
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">El interruptor se presiona hacia abajo</div>
                <div class="ws-item">condicion = false</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusLeft) statusLeft.textContent = "El circuito eléctrico queda abierto";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "🌑";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "Habitación a Oscuras";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "Expresión 2 Retornada";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">No hay corriente, bombilla apagada</div>
                <div class="ws-item highlight-item">Retorno inmediato: "Luz Apagada"</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Bifurcación resuelta: la rama verdadera se descarta";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "🌑";
            // Bifurca la lógica cuando se cumple (bannerText).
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
