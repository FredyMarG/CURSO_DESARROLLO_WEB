/**
 * ==============================================================================
 * 🌐 JAVASCRIPT (AVANZADO): LAS APIs EN EL DESARROLLO WEB
 * ==============================================================================
 * Archivo: app.js
 * Propósito: Motor interactivo de la presentación web, simuladores HTTP y playground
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
    activeScenario: "formato",
    // Escenario activo en la analogía del camarero en el restaurante (Slide 8: '200' o '404')
    activeWaiterState: "200"
};



// --- SERVIDOR SIMULADO DE FETCH PARA EL PLAYGROUND ---
// Permite que las URLs pedagógicas del curso ('api.ejemplo.com', 'api.ficticia.com',
// 'api.bibliotecaescolar.edu') respondan de forma realista y sin errores de red.
function crearFetchSimulado(consolaVirtual) {
    // Entrega function fetchPlayground(url, opciones = {}) al invocador.
    return function fetchPlayground(url, opciones = {}) {
        // Prepara metodo con el valor derivado de (opciones.method || "GET").toUpperCase().
        const metodo = (opciones.method || "GET").toUpperCase();
        // Prepara cabeceras con el valor derivado de opciones.headers || {}.
        const cabeceras = opciones.headers || {};

        // Entrega new Promise((resolve) => { al invocador.
        return new Promise((resolve) => {
            setTimeout(() => {
                // Caso 1: Ruta simulada con error 404
                if (String(url).includes("404") || String(url).includes("no-existe")) {
                    resolve({
                        ok: false,
                        status: 404,
                        statusText: "Not Found",
                        url: url,
                        headers: cabeceras,
                        json: async () => ({
                            error: "Recurso no encontrado en el servidor",
                            codigo: 404
                        })
                    });
                    // Sale de la función sin ejecutar acciones adicionales.
                    return;
                }

                // Caso 2: Petición POST (Creación de recurso en /productos o /libros)
                if (metodo === "POST") {
                    // Variable datosEnviados: construye el objeto de configuración o estado para 20. Apis.
                    let datosEnviados = {};
                    try { // Inicia bloque protegido contra errores
                        datosEnviados = opciones.body ? JSON.parse(opciones.body) : {};
                    } catch (e) {
                        datosEnviados = { rawBody: opciones.body };
                    }

                    resolve({
                        ok: true,
                        status: 201,
                        statusText: "Created",
                        url: url,
                        headers: cabeceras,
                        json: async () => ({
                            estado: "201 Created ✅",
                            endpoint: url,
                            cabeceraContentType: cabeceras["Content-Type"] || cabeceras["content-type"] || "no especificada",
                            recursoCreado: {
                                id: 101,
                                ...datosEnviados
                            }
                        })
                    });
                    // Sale de la función sin ejecutar acciones adicionales.
                    return;
                }

                // Caso 3: Biblioteca Escolar (GET /libros)
                if (String(url).includes("/libros")) {
                    resolve({
                        ok: true,
                        status: 200,
                        statusText: "OK",
                        url: url,
                        json: async () => ([
                            { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", disponible: true },
                            { id: 2, titulo: "El Quijote", autor: "Miguel de Cervantes", disponible: true }
                        ])
                    });
                    // Sale de la función sin ejecutar acciones adicionales.
                    return;
                }

                // Caso 4: Petición GET por defecto (/usuarios/42 o /perfil)
                resolve({
                    ok: true,
                    status: 200,
                    statusText: "OK",
                    url: url,
                    json: async () => ({
                        id: 42,
                        nombre: "Ana López",
                        rol: "Desarrolladora",
                        activo: true,
                        endpoint: url
                    })
                });
            }, 60);
        });
    };
}


// --- PRESETS DE CÓDIGO PARA EL PLAYGROUND (SLIDE 9 & RETOS) ---
// Diccionario que contiene los códigos interactivos listos para ejecutar en el editor virtual
const CodePresets = {
    // Preset 1: Petición básica GET con fetch() y .then()
    "preset-api-1": `// ==========================================
// 1. PETICIÓN BÁSICA GET CON FETCH Y .THEN()
// ==========================================

console.log("Enviando petición GET al Endpoint '/v1/usuarios/42'...");

fetch('https://api.ejemplo.com/v1/usuarios/42')
  .then(response => {
      console.log("Código de estado HTTP:", response.status, response.statusText);
      return response.json();
  })
  .then(data => {
      console.log("Datos JSON recibidos :", data);
  });`,

    // Preset 2: Serialización y Parseo del formato JSON
    "preset-api-2": `// ==========================================
// 2. SERIALIZACIÓN Y PARSEO DEL FORMATO JSON
// ==========================================

// 1. Objeto nativo de JavaScript en memoria:
const perfilJS = {
    id: 42,
    nombre: "Ana López",
    rol: "Desarrolladora",
    activo: true
};

// 2. Serializar (Objeto JS ➔ Texto JSON para enviar en el Body):
const cadenaJSON = JSON.stringify(perfilJS);
console.log("Texto JSON (stringify) :", cadenaJSON);
console.log("Tipo de dato           :", typeof cadenaJSON);

// 3. Parsear (Texto JSON recibido ➔ Objeto JS manipulable):
const objetoRecuperado = JSON.parse(cadenaJSON);
console.log("Objeto parseado        :", objetoRecuperado.nombre, "-", objetoRecuperado.rol);`,

    // Preset 3: Asincronía moderna con async/await y response.ok
    "preset-api-3": `// ==========================================
// 3. ASINCRONÍA CON ASYNC/AWAIT Y RESPONSE.OK
// ==========================================

async function consultarUsuario() {
    try {
        const response = await fetch("https://api.ejemplo.com/v1/usuarios/42");

        // Buena práctica obligatoria: verificar siempre response.ok (códigos 200-299)
        if (!response.ok) {
            throw new Error(\`Error HTTP: \${response.status}\`);
        }

        const usuario = await response.json();
        console.log("Usuario verificado ✅:", usuario);
    } catch (error) {
        console.error("Error capturado:", error.message);
    }
}

consultarUsuario();`,

    // Preset 4: Petición POST enviando Headers y Body JSON
    "preset-api-4": `// ==========================================
// 4. PETICIÓN POST CON HEADERS Y BODY JSON
// ==========================================

async function guardarRecurso() {
    const nuevoUsuario = {
        nombre: "Carlos Mendoza",
        rol: "Arquitecto Cloud",
        activo: true
    };

    const response = await fetch("https://api.ejemplo.com/v1/usuarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer token_simulado_env"
        },
        body: JSON.stringify(nuevoUsuario)
    });

    const confirmacion = await response.json();
    console.log("Respuesta del servidor (POST):", confirmacion);
}

guardarRecurso();`,

    // Preset 5: Manejo de Errores HTTP 404 en bloque try...catch
    "preset-api-5": `// ==========================================
// 5. MANEJO DE ERRORES HTTP 404 (NOT FOUND)
// ==========================================

async function buscarRecursoInexistente() {
    try {
        console.log("Solicitando ruta inexistente '/v1/no-existe'...");
        const response = await fetch("https://api.ejemplo.com/v1/no-existe");

        // Fetch NO lanza error automático en 404; 'response.ok' lo detecta:
        if (!response.ok) {
            throw new Error(\`El servidor respondió con estado \${response.status} (\${response.statusText})\`);
        }

        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Capturado en catch 🛡️:", error.message);
    }
}

buscarRecursoInexistente();`,

    // Preset 6: Error común: Olvidar await vs. Resolución correcta
    "preset-api-6": `// ==========================================
// 6. ERROR COMÚN: OLVIDAR AWAIT EN PROMESAS
// ==========================================

// ❌ INCORRECTO: Intentar leer datos sin esperar a que la Promesa se resuelva
const respuestaSinAwait = fetch("https://api.ejemplo.com/v1/usuarios/42");
console.log("Lectura síncrona sin await (❌):", respuestaSinAwait.nombre); // undefined

// ✅ CORRECTO: Esperar la resolución con async / await
async function lecturaCorrecta() {
    const response = await fetch("https://api.ejemplo.com/v1/usuarios/42");
    const datos = await response.json();
    console.log("Lectura asíncrona con await (✅):", datos.nombre, "-", datos.rol);
}

lecturaCorrecta();`,

    // Presets de los 3 Retos del Curso
    "preset-ex-api1": `// RETO NIVEL 1 (Junior): Diseño de Endpoints RESTful para Biblioteca Escolar
// 1. Obtener la lista completa de libros (Método GET):
//    Endpoint: https://api.bibliotecaescolar.edu/v1/libros
// 2. Registrar un libro nuevo en el catálogo (Método POST):
//    Endpoint: https://api.bibliotecaescolar.edu/v1/libros

async function probarBibliotecaREST() {
    // 1. Petición GET para listar todos los libros
    const resLista = await fetch("https://api.bibliotecaescolar.edu/v1/libros");
    const libros = await resLista.json();
    console.log("1. GET /v1/libros (Catálogo actual):", libros);

    // 2. Petición POST para registrar un libro nuevo
    const resNuevo = await fetch("https://api.bibliotecaescolar.edu/v1/libros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo: "Rayuela", autor: "Julio Cortázar" })
    });
    const confirmacion = await resNuevo.json();
    console.log("2. POST /v1/libros (Libro registrado):", confirmacion);
}

probarBibliotecaREST();`,

    "preset-ex-api2": `// RETO NIVEL 2 (Semi-Senior): Optimizar conseguirDatos() con async/await y validación
async function conseguirDatos() {
    try {
        // 1. Esperamos la respuesta HTTP del servidor con 'await'
        const respuesta = await fetch("https://api.ejemplo.com/perfil");

        // 2. Validamos que el estado HTTP sea exitoso (200-299)
        if (!respuesta.ok) {
            throw new Error(\`Error del servidor: \${respuesta.status} (\${respuesta.statusText})\`);
        }

        // 3. Transformamos el cuerpo a JSON esperando con 'await'
        const usuario = await respuesta.json();
        return usuario;
    } catch (error) {
        console.error("Error en conseguirDatos():", error.message);
        return null;
    }
}

conseguirDatos().then(perfil => {
    console.log("Perfil obtenido con éxito:", perfil);
});`,

    "preset-ex-api3": `// RETO NIVEL 3 (Avanzado): Petición POST a https://api.ficticia.com/productos
async function registrarProducto() {
    const url = "https://api.ficticia.com/productos";
    const producto = {
        nombre: "Teclado Mecánico",
        precio: 85
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)
        });

        if (!response.ok) {
            throw new Error(\`Error HTTP: \${response.status}\`);
        }

        const resultado = await response.json();
        console.log("Producto registrado en servidor:", resultado);
    } catch (error) {
        console.error("Fallo al enviar producto:", error.message);
    }
}

registrarProducto();`
};


// --- CONTROLADOR PRINCIPAL DE LA APLICACIÓN (AppController) ---
class AppController { // Define clase
    static init() {
        // Inicializamos los componentes visuales y escuchadores de eventos


        this.bindEvents();

        this.loadPlaygroundPreset("preset-api-1");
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

    // Ejecuta el código del Playground capturando salidas síncronas y asíncronas (fetch / async-await)
    static async runPlaygroundCode() {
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

            // Constante contentText: almacena la función flecha que procesa esta acción en 20. Apis.
            const contentText = args.map(arg => {
                // Bifurca la lógica cuando se cumple (arg instanceof Promise).
                if (arg instanceof Promise) {
                    // Entrega "[Objeto Promise pendiente]" al invocador.
                    return "[Objeto Promise pendiente]";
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

        // Creamos un objeto console dedicado para capturar logs incluso dentro de promesas diferidas
        const customConsole = {
            log: (...args) => {
                window.console.log(...args); // Imprime salida en consola
                appendVirtualLog("info", args);
            },
            error: (...args) => {
                window.console.error(...args); // Imprime salida en consola
                appendVirtualLog("error", args);
            },
            warn: (...args) => {
                window.console.warn(...args); // Imprime salida en consola
                appendVirtualLog("warn", args);
            },
            info: (...args) => {
                window.console.info(...args); // Imprime salida en consola
                appendVirtualLog("info", args);
            }
        };

        // Creamos el simulador inteligente de fetch para las rutas del curso
        const simulatedFetch = crearFetchSimulado(customConsole);

        try { // Inicia bloque protegido contra errores
            // Ejecutamos el código dentro de un envoltorio asíncrono con console y fetch inyectados
            const runFn = new Function(
                "console",
                "fetch",
                `"use strict"; return (async () => {\n${codeToRun}\n})();`
            );
            // Aguarda la resolución de la promesa (runFn(customConsole, simulatedFetch)) antes de procesar el resultado.
            await runFn(customConsole, simulatedFetch);

            AppController.showToast("Código ejecutado con éxito");
        } catch (err) {
            customConsole.error("Excepción:", err.name, "-", err.message);
            AppController.showToast("Error al ejecutar código", true);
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

        // Slide 2: Simular Petición Fetch en Vivo
        const btnTestApiIntro = document.getElementById("btnTestApiIntro");
        // Referencia el nodo "testApiIntroStatus" en statusApiIntro para leer entradas o reflejar cambios en pantalla.
        const statusApiIntro = document.getElementById("testApiIntroStatus");
        // Referencia el nodo "console-output-1" en consoleOutput1 para leer entradas o reflejar cambios en pantalla.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Bifurca la lógica cuando se cumple (btnTestApiIntro && consoleOutput1).
        if (btnTestApiIntro && consoleOutput1) {
            // Escucha el evento "click" en btnTestApiIntro para actualizar el estado y la vista ante la interacción.
            btnTestApiIntro.addEventListener("click", () => {
                // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
                if (statusApiIntro) statusApiIntro.textContent = "200 OK (JSON Recibido)";
                consoleOutput1.innerHTML = `
                    <div class="term-line" style="color: var(--cyan);">&gt; GET https://api.ejemplo.com/v1/usuarios/42 ➔ 200 OK</div>
                    <div class="term-line" style="color: var(--emerald);">&gt; { "id": 42, "nombre": "Ana López", "rol": "Desarrolladora", "activo": true }</div>
                `;
                this.showToast("Respuesta JSON recibida del Endpoint");
            });
        }

        // Slide 3: Inspeccionar Comportamiento de los Verbos HTTP
        const btnCheckHttpMethods = document.getElementById("btnCheckHttpMethods");
        // Referencia el nodo "httpMethodsResult" en httpMethodsResult para leer entradas o reflejar cambios en pantalla.
        const httpMethodsResult = document.getElementById("httpMethodsResult");
        // Bifurca la lógica cuando se cumple (btnCheckHttpMethods && httpMethodsResult).
        if (btnCheckHttpMethods && httpMethodsResult) {
            // Escucha el evento "click" en btnCheckHttpMethods para actualizar el estado y la vista ante la interacción.
            btnCheckHttpMethods.addEventListener("click", () => {
                httpMethodsResult.innerHTML = `
                    <code>GET ➔ 200 OK (Lee datos)</code> |
                    <code>POST ➔ 201 Created (Crea con Body JSON)</code><br>
                    <code>PUT / PATCH ➔ 200 OK (Actualiza)</code> |
                    <code>DELETE ➔ 200/204 (Elimina recurso)</code><br>
                    <small style="color: var(--emerald);">Los Headers acompañan la petición indicando metadatos como 'Content-Type: application/json'.</small>
                `;
            });
        }

        // Slide 4: Comparador de Arquitecturas SOAP vs RESTful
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

        // Referencia el nodo "btnCompareApiModes" en btnCompareApiModes para leer entradas o reflejar cambios en pantalla.
        const btnCompareApiModes = document.getElementById("btnCompareApiModes");
        // Bifurca la lógica cuando se cumple (btnCompareApiModes).
        if (btnCompareApiModes) {
            // Escucha el evento "click" en btnCompareApiModes para actualizar el estado y la vista ante la interacción.
            btnCompareApiModes.addEventListener("click", () => {
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de JSON y Flujo de Decisión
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

        // Slide 5.1: Botón Serialización y Parseo JSON
        const btnTestJsonParse = document.getElementById("btnTestJsonParse");
        // Referencia el nodo "jsonParseResult" en jsonParseResult para leer entradas o reflejar cambios en pantalla.
        const jsonParseResult = document.getElementById("jsonParseResult");
        // Bifurca la lógica cuando se cumple (btnTestJsonParse && jsonParseResult).
        if (btnTestJsonParse && jsonParseResult) {
            // Escucha el evento "click" en btnTestJsonParse para actualizar el estado y la vista ante la interacción.
            btnTestJsonParse.addEventListener("click", () => {
                // Constante obj: construye el objeto de configuración o estado para 20. Apis.
                const obj = { id: 42, nombre: "Ana López", rol: "Desarrolladora", activo: true };
                // Serializa los datos de str a texto JSON para almacenamiento o envío.
                const str = JSON.stringify(obj);
                // Convierte la cadena JSON en estructura JavaScript accesible dentro de parsed.
                const parsed = JSON.parse(str);
                jsonParseResult.innerHTML = `
                    <code>JSON.stringify(obj) ➔ '${str}' (tipo: ${typeof str})</code><br>
                    <span style="color: var(--emerald);"><code>JSON.parse(str).nombre ➔ "${parsed.nombre}"</code> (Objeto nativo de JS restaurado).</span>
                `;
            });
        }

        // Slide 5.2: Botón Bifurcación de Códigos HTTP (2xx vs 4xx/5xx)
        const btnTestStatusFlow = document.getElementById("btnTestStatusFlow");
        // Referencia el nodo "statusFlowResult" en statusFlowResult para leer entradas o reflejar cambios en pantalla.
        const statusFlowResult = document.getElementById("statusFlowResult");
        // Bifurca la lógica cuando se cumple (btnTestStatusFlow && statusFlowResult).
        if (btnTestStatusFlow && statusFlowResult) {
            // Escucha el evento "click" en btnTestStatusFlow para actualizar el estado y la vista ante la interacción.
            btnTestStatusFlow.addEventListener("click", () => {
                statusFlowResult.innerHTML = `
                    <span style="color: var(--emerald);">✔ Si Código = 200 OK (2xx) ➔ Respuesta Exitosa ➔ Procesar JSON ➔ Renderizar en Pantalla.</span><br>
                    <span style="color: var(--amber);">⚠️ Si Código = 404 / 500 (4xx/5xx) ➔ Error en Petición/Servidor ➔ Capturar en catch ➔ Mostrar alerta.</span>
                `;
            });
        }

        // Slide 5.3: Botón Guardia de Seguridad response.ok
        const btnTestResponseOk = document.getElementById("btnTestResponseOk");
        // Referencia el nodo "responseOkResult" en responseOkResult para leer entradas o reflejar cambios en pantalla.
        const responseOkResult = document.getElementById("responseOkResult");
        // Bifurca la lógica cuando se cumple (btnTestResponseOk && responseOkResult).
        if (btnTestResponseOk && responseOkResult) {
            // Escucha el evento "click" en btnTestResponseOk para actualizar el estado y la vista ante la interacción.
            btnTestResponseOk.addEventListener("click", () => {
                responseOkResult.innerHTML = `
                    <code>Respuesta 404: { ok: false, status: 404 }</code><br>
                    <small style="color: var(--cyan);">Al evaluar <code>if (!response.ok) throw new Error(response.status)</code>, evitamos procesar un cuerpo vacío o inválido y saltamos directo al bloque <code>catch</code>.</small>
                `;
            });
        }

        // Slide 7: Prueba Petición GET con async/await
        const btnTestAsyncGet = document.getElementById("btnTestAsyncGet");
        // Referencia el nodo "asyncGetResult" en asyncGetResult para leer entradas o reflejar cambios en pantalla.
        const asyncGetResult = document.getElementById("asyncGetResult");
        // Bifurca la lógica cuando se cumple (btnTestAsyncGet && asyncGetResult).
        if (btnTestAsyncGet && asyncGetResult) {
            // Escucha el evento "click" en btnTestAsyncGet para actualizar el estado y la vista ante la interacción.
            btnTestAsyncGet.addEventListener("click", () => {
                asyncGetResult.innerHTML = `
                    <code>await fetch("https://api.ejemplo.com/perfil") ➔ Estado 200 (res.ok === true)</code><br>
                    <small style="color: var(--emerald);">Datos extraídos: <code>{ id: 42, nombre: "Ana López", rol: "Desarrolladora" }</code></small>
                `;
            });
        }

        // Slide 7: Prueba Petición POST con Headers y Body JSON
        const btnTestAsyncPost = document.getElementById("btnTestAsyncPost");
        // Referencia el nodo "asyncPostResult" en asyncPostResult para leer entradas o reflejar cambios en pantalla.
        const asyncPostResult = document.getElementById("asyncPostResult");
        // Bifurca la lógica cuando se cumple (btnTestAsyncPost && asyncPostResult).
        if (btnTestAsyncPost && asyncPostResult) {
            // Escucha el evento "click" en btnTestAsyncPost para actualizar el estado y la vista ante la interacción.
            btnTestAsyncPost.addEventListener("click", () => {
                asyncPostResult.innerHTML = `
                    <code>POST https://api.ficticia.com/productos ➔ Estado 201 Created</code><br>
                    <small style="color: var(--cyan);">Servidor recibió Header <code>Content-Type: application/json</code> y guardó: <code>{"nombre":"Teclado Mecánico","precio":85}</code></small>
                `;
            });
        }

        // Slide 8: Metáfora del Camarero en el Restaurante
        const waiterBtns = document.querySelectorAll("[data-waiter]");
        waiterBtns.forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                waiterBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeWaiterState = btn.getAttribute("data-waiter");
                this.updateWaiterView(AppState.activeWaiterState);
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
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-api-1";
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
                // Prepara cheatText con el valor derivado de `# GUÍA MAESTRA: LAS APIs EN EL DESARROLLO W….
                const cheatText = `# GUÍA MAESTRA: LAS APIs EN EL DESARROLLO WEB

1. **¿Qué es una API?**
   Interfaz de código (Application Programming Interface) que comunica aplicaciones a través de la red sin exponer los detalles internos del servidor.

2. **Los 4 Componentes de una Petición HTTP:**
   - **Endpoint (Ruta):** URL del recurso (ej. \`https://api.ejemplo.com/v1/usuarios/42\`).
   - **Método HTTP (Verbo):** \`GET\` (leer), \`POST\` (crear), \`PUT/PATCH\` (actualizar), \`DELETE\` (eliminar).
   - **Headers (Cabeceras):** Metadatos como \`{ "Content-Type": "application/json" }\`.
   - **Body (Cuerpo):** Datos serializados con \`JSON.stringify(datos)\`.

3. **Consumo Seguro con async/await:**
   \`\`\`javascript
   async function conseguirDatos() {
       const res = await fetch("https://api.ejemplo.com/perfil");
       if (!res.ok) throw new Error(\`Error HTTP: \${res.status}\`);
       return await res.json();
   }
   \`\`\`

4. **Reglas de Oro:**
   - Validar siempre \`response.ok\` (los códigos 404/500 no rechazan la promesa de \`fetch\` automáticamente).
   - Nunca exponer API Keys privadas en el Front-end; usar variables de entorno (\`.env\`).
`;
                navigator.clipboard.writeText(cheatText).then(() => {
                    this.showToast("Chuleta Markdown copiada al portapapeles");
                });
            });
        }
    }

    // Ejecuta la simulación comparativa entre SOAP y RESTful en el Slide 4
    static runScenarioSimulation(scenarioKey) {
        // Referencia el nodo "terminalSoap" en terminalSoap para leer entradas o reflejar cambios en pantalla.
        const terminalSoap = document.getElementById("terminalSoap");
        // Referencia el nodo "terminalRest" en terminalRest para leer entradas o reflejar cambios en pantalla.
        const terminalRest = document.getElementById("terminalRest");
        // Referencia el nodo "apiFeedbackText" en feedbackText para leer entradas o reflejar cambios en pantalla.
        const feedbackText = document.getElementById("apiFeedbackText");
        // Corta la ejecución temprana si falta terminalSoap || !terminalRest para evitar referencias nulas.
        if (!terminalSoap || !terminalRest) return;

        // Compara valor y tipo sin coerción implícita (scenarioKey === "formato").
        if (scenarioKey === "formato") {
            terminalSoap.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; &lt;soap:Envelope&gt;</div>
                <div class="term-line" style="color: var(--amber);">&gt;   &lt;soap:Body&gt;&lt;GetUsuario&gt;&lt;Id&gt;42&lt;/Id&gt;&lt;/GetUsuario&gt;&lt;/soap:Body&gt;</div>
                <div class="term-line" style="color: var(--amber);">&gt; &lt;/soap:Envelope&gt; // Exclusivamente XML verboso</div>
            `;
            terminalRest.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; { "id": 42, "nombre": "Ana López", "activo": true }</div>
                <div class="term-line" style="color: var(--cyan);">&gt; // Formato JSON ligero y nativo en JavaScript ✅</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Formato de Datos:</strong> Mientras SOAP depende exclusivamente de XML, RESTful utiliza principalmente <code>JSON</code>, reduciendo el tamaño del mensaje.";
        } else if (scenarioKey === "arquitectura") {
            terminalSoap.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; Contrato rígido WSDL (Web Services Description Language)</div>
                <div class="term-line" style="color: var(--amber);">&gt; Operaciones invocadas por procedimientos XML</div>
            `;
            terminalRest.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; Recursos identificables por URLs: /v1/usuarios/42</div>
                <div class="term-line" style="color: var(--cyan);">&gt; Métodos HTTP estándar: GET, POST, PUT, PATCH, DELETE</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Estructura y Contratos:</strong> RESTful aprovecha de forma directa los verbos y códigos de estado nativos del protocolo HTTP.";
        } else if (scenarioKey === "rendimiento") {
            terminalSoap.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; Mayor consumo de ancho de banda por etiquetas XML</div>
                <div class="term-line" style="color: var(--amber);">&gt; Parseo XML más costoso en clientes móviles</div>
            `;
            terminalRest.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; Carga útil (Payload) mínima y ultrarrápida</div>
                <div class="term-line" style="color: var(--cyan);">&gt; Parseo instantáneo con response.json() en el navegador</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Ligereza y Velocidad:</strong> RESTful con JSON es el estándar indiscutible para aplicaciones web rápidas y móviles.";
        } else if (scenarioKey === "casos") {
            terminalSoap.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; Sistemas bancarios tradicionales (Legacy)</div>
                <div class="term-line" style="color: var(--amber);">&gt; Telecomunicaciones y software corporativo cerrado</div>
            `;
            terminalRest.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; Aplicaciones Web modernas (SPA, React, Vue, Node.js)</div>
                <div class="term-line" style="color: var(--cyan);">&gt; APIs públicas, microservicios y aplicaciones móviles</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText).
            if (feedbackText) feedbackText.innerHTML = "<strong>Casos de Uso:</strong> Usa RESTful para el desarrollo web moderno y APIs públicas; SOAP persiste en integraciones empresariales heredadas.";
        }
    }

    // Actualiza la visualización de la analogía del camarero en el Slide 8
    static updateWaiterView(waiterState) {
        // Referencia el nodo "waiterTitleRight" en titleRight para leer entradas o reflejar cambios en pantalla.
        const titleRight = document.getElementById("waiterTitleRight");
        // Referencia el nodo "waiterSubRight" en subRight para leer entradas o reflejar cambios en pantalla.
        const subRight = document.getElementById("waiterSubRight");
        // Referencia el nodo "waiterAvatarRight" en avatarRight para leer entradas o reflejar cambios en pantalla.
        const avatarRight = document.getElementById("waiterAvatarRight");
        // Referencia el nodo "waiterItemsRight" en itemsRight para leer entradas o reflejar cambios en pantalla.
        const itemsRight = document.getElementById("waiterItemsRight");
        // Referencia el nodo "waiterStatusRight" en statusRight para leer entradas o reflejar cambios en pantalla.
        const statusRight = document.getElementById("waiterStatusRight");
        // Referencia el nodo "waiterBannerText" en bannerText para leer entradas o reflejar cambios en pantalla.
        const bannerText = document.getElementById("waiterBannerText");
        // Referencia el nodo "waiterBannerIcon" en bannerIcon para leer entradas o reflejar cambios en pantalla.
        const bannerIcon = document.getElementById("waiterBannerIcon");

        // Referencia el nodo "waiterItemsLeft" en itemsLeft para leer entradas o reflejar cambios en pantalla.
        const itemsLeft = document.getElementById("waiterItemsLeft");
        // Referencia el nodo "waiterStatusLeft" en statusLeft para leer entradas o reflejar cambios en pantalla.
        const statusLeft = document.getElementById("waiterStatusLeft");

        // Compara valor y tipo sin coerción implícita (waiterState === "200").
        if (waiterState === "200") {
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">El comensal solicita el platillo #42 del menú</div>
                <div class="ws-item">Petición: GET /v1/menu/platillos/42</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusLeft) statusLeft.textContent = "El camarero lleva la orden a la cocina sin que tú entres a cocinar";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "👨‍🍳";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "2. La Cocina (Servidor Back-end)";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "Respuesta 200 OK — Plato Servido (JSON)";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">El chef prepara el pedido con ingredientes de la Base de Datos</div>
                <div class="ws-item highlight-item">El camarero regresa con el plato: { "plato": "Paella", "listo": true }</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Intercambio seguro: tus datos se renderizan en la mesa (pantalla)";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "🍽️";
            // Bifurca la lógica cuando se cumple (bannerText).
            if (bannerText) {
                bannerText.innerHTML = "<strong>Pedido Exitoso (200 OK):</strong> El camarero (API) valida tu orden en la cocina y te entrega el plato listo (JSON) en tu mesa."; // Actualiza contenido en el DOM
            }
        } else {
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">El comensal pide el platillo #999 (no existe en carta)</div>
                <div class="ws-item">Petición: GET /v1/menu/platillos/999</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusLeft) statusLeft.textContent = "El camarero consulta en la cocina si existe el recurso #999";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "🚫";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "2. Cocina Informa: Platillo Inexistente";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "Respuesta 404 Not Found — Control de Errores";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">La cocina reporta que el platillo #999 no está en la Base de Datos</div>
                <div class="ws-item highlight-item">El camarero te avisa cortésmente: { "error": "Platillo no encontrado" }</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Detectado con if (!response.ok) y manejado en el bloque catch";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "⚠️";
            // Bifurca la lógica cuando se cumple (bannerText).
            if (bannerText) {
                bannerText.innerHTML = "<strong>Error Controlado (404 Not Found):</strong> El restaurante no colapsa; el camarero (API) te informa el código de estado para que elijas otra opción."; // Actualiza contenido en el DOM
            }
        }
    }
}

// Inicializamos la aplicación interactiva cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    AppController.init();
});
