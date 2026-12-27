/**
 * ==============================================================================
 * 🖐️ JAVASCRIPT (AVANZADO): API NATIVA DE DRAG & DROP
 * ==============================================================================
 * Archivo: app.js
 * Propósito: Motor interactivo de la presentación web, arenas de arrastre en vivo, texturizador y playground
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
    totalSlides: 13,
    // Booleano: true para modo diapositivas (slides), false para modo documento continuo
    isPresentationMode: true,
    activeScenario: "prevent",
    // Estado de la analogía seleccionada en el Slide 8 ('camion' o 'tapete')
    activeOfficeState: "camion",
    // Índice auxiliar para alternar texturas en la demostración automática del Slide 7
    demoTextureIndex: 0
};



// --- PRESETS DE CÓDIGO PARA EL PLAYGROUND (SLIDE 9 & RETOS) ---
// Diccionario que contiene los códigos interactivos listos para ejecutar en el editor virtual
const CodePresets = {
    // Preset 1: Código Base de .circulo y .cuadrado (Los 7 Eventos y dataTransfer)
    "preset-drag-1": `// ==========================================
// 1. CÓDIGO BASE: .circulo Y .cuadrado
// ==========================================
"use strict";

// Simulamos los nodos .circulo y .cuadrado y el ciclo completo de Drag & Drop:
const dataTransfer = {
    datos: {},
    setData(formato, valor) { this.datos[formato] = String(valor); },
    getData(formato) { return this.datos[formato] || ""; }
};

console.log("1. [dragstart] en .circulo -> Cargando clase en dataTransfer...");
dataTransfer.setData("text/plain", "circulo");
console.log("   Dato guardado:", dataTransfer.getData("text/plain"));

console.log("2. [drag]      en .circulo -> Desplazando objeto en pantalla...");
console.log("3. [dragenter] en .cuadrado -> El cursor entró a la zona destino");
console.log("4. [dragover]  en .cuadrado -> e.preventDefault() ejecutado (Zona habilitada ✅)");
console.log("5. [drop]      en .cuadrado -> ¡Objeto soltado! Clase recibida:", dataTransfer.getData("text/plain"));
console.log("6. [dragend]   en .circulo -> Fin de la operación de arrastre");`,

    // Preset 2: Los 3 Eventos del Objeto (dragstart, drag, dragend)
    "preset-drag-2": `// ==========================================
// 2. LOS 3 EVENTOS DEL OBJETO EMISOR
// ==========================================
"use strict";

// Estado simulado de un nodo con draggable="true"
const objeto = { id: "objeto-textura", draggable: true, style: { opacity: "1" } };

// 1. dragstart: Inicia el arrastre y baja la opacidad
const onDragStart = () => {
    objeto.style.opacity = "0.5";
    console.log("1. [dragstart] Inicio del arrastre | Opacidad:", objeto.style.opacity);
};

// 2. drag: Se ejecuta cíclicamente mientras se mueve el ratón
const onDrag = (x, y) => {
    console.log(\`2. [drag]      Moviendo #$\{objeto.id} hacia coordenadas (\${x}px, \${y}px)\`);
};

// 3. dragend: Restaura el estilo visual al soltar o cancelar con Esc
const onDragEnd = () => {
    objeto.style.opacity = "1";
    console.log("3. [dragend]   Fin del arrastre    | Opacidad restaurada a:", objeto.style.opacity);
};

onDragStart();
onDrag(120, 85);
onDrag(240, 160);
onDragEnd();`,

    // Preset 3: Los 4 Eventos de la Zona Receptora y e.preventDefault()
    "preset-drag-3": `// ==========================================
// 3. LOS 4 EVENTOS DE ZONA Y e.preventDefault()
// ==========================================
"use strict";

const clasesZona = new Set(["drop-zone"]);

console.log("1. [dragenter] Cursor entra a la zona:");
clasesZona.add("zona-activa");
console.log("   Clases actuales:", Array.from(clasesZona).join(" "));

console.log("2. [dragover]  Cursor flota sobre la zona:");
const preventDefaultLlamado = true; // ✅ OBLIGATORIO para permitir el drop
console.log("   ¿e.preventDefault() invocado?:", preventDefaultLlamado, "-> Recepción desbloqueada 🔓");

console.log("3. [drop]      Usuario suelta el botón del ratón:");
if (preventDefaultLlamado) {
    clasesZona.delete("zona-activa");
    console.log("   ✅ ¡Objeto depositado con éxito! Clases:", Array.from(clasesZona).join(" "));
}`,

    // Preset 4: Transporte en dataTransfer: setData(formato, valor) y getData(formato)
    "preset-drag-4": `// ==========================================
// 4. MOTOR dataTransfer: setData() Y getData()
// ==========================================
"use strict";

// Caja fuerte temporal del evento de arrastre (e.dataTransfer)
const almacenDataTransfer = new Map();
const dataTransfer = {
    setData: (formato, valor) => almacenDataTransfer.set(formato, String(valor)),
    getData: (formato) => almacenDataTransfer.get(formato) ?? ""
};

// 📥 En dragstart: Guardamos múltiples formatos MIME
dataTransfer.setData("text/plain", "textura-madera");
dataTransfer.setData("text/url-pattern", "url('madera.jpg')");
console.log("📥 Datos almacenados en dragstart (Camión cargado 🚚)");

// 📤 En drop: Recuperamos exactamente con la misma llave de formato
const idRecuperado = dataTransfer.getData("text/plain");
const urlRecuperada = dataTransfer.getData("text/url-pattern");

console.log("📤 getData('text/plain')       :", idRecuperado);
console.log("📤 getData('text/url-pattern') :", urlRecuperada);`,

    // Preset 5: Seguridad: Por qué getData() devuelve "" fuera del evento drop
    "preset-drag-5": `// ==========================================
// 5. AISLAMIENTO DE SEGURIDAD DE dataTransfer
// ==========================================
"use strict";

function simularDataTransferSegunFase(faseEvento) {
    const memoriaSecreta = { "text/plain": "id-confidencial-42" };
    return {
        getData(formato) {
            // Por seguridad del navegador, solo 'dragstart' y 'drop' pueden leer el payload
            if (faseEvento !== "drop" && faseEvento !== "dragstart") {
                console.warn(\`⚠️ Intento de getData() durante '\${faseEvento}': Bloqueado por seguridad -> devuelve ""\`);
                return "";
            }
            return memoriaSecreta[formato] || "";
        }
    };
}

// ❌ ERROR COMÚN: Intentar leer getData() en dragover o dragenter
const dtEnDragOver = simularDataTransferSegunFase("dragover");
console.log("Lectura en dragover :", JSON.stringify(dtEnDragOver.getData("text/plain")));

// ✅ CORRECTO: Leer getData() únicamente dentro del evento drop
const dtEnDrop = simularDataTransferSegunFase("drop");
console.log("Lectura en drop     :", JSON.stringify(dtEnDrop.getData("text/plain")), "✅");`,

    // Preset 6: Proyecto Integrador: El Texturizador con Desestructuración ES6+
    "preset-drag-6": `// ==========================================
// 6. PROYECTO INTEGRADOR: EL TEXTURIZADOR
// ==========================================
"use strict";

// Simulamos la miniatura arrastrada y el lienzo de destino
const miniaturaMadera = {
    id: "textura-madera",
    dataset: { url: "url('madera.jpg')" },
    clases: new Set(["textura"])
};
const lienzoDestino = {
    id: "canvas-destino",
    style: { backgroundImage: "none" },
    textoInterno: "Arrastra una textura aquí para aplicarla al modelo"
};

// Objeto dataTransfer compartido en la transacción
const memoriaDT = {};
const dataTransfer = {
    setData: (k, v) => { memoriaDT[k] = v; },
    getData: (k) => memoriaDT[k] || ""
};

// 1. Evento dragstart con desestructuración ({ dataTransfer, target })
(({ dataTransfer, target }) => {
    dataTransfer.setData("text/plain", target.id);
    // En el intercambio real no se confía en CSS recibido; solo enviamos el identificador.
    target.clases.add("arrastrando");
    console.log("1. [dragstart] Textura seleccionada:", target.id);
})({ dataTransfer, target: miniaturaMadera });

// 2. Evento drop sobre el lienzo receptor
(({ dataTransfer, target }) => {
    const id = dataTransfer.getData("text/plain");
    const rutaImagen = id === miniaturaMadera.id ? miniaturaMadera.dataset.url : "";
    if (rutaImagen) {
        target.style.backgroundImage = rutaImagen;
        target.textoInterno = "¡Textura Aplicada Correctamente!";
    }
    console.log("2. [drop] Fondo actualizado a      :", target.style.backgroundImage);
    console.log("3. [drop] Mensaje del lienzo       :", target.textoInterno);
})({ dataTransfer, target: lienzoDestino });`,

    // Presets de los 3 Retos del Curso
    "preset-ex-drag1": `// RETO NIVEL 1 (Junior): Control del Objeto Emisor (.circulo)
"use strict";

const circulo = {
    className: "circulo",
    style: { opacity: "1" }
};
const dataTransfer = {
    payload: {},
    setData(k, v) { this.payload[k] = v; },
    getData(k) { return this.payload[k]; }
};

// 1.Al iniciar dragstart: opacidad a 0.5 y guardar clase en dataTransfer
const handleDragStart = (e) => {
    circulo.style.opacity = "0.5";
    e.dataTransfer.setData("text/plain", e.target.className);
    console.log("dragstart -> Opacidad:", circulo.style.opacity, "| Payload:", e.dataTransfer.getData("text/plain"));
};

// 2. Al finalizar dragend: restaurar opacidad a 1
const handleDragEnd = () => {
    circulo.style.opacity = "1";
    console.log("dragend   -> Opacidad restaurada a:", circulo.style.opacity);
};

handleDragStart({ target: circulo, dataTransfer });
handleDragEnd();`,

    "preset-ex-drag2": `// RETO NIVEL 2 (Semi-Senior): Zona Receptora Habilitada (.cuadrado)
"use strict";

const cuadrado = {
    clases: new Set(["cuadrado"]),
    classList: {
        add(c) { cuadrado.clases.add(c); },
        remove(c) { cuadrado.clases.delete(c); }
    }
};

// Simulamos los 4 eventos de la zona receptora:
// 1. dragenter:
(({ target }) => target.classList.add("zona-activa"))({ target: cuadrado });
console.log("Tras dragenter -> Clases:", Array.from(cuadrado.clases));

// 2. dragover:
const eventoDragOver = { preventDefault: () => console.log("dragover       -> e.preventDefault() ejecutado ✅") };
eventoDragOver.preventDefault();

// 3. drop:
const eventoDrop = {
    preventDefault: () => {},
    dataTransfer: { getData: () => "circulo" },
    target: cuadrado
};
eventoDrop.preventDefault();
const claseRecibida = eventoDrop.dataTransfer.getData("text/plain");
eventoDrop.target.classList.remove("zona-activa");
console.log("Tras drop      -> Elemento recibido:", claseRecibida, "| Clases:", Array.from(cuadrado.clases));`,

    "preset-ex-drag3": `// RETO NIVEL 3 (Producción): Motor Completo del Texturizador
"use strict";

const texturasDOM = [
    { id: "textura-madera", dataset: { url: "url('madera.jpg')" } },
    { id: "textura-metal",  dataset: { url: "url('metal.jpg')" } }
];
const lienzoDOM = { style: { backgroundImage: "" }, mensaje: "" };

const aplicarTexturaPorDragDrop = (texturaElegida) => {
    const almacen = {};
    const dataTransfer = {
        setData: (fmt, val) => { almacen[fmt] = val; },
        getData: (fmt) => almacen[fmt]
    };

    // Fase 1: dragstart en la textura origen
    (({ dataTransfer, target }) => {
        dataTransfer.setData("text/plain", target.id);
    })({ dataTransfer, target: texturaElegida });

    // Fase 2: drop en el lienzo destino
    (({ dataTransfer, target }) => {
        const id = dataTransfer.getData("text/plain");
        const rutaImagen = texturasDOM.find(item => item.id === id)?.dataset.url;
        if (rutaImagen) {
            target.style.backgroundImage = rutaImagen;
            target.mensaje = \`¡Textura '\${dataTransfer.getData("text/plain")}' aplicada!\`;
        }
    })({ dataTransfer, target: lienzoDOM });

    console.log(lienzoDOM.mensaje, "-> CSS:", lienzoDOM.style.backgroundImage);
};

aplicarTexturaPorDragDrop(texturasDOM[0]);
aplicarTexturaPorDragDrop(texturasDOM[1]);`
};


// --- CONTROLADOR PRINCIPAL DE LA APLICACIÓN (AppController) ---
class AppController { // Define clase
    static init() {
        // Inicializamos los componentes visuales y escuchadores de eventos


        this.bindEvents();
        this.bindLiveDragArenas();
        // Solo el marco actual, de origen opaco, puede alimentar la consola.
        window.addEventListener("message", event => {
            const data = event.data;
            if (event.source !== this.playgroundFrame?.contentWindow || event.origin !== "null" ||
                data?.tipo !== "drag-demo" || data.token !== this.playgroundToken || typeof data.texto !== "string") return;
            this.printLog(data.clase, data.texto.slice(0, 4000));
        });
        window.addEventListener("pagehide", () => this.clearPlayground());

        this.loadPlaygroundPreset("preset-drag-1");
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
        const toast = document.getElementById("toastNotification"); // Declara e inicializa variable local
        const toastMsg = document.getElementById("toastMsg"); // Declara e inicializa variable local
        const toastIcon = document.getElementById("toastIcon"); // Declara e inicializa variable local
        if (!toast || !toastMsg) return; // Evalúa condición lógica

        toastMsg.textContent = message; // Actualiza contenido en el DOM
        if (toastIcon) { // Evalúa condición lógica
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
        const textarea = document.getElementById("liveCodeEditor"); // Declara e inicializa variable local
        if (!textarea) return; // Evalúa condición lógica
        const code = Object.hasOwn(CodePresets, presetKey) ? CodePresets[presetKey] : "// Código no disponible";
        textarea.value = code;

        const select = document.getElementById("codePresetSelect"); // Declara e inicializa variable local
        if (select && Object.hasOwn(CodePresets, presetKey)) { // Evalúa condición lógica
            select.value = presetKey;
        }
    }

    static clearPlayground() {
        // Eliminar el marco detiene los temporizadores de la práctica anterior.
        this.playgroundFrame?.remove();
        this.playgroundFrame = null;
        this.playgroundToken = null;
        document.getElementById("consoleLogsContainer")?.replaceChildren();
    }

    static printLog(type, text) {
        const logs = document.getElementById("consoleLogsContainer");
        if (!logs) return;
        const line = document.createElement("div");
        line.className = "log-line " + (["info", "warn", "error"].includes(type) ? type : "info") + "-line";
        // Los mensajes de práctica se muestran como texto, no HTML.
        line.textContent = "[" + new Date().toLocaleTimeString() + "] " + text;
        logs.append(line);
        while (logs.children.length > 100) logs.firstElementChild.remove();
        logs.scrollTop = logs.scrollHeight;
    }

    static runPlaygroundCode() {
        const textarea = document.getElementById("liveCodeEditor");
        if (!textarea) return;
        this.clearPlayground();
        const frame = document.createElement("iframe");
        frame.setAttribute("sandbox", "allow-scripts");
        frame.title = "Simulación aislada de Drag & Drop";
        frame.hidden = true;
        this.playgroundFrame = frame;
        const token = this.playgroundToken = String(Date.now()) + "-" + Math.random();
        const serializar = valor => JSON.stringify(valor).replace(/</g, "\\u003c");
        // Los presets modelan datos y eventos; no generan un gesto nativo de arrastre.
        frame.srcdoc = `<!doctype html><html lang="es"><meta charset="utf-8">
            <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'">
            <script>
            const token = ${serializar(token)};
            const codigo = ${serializar(textarea.value)};
            const enviar = (clase,...args) => {
                const texto = args.map(valor => {
                    try { return typeof valor === "object" ? JSON.stringify(valor) : String(valor); }
                    catch { return String(valor); }
                }).join(" ");
                parent.postMessage({tipo:"drag-demo", token, clase, texto},"*");
            };
            for (const [metodo,clase] of Object.entries({log:"info",info:"info",warn:"warn",error:"error"}))
                console[metodo] = (...args) => enviar(clase,...args);
            addEventListener("error", e=>enviar("error",e.message));
            addEventListener("unhandledrejection", e=>enviar("error",String(e.reason)));
            try { new Function("console",codigo)(console); }
            catch (error) { enviar("error",error.name + ": " + error.message); }
            enviar("info","Simulación: para observar eventos nativos, utiliza las arenas de arrastre.");
            </script></html>`;
        document.body.append(frame);
    }

    // Conecta los eventos nativos de HTML5 Drag & Drop en las arenas interactivas (Slide 2 y Slide 7)
    static bindLiveDragArenas() {
        // 1. Arena Slide 2: .circulo y .cuadrado
        const demoCirculo = document.getElementById("demoCirculo"); // Declara e inicializa variable local
        const demoCuadrado = document.getElementById("demoCuadrado"); // Declara e inicializa variable local
        const demoCuadradoStatus = document.getElementById("demoCuadradoStatus"); // Declara e inicializa variable local
        const statusIntro = document.getElementById("testDragIntroStatus"); // Declara e inicializa variable local
        const consoleOutput1 = document.getElementById("console-output-1"); // Declara e inicializa variable local

        if (demoCirculo && demoCuadrado && consoleOutput1) { // Evalúa condición lógica
            let dragCounter = 0; // Declara e inicializa variable local

            demoCirculo.addEventListener("dragstart", (e) => { // Registra escuchador de evento en el DOM
                dragCounter = 0;
                // Ejecuta esta operación dentro del flujo interactivo (demoCirculo.classList.add("arrastrando");).
                demoCirculo.classList.add("arrastrando");
                e.dataTransfer.setData("text/plain", "circulo");
                if (statusIntro) statusIntro.textContent = "Arrastrando .circulo..."; // Evalúa condición lógica
                consoleOutput1.innerHTML = `
                    <div class="term-line" style="color: var(--cyan);">&gt; [dragstart] e.dataTransfer.setData("text/plain", "circulo")</div>
                `;
            });

            demoCirculo.addEventListener("drag", () => { // Registra escuchador de evento en el DOM
                dragCounter++;
                if (dragCounter === 1 || dragCounter % 25 === 0) { // Evalúa condición lógica
                    const line = document.createElement("div"); // Declara e inicializa variable local
                    line.className = "term-line";
                    line.style.color = "var(--text-muted)";
                    line.textContent = `> [drag] Desplazando .circulo (ciclo #${dragCounter})...`; // Actualiza contenido en el DOM
                    consoleOutput1.appendChild(line);
                    consoleOutput1.scrollTop = consoleOutput1.scrollHeight;
                }
            });

            demoCirculo.addEventListener("dragend", () => { // Registra escuchador de evento en el DOM
                // Ejecuta esta operación dentro del flujo interactivo (demoCirculo.classList.remove("arrastrando");).
                demoCirculo.classList.remove("arrastrando");
                // Ejecuta esta operación dentro del flujo interactivo (demoCuadrado.classList.remove("zona-activa")).
                demoCuadrado.classList.remove("zona-activa");
                const line = document.createElement("div"); // Declara e inicializa variable local
                line.className = "term-line";
                line.style.color = "var(--amber)";
                line.textContent = "> [dragend] Operación finalizada (opacidad restaurada)"; // Actualiza contenido en el DOM
                consoleOutput1.appendChild(line);
                consoleOutput1.scrollTop = consoleOutput1.scrollHeight;
            });

            demoCuadrado.addEventListener("dragenter", (e) => { // Registra escuchador de evento en el DOM
                e.preventDefault();
                // Ejecuta esta operación dentro del flujo interactivo (demoCuadrado.classList.add("zona-activa");).
                demoCuadrado.classList.add("zona-activa");
                if (demoCuadradoStatus) demoCuadradoStatus.textContent = "¡Zona activa! Suelta el círculo aquí..."; // Evalúa condición lógica
                const line = document.createElement("div"); // Declara e inicializa variable local
                line.className = "term-line";
                line.style.color = "var(--cyan)";
                line.textContent = "> [dragenter] Cursor entró en los límites de .cuadrado"; // Actualiza contenido en el DOM
                consoleOutput1.appendChild(line);
            });

            demoCuadrado.addEventListener("dragover", (e) => { // Registra escuchador de evento en el DOM
                e.preventDefault(); // Obligatorio para habilitar el evento drop
            });

            demoCuadrado.addEventListener("dragleave", () => { // Registra escuchador de evento en el DOM
                // Ejecuta esta operación dentro del flujo interactivo (demoCuadrado.classList.remove("zona-activa")).
                demoCuadrado.classList.remove("zona-activa");
                if (demoCuadradoStatus) demoCuadradoStatus.textContent = "Saliste de la zona .cuadrado (dragleave)"; // Evalúa condición lógica
                const line = document.createElement("div"); // Declara e inicializa variable local
                line.className = "term-line";
                line.style.color = "var(--rose)";
                line.textContent = "> [dragleave] Cursor salió de .cuadrado sin soltar"; // Actualiza contenido en el DOM
                consoleOutput1.appendChild(line);
            });

            demoCuadrado.addEventListener("drop", (e) => { // Registra escuchador de evento en el DOM
                e.preventDefault();
                const claseTransferida = e.dataTransfer.getData("text/plain"); // El texto puede proceder de otra aplicación; no es confiable.
                // Ejecuta esta operación dentro del flujo interactivo (demoCuadrado.classList.remove("zona-activa")).
                demoCuadrado.classList.remove("zona-activa");
                // Rechazamos identificadores ajenos, incluido el valor vacío, sin simular éxito.
                if (claseTransferida !== "circulo") {
                    demoCuadrado.classList.remove("zona-completada");
                    if (demoCuadradoStatus) demoCuadradoStatus.textContent = "Dato no admitido: arrastra el círculo.";
                    if (statusIntro) statusIntro.textContent = "Drop rechazado.";
                    return;
                }
                // El valor validado representa el círculo de esta práctica.
                demoCuadrado.classList.add("zona-completada");
                if (demoCuadradoStatus) { // Evalúa condición lógica
                    demoCuadradoStatus.textContent = `✅ ¡Drop exitoso! Recibido: "${claseTransferida}"`; // Actualiza contenido en el DOM
                }
                if (statusIntro) statusIntro.textContent = "¡Drop completado!"; // Evalúa condición lógica
                const line = document.createElement("div"); // Declara e inicializa variable local
                line.className = "term-line";
                line.style.color = "var(--emerald)";
                line.textContent = `> [drop] ¡Objeto depositado! getData("text/plain") ➔ "${claseTransferida}" ✅`; // Actualiza contenido en el DOM
                consoleOutput1.appendChild(line);
                consoleOutput1.scrollTop = consoleOutput1.scrollHeight;
                this.showToast("¡Drop ejecutado con éxito en .cuadrado!");
            });
        }

        // 2. Arena Slide 7: Texturizador Interactivo en Vivo
        const texturasSwatches = document.querySelectorAll(".textura-swatch"); // Declara e inicializa variable local
        const canvasDestino = document.getElementById("canvas-destino"); // Declara e inicializa variable local
        const canvasDestinoText = document.getElementById("canvas-destino-text"); // Declara e inicializa variable local
        const texturizerLiveResult = document.getElementById("texturizerLiveResult"); // Declara e inicializa variable local

        if (texturasSwatches.length > 0 && canvasDestino) { // Evalúa condición lógica
            // La lista de patrones confiables está en el propio DOM, no en el payload.
            const texturasPorId = new Map(Array.from(texturasSwatches, swatch => [swatch.id, swatch]));
            const aplicarTextura = (id, origen) => {
                const swatch = texturasPorId.get(id); // Valida el identificador antes de consultar CSS.
                if (!swatch) {
                    if (texturizerLiveResult) texturizerLiveResult.textContent = "Textura no admitida.";
                    return;
                }
                canvasDestino.style.backgroundImage = swatch.dataset.url; // Patrón definido localmente.
                const nombre = swatch.dataset.nombre || id;
                if (canvasDestinoText) canvasDestinoText.textContent = "¡Textura " + nombre + " Aplicada Correctamente!";
                if (texturizerLiveResult) texturizerLiveResult.textContent = origen + ": " + id + ". Textura activa: " + nombre + ".";
                this.showToast("Textura " + nombre + " aplicada al lienzo");
            };
            texturasSwatches.forEach((swatch) => {
                // Un botón nativo proporciona la misma acción con teclado, toque y clic.
                swatch.addEventListener("click", () => aplicarTextura(swatch.id, "Selección directa"));
                swatch.addEventListener("dragstart", (e) => { // Registra escuchador de evento en el DOM
                    const { dataTransfer, currentTarget } = e; // Declara e inicializa variable local
                    dataTransfer.setData("text/plain", currentTarget.id);
                    dataTransfer.effectAllowed = "copy"; // El catálogo de origen permanece intacto.
                    // Ejecuta esta operación dentro del flujo interactivo (currentTarget.classList.add("arrastrando");).
                    currentTarget.classList.add("arrastrando");
                });

                swatch.addEventListener("dragend", (e) => { // Registra escuchador de evento en el DOM
                    // Ejecuta esta operación dentro del flujo interactivo (e.currentTarget.classList.remove("arrastrand).
                    e.currentTarget.classList.remove("arrastrando");
                    // Ejecuta esta operación dentro del flujo interactivo (canvasDestino.classList.remove("zona-activa").
                    canvasDestino.classList.remove("zona-activa");
                });
            });

            canvasDestino.addEventListener("dragenter", (e) => { // Registra escuchador de evento en el DOM
                e.preventDefault();
                // Ejecuta esta operación dentro del flujo interactivo (canvasDestino.classList.add("zona-activa");).
                canvasDestino.classList.add("zona-activa");
            });

            canvasDestino.addEventListener("dragleave", (e) => { // Registra escuchador de evento en el DOM
                if (e.target === canvasDestino) { // Evalúa condición lógica
                    // Ejecuta esta operación dentro del flujo interactivo (canvasDestino.classList.remove("zona-activa").
                    canvasDestino.classList.remove("zona-activa");
                }
            });

            canvasDestino.addEventListener("dragover", (e) => { // Registra escuchador de evento en el DOM
                e.preventDefault(); // Obligatorio para desbloquear la zona
            });

            canvasDestino.addEventListener("drop", (e) => { // Registra escuchador de evento en el DOM
                e.preventDefault();
                const idTextura = e.dataTransfer.getData("text/plain"); // Declara e inicializa variable local
                aplicarTextura(idTextura, "Drop nativo"); // Ignora cualquier CSS o HTML suministrado desde fuera.
                // Ejecuta esta operación dentro del flujo interactivo (canvasDestino.classList.remove("zona-activa").
                canvasDestino.classList.remove("zona-activa");
            });
        }
    }

    // Vincula todos los escuchadores de eventos de la presentación
    static bindEvents() {
        // Navegación y atajos pertenecen al motor compartido.
        document.querySelectorAll(".btn-copy-code").forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const targetId = btn.getAttribute("data-target"); // Declara e inicializa variable local
                const codeEl = document.getElementById(targetId); // Declara e inicializa variable local
                if (codeEl) { // Evalúa condición lógica
                    navigator.clipboard.writeText(codeEl.textContent.trim()).then(() => { // Actualiza contenido en el DOM
                        this.showToast("Código copiado al portapapeles");
                    });
                }
            });
        });

        // ----------------------------------------------------------------------
        // INTERACCIONES ESPECÍFICAS DE SLIDES
        // ----------------------------------------------------------------------

        // Slide 2: Simular Arrastre Completo (.circulo -> .cuadrado)
        const btnTestDragIntro = document.getElementById("btnTestDragIntro"); // Declara e inicializa variable local
        const statusDragIntro = document.getElementById("testDragIntroStatus"); // Declara e inicializa variable local
        const consoleOutput1 = document.getElementById("console-output-1"); // Declara e inicializa variable local
        const demoCuadrado = document.getElementById("demoCuadrado"); // Declara e inicializa variable local
        const demoCuadradoStatus = document.getElementById("demoCuadradoStatus"); // Declara e inicializa variable local

        if (btnTestDragIntro && consoleOutput1) { // Evalúa condición lógica
            btnTestDragIntro.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                if (statusDragIntro) statusDragIntro.textContent = "Ciclo simulado con éxito"; // Evalúa condición lógica
                if (demoCuadrado) demoCuadrado.classList.add("zona-completada"); // Evalúa condición lógica
                if (demoCuadradoStatus) { // Evalúa condición lógica
                    demoCuadradoStatus.innerHTML = `✅ <strong>¡Drop exitoso!</strong> Recibido: <code>"circulo"</code>`; // Actualiza contenido en el DOM
                }
                consoleOutput1.innerHTML = `
                    <div class="term-line" style="color: var(--cyan);">&gt; 1. [dragstart] en .circulo ➔ setData("text/plain", "circulo")</div>
                    <div class="term-line" style="color: var(--text-muted);">&gt; 2. [drag]      en .circulo ➔ Desplazando elemento...</div>
                    <div class="term-line" style="color: var(--cyan);">&gt; 3. [dragenter] en .cuadrado ➔ Entra a la zona destino</div>
                    <div class="term-line" style="color: var(--cyan);">&gt; 4. [dragover]  en .cuadrado ➔ e.preventDefault() ejecutado</div>
                    <div class="term-line" style="color: var(--emerald);">&gt; 5. [drop]      en .cuadrado ➔ getData("text/plain") === "circulo" ✅</div>
                    <div class="term-line" style="color: var(--amber);">&gt; 6. [dragend]   en .circulo ➔ Fin del arrastre</div>
                `;
                this.showToast("Ruta de éxito de 6 eventos simulada; dragleave corresponde a la salida.");
            });
        }

        // Slide 3: Inspeccionar Orden Cronológico de los 7 Eventos
        const btnCheckLifecycleEvents = document.getElementById("btnCheckLifecycleEvents"); // Declara e inicializa variable local
        const lifecycleEventsResult = document.getElementById("lifecycleEventsResult"); // Declara e inicializa variable local
        if (btnCheckLifecycleEvents && lifecycleEventsResult) { // Evalúa condición lógica
            btnCheckLifecycleEvents.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                lifecycleEventsResult.innerHTML = `
                    <code>1. dragstart (Objeto)</code> ➔ <code>2. drag (Objeto)</code> ➔ <code>3. dragenter (Zona)</code> ➔ <code>4. dragover + preventDefault (Zona)</code><br>
                    <code>5. drop + getData (Zona)</code> ➔ <code>6. dragend (Objeto)</code> <small style="color: var(--emerald);">(Si sale sin soltar: dispara <code>dragleave</code>)</small>
                `;
            });
        }

        // Slide 4: Comparador de Escenarios de dataTransfer y Reglas Nativa
        const scenarioBtns = document.querySelectorAll("[data-scenario]"); // Declara e inicializa variable local
        scenarioBtns.forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                scenarioBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeScenario = btn.getAttribute("data-scenario");
            });
        });

        const btnCompareDragModes = document.getElementById("btnCompareDragModes"); // Declara e inicializa variable local
        if (btnCompareDragModes) { // Evalúa condición lógica
            btnCompareDragModes.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de Diagrama de Flujo, preventDefault y Aislamiento
        const flowTabs = document.querySelectorAll("[data-flow]"); // Declara e inicializa variable local
        flowTabs.forEach(tab => {
            tab.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                flowTabs.forEach(t => t.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                tab.classList.add("active");
                const viewId = `flow-view-${tab.getAttribute("data-flow")}`; // Declara e inicializa variable local
                document.querySelectorAll(".char-detail-view").forEach(v => v.classList.remove("active")); // Obtiene referencia al elemento del DOM
                const targetView = document.getElementById(viewId); // Declara e inicializa variable local
                if (targetView) targetView.classList.add("active"); // Evalúa condición lógica
            });
        });

        // Slide 5.1: Botón Diagrama de Flujo
        const btnTestDecisionTree = document.getElementById("btnTestDecisionTree"); // Declara e inicializa variable local
        const decisionTreeResult = document.getElementById("decisionTreeResult"); // Declara e inicializa variable local
        if (btnTestDecisionTree && decisionTreeResult) { // Evalúa condición lógica
            btnTestDecisionTree.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                decisionTreeResult.innerHTML = `
                    <span style="color: var(--cyan);">Ruta Exitosa:</span> <code>draggable="true"</code> ➔ <code>dragstart (setData)</code> ➔ <code>dragover (preventDefault)</code> ➔ <code>drop (getData)</code> ✅<br>
                    <span style="color: var(--amber);">Ruta Cancelada:</span> Si sale de la zona dispara <code>dragleave</code>; si suelta fuera dispara <code>dragend</code>.
                `;
            });
        }

        // Slide 5.2: Botón Efecto de e.preventDefault()
        const btnTestTryCatchParse = document.getElementById("btnTestTryCatchParse"); // Declara e inicializa variable local
        const tryCatchParseResult = document.getElementById("tryCatchParseResult"); // Declara e inicializa variable local
        if (btnTestTryCatchParse && tryCatchParseResult) { // Evalúa condición lógica
            btnTestTryCatchParse.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                tryCatchParseResult.innerHTML = `
                    <span style="color: var(--rose);">Sin e.preventDefault() en dragover:</span> Cursor 🚫 bloqueado y el evento <code>drop</code> es ignorado.<br>
                    <span style="color: var(--emerald);">Con e.preventDefault() en dragover:</span> Zona receptora habilitada y lista para recibir <code>drop</code> ✅
                `;
            });
        }

        // Slide 5.3: Botón Auditoría de Permisos de dataTransfer
        const btnTestSecurityCheck = document.getElementById("btnTestSecurityCheck"); // Declara e inicializa variable local
        const securityCheckResult = document.getElementById("securityCheckResult"); // Declara e inicializa variable local
        if (btnTestSecurityCheck && securityCheckResult) { // Evalúa condición lógica
            btnTestSecurityCheck.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                securityCheckResult.innerHTML = `
                    <span style="color: var(--cyan);">En <code>dragstart</code>:</span> Permiso de Lectura y Escritura (<code>setData</code> habilitado).<br>
                    <span style="color: var(--amber);">En <code>drag / dragenter / dragover / dragleave</code>:</span> Modo Protegido (<code>getData()</code> devuelve <code>""</code>).<br>
                    <span style="color: var(--emerald);">En <code>drop</code>:</span> Modo Lectura desbloqueado (<code>getData()</code> entrega el valor real) ✅
                `;
            });
        }

        // Slide 7: Botón Simular Texturizador Automáticamente
        const btnTestTexturizerLive = document.getElementById("btnTestTexturizerLive"); // Declara e inicializa variable local
        const canvasDestino = document.getElementById("canvas-destino"); // Declara e inicializa variable local
        const canvasDestinoText = document.getElementById("canvas-destino-text"); // Declara e inicializa variable local
        const texturizerLiveResult = document.getElementById("texturizerLiveResult"); // Declara e inicializa variable local

        if (btnTestTexturizerLive && canvasDestino) { // Evalúa condición lógica
            // Constante listaTexturasDemo: inicializa el arreglo de elementos ([).
            const listaTexturasDemo = [
                {
                    id: "textura-madera",
                    nombre: "Madera Roble",
                    url: "repeating-linear-gradient(45deg, #78350f, #78350f 12px, #92400e 12px, #92400e 24px)"
                },
                {
                    id: "textura-metal",
                    nombre: "Metal Titanio",
                    url: "linear-gradient(135deg, #334155 0%, #94a3b8 50%, #1e293b 100%)"
                },
                {
                    id: "textura-neon",
                    nombre: "Ciber Neón",
                    url: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 50%, #10b981 100%)"
                }
            ];

            btnTestTexturizerLive.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const tex = listaTexturasDemo[AppState.demoTextureIndex % listaTexturasDemo.length]; // Declara e inicializa variable local
                AppState.demoTextureIndex++;

                canvasDestino.style.backgroundImage = tex.url;
                if (canvasDestinoText) { // Evalúa condición lógica
                    canvasDestinoText.textContent = `¡Textura "${tex.nombre}" Aplicada Correctamente!`; // Actualiza contenido en el DOM
                }
                if (texturizerLiveResult) { // Evalúa condición lógica
                    texturizerLiveResult.innerHTML = `
                        <code>Modelo: identificador "${tex.id}" ➔ patrón local</code><br>
                        <small style="color: var(--emerald);">Textura activa: <strong>${tex.nombre}</strong> (Pulsa de nuevo para probar la siguiente textura).</small>
                    `;
                }
                this.showToast(`Textura '${tex.nombre}' aplicada al modelo`);
            });
        }

        // Slide 8: Selector de Analogías (Camión de Mudanzas vs Tapete de Bienvenida)
        const officeBtns = document.querySelectorAll("[data-office]"); // Declara e inicializa variable local
        officeBtns.forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                officeBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeOfficeState = btn.getAttribute("data-office");
                this.updateOfficeView(AppState.activeOfficeState);
            });
        });

        // Slide 9: Playground select preset
        const codePresetSelect = document.getElementById("codePresetSelect"); // Declara e inicializa variable local
        if (codePresetSelect) { // Evalúa condición lógica
            codePresetSelect.addEventListener("change", (e) => { // Registra escuchador de evento en el DOM
                this.clearPlayground();
                this.loadPlaygroundPreset(e.target.value);
            });
        }

        // Slide 9: Botón restaurar preset
        const btnResetCode = document.getElementById("btnResetCode"); // Declara e inicializa variable local
        if (btnResetCode) { // Evalúa condición lógica
            btnResetCode.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-drag-1"; // Declara e inicializa variable local
                this.clearPlayground();
                this.loadPlaygroundPreset(currentPreset);
                this.showToast("Código restaurado");
            });
        }

        // Slide 9: Botón ejecutar código
        const btnRunEditorCode = document.getElementById("btnRunEditorCode"); // Declara e inicializa variable local
        if (btnRunEditorCode) { // Evalúa condición lógica
            btnRunEditorCode.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.runPlaygroundCode();
            });
        }

        // El atajo anunciado funciona solo dentro del editor, sin quitar el foco.
        document.getElementById("liveCodeEditor")?.addEventListener("keydown", event => {
            if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                event.preventDefault();
                this.runPlaygroundCode();
            }
        });

        // Slide 9: Botón limpiar consola
        const btnClearConsole = document.getElementById("btnClearConsole"); // Declara e inicializa variable local
        const logsContainer = document.getElementById("consoleLogsContainer"); // Declara e inicializa variable local
        if (btnClearConsole && logsContainer) { // Evalúa condición lógica
            btnClearConsole.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.clearPlayground();
                this.printLog("info", "Consola limpiada."); // Actualiza contenido en el DOM
            });
        }

        // Slide 10: Botones "Cargar en Playground" de los retos
        document.querySelectorAll("[data-load-preset]").forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const presetKey = btn.getAttribute("data-load-preset"); // Declara e inicializa variable local
                this.clearPlayground();
                this.loadPlaygroundPreset(presetKey);
                this.goToSlide(9); // Salta al playground
                this.showToast("Reto cargado en el Playground");
            });
        });

        // Slide 10: Botones "Ver Solución"
        document.querySelectorAll("[data-sol]").forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const solId = btn.getAttribute("data-sol"); // Declara e inicializa variable local
                const solBox = document.getElementById(solId); // Declara e inicializa variable local
                if (solBox) { // Evalúa condición lógica
                    // Ejecuta esta operación dentro del flujo interactivo (solBox.classList.toggle("active");).
                    solBox.classList.toggle("active");
                    btn.textContent = solBox.classList.contains("active") ? "Ocultar Solución" : "Ver Solución"; // Actualiza contenido en el DOM
                }
            });
        });

        // Slide 10: Reiniciar presentación
        const btnRestart = document.getElementById("btnRestartPresentation"); // Declara e inicializa variable local
        if (btnRestart) { // Evalúa condición lógica
            btnRestart.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.goToSlide(1);
            });
        }

        // Slide 10: Copiar chuleta rápida en markdown
        const btnCopySummaryCheat = document.getElementById("btnCopySummaryCheat"); // Declara e inicializa variable local
        if (btnCopySummaryCheat) { // Evalúa condición lógica
            btnCopySummaryCheat.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Prepara cheatText con el valor derivado de `# GUÍA MAESTRA: API DE DRAG & DROP EN JAVAS….
                const cheatText = `# GUÍA MAESTRA: API DE DRAG & DROP EN JAVASCRIPT

1. **Configuración Inicial en HTML:**
   - \`<div id="objeto" draggable="true">Arrástrame</div>\` (Obligatorio en elementos personalizados).

2. **Eventos del Objeto (Emisor):**
   - \`dragstart\`: Inicia el arrastre. Único lugar para guardar datos con \`e.dataTransfer.setData()\`.
   - \`drag\`: Se dispara continuamente mientras el objeto se desplaza.
   - \`dragend\`: Se dispara al finalizar (restaura opacidad/clases).

3. **Eventos de Zona (Receptor):**
   - \`dragenter\`: El cursor entra en la zona (añadir clase \`.zona-activa\`).
   - \`dragover\`: El cursor flota en la zona. **Obligatorio ejecutar \`e.preventDefault()\`** para habilitar el \`drop\`.
   - \`dragleave\`: El cursor sale de la zona sin soltar (remover clase \`.zona-activa\`).
   - \`drop\`: El usuario suelta el objeto. Se lee la carga con \`e.dataTransfer.getData()\`.

4. **Transferencia de Datos (\`dataTransfer\`):**
   \`\`\`javascript
   objeto.addEventListener("dragstart", e => {
       e.dataTransfer.setData("text/plain", e.target.id);
   });
   zona.addEventListener("dragover", e => e.preventDefault());
   zona.addEventListener("drop", e => {
       e.preventDefault();
       const id = e.dataTransfer.getData("text/plain");
   });
   \`\`\`
`;
                navigator.clipboard.writeText(cheatText).then(() => {
                    this.showToast("Chuleta Markdown copiada al portapapeles");
                });
            });
        }
    }

    // Ejecuta la simulación comparativa en el Slide 4
    static runScenarioSimulation(scenarioKey) {
        const terminalImplicit = document.getElementById("terminalImplicit"); // Declara e inicializa variable local
        const terminalSerialized = document.getElementById("terminalSerialized"); // Declara e inicializa variable local
        const feedbackText = document.getElementById("storageFeedbackText"); // Declara e inicializa variable local
        if (!terminalImplicit || !terminalSerialized) return; // Evalúa condición lógica

        if (scenarioKey === "prevent") { // Evalúa condición lógica
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; cuadrado.addEventListener("dragover", e =&gt; {}); // Sin preventDefault</div>
                <div class="term-line" style="color: var(--rose);">&gt; Al soltar el clic: El evento 'drop' JAMÁS se dispara 🚫❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; cuadrado.addEventListener("dragover", e =&gt; e.preventDefault());</div>
                <div class="term-line" style="color: var(--cyan);">&gt; Al soltar el clic: El evento 'drop' se ejecuta correctamente ✅</div>
            `;
            if (feedbackText) { // Evalúa condición lógica
                feedbackText.innerHTML = "<strong>Regla de Oro en dragover:</strong> Por defecto los navegadores prohíben soltar elementos dentro de un <code>div</code>. Invocar <code>e.preventDefault()</code> desbloquea la zona receptora."; // Actualiza contenido en el DOM
            }
        } else if (scenarioKey === "aislamiento") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; cuadrado.addEventListener("dragover", e =&gt; e.dataTransfer.getData("text/plain"));</div>
                <div class="term-line" style="color: var(--rose);">&gt; Resultado en dragover ➔ "" (Cadena vacía por aislamiento de seguridad) ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; cuadrado.addEventListener("drop", e =&gt; e.dataTransfer.getData("text/plain"));</div>
                <div class="term-line" style="color: var(--cyan);">&gt; Resultado en drop     ➔ "circulo" (Carga útil recuperada) ✅</div>
            `;
            if (feedbackText) { // Evalúa condición lógica
                feedbackText.innerHTML = "<strong>Aislamiento de Seguridad:</strong> Los datos guardados en <code>dataTransfer</code> están protegidos durante <code>dragover</code> y <code>dragenter</code>; pueden leerse con <code>getData()</code> durante <code>dragstart</code> o <code>drop</code>."; // Actualiza contenido en el DOM
            }
        } else if (scenarioKey === "draggable") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; &lt;div class="circulo"&gt;&lt;/div&gt; &lt;!-- Sin atributo draggable --&gt;</div>
                <div class="term-line" style="color: var(--rose);">&gt; Al arrastrar con el mouse: Solo selecciona texto, no dispara dragstart ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; &lt;div class="circulo" draggable="true"&gt;&lt;/div&gt;</div>
                <div class="term-line" style="color: var(--cyan);">&gt; Al arrastrar con el mouse: Inicia el fantasma nativo y dispara dragstart ✅</div>
            `;
            if (feedbackText) { // Evalúa condición lógica
                feedbackText.innerHTML = "<strong>El interruptor draggable=\"true\":</strong> A diferencia de <code>&lt;img&gt;</code> y <code>&lt;a&gt;</code>, cualquier contenedor <code>&lt;div&gt;</code> requiere declarar explícitamente <code>draggable=\"true\"</code>."; // Actualiza contenido en el DOM
            }
        } else if (scenarioKey === "formato") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; setData("text/plain", id); ➔ getData("text/html"); // Llave distinta</div>
                <div class="term-line" style="color: var(--rose);">&gt; Resultado ➔ "" (No coincide el formato registrado) ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; setData("text/url-pattern", url); ➔ getData("text/url-pattern");</div>
                <div class="term-line" style="color: var(--cyan);">&gt; Resultado ➔ "url('madera.jpg')" (Coincidencia exacta de formato) ✅</div>
            `;
            if (feedbackText) { // Evalúa condición lógica
                feedbackText.innerHTML = "<strong>Consistencia de Formato:</strong> El primer argumento de <code>getData(formato)</code> debe coincidir exactamente con la clave usada en <code>setData(formato, valor)</code>."; // Actualiza contenido en el DOM
            }
        }
    }

    // Actualiza la visualización de las analogías en el Slide 8 (Camión de Mudanzas vs Tapete de Bienvenida)
    static updateOfficeView(officeState) {
        const avatarLeft = document.getElementById("officeAvatarLeft"); // Declara e inicializa variable local
        const titleLeft = document.getElementById("officeTitleLeft"); // Declara e inicializa variable local
        const subLeft = document.getElementById("officeSubLeft"); // Declara e inicializa variable local
        const itemsLeft = document.getElementById("officeItemsLeft"); // Declara e inicializa variable local
        const statusLeft = document.getElementById("officeStatusLeft"); // Declara e inicializa variable local
        const arrowLabel = document.getElementById("officeArrowLabel"); // Declara e inicializa variable local

        const avatarRight = document.getElementById("officeAvatarRight"); // Declara e inicializa variable local
        const titleRight = document.getElementById("officeTitleRight"); // Declara e inicializa variable local
        const subRight = document.getElementById("officeSubRight"); // Declara e inicializa variable local
        const itemsRight = document.getElementById("officeItemsRight"); // Declara e inicializa variable local
        const statusRight = document.getElementById("officeStatusRight"); // Declara e inicializa variable local
        const bannerText = document.getElementById("officeBannerText"); // Declara e inicializa variable local
        const bannerIcon = document.getElementById("officeBannerIcon"); // Declara e inicializa variable local

        if (officeState === "camion") { // Evalúa condición lógica
            if (avatarLeft) avatarLeft.textContent = "🏠"; // Evalúa condición lógica
            if (titleLeft) titleLeft.textContent = "1. Casa de Origen (Evento dragstart)"; // Evalúa condición lógica
            if (subLeft) subLeft.textContent = "Carga de Cajas en el Camión con setData()"; // Evalúa condición lógica
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Cargas tus pertenencias en el camión antes de arrancar</div>
                <div class="ws-item">No puedes meter cajas nuevas al camión a mitad de la autopista</div>
            `;
            if (statusLeft) statusLeft.textContent = 'e.dataTransfer.setData("text/plain", id) al iniciar el viaje'; // Evalúa condición lógica
            if (arrowLabel) arrowLabel.textContent = "dataTransfer"; // Evalúa condición lógica

            if (avatarRight) avatarRight.textContent = "🏡"; // Evalúa condición lógica
            if (titleRight) titleRight.textContent = "2. Garaje del Nuevo Hogar (Evento drop)"; // Evalúa condición lógica
            if (subRight) subRight.textContent = "Descarga Segura con getData()"; // Evalúa condición lógica
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Las compuertas se abren únicamente al estacionar en destino</div>
                <div class="ws-item highlight-item">Se extraen las cajas intactas y se acomodan en la nueva casa</div>
            `;
            if (statusRight) statusRight.textContent = 'e.dataTransfer.getData("text/plain") al soltar en la zona habilitada'; // Evalúa condición lógica

            if (bannerIcon) bannerIcon.textContent = "🚚"; // Evalúa condición lógica
            if (bannerText) { // Evalúa condición lógica
                bannerText.innerHTML = "<strong>El Camión de Mudanzas (dataTransfer):</strong> <code>setData()</code> carga la información en la casa de origen (<code>dragstart</code>) y <code>getData()</code> abre las compuertas exclusivamente al estacionar en el destino final (<code>drop</code>)."; // Actualiza contenido en el DOM
            }
        } else {
            if (avatarLeft) avatarLeft.textContent = "🔔"; // Evalúa condición lógica
            if (titleLeft) titleLeft.textContent = "1. Entrar a la Tienda (Evento dragenter)"; // Evalúa condición lógica
            if (subLeft) subLeft.textContent = "Pisas el Tapete de Bienvenida"; // Evalúa condición lógica
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Das el primer paso dentro del local llevando el objeto</div>
                <div class="ws-item">Suena la campana de aviso y se ilumina el mostrador (.zona-activa)</div>
            `;
            if (statusLeft) statusLeft.textContent = 'lienzo.classList.add("zona-activa") al cruzar el borde'; // Evalúa condición lógica
            if (arrowLabel) arrowLabel.textContent = "¿Sale sin comprar?"; // Evalúa condición lógica

            if (avatarRight) avatarRight.textContent = "🚪"; // Evalúa condición lógica
            if (titleRight) titleRight.textContent = "2. Salir del Local (Evento dragleave)"; // Evalúa condición lógica
            if (subRight) subRight.textContent = "Das Marcha Atrás sin Soltar el Objeto"; // Evalúa condición lógica
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Decides salirte de los límites de la tienda sin dejar el paquete</div>
                <div class="ws-item highlight-item">La campana deja de sonar y la tienda apaga las luces de resaltado</div>
            `;
            if (statusRight) statusRight.textContent = 'lienzo.classList.remove("zona-activa") al abandonar la zona'; // Evalúa condición lógica

            if (bannerIcon) bannerIcon.textContent = "🚪"; // Evalúa condición lógica
            if (bannerText) { // Evalúa condición lógica
                bannerText.innerHTML = "<strong>El Tapete de Bienvenida (dragenter y dragleave):</strong> <code>dragenter</code> ilumina la zona receptora cuando el cursor entra, y <code>dragleave</code> restaura el diseño original si el usuario sale sin soltar el objeto."; // Actualiza contenido en el DOM
            }
        }
    }
}

// Inicializamos la aplicación interactiva cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => { // Registra escuchador de evento en el DOM
    AppController.init();
});

