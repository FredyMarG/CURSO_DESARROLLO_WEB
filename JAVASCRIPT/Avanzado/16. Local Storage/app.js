/**
 * ==============================================================================
 * 💾 JAVASCRIPT (AVANZADO): LOCALSTORAGE Y SESSIONSTORAGE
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
    // Cantidad total de diapositivas en la presentación (13 diapositivas)
    totalSlides: 11,
    // Booleano: true para modo diapositivas (slides), false para modo documento continuo
    isPresentationMode: true,
    activeScenario: "objeto",
    // Estado de la analogía de la oficina (Slide 8: 'local' o 'session')
    activeOfficeState: "local",
    // Estado auxiliar para alternar idioma en la demostración del Slide 7
    demoLangToggle: "es"
};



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

            // Constante contentText: almacena la función flecha que procesa esta acción en 16. Local Storage.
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
        // Navegación y atajos pertenecen al motor compartido.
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

        // Slide 2: Guardar y Leer en LocalStorage en Vivo
        const btnTestStorageIntro = document.getElementById("btnTestStorageIntro");
        // Referencia el nodo "testStorageIntroStatus" en statusStorageIntro para leer entradas o reflejar cambios en pantalla.
        const statusStorageIntro = document.getElementById("testStorageIntroStatus");
        // Referencia el nodo "console-output-1" en consoleOutput1 para leer entradas o reflejar cambios en pantalla.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Bifurca la lógica cuando se cumple (btnTestStorageIntro && consoleOutput1).
        if (btnTestStorageIntro && consoleOutput1) {
            // Escucha el evento "click" en btnTestStorageIntro para actualizar el estado y la vista ante la interacción.
            btnTestStorageIntro.addEventListener("click", () => {
                // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
                localStorage.setItem("nombre", "Fredy");
                // Recupera datos persistidos en localStorage para inicializar nombre.
                const nombre = localStorage.getItem("nombre");

                // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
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
        // Referencia el nodo "storageMethodsResult" en storageMethodsResult para leer entradas o reflejar cambios en pantalla.
        const storageMethodsResult = document.getElementById("storageMethodsResult");
        // Bifurca la lógica cuando se cumple (btnCheckStorageMethods && storageMethodsResu).
        if (btnCheckStorageMethods && storageMethodsResult) {
            // Escucha el evento "click" en btnCheckStorageMethods para actualizar el estado y la vista ante la interacción.
            btnCheckStorageMethods.addEventListener("click", () => {
                sessionStorage.setItem("usuario_demo", "Carlos");
                // Prepara leido con el valor derivado de sessionStorage.getItem("usuario_demo").
                const leido = sessionStorage.getItem("usuario_demo");
                sessionStorage.removeItem("usuario_demo");
                // Prepara trasBorrar con el valor derivado de sessionStorage.getItem("usuario_demo").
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
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                scenarioBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeScenario = btn.getAttribute("data-scenario");
            });
        });

        // Referencia el nodo "btnCompareStorageModes" en btnCompareStorageModes para leer entradas o reflejar cambios en pantalla.
        const btnCompareStorageModes = document.getElementById("btnCompareStorageModes");
        // Bifurca la lógica cuando se cumple (btnCompareStorageModes).
        if (btnCompareStorageModes) {
            // Escucha el evento "click" en btnCompareStorageModes para actualizar el estado y la vista ante la interacción.
            btnCompareStorageModes.addEventListener("click", () => {
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de Flujo de Decisión, try...catch y Seguridad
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

        // Slide 5.1: Botón Árbol de Decisión
        const btnTestDecisionTree = document.getElementById("btnTestDecisionTree");
        // Referencia el nodo "decisionTreeResult" en decisionTreeResult para leer entradas o reflejar cambios en pantalla.
        const decisionTreeResult = document.getElementById("decisionTreeResult");
        // Bifurca la lógica cuando se cumple (btnTestDecisionTree && decisionTreeResult).
        if (btnTestDecisionTree && decisionTreeResult) {
            // Escucha el evento "click" en btnTestDecisionTree para actualizar el estado y la vista ante la interacción.
            btnTestDecisionTree.addEventListener("click", () => {
                decisionTreeResult.innerHTML = `
                    <span style="color: var(--cyan);">1. ¿Persiste al cerrar navegador?</span> SÍ ➔ <code>localStorage</code> (NO ➔ <code>sessionStorage</code>)<br>
                    <span style="color: var(--emerald);">2. ¿Es Objeto o Array?</span> SÍ ➔ <code>JSON.stringify(valor)</code> antes de <code>.setItem()</code>
                `;
            });
        }

        // Slide 5.2: Botón Lectura Blindada con try...catch
        const btnTestTryCatchParse = document.getElementById("btnTestTryCatchParse");
        // Referencia el nodo "tryCatchParseResult" en tryCatchParseResult para leer entradas o reflejar cambios en pantalla.
        const tryCatchParseResult = document.getElementById("tryCatchParseResult");
        // Bifurca la lógica cuando se cumple (btnTestTryCatchParse && tryCatchParseResult).
        if (btnTestTryCatchParse && tryCatchParseResult) {
            // Escucha el evento "click" en btnTestTryCatchParse para actualizar el estado y la vista ante la interacción.
            btnTestTryCatchParse.addEventListener("click", () => {
                tryCatchParseResult.innerHTML = `
                    <span style="color: var(--amber);">Dato dañado en Storage:</span> <code>"{tema: oscuro"</code> (JSON inválido)<br>
                    <span style="color: var(--emerald);">Con bloque try...catch:</span> Captura el <code>SyntaxError</code> y devuelve <code>null</code> sin romper la página ✅
                `;
            });
        }

        // Slide 5.3: Botón Auditoría de Seguridad
        const btnTestSecurityCheck = document.getElementById("btnTestSecurityCheck");
        // Referencia el nodo "securityCheckResult" en securityCheckResult para leer entradas o reflejar cambios en pantalla.
        const securityCheckResult = document.getElementById("securityCheckResult");
        // Bifurca la lógica cuando se cumple (btnTestSecurityCheck && securityCheckResult).
        if (btnTestSecurityCheck && securityCheckResult) {
            // Escucha el evento "click" en btnTestSecurityCheck para actualizar el estado y la vista ante la interacción.
            btnTestSecurityCheck.addEventListener("click", () => {
                securityCheckResult.innerHTML = `
                    <span style="color: var(--rose);">❌ PROHIBIDO:</span> Contraseñas, tarjetas de crédito, CVV, datos médicos (expuestos a XSS).<br>
                    <span style="color: var(--emerald);">✅ PERMITIDO:</span> Tema oscuro/claro, idioma (<code>"es"</code>/<code>"en"</code>), filtros de UI.
                `;
            });
        }

        // Slide 7: Probar Persistencia de Historial en Vivo
        const btnTestHistoryStorage = document.getElementById("btnTestHistoryStorage");
        // Referencia el nodo "historyStorageResult" en historyStorageResult para leer entradas o reflejar cambios en pantalla.
        const historyStorageResult = document.getElementById("historyStorageResult");
        // Bifurca la lógica cuando se cumple (btnTestHistoryStorage && historyStorageResul).
        if (btnTestHistoryStorage && historyStorageResult) {
            // Escucha el evento "click" en btnTestHistoryStorage para actualizar el estado y la vista ante la interacción.
            btnTestHistoryStorage.addEventListener("click", () => {
                // Constante busquedas: inicializa el arreglo de elementos (["cursos js", "fetch api", "flexbox css"…).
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
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                officeBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeOfficeState = btn.getAttribute("data-office");
                this.updateOfficeView(AppState.activeOfficeState);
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
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-storage-1";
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
                // Prepara cheatText con el valor derivado de `# GUÍA MAESTRA: LOCALSTORAGE Y SESSIONSTORA….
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
        // Referencia el nodo "terminalImplicit" en terminalImplicit para leer entradas o reflejar cambios en pantalla.
        const terminalImplicit = document.getElementById("terminalImplicit");
        // Referencia el nodo "terminalSerialized" en terminalSerialized para leer entradas o reflejar cambios en pantalla.
        const terminalSerialized = document.getElementById("terminalSerialized");
        // Referencia el nodo "storageFeedbackText" en feedbackText para leer entradas o reflejar cambios en pantalla.
        const feedbackText = document.getElementById("storageFeedbackText");
        // Corta la ejecución temprana si falta terminalImplicit || !terminalSerialized para evitar referencias nulas.
        if (!terminalImplicit || !terminalSerialized) return;

        // Compara valor y tipo sin coerción implícita (scenarioKey === "objeto").
        if (scenarioKey === "objeto") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; localStorage.setItem("cfg", { tema: "oscuro" });</div>
                <div class="term-line" style="color: var(--rose);">&gt; localStorage.getItem("cfg") ➔ "[object Object]" ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; localStorage.setItem("cfg", JSON.stringify({ tema: "oscuro" }));</div>
                <div class="term-line" style="color: var(--cyan);">&gt; JSON.parse(localStorage.getItem("cfg")).tema ➔ "oscuro" ✅</div>
            `;
            // Serializa la estructura en memoria a formato JSON válido para almacenamiento o envío.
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
            // Deserializa la cadena JSON recibida a objetos o arreglos manipulables en memoria.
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
            // Deserializa la cadena JSON recibida a objetos o arreglos manipulables en memoria.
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
            // Deserializa la cadena JSON recibida a objetos o arreglos manipulables en memoria.
            if (feedbackText) feedbackText.innerHTML = "<strong>Blindaje con try...catch:</strong> Protege siempre <code>JSON.parse()</code> por si el almacenamiento fue editado o corrompido externamente.";
        }
    }

    // Actualiza la visualización de la analogía del Archivador de Oficina en el Slide 8
    static updateOfficeView(officeState) {
        // Referencia el nodo "officeTitleRight" en titleRight para leer entradas o reflejar cambios en pantalla.
        const titleRight = document.getElementById("officeTitleRight");
        // Referencia el nodo "officeSubRight" en subRight para leer entradas o reflejar cambios en pantalla.
        const subRight = document.getElementById("officeSubRight");
        // Referencia el nodo "officeAvatarRight" en avatarRight para leer entradas o reflejar cambios en pantalla.
        const avatarRight = document.getElementById("officeAvatarRight");
        // Referencia el nodo "officeItemsRight" en itemsRight para leer entradas o reflejar cambios en pantalla.
        const itemsRight = document.getElementById("officeItemsRight");
        // Referencia el nodo "officeStatusRight" en statusRight para leer entradas o reflejar cambios en pantalla.
        const statusRight = document.getElementById("officeStatusRight");
        // Referencia el nodo "officeBannerText" en bannerText para leer entradas o reflejar cambios en pantalla.
        const bannerText = document.getElementById("officeBannerText");
        // Referencia el nodo "officeBannerIcon" en bannerIcon para leer entradas o reflejar cambios en pantalla.
        const bannerIcon = document.getElementById("officeBannerIcon");

        // Compara valor y tipo sin coerción implícita (officeState === "local").
        if (officeState === "local") {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "🗄️";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "2. El Archivador Metálico (LocalStorage)";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "Persistencia Permanente en el Rincón de la Oficina";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Lo que guardes ahí permanece intacto para siempre</div>
                <div class="ws-item highlight-item">Aunque apagues la luz y cierres la oficina por vacaciones, sigue ahí</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Sobrevive al cierre de pestañas, reinicios del navegador y del sistema";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "🗄️";
            // Bifurca la lógica cuando se cumple (bannerText).
            if (bannerText) {
                bannerText.innerHTML = "<strong>Archivador Metálico (LocalStorage):</strong> Ideal para guardar preferencias permanentes que deben seguir ahí cuando el usuario regrese días después."; // Actualiza contenido en el DOM
            }
        } else {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "📝";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "2. El Bloc de Notas Temporal (SessionStorage)";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "Aislado para el Cliente Actual (Una Sola Pestaña)";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Mientras atiendes al cliente (pestaña abierta), el bloc mantiene sus notas</div>
                <div class="ws-item highlight-item">En cuanto el cliente se va y cierras la pestaña, tiras el papel</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Se destruye automáticamente al cerrar la pestaña del navegador";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "📝";
            // Bifurca la lógica cuando se cumple (bannerText).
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
