/**
 * ==============================================================================
 * 💾 JAVASCRIPT MASTER LEVEL: LOCALSTORAGE Y SESSIONSTORAGE
 * ==============================================================================
 * Archivo: app.js
 * Propósito: Motor interactivo de la presentación web, simuladores de almacenamiento y playground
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
    activeScenario: "objeto",
    // Estado de la analogía de la oficina (Slide 8: 'local' o 'session')
    activeOfficeState: "local",
    // Estado auxiliar para alternar idioma en la demostración del Slide 7
    demoLangToggle: "es"
};

// --- MÓDULO DE EFECTOS DE SONIDO SINTETIZADOS (Web Audio API) ---
// Clase estática que genera efectos de sonido procedimentales sin requerir archivos mp3 externos


// --- PRESETS DE CÓDIGO PARA EL PLAYGROUND (SLIDE 9 & RETOS) ---
// Diccionario que contiene los códigos interactivos listos para ejecutar en el editor virtual
const CodePresets = {
    // Preset 1: Guardar y leer con setItem("nombre", "Fredy") y getItem()
    "preset-storage-1": `// ==========================================
// 1. GUARDAR Y LEER EN LOCALSTORAGE
// ==========================================
"use strict";

// 1. Guardamos la clave "nombre" con el valor "Fredy":
localStorage.setItem("nombre", "Fredy");
console.log("Total de claves guardadas :", localStorage.length);

// 2. Recuperamos el valor con getItem("nombre"):
let nombre = localStorage.getItem("nombre");
console.log("Valor recuperado          :", nombre);`,

    // Preset 2: Los 4 métodos fundamentales: setItem, getItem, removeItem y clear
    "preset-storage-2": `// ==========================================
// 2. LOS 4 MÉTODOS DE LA API WEB STORAGE
// ==========================================

// 1. setItem(clave, valor): Inserta o actualiza
localStorage.setItem("usuario", "Carlos");
console.log("1. getItem('usuario')           :", localStorage.getItem("usuario"));

// 2. getItem de una clave inexistente devuelve null:
console.log("2. getItem('no_existe')         :", localStorage.getItem("no_existe"));

// 3. removeItem(clave): Borra un elemento específico:
localStorage.removeItem("usuario");
console.log("3. Tras removeItem('usuario')   :", localStorage.getItem("usuario"));

// 4. clear(): Vacía todas las claves de sessionStorage:
sessionStorage.setItem("temp", "123");
sessionStorage.clear();
console.log("4. Tras sessionStorage.clear()  :", sessionStorage.length, "elementos");`,

    // Preset 3: El error "[object Object]" vs. JSON.stringify / JSON.parse
    "preset-storage-3": `// ==========================================
// 3. EL ERROR "[object Object]" VS. JSON
// ==========================================

const configuracion = { tema: "oscuro", volumen: 80 };

// ❌ ERROR: Guardar el objeto directamente sin serializar
localStorage.setItem("config_mal", configuracion);
console.log("❌ Sin stringify :", localStorage.getItem("config_mal")); // "[object Object]"

// ✅ CORRECTO: Serializar con JSON.stringify() y leer con JSON.parse()
localStorage.setItem("config_ok", JSON.stringify(configuracion));
const textoGuardado = localStorage.getItem("config_ok");
const objetoRecuperado = JSON.parse(textoGuardado);

console.log("✅ Texto JSON    :", textoGuardado);
console.log("✅ Objeto JS     :", objetoRecuperado.tema, "| Volumen:", objetoRecuperado.volumen);`,

    // Preset 4: Lectura blindada de JSON con bloque try...catch
    "preset-storage-4": `// ==========================================
// 4. LECTURA BLINDADA CON TRY...CATCH
// ==========================================

const cargarAjustes = (clave) => {
    try {
        const datos = localStorage.getItem(clave);
        return datos ? JSON.parse(datos) : null;
    } catch (error) {
        console.warn("Error al parsear JSON corrupto:", error.message);
        return null;
    }
};

// Simulamos un JSON corrupto mal escrito en almacenamiento:
localStorage.setItem("json_roto", "{tema: oscuro_sin_comillas");

console.log("Resultado ante JSON corrupto :", cargarAjustes("json_roto"));
console.log("La aplicación continúa funcionando sin romperse ✅");`,

    // Preset 5: La trampa del booleano "false" en string vs. JSON.parse
    "preset-storage-5": `// ==========================================
// 5. LA TRAMPA DEL BOOLEANO "false" EN STRING
// ==========================================

localStorage.setItem("estaLogueado", false);
const valorStr = localStorage.getItem("estaLogueado");

console.log("Valor recuperado :", JSON.stringify(valorStr), "| Tipo:", typeof valorStr);

// ❌ ERROR: El string "false" no está vacío, por lo que evalúa como true (truthy)
if (valorStr) {
    console.log("❌ if (valorStr) : ¡Se ejecutó por error aunque guardamos false!");
}

// ✅ SOLUCIÓN: Parsear con JSON.parse() o comparar === "true"
const booleanoReal = JSON.parse(valorStr);
console.log("✅ Con JSON.parse:", booleanoReal, "| Tipo:", typeof booleanoReal);`,

    // Preset 6: Comparativa en vivo: localStorage vs. sessionStorage
    "preset-storage-6": `// ==========================================
// 6. LOCALSTORAGE 💾 VS. SESSIONSTORAGE ⏱️
// ==========================================

// Guardamos en localStorage (Permanente entre cierres de navegador)
localStorage.setItem("preferencia_tema", "oscuro");

// Guardamos en sessionStorage (Temporal solo para esta pestaña)
sessionStorage.setItem("paso_formulario", "Paso 2 de 3");

console.log("En LocalStorage (Permanente) :", localStorage.getItem("preferencia_tema"));
console.log("En SessionStorage (Temporal) :", sessionStorage.getItem("paso_formulario"));`,

    // Presets de los 3 Retos del Curso
    "preset-ex-storage1": `// RETO NIVEL 1 (Junior): Uso de SessionStorage
// 1. Guardamos el token en la sesión temporal
sessionStorage.setItem("token", "xyz123");

// 2. Recuperamos el valor y lo imprimimos
const miToken = sessionStorage.getItem("token");
console.log("El token recuperado es:", miToken); // Imprime: xyz123

// 3. Eliminamos el token de forma específica
sessionStorage.removeItem("token");
console.log("Verificación tras removeItem('token'):", sessionStorage.getItem("token")); // null`,

    "preset-ex-storage2": `// RETO NIVEL 2 (Semi-Senior): Guardar y recuperar Arrays (Historial)
const guardarHistorial = (listaBusquedas) => {
    // Convertimos el array a una cadena JSON texto plano
    const arraySerializado = JSON.stringify(listaBusquedas);
    localStorage.setItem("busquedas", arraySerializado);
};

const obtenerHistorial = () => {
    const datosRaw = localStorage.getItem("busquedas");

    // Si datosRaw es null (no existe la clave), retornamos el array vacío []
    if (!datosRaw) {
        return [];
    }

    try {
        // Convertimos la cadena de texto de vuelta a un array de JavaScript
        return JSON.parse(datosRaw);
    } catch (error) {
        console.error("Historial corrupto, reseteando...", error);
        return [];
    }
};

// Pruebas:
guardarHistorial(["cursos js", "fetch api", "flexbox css"]);
console.log("Historial recuperado:", obtenerHistorial());`,

    "preset-ex-storage3": `// RETO NIVEL 3 (Avanzado / Producción): Sistema de Preferencia de Idioma
const IDIOMA_KEY = "app_lang";

// Limpiamos la clave primero para simular la primera visita del usuario:
localStorage.removeItem(IDIOMA_KEY);

const cambiarIdioma = (nuevoIdioma) => {
    localStorage.setItem(IDIOMA_KEY, nuevoIdioma);
    console.log(\`Idioma cambiado con éxito a: \${nuevoIdioma}\`);
};

const inicializarIdioma = () => {
    const idiomaGuardado = localStorage.getItem(IDIOMA_KEY);

    if (idiomaGuardado) {
        console.log(\`Idioma cargado desde la configuración del usuario: \${idiomaGuardado}\`);
        return idiomaGuardado;
    }

    const idiomaPorDefecto = "es";
    localStorage.setItem(IDIOMA_KEY, idiomaPorDefecto);
    console.log(\`Primera visita. Configurando idioma por defecto: \${idiomaPorDefecto}\`);
    return idiomaPorDefecto;
};

// --- Flujo de ejecución al iniciar la App ---
const idiomaActual = inicializarIdioma();
cambiarIdioma("en");
const idiomaAlRecargar = inicializarIdioma();`
};


// --- CONTROLADOR PRINCIPAL DE LA APLICACIÓN (AppController) ---
class AppController { // Define clase
    static init() {
        // Inicializamos los componentes visuales y escuchadores de eventos


        this.bindEvents();

        this.loadPlaygroundPreset("preset-storage-1");
    }

    // Genera las bolitas (dots) de la barra inferior de navegación


    // Genera las tarjetas clicables dentro del modal de Visión General (Overview Grid)


    // Actualiza el estado visual: diapositivas activas, barra de progreso e indicadores


    // Salta a una diapositiva específica
    static goToSlide(slideNum) {
        // Delega el salto de los retos al motor de la academia.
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
        // Navegación y atajos pertenecen al motor compartido.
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

        // Slide 2: Guardar y Leer en LocalStorage en Vivo
        const btnTestStorageIntro = document.getElementById("btnTestStorageIntro");
        // Obtiene la referencia DOM (statusStorageIntro) para leer o actualizar su estado en la interfaz.
        const statusStorageIntro = document.getElementById("testStorageIntroStatus");
        // Obtiene la referencia DOM (consoleOutput1) para leer o actualizar su estado en la interfaz.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestStorageIntro && consoleOutput1) {
            // Registra el manejador del evento "click" sobre btnTestStorageIntro para responder a la interacción sin bloquear el hilo.
            btnTestStorageIntro.addEventListener("click", () => {
                // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
                localStorage.setItem("nombre", "Fredy");
                // Recupera datos persistidos en localStorage para inicializar nombre.
                const nombre = localStorage.getItem("nombre");

                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (statusStorageIntro) statusStorageIntro.textContent = "Guardado en Navegador";
                consoleOutput1.innerHTML = `
                    <div class="term-line" style="color: var(--cyan);">&gt; localStorage.setItem("nombre", "Fredy");</div>
                    <div class="term-line" style="color: var(--cyan);">&gt; let nombre = localStorage.getItem("nombre");</div>
                    <div class="term-line" style="color: var(--emerald);">&gt; Salida ➔ "${nombre}" (Persistido en disco local ✅)</div>
                `;
                this.showToast("Clave 'nombre' guardada en localStorage");
            });
        }

        // Slide 3: Probar Ciclo de los 4 Métodos en Tiempo Real
        const btnCheckStorageMethods = document.getElementById("btnCheckStorageMethods");
        // Obtiene la referencia DOM (storageMethodsResult) para leer o actualizar su estado en la interfaz.
        const storageMethodsResult = document.getElementById("storageMethodsResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCheckStorageMethods && storageMethodsResult) {
            // Registra el manejador del evento "click" sobre btnCheckStorageMethods para responder a la interacción sin bloquear el hilo.
            btnCheckStorageMethods.addEventListener("click", () => {
                sessionStorage.setItem("usuario_demo", "Carlos");
                // Declara la constante leido con su valor inicial para utilizarla en este bloque lógico.
                const leido = sessionStorage.getItem("usuario_demo");
                sessionStorage.removeItem("usuario_demo");
                // Declara la constante trasBorrar con su valor inicial para utilizarla en este bloque lógico.
                const trasBorrar = sessionStorage.getItem("usuario_demo");

                storageMethodsResult.innerHTML = `
                    <code>1. setItem("usuario", "Carlos")</code> |
                    <code>2. getItem("usuario") ➔ "${leido}"</code><br>
                    <code>3. removeItem("usuario")</code> |
                    <code>4. getItem("usuario") ➔ ${trasBorrar}</code><br>
                    <small style="color: var(--emerald);">Los 4 métodos funcionan de manera idéntica tanto en localStorage como en sessionStorage.</small>
                `;
            });
        }

        // Slide 4: Comparador de Conversión Implícita vs Serialización JSON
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

        // Obtiene la referencia DOM (btnCompareStorageModes) para leer o actualizar su estado en la interfaz.
        const btnCompareStorageModes = document.getElementById("btnCompareStorageModes");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCompareStorageModes) {
            // Registra el manejador del evento "click" sobre btnCompareStorageModes para responder a la interacción sin bloquear el hilo.
            btnCompareStorageModes.addEventListener("click", () => {
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de Flujo de Decisión, try...catch y Seguridad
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

        // Slide 5.1: Botón Árbol de Decisión
        const btnTestDecisionTree = document.getElementById("btnTestDecisionTree");
        // Obtiene la referencia DOM (decisionTreeResult) para leer o actualizar su estado en la interfaz.
        const decisionTreeResult = document.getElementById("decisionTreeResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestDecisionTree && decisionTreeResult) {
            // Registra el manejador del evento "click" sobre btnTestDecisionTree para responder a la interacción sin bloquear el hilo.
            btnTestDecisionTree.addEventListener("click", () => {
                decisionTreeResult.innerHTML = `
                    <span style="color: var(--cyan);">1. ¿Persiste al cerrar navegador?</span> SÍ ➔ <code>localStorage</code> (NO ➔ <code>sessionStorage</code>)<br>
                    <span style="color: var(--emerald);">2. ¿Es Objeto o Array?</span> SÍ ➔ <code>JSON.stringify(valor)</code> antes de <code>.setItem()</code>
                `;
            });
        }

        // Slide 5.2: Botón Lectura Blindada con try...catch
        const btnTestTryCatchParse = document.getElementById("btnTestTryCatchParse");
        // Obtiene la referencia DOM (tryCatchParseResult) para leer o actualizar su estado en la interfaz.
        const tryCatchParseResult = document.getElementById("tryCatchParseResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestTryCatchParse && tryCatchParseResult) {
            // Registra el manejador del evento "click" sobre btnTestTryCatchParse para responder a la interacción sin bloquear el hilo.
            btnTestTryCatchParse.addEventListener("click", () => {
                tryCatchParseResult.innerHTML = `
                    <span style="color: var(--amber);">Dato dañado en Storage:</span> <code>"{tema: oscuro"</code> (JSON inválido)<br>
                    <span style="color: var(--emerald);">Con bloque try...catch:</span> Captura el <code>SyntaxError</code> y devuelve <code>null</code> sin romper la página ✅
                `;
            });
        }

        // Slide 5.3: Botón Auditoría de Seguridad
        const btnTestSecurityCheck = document.getElementById("btnTestSecurityCheck");
        // Obtiene la referencia DOM (securityCheckResult) para leer o actualizar su estado en la interfaz.
        const securityCheckResult = document.getElementById("securityCheckResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestSecurityCheck && securityCheckResult) {
            // Registra el manejador del evento "click" sobre btnTestSecurityCheck para responder a la interacción sin bloquear el hilo.
            btnTestSecurityCheck.addEventListener("click", () => {
                securityCheckResult.innerHTML = `
                    <span style="color: var(--rose);">❌ PROHIBIDO:</span> Contraseñas, tarjetas de crédito, CVV, datos médicos (expuestos a XSS).<br>
                    <span style="color: var(--emerald);">✅ PERMITIDO:</span> Tema oscuro/claro, idioma (<code>"es"</code>/<code>"en"</code>), filtros de UI.
                `;
            });
        }

        // Slide 7: Probar Persistencia de Historial en Vivo
        const btnTestHistoryStorage = document.getElementById("btnTestHistoryStorage");
        // Obtiene la referencia DOM (historyStorageResult) para leer o actualizar su estado en la interfaz.
        const historyStorageResult = document.getElementById("historyStorageResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestHistoryStorage && historyStorageResult) {
            // Registra el manejador del evento "click" sobre btnTestHistoryStorage para responder a la interacción sin bloquear el hilo.
            btnTestHistoryStorage.addEventListener("click", () => {
                // Declara la constante busquedas con su valor inicial para utilizarla en este bloque lógico.
                const busquedas = ["cursos js", "fetch api", "flexbox css"];
                // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
                localStorage.setItem("busquedas", JSON.stringify(busquedas));
                // Recupera datos persistidos en localStorage para inicializar recuperado.
                const recuperado = JSON.parse(localStorage.getItem("busquedas"));
                historyStorageResult.innerHTML = `
                    <code>JSON guardado: '${localStorage.getItem("busquedas")}'</code><br>
                    <small style="color: var(--emerald);">Array reconstruido (${recuperado.length} ítems): <code>[${recuperado.map(x => `"${x}"`).join(", ")}]</code></small>
                `;
            });
        }

        // Slide 7: Simular Cambio y Recarga de Idioma
        const btnTestLangStorage = document.getElementById("btnTestLangStorage");
        const langStorageResult = document.getElementById("langStorageResult");
        if (btnTestLangStorage && langStorageResult) {
            btnTestLangStorage.addEventListener("click", () => {
                AppState.demoLangToggle = AppState.demoLangToggle === "es" ? "en" : "es";
                localStorage.setItem("app_lang", AppState.demoLangToggle);
                const actual = localStorage.getItem("app_lang");
                langStorageResult.innerHTML = `
                    <code>cambiarIdioma("${actual}") ➔ localStorage.getItem("app_lang") === "${actual}"</code><br>
                    <small style="color: var(--cyan);">Idioma activo persistido: <strong>${actual === "es" ? "Español (es)" : "Inglés (en)"}</strong> (Pulsa de nuevo para alternar).</small>
                `;
            });
        }

        // Slide 8: Metáfora del Archivador de Oficina
        const officeBtns = document.querySelectorAll("[data-office]");
        officeBtns.forEach(btn => {
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                officeBtns.forEach(b => b.classList.remove("active"));
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                btn.classList.add("active");
                AppState.activeOfficeState = btn.getAttribute("data-office");
                this.updateOfficeView(AppState.activeOfficeState);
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
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-storage-1";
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
                const cheatText = `# GUÍA MAESTRA: LOCALSTORAGE Y SESSIONSTORAGE EN JAVASCRIPT

1. **Diferencia Clave:**
   - \`localStorage\`: Permanente (no expira al cerrar el navegador).
   - \`sessionStorage\`: Temporal (se destruye al cerrar la pestaña actual).

2. **Los 4 Métodos Fundamentales:**
   - \`setItem("clave", "valor")\`: Guarda o actualiza un par clave-valor.
   - \`getItem("clave")\`: Recupera el valor (o \`null\` si no existe).
   - \`removeItem("clave")\`: Elimina únicamente esa clave.
   - \`clear()\`: Vacía todo el almacenamiento del origen actual.

3. **Serialización de Objetos y Arrays (JSON):**
   \`\`\`javascript
   const config = { tema: "oscuro", volumen: 80 };
   localStorage.setItem("config", JSON.stringify(config));
   const recuperado = JSON.parse(localStorage.getItem("config"));
   \`\`\`

4. **Reglas de Oro:**
   - Envolver siempre \`JSON.parse()\` en un bloque \`try...catch\`.
   - Recordar que \`"false"\` en string es *truthy*; usar \`JSON.parse()\` o comparar \`=== "true"\`.
   - Nunca almacenar contraseñas ni datos sensibles en Web Storage.
`;
                navigator.clipboard.writeText(cheatText).then(() => {
                    this.showToast("Chuleta Markdown copiada al portapapeles");
                });
            });
        }
    }

    // Ejecuta la simulación comparativa entre Conversión Implícita y JSON en el Slide 4
    static runScenarioSimulation(scenarioKey) {
        // Obtiene la referencia DOM (terminalImplicit) para leer o actualizar su estado en la interfaz.
        const terminalImplicit = document.getElementById("terminalImplicit");
        // Obtiene la referencia DOM (terminalSerialized) para leer o actualizar su estado en la interfaz.
        const terminalSerialized = document.getElementById("terminalSerialized");
        // Obtiene la referencia DOM (feedbackText) para leer o actualizar su estado en la interfaz.
        const feedbackText = document.getElementById("storageFeedbackText");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!terminalImplicit || !terminalSerialized) return;

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (scenarioKey === "objeto") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; localStorage.setItem("cfg", { tema: "oscuro" });</div>
                <div class="term-line" style="color: var(--rose);">&gt; localStorage.getItem("cfg") ➔ "[object Object]" ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; localStorage.setItem("cfg", JSON.stringify({ tema: "oscuro" }));</div>
                <div class="term-line" style="color: var(--cyan);">&gt; JSON.parse(localStorage.getItem("cfg")).tema ➔ "oscuro" ✅</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Objeto Literal:</strong> Guardar un objeto sin <code>JSON.stringify()</code> invoca <code>.toString()</code> y destruye tus datos en <code>'[object Object]'</code>.";
        } else if (scenarioKey === "array") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; localStorage.setItem("items", ["js", "css"]);</div>
                <div class="term-line" style="color: var(--rose);">&gt; getItem("items") ➔ "js,css" (String plano, ya no es Array) ⚠️</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; localStorage.setItem("items", JSON.stringify(["js", "css"]));</div>
                <div class="term-line" style="color: var(--cyan);">&gt; JSON.parse(getItem("items")) ➔ ["js", "css"] (Array real) ✅</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Arrays:</strong> Con <code>JSON.stringify()</code> y <code>JSON.parse()</code> conservas un Array auténtico con acceso a <code>.map()</code> y <code>.push()</code>.";
        } else if (scenarioKey === "booleano") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; localStorage.setItem("login", false);</div>
                <div class="term-line" style="color: var(--rose);">&gt; if (localStorage.getItem("login")) ➔ ¡Da TRUE porque "false" es string! ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const activo = JSON.parse(localStorage.getItem("login"));</div>
                <div class="term-line" style="color: var(--cyan);">&gt; if (activo) ➔ Da FALSE correctamente (booleano real) ✅</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Booleanos:</strong> El string <code>'false'</code> no está vacío y evalúa como <em>truthy</em>; usa <code>JSON.parse()</code> o compara <code>=== 'true'</code>.";
        } else if (scenarioKey === "corrupto") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; JSON.parse("{json_malformado"); // Sin try...catch</div>
                <div class="term-line" style="color: var(--rose);">&gt; ❌ Uncaught SyntaxError: Unexpected token (Rompe la App)</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; try { return JSON.parse(raw); } catch (e) { return null; }</div>
                <div class="term-line" style="color: var(--cyan);">&gt; // Captura el error silenciosamente y aplica valores por defecto ✅</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Blindaje con try...catch:</strong> Protege siempre <code>JSON.parse()</code> por si el almacenamiento fue editado o corrompido externamente.";
        }
    }

    // Actualiza la visualización de la analogía del Archivador de Oficina en el Slide 8
    static updateOfficeView(officeState) {
        // Obtiene la referencia DOM (titleRight) para leer o actualizar su estado en la interfaz.
        const titleRight = document.getElementById("officeTitleRight");
        // Obtiene la referencia DOM (subRight) para leer o actualizar su estado en la interfaz.
        const subRight = document.getElementById("officeSubRight");
        // Obtiene la referencia DOM (avatarRight) para leer o actualizar su estado en la interfaz.
        const avatarRight = document.getElementById("officeAvatarRight");
        // Obtiene la referencia DOM (itemsRight) para leer o actualizar su estado en la interfaz.
        const itemsRight = document.getElementById("officeItemsRight");
        // Obtiene la referencia DOM (statusRight) para leer o actualizar su estado en la interfaz.
        const statusRight = document.getElementById("officeStatusRight");
        // Obtiene la referencia DOM (bannerText) para leer o actualizar su estado en la interfaz.
        const bannerText = document.getElementById("officeBannerText");
        // Obtiene la referencia DOM (bannerIcon) para leer o actualizar su estado en la interfaz.
        const bannerIcon = document.getElementById("officeBannerIcon");

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (officeState === "local") {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarRight) avatarRight.textContent = "🗄️";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleRight) titleRight.textContent = "2. El Archivador Metálico (LocalStorage)";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subRight) subRight.textContent = "Persistencia Permanente en el Rincón de la Oficina";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Lo que guardes ahí permanece intacto para siempre</div>
                <div class="ws-item highlight-item">Aunque apagues la luz y cierres la oficina por vacaciones, sigue ahí</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusRight) statusRight.textContent = "Sobrevive al cierre de pestañas, reinicios del navegador y del sistema";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerIcon) bannerIcon.textContent = "🗄️";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerText) {
                bannerText.innerHTML = "<strong>Archivador Metálico (LocalStorage):</strong> Ideal para guardar preferencias permanentes que deben seguir ahí cuando el usuario regrese días después."; // Actualiza contenido en el DOM
            }
        } else {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarRight) avatarRight.textContent = "📝";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleRight) titleRight.textContent = "2. El Bloc de Notas Temporal (SessionStorage)";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subRight) subRight.textContent = "Aislado para el Cliente Actual (Una Sola Pestaña)";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Mientras atiendes al cliente (pestaña abierta), el bloc mantiene sus notas</div>
                <div class="ws-item highlight-item">En cuanto el cliente se va y cierras la pestaña, tiras el papel</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusRight) statusRight.textContent = "Se destruye automáticamente al cerrar la pestaña del navegador";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerIcon) bannerIcon.textContent = "📝";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerText) {
                bannerText.innerHTML = "<strong>Bloc de Notas (SessionStorage):</strong> Perfecto para asistentes o formularios multipaso que no deben persistir una vez cerrada la pestaña."; // Actualiza contenido en el DOM
            }
        }
    }
}

// Inicializamos la aplicación interactiva cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    AppController.init();
});
