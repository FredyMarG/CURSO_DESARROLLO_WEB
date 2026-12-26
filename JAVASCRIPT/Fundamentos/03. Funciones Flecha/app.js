/**
 * ==============================================================================
 * ⚡ JAVASCRIPT (FUNDAMENTOS): FUNCIONES FLECHA & CONCEPTOS AVANZADOS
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
    // Cantidad total de diapositivas en la presentación reorganizada (11 diapositivas)
    totalSlides: 12,
    // Booleano: true para modo diapositivas (slides), false para modo documento continuo
    isPresentationMode: true,
    activeThisCase: "callback",
    // Caso seleccionado en las analogías del mundo real (Slide 9: 'mirror' o 'robot')
    activeAnalogy: "mirror",
    // Contador interno para la demostración del closure en vivo (Slide 7)
    closureCounterInstance: null
};



// --- PRESETS DE CÓDIGO PARA EL PLAYGROUND (SLIDE 10 & RETOS) ---
// Diccionario que contiene los códigos interactivos listos para ejecutar en el editor virtual
const CodePresets = {
    // Preset 1: Retorno implícito vs explícito
    "preset-arrow-1": `// ==========================================
// 1. RETORNO IMPLÍCITO VS. EXPLÍCITO
// ==========================================

// Retorno implícito: una sola expresión sin {} ni return
const duplicar = x => x * 2;

// Retorno explícito con bloque {} (exige 'return')
const calcularTotal = (subtotal, tasaIva) => {
    const iva = subtotal * tasaIva;
    return subtotal + iva;
};

console.log("Duplicar 21 con retorno implícito :", duplicar(21));
console.log("Total $100 con IVA del 19%         :", calcularTotal(100, 0.19));`,

    // Preset 2: Retorno de objetos literales ({})
    "preset-arrow-2": `// ==========================================
// 2. RETORNO DE OBJETOS LITERALES Y ({})
// ==========================================

// ❌ Intento erróneo: JavaScript piensa que {} es un bloque de función
// Las llaves abren un bloque; id: es una etiqueta, no una propiedad retornada.
const crearUsuarioErroneo = id => { id: id; };
// Con varias propiedades separadas por comas, sin paréntesis, se obtiene SyntaxError.
console.log("Sin paréntesis (devuelve undefined):", crearUsuarioErroneo(1));

// ✅ Solución estándar: Envolver el objeto entre paréntesis ({})
const crearUsuarioCorrecto = (id, nombre, rol) => ({
    id,
    nombre,
    rol,
    activo: true,
    creadoEn: new Date().toLocaleTimeString()
});

console.log("Con paréntesis ({}) (objeto real)  :", crearUsuarioCorrecto(101, "Fredy", "Senior Dev"));`,

    // Preset 3: Ámbito léxico de 'this' en un temporizador
    "preset-arrow-3": `// ==========================================
// 3. ÁMBITO LÉXICO DE 'this' EN TEMPORIZADORES
// ==========================================

const contador = {
    valor: 0,
    nombre: "Contador de Métricas",
    
    iniciar() {
        console.log("Iniciando:", this.nombre);

        // La función flecha conserva el 'this' de 'iniciar' (el objeto contador)
        const incrementar = () => {
            this.valor++;
            console.log(\`[\${this.nombre}] Valor actual: \${this.valor}\`);
        };

        // Simulamos 3 ciclos de ejecución
        incrementar();
        incrementar();
        incrementar();
    }
};

contador.iniciar();`,

    // Preset 4: Recursividad con Arrow Functions (Factorial)
    "preset-arrow-4": `// ==========================================
// 4. RECURSIVIDAD CON ARROW FUNCTIONS
// ==========================================

// Función flecha recursiva para calcular el factorial:
const factorial = n => {
    if (!Number.isInteger(n) || n < 0 || n > 18) throw new RangeError("Usa un entero de 0 a 18.");
    if (n <= 1) return 1; // Condición base de parada
    return n * factorial(n - 1); // Llamada recursiva
};

console.log("Factorial de 3 :", factorial(3)); // 6
console.log("Factorial de 5 :", factorial(5)); // 120
console.log("Factorial de 7 :", factorial(7)); // 5040`,

    // Preset 5: Closures y Variables Privadas
    "preset-arrow-5": `// ==========================================
// 5. CLOSURES Y ENCAPSULACIÓN PRIVADA
// ==========================================

const crearCajaFuerte = (claveInicial) => {
    // Variable privada protegida por el entorno léxico del closure:
    let claveSecreta = claveInicial;
    let intentosFallidos = 0;

    return {
        abrir: (intento) => {
            if (intento === claveSecreta) {
                return "🔓 ¡Acceso concedido al cofre!";
            }
            intentosFallidos++;
            return \`🔒 Clave incorrecta. Fallos acumulados: \${intentosFallidos}\`;
        },
        cambiarClave: (claveVieja, claveNueva) => {
            if (claveVieja === claveSecreta) {
                claveSecreta = claveNueva;
                return "✅ Clave actualizada con éxito.";
            }
            return "❌ No se puede actualizar: clave anterior inválida.";
        }
    };
};

const miCaja = crearCajaFuerte("1234");
console.log(miCaja.abrir("9999"));
console.log(miCaja.abrir("1234"));
console.log(miCaja.cambiarClave("1234", "5678"));
console.log(miCaja.abrir("5678"));`,

    // Preset 6: Parámetros Rest (...args) vs arguments
    "preset-arrow-6": `// ==========================================
// 6. PARÁMETROS REST (...args) VS ARGUMENTS
// ==========================================

// Las flechas no tienen arguments propio; usa rest (...args).
// Usamos Rest (...numeros) para obtener un Array nativo con .reduce():
const sumarTodo = (multiplicador, ...numeros) => {
    console.log("¿Es Array legítimo?:", Array.isArray(numeros));
    const suma = numeros.reduce((acumulado, n) => acumulado + n, 0);
    return suma * multiplicador;
};

console.log("Suma con multiplicador x2 (10, 20, 30):", sumarTodo(2, 10, 20, 30));`,

    // Preset 7: Desestructuración en Parámetros de Funciones
    "preset-arrow-7": `// ==========================================
// 7. DESESTRUCTURACIÓN EN FIRMAS DE FUNCIONES
// ==========================================

const pedido = {
    id: 554,
    cliente: { nombre: "Carlos", ciudad: "Medellín" },
    total: 320,
    descuento: 20
};

// La función desestructura directamente las propiedades requeridas:
const procesarRecibo = ({ id, cliente: { nombre, ciudad }, total, descuento = 0 }) => {
    const totalNeto = total - descuento;
    return \`Factura #\${id} para \${nombre} (\${ciudad}). Total a pagar: $\${totalNeto}\`;
};

console.log(procesarRecibo(pedido));`,

    // Preset 8: Fallo con 'new' y ausencia de [[Construct]]
    "preset-arrow-8": `// ==========================================
// 8. INTENTO DE USAR 'new' CON ARROW FUNCTION
// ==========================================

const CreadorAuto = marca => ({ marca }); // Fábrica; no constructor.

console.log("¿Tiene .prototype?:", CreadorAuto.prototype); // undefined

try {
    const miAuto = new CreadorAuto("Toyota");
} catch (error) {
    console.error("Tipo de error :", error.name);
    console.error("Mensaje motor :", error.message);
    console.log("💡 Diagnóstico : Las funciones flecha no implementan [[Construct]]");
}`,

    // Presets de los 3 nuevos retos integradores del temario
    "preset-ex-arrow1": `// RETO 1: calcularAreaCirculo en una sola línea (Junior)
const calcularAreaCirculo = radio => Math.PI * radio * radio;

console.log("Área para radio 5 :", calcularAreaCirculo(5));
console.log("Área para radio 10:", calcularAreaCirculo(10));`,

    "preset-ex-arrow2": `// RETO 2: crearCarrito con Closure y Desestructuración (Semi Senior)
const crearCarrito = () => {
    const lista = []; // Array privado resguardado por el closure

    return {
        // Desestructuración directa en la firma del método:
        agregarProducto: ({ nombre, precio }) => {
            if (typeof nombre !== "string" || nombre.trim() === "" || !Number.isFinite(precio) || precio < 0) return false;
            lista.push({ nombre, precio });
            console.log(\`  + Agregado: \${nombre} ($ \${precio})\`);
            return true;
        },
        // Total acumulado usando reduce funcional:
        obtenerTotal: () => lista.reduce((acum, prod) => acum + prod.precio, 0),
        obtenerCantidad: () => lista.length
    };
};

const carrito = crearCarrito();
carrito.agregarProducto({ nombre: "Laptop Gamer", precio: 1500 });
carrito.agregarProducto({ nombre: "Mouse Pad XL", precio: 30 });
carrito.agregarProducto({ nombre: "Teclado RGB", precio: 120 });
console.log("Total final a pagar:", "$" + carrito.obtenerTotal());`,

    "preset-ex-arrow3": `// RETO 3: Contexto léxico, call() y new
function crearServicio() {
    "use strict";
    return url => [this.nombre, url]; // Retiene el receptor de crearServicio, no el de call posterior.
}
const original = { nombre: "original" };
const Servicio = crearServicio.call(original);
const otro = { nombre: "inyectado" };
console.log(Servicio.call(otro, "/api")); // ["original", "/api"]: call sí transmite argumentos.
try {
    new Servicio("/api");
} catch (error) {
    console.log(error.name); // TypeError: la flecha no posee [[Construct]].
}`
};


// --- CONTROLADOR PRINCIPAL DE LA APLICACIÓN (AppController) ---
class AppController { // Define clase
    static init() {
        // Inicializamos los componentes y escuchadores de eventos


        this.bindEvents();

        this.loadPlaygroundPreset("preset-arrow-1");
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
    static disposePlayground() {
        // Detiene ejecuciones anteriores (incluidos sus temporizadores) al limpiar o volver a ejecutar.
        if (this.playgroundListener) window.removeEventListener("message", this.playgroundListener);
        this.playgroundFrame?.remove();
        this.playgroundListener = null;
        this.playgroundFrame = null;
    }

    static runPlaygroundCode() {
        const textarea = document.getElementById("liveCodeEditor");
        const logsContainer = document.getElementById("consoleLogsContainer");
        if (!textarea || !logsContainer) return;
        this.disposePlayground();
        logsContainer.replaceChildren();
        const codeToRun = textarea.value;

        // El origen opaco del iframe impide acceder al DOM y localStorage del curso.
        // La CSP restringe recursos y conexiones del ejemplo; no es un límite de CPU.
        const frame = document.createElement("iframe");
        frame.title = "Entorno aislado del playground";
        frame.hidden = true;
        frame.setAttribute("sandbox", "allow-scripts");
        this.playgroundFrame = frame;
        this.playgroundListener = event => {
            // Ignora mensajes de otros marcos o de ejecuciones anteriores.
            if (event.source !== frame.contentWindow || event.data?.channel !== "arrow-playground") return;
            const { type, text } = event.data;
            if (typeof text !== "string") return;
            if (type === "done") {
                this.showToast(text === "ok" ? "Código ejecutado con éxito" : "Error al ejecutar código", text !== "ok");
                return;
            }
            if (!["info", "warn", "error"].includes(type)) return;
            // La salida es texto, nunca HTML generado por el estudiante.
            const line = document.createElement("div");
            line.className = "log-line " + type + "-line";
            const timeSpan = document.createElement("span");
            timeSpan.className = "log-time";
            timeSpan.textContent = "[" + new Date().toLocaleTimeString() + "]";
            line.append(timeSpan, document.createTextNode(" " + text));
            logsContainer.append(line);
            logsContainer.scrollTop = logsContainer.scrollHeight;
        };
        window.addEventListener("message", this.playgroundListener);
        frame.addEventListener("load", () => {
            if (this.playgroundFrame === frame) frame.contentWindow.postMessage({ type: "arrow-run", code: codeToRun }, "*");
        }, { once: true });
        frame.srcdoc = "<!doctype html><meta charset=\"utf-8\"><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'; form-action 'none'; base-uri 'none'\"><script>\naddEventListener(\"message\", event => {\n    // Solo recibe el código del documento anfitrión; la consola del curso queda intacta.\n    if (event.source !== parent || event.data?.type !== \"arrow-run\" || typeof event.data.code !== \"string\") return;\n    const send = (type, text) => parent.postMessage({ channel: \"arrow-playground\", type, text }, \"*\");\n    const format = value => {\n        try { return typeof value === \"object\" && value !== null ? JSON.stringify(value, null, 2) : String(value); }\n        catch { return \"[valor no serializable]\"; }\n    };\n    // Captura las cuatro salidas dentro del marco de origen opaco.\n    for (const [method, type] of [[\"log\",\"info\"],[\"info\",\"info\"],[\"warn\",\"warn\"],[\"error\",\"error\"]]) {\n        console[method] = (...values) => send(type, values.map(format).join(\" \"));\n    }\n    addEventListener(\"error\", event => send(\"error\", event.message));\n    addEventListener(\"unhandledrejection\", event => send(\"error\", format(event.reason)));\n    try {\n        new Function(event.data.code)();\n        send(\"done\", \"ok\");\n    } catch (error) {\n        send(\"error\", error.name + \": \" + error.message);\n        send(\"done\", \"error\");\n    }\n}, { once: true });\n</script>";
        document.body.append(frame);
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

        // Slide 2: Comparativa de sintaxis en vivo
        const btnTestArrowIntro = document.getElementById("btnTestArrowIntro");
        // Referencia el nodo "testArrowIntroStatus" en statusArrowIntro para leer entradas o reflejar cambios en pantalla.
        const statusArrowIntro = document.getElementById("testArrowIntroStatus");
        // Referencia el nodo "console-output-1" en consoleOutput1 para leer entradas o reflejar cambios en pantalla.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Bifurca la lógica cuando se cumple (btnTestArrowIntro && consoleOutput1).
        if (btnTestArrowIntro && consoleOutput1) {
            // Escucha el evento "click" en btnTestArrowIntro para actualizar el estado y la vista ante la interacción.
            btnTestArrowIntro.addEventListener("click", () => {
                // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
                if (statusArrowIntro) statusArrowIntro.textContent = "Ejecutado con éxito";
                consoleOutput1.innerHTML = `
                    <div class="term-line" style="color: var(--cyan);">&gt; const duplicarTrad = function(x) { return x * 2; };</div>
                    <div class="term-line" style="color: var(--cyan);">&gt; const duplicarFlecha = x =&gt; x * 2;</div>
                    <div class="term-line" style="color: var(--emerald);">&gt; duplicarTrad(5)  ➔ 10</div>
                    <div class="term-line" style="color: var(--emerald);">&gt; duplicarFlecha(5) ➔ 10 (Retorno implícito limpio)</div>
                `;
                this.showToast("Comparativa evaluada en vivo");
            });
        }

        // Slide 3: Probar retorno de objeto literal ({})
        const btnCheckObjectReturn = document.getElementById("btnCheckObjectReturn");
        // Referencia el nodo "objectReturnResult" en objectReturnResult para leer entradas o reflejar cambios en pantalla.
        const objectReturnResult = document.getElementById("objectReturnResult");
        // Bifurca la lógica cuando se cumple (btnCheckObjectReturn && objectReturnResult).
        if (btnCheckObjectReturn && objectReturnResult) {
            // Escucha el evento "click" en btnCheckObjectReturn para actualizar el estado y la vista ante la interacción.
            btnCheckObjectReturn.addEventListener("click", () => {
                // Constante crearUsuario: almacena la función flecha que procesa esta acción en Funciones flecha.
                const crearUsuario = (id, nombre) => ({ id, nombre });
                // Prepara resultado con el valor derivado de crearUsuario(101, "Fredy Martínez").
                const resultado = crearUsuario(101, "Fredy Martínez");
                objectReturnResult.innerHTML = `
                    ✅ <strong>¡Objeto Retornado con Éxito!</strong><br>
                    <code>${JSON.stringify(resultado)}</code><br>
                    <small>Gracias a los paréntesis <code>({ ... })</code>, el motor JS reconoció el objeto y no un bloque de función.</small>
                `;
            });
        }

        // Slide 4: Simulador de 'this'
        const simBtns = document.querySelectorAll("[data-this-case]");
        simBtns.forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                simBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeThisCase = btn.getAttribute("data-this-case");
            });
        });

        // Referencia el nodo "btnCompareThisModes" en btnCompareThisModes para leer entradas o reflejar cambios en pantalla.
        const btnCompareThisModes = document.getElementById("btnCompareThisModes");
        // Bifurca la lógica cuando se cumple (btnCompareThisModes).
        if (btnCompareThisModes) {
            // Escucha el evento "click" en btnCompareThisModes para actualizar el estado y la vista ante la interacción.
            btnCompareThisModes.addEventListener("click", () => {
                this.runThisSimulation(AppState.activeThisCase);
            });
        }

        // Slide 5: Pestañas de Contexto (call, apply, strict)
        const ctxTabs = document.querySelectorAll("[data-ctx]");
        ctxTabs.forEach(tab => {
            // Escucha el evento "click" en tab para actualizar el estado y la vista ante la interacción.
            tab.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                ctxTabs.forEach(t => t.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                tab.classList.add("active");
                // Prepara viewId con el valor derivado de `ctx-view-${tab.getAttribute("data-ctx")}`.
                const viewId = `ctx-view-${tab.getAttribute("data-ctx")}`;
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                document.querySelectorAll(".char-detail-view").forEach(v => v.classList.remove("active"));
                // Referencia el nodo viewId en targetView para leer entradas o reflejar cambios en pantalla.
                const targetView = document.getElementById(viewId);
                // Marca visualmente este control como activo tras la selección.
                if (targetView) targetView.classList.add("active");
            });
        });

        // Slide 5: Botón Probar call()
        const btnTestCallIgnored = document.getElementById("btnTestCallIgnored");
        // Referencia el nodo "callIgnoredResult" en callIgnoredResult para leer entradas o reflejar cambios en pantalla.
        const callIgnoredResult = document.getElementById("callIgnoredResult");
        // Bifurca la lógica cuando se cumple (btnTestCallIgnored && callIgnoredResult).
        if (btnTestCallIgnored && callIgnoredResult) {
            // Escucha el evento "click" en btnTestCallIgnored para actualizar el estado y la vista ante la interacción.
            btnTestCallIgnored.addEventListener("click", () => {
                callIgnoredResult.innerHTML = `
                    <code>const fn = () =&gt; this.nombre;</code><br>
                    <code>fn.call({ nombre: "Carlos" }); ➔ undefined</code><br>
                    <span style="color: var(--amber);">⚡ El objeto '{ nombre: "Carlos" }' fue ignorado. La función flecha mantiene su 'this' léxico exterior.</span>
                `;
            });
        }

        // Slide 5: Botón Probar apply()
        const btnTestApplyIgnored = document.getElementById("btnTestApplyIgnored");
        // Referencia el nodo "applyIgnoredResult" en applyIgnoredResult para leer entradas o reflejar cambios en pantalla.
        const applyIgnoredResult = document.getElementById("applyIgnoredResult");
        // Bifurca la lógica cuando se cumple (btnTestApplyIgnored && applyIgnoredResult).
        if (btnTestApplyIgnored && applyIgnoredResult) {
            // Escucha el evento "click" en btnTestApplyIgnored para actualizar el estado y la vista ante la interacción.
            btnTestApplyIgnored.addEventListener("click", () => {
                applyIgnoredResult.innerHTML = `
                    <code>const sumar = (a, b) =&gt; a + b;</code><br>
                    <code>sumar.apply({ contexto: 123 }, [15, 25]); ➔ 40</code><br>
                    <span style="color: var(--emerald);">✔ Los argumentos [15, 25] se transmitieron perfectamente, pero el contexto se ignoró.</span>
                `;
            });
        }

        // Slide 5: Botón Probar Strict 'this'
        const btnTestStrictThis = document.getElementById("btnTestStrictThis");
        // Referencia el nodo "strictThisResult" en strictThisResult para leer entradas o reflejar cambios en pantalla.
        const strictThisResult = document.getElementById("strictThisResult");
        // Bifurca la lógica cuando se cumple (btnTestStrictThis && strictThisResult).
        if (btnTestStrictThis && strictThisResult) {
            // Escucha el evento "click" en btnTestStrictThis para actualizar el estado y la vista ante la interacción.
            btnTestStrictThis.addEventListener("click", () => {
                // La fábrica estricta permite comprobar ambos casos sin depender del ámbito global.
                function fabrica() { "use strict"; return () => this; }
                const receptor = { nombre: "receptor" };
                const flecha = fabrica.call(receptor);
                strictThisResult.textContent = "Sin receptor: " + fabrica()() + ". Con receptor: " + (flecha() === receptor) + ". call no cambia el receptor: " + (flecha.call({}) === receptor) + ".";
            });
        }

        // Slide 7: Prueba de Recursividad
        const btnTestRecursion = document.getElementById("btnTestRecursion");
        // Referencia el nodo "recursionResult" en recursionResult para leer entradas o reflejar cambios en pantalla.
        const recursionResult = document.getElementById("recursionResult");
        // Bifurca la lógica cuando se cumple (btnTestRecursion && recursionResult).
        if (btnTestRecursion && recursionResult) {
            // Escucha el evento "click" en btnTestRecursion para actualizar el estado y la vista ante la interacción.
            btnTestRecursion.addEventListener("click", () => {
                // Constante factorial: almacena la función flecha que procesa esta acción en Funciones flecha.
                const factorial = n => {
                    if (!Number.isInteger(n) || n < 0 || n > 18) throw new RangeError("Usa un entero de 0 a 18.");
                    return n <= 1 ? 1 : n * factorial(n - 1);
                };
                // Prepara res con el valor derivado de factorial(5).
                const res = factorial(5);
                recursionResult.innerHTML = `
                    <code>factorial(5) ➔ 5 * 4 * 3 * 2 * 1 = <strong>${res}</strong></code><br>
                    <small style="color: var(--emerald);">✔ Ejecutado con éxito mediante función flecha recursiva con condición base n &lt;= 1.</small>
                `;
                this.showToast("Cálculo recursivo completado");
            });
        }

        // Slide 7: Prueba de Closure
        const btnTestClosure = document.getElementById("btnTestClosure");
        // Referencia el nodo "closureResult" en closureResult para leer entradas o reflejar cambios en pantalla.
        const closureResult = document.getElementById("closureResult");
        // Bifurca la lógica cuando se cumple (btnTestClosure && closureResult).
        if (btnTestClosure && closureResult) {
            // Escucha el evento "click" en btnTestClosure para actualizar el estado y la vista ante la interacción.
            btnTestClosure.addEventListener("click", () => {
                // Corta la ejecución temprana si falta AppState.closureCounterInstance para evitar referencias nulas.
                if (!AppState.closureCounterInstance) {
                    // Constante crearContador: almacena la función flecha que procesa esta acción en Funciones flecha.
                    const crearContador = () => {
                        // Valor numérico inicial cuentaPrivada (0) usado como punto de partida o límite.
                        let cuentaPrivada = 0;
                        // Entrega { al invocador.
                        return {
                            incrementar: () => ++cuentaPrivada,
                            obtener: () => cuentaPrivada
                        };
                    };
                    AppState.closureCounterInstance = crearContador();
                }
                // Prepara nuevoValor con el valor derivado de AppState.closureCounterInstance.incrementar(….
                const nuevoValor = AppState.closureCounterInstance.incrementar();
                closureResult.innerHTML = `
                    Valor protegido en memoria: <strong>#${nuevoValor}</strong><br>
                    <small style="color: var(--cyan);">La variable <code>cuentaPrivada</code> no es accesible desde el exterior, solo vive en el closure.</small>
                `;
            });
        }

        // Slide 8: Prueba de Desestructuración en Parámetros
        const btnTestDestructuringParam = document.getElementById("btnTestDestructuringParam");
        // Referencia el nodo "destructuringParamResult" en destructuringParamResult para leer entradas o reflejar cambios en pantalla.
        const destructuringParamResult = document.getElementById("destructuringParamResult");
        // Bifurca la lógica cuando se cumple (btnTestDestructuringParam && destructuringPa).
        if (btnTestDestructuringParam && destructuringParamResult) {
            // Escucha el evento "click" en btnTestDestructuringParam para actualizar el estado y la vista ante la interacción.
            btnTestDestructuringParam.addEventListener("click", () => {
                // Constante procesar: almacena la función flecha que procesa esta acción en Funciones flecha.
                const procesar = ({ id, nombre, precio = 0 }) => `Item #${id}: ${nombre} ($${precio} USD)`;
                // Constante sample: construye el objeto de configuración o estado para Funciones flecha.
                const sample = { id: 701, nombre: "Auriculares Noise-Cancelling", precio: 199, extras: "Bluetooth 5.3" };
                // Prepara output con el valor derivado de procesar(sample).
                const output = procesar(sample);
                destructuringParamResult.innerHTML = `
                    <strong>Entrada:</strong> <code>${JSON.stringify(sample)}</code><br>
                    <strong>Salida de la función flecha:</strong> <code>"${output}"</code><br>
                    <small style="color: var(--emerald);">✔ La función extrajo únicamente 'id', 'nombre' y 'precio' directamente en su firma.</small>
                `;
            });
        }

        // Slide 9: Selector de Analogía (Espejo vs Archivador Robotizado)
        const analogyBtns = document.querySelectorAll("[data-analogy]");
        analogyBtns.forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                analogyBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeAnalogy = btn.getAttribute("data-analogy");
                this.updateAnalogyView(AppState.activeAnalogy);
            });
        });

        // Slide 10: Playground select preset
        const codePresetSelect = document.getElementById("codePresetSelect");
        // Bifurca la lógica cuando se cumple (codePresetSelect).
        if (codePresetSelect) {
            // Escucha el evento "change" en codePresetSelect para actualizar el estado y la vista ante la interacción.
            codePresetSelect.addEventListener("change", (e) => {
                this.loadPlaygroundPreset(e.target.value);
            });
        }

        // Slide 10: Botón restaurar preset
        const btnResetCode = document.getElementById("btnResetCode");
        // Bifurca la lógica cuando se cumple (btnResetCode).
        if (btnResetCode) {
            // Escucha el evento "click" en btnResetCode para actualizar el estado y la vista ante la interacción.
            btnResetCode.addEventListener("click", () => {
                // Captura el valor actual ingresado en el control para procesarlo en currentPreset.
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-arrow-1";
                this.loadPlaygroundPreset(currentPreset);
                this.showToast("Código restaurado");
            });
        }

        // Slide 10: Botón ejecutar código
        const btnRunEditorCode = document.getElementById("btnRunEditorCode");
        // Bifurca la lógica cuando se cumple (btnRunEditorCode).
        if (btnRunEditorCode) {
            // Escucha el evento "click" en btnRunEditorCode para actualizar el estado y la vista ante la interacción.
            btnRunEditorCode.addEventListener("click", () => {
                this.runPlaygroundCode();
            });
        }

        // Slide 10: Botón limpiar consola
        const btnClearConsole = document.getElementById("btnClearConsole");
        // Referencia el nodo "consoleLogsContainer" en logsContainer para leer entradas o reflejar cambios en pantalla.
        const logsContainer = document.getElementById("consoleLogsContainer");
        // Bifurca la lógica cuando se cumple (btnClearConsole && logsContainer).
        if (btnClearConsole && logsContainer) {
            // Escucha el evento "click" en btnClearConsole para actualizar el estado y la vista ante la interacción.
            btnClearConsole.addEventListener("click", () => {
                this.disposePlayground();
                logsContainer.innerHTML = '<div class="log-line info-line"><span class="log-time">[Consola lista]</span> Consola limpiada.</div>'; // Actualiza contenido en el DOM
            });
        }

        // Slide 11: Botones "Cargar en Playground" de los retos
        document.querySelectorAll("[data-load-preset]").forEach(btn => {
            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
            btn.addEventListener("click", () => {
                // Prepara presetKey con el valor derivado de btn.getAttribute("data-load-preset").
                const presetKey = btn.getAttribute("data-load-preset");
                this.loadPlaygroundPreset(presetKey);
                this.goToSlide(10); // Salta al playground
                this.showToast("Reto cargado en el Playground");
            });
        });

        // Slide 11: Botones "Ver Solución"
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

        // Slide 11: Reiniciar presentación
        const btnRestart = document.getElementById("btnRestartPresentation");
        // Bifurca la lógica cuando se cumple (btnRestart).
        if (btnRestart) {
            // Escucha el evento "click" en btnRestart para actualizar el estado y la vista ante la interacción.
            btnRestart.addEventListener("click", () => {
                this.goToSlide(1);
            });
        }

        // Slide 11: Copiar chuleta rápida en markdown
        const btnCopySummaryCheat = document.getElementById("btnCopySummaryCheat");
        // Bifurca la lógica cuando se cumple (btnCopySummaryCheat).
        if (btnCopySummaryCheat) {
            // Escucha el evento "click" en btnCopySummaryCheat para actualizar el estado y la vista ante la interacción.
            btnCopySummaryCheat.addEventListener("click", () => {
                // Prepara cheatText con el valor derivado de `# GUÍA MAESTRA: FUNCIONES FLECHA & CONCEPTO….
                const cheatText = `# GUÍA MAESTRA: FUNCIONES FLECHA & CONCEPTOS AVANZADOS (ES6+)

1. **Sintaxis Compacta & Retorno Implícito:**
   const duplicar = x => x * 2; // Sin llaves ni return si es una sola expresión

2. **Reglas de Parámetros:**
   - 0 params: () => ...
   - 1 param : x => ...
   - 2+ params: (a, b) => ...
   - Objeto literal: () => ({ clave: valor })

3. **'this' Léxico (El Espejo Reflectante 🪞):**
   No tienen 'this' propio. Capturan inmutablemente el del ámbito donde nacieron.
   Los métodos .call(), .apply() y .bind() descartan el argumento de contexto.

4. **Restricciones Técnicas:**
   - Sin 'new' ni [[Construct]] (arroja TypeError).
   - .prototype es undefined.
   - Sin 'arguments' propio (usar Rest: ...args).
   - Prohibido saltos de línea antes de '=>' y prohibido 'yield'.

5. **Patrones Modernos:**
   - Recursividad: factorial(n) requiere dominio 0–18 y condición base; ver ejemplo.
   - Closures: factorías y variables privadas protegidas en el entorno léxico.
   - Parámetros por Defecto: (puerto = 8080, timeout = 5000) => ...
   - Desestructuración en Firma: ({ nombre, precio }) => ...
`;
                navigator.clipboard.writeText(cheatText).then(() => {
                    this.showToast("Chuleta Markdown copiada al portapapeles");
                });
            });
        }
    }

    // Ejecuta la simulación interactiva de 'this' para el Slide 4
    static runThisSimulation(scenarioKey) {
        // Referencia el nodo "terminalTrad" en terminalTrad para leer entradas o reflejar cambios en pantalla.
        const terminalTrad = document.getElementById("terminalTrad");
        // Referencia el nodo "terminalArrow" en terminalArrow para leer entradas o reflejar cambios en pantalla.
        const terminalArrow = document.getElementById("terminalArrow");
        // Referencia el nodo "thisFeedbackText" en feedbackText para leer entradas o reflejar cambios en pantalla.
        const feedbackText = document.getElementById("thisFeedbackText");
        // Corta la ejecución temprana si falta terminalTrad || !terminalArrow para evitar referencias nulas.
        if (!terminalTrad || !terminalArrow) return;

        // Compara valor y tipo sin coerción implícita (scenarioKey === "callback").
        if (scenarioKey === "callback") {
            terminalTrad.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; setInterval(function() {</div>
                <div class="term-line" style="color: var(--rose);">&gt;   this.contador++; // ❌ 'this' es Window / Timeout</div>
                <div class="term-line" style="color: var(--rose);">&gt; }, 1000); // this.contador resulta en NaN</div>
            `;
            terminalArrow.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; setInterval(() =&gt; {</div>
                <div class="term-line" style="color: var(--emerald);">&gt;   this.contador++; // ✅ 'this' es el Objeto Contador</div>
                <div class="term-line" style="color: var(--emerald);">&gt; }, 1000); // Incremento correcto</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText) feedbackText.innerHTML = "<str).
            if (feedbackText) feedbackText.innerHTML = "<strong>Caso 1 (Callbacks):</strong> La función flecha preserva el 'this' del objeto que creó el temporizador sin necesidad de <code>.bind(this)</code>.";
        } else if (scenarioKey === "arrayMap") {
            terminalTrad.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; this.items.map(function(item) {</div>
                <div class="term-line" style="color: var(--rose);">&gt;   return item * this.factor; // ❌ this.factor es undefined</div>
                <div class="term-line" style="color: var(--amber);">&gt; });</div>
            `;
            terminalArrow.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; this.items.map(item =&gt; {</div>
                <div class="term-line" style="color: var(--emerald);">&gt;   return item * this.factor; // ✅ Acceso directo a this.factor</div>
                <div class="term-line" style="color: var(--emerald);">&gt; });</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText) feedbackText.innerHTML = "<str).
            if (feedbackText) feedbackText.innerHTML = "<strong>Caso 2 (Array.map):</strong> En métodos funcionales de array, las flechas acceden transparentemente a las propiedades del objeto superior.";
        } else if (scenarioKey === "global") {
            terminalTrad.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; "use strict";</div>
                <div class="term-line" style="color: var(--amber);">&gt; function suelta() { return this; }</div>
                <div class="term-line" style="color: var(--cyan);">&gt; suelta() ➔ undefined (Modo estricto activo)</div>
            `;
            terminalArrow.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; "use strict";</div>
                <div class="term-line" style="color: var(--emerald);">&gt; const flecha = () =&gt; this;</div>
                <div class="term-line" style="color: var(--emerald);">&gt; flecha() ➔ this exterior (Window en script clásico; undefined en ESM)</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText) feedbackText.innerHTML = "<str).
            if (feedbackText) feedbackText.innerHTML = "<strong>Caso 3 (Ámbito Global):</strong> La flecha conserva el this exterior: puede ser Window, module.exports, undefined u otro receptor, según el entorno.";
        } else if (scenarioKey === "method") {
            terminalTrad.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; const coche = {</div>
                <div class="term-line" style="color: var(--emerald);">&gt;   marca: 'Toyota',</div>
                <div class="term-line" style="color: var(--emerald);">&gt;   ver() { return this.marca; } // ✅ 'Toyota'</div>
                <div class="term-line" style="color: var(--emerald);">&gt; };</div>
            `;
            terminalArrow.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; const coche = {</div>
                <div class="term-line" style="color: var(--amber);">&gt;   marca: 'Toyota',</div>
                <div class="term-line" style="color: var(--rose);">&gt;   ver: () =&gt; this.marca // ❌ undefined</div>
                <div class="term-line" style="color: var(--amber);">&gt; };</div>
            `;
            // Bifurca la lógica cuando se cumple (feedbackText) feedbackText.innerHTML = "<str).
            if (feedbackText) feedbackText.innerHTML = "<strong>Caso 4 (Métodos de Objetos):</strong> ¡Antipatrón! Las funciones flecha no sirven como métodos de objetos literales porque capturan el entorno exterior.";
        }
    }

    // Actualiza la visualización de las analogías en el Slide 9
    static updateAnalogyView(analogyType) {
        // Referencia el nodo "analogTitleLeft" en titleLeft para leer entradas o reflejar cambios en pantalla.
        const titleLeft = document.getElementById("analogTitleLeft");
        // Referencia el nodo "analogSubLeft" en subLeft para leer entradas o reflejar cambios en pantalla.
        const subLeft = document.getElementById("analogSubLeft");
        // Referencia el nodo "analogAvatarLeft" en avatarLeft para leer entradas o reflejar cambios en pantalla.
        const avatarLeft = document.getElementById("analogAvatarLeft");
        // Referencia el nodo "analogItemsLeft" en itemsLeft para leer entradas o reflejar cambios en pantalla.
        const itemsLeft = document.getElementById("analogItemsLeft");
        // Referencia el nodo "analogStatusLeft" en statusLeft para leer entradas o reflejar cambios en pantalla.
        const statusLeft = document.getElementById("analogStatusLeft");

        // Referencia el nodo "analogTitleRight" en titleRight para leer entradas o reflejar cambios en pantalla.
        const titleRight = document.getElementById("analogTitleRight");
        // Referencia el nodo "analogSubRight" en subRight para leer entradas o reflejar cambios en pantalla.
        const subRight = document.getElementById("analogSubRight");
        // Referencia el nodo "analogAvatarRight" en avatarRight para leer entradas o reflejar cambios en pantalla.
        const avatarRight = document.getElementById("analogAvatarRight");
        // Referencia el nodo "analogItemsRight" en itemsRight para leer entradas o reflejar cambios en pantalla.
        const itemsRight = document.getElementById("analogItemsRight");
        // Referencia el nodo "analogStatusRight" en statusRight para leer entradas o reflejar cambios en pantalla.
        const statusRight = document.getElementById("analogStatusRight");

        // Referencia el nodo "analogyBannerText" en bannerText para leer entradas o reflejar cambios en pantalla.
        const bannerText = document.getElementById("analogyBannerText");
        // Referencia el nodo "analogyBannerIcon" en bannerIcon para leer entradas o reflejar cambios en pantalla.
        const bannerIcon = document.getElementById("analogyBannerIcon");

        // Compara valor y tipo sin coerción implícita (analogyType === "mirror").
        if (analogyType === "mirror") {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarLeft) avatarLeft.textContent = "📷";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleLeft) titleLeft.textContent = "Cámara con Flash Propio";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subLeft) subLeft.textContent = "Función Tradicional (this dinámico)";
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Al disparar, genera su propia luz contextual</div>
                <div class="ws-item">Altera la iluminación del cuarto según cómo se llame</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusLeft) statusLeft.textContent = "'this' cambia dinámicamente según la llamada";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "🪞";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "Espejo Plano Empotrado";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "Función Flecha (this léxico)";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">No tiene luz propia ni la crea</div>
                <div class="ws-item highlight-item">Refleja la iluminación del cuarto donde fue instalado</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "'this' es inmutable y hereda el del padre";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "🪞";
            // Bifurca la lógica cuando se cumple (bannerText).
            if (bannerText) {
                bannerText.innerHTML = "<strong>El Espejo Reflectante:</strong> La función flecha nunca altera el contexto: refleja fielmente el 'this' que ya existía donde fue creada."; // Actualiza contenido en el DOM
            }
        } else {
            // Analogía 2: Archivador automatizado (Desestructuración)
            if (avatarLeft) avatarLeft.textContent = "📦";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleLeft) titleLeft.textContent = "Caja Llena de Carpetas";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subLeft) subLeft.textContent = "Sin Desestructuración (Extracción Manual)";
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Recibes un objeto entero y pesado</div>
                <div class="ws-item">Tienes que sacar cada propiedad línea por línea: const t = obj.t;</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusLeft) statusLeft.textContent = "Verbosidad y código repetitivo innecesario";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (avatarRight) avatarRight.textContent = "🤖";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (titleRight) titleRight.textContent = "Archivador Robotizado";
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (subRight) subRight.textContent = "Con Desestructuración ({ nombre, precio })";
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Entrega directamente en mano los datos exactos</div>
                <div class="ws-item highlight-item">Desecha el envoltorio del objeto al instante</div>
            `;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (statusRight) statusRight.textContent = "Código conciso, limpio y autodocumentado";

            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (bannerIcon) bannerIcon.textContent = "🗂️";
            // Bifurca la lógica cuando se cumple (bannerText).
            if (bannerText) {
                bannerText.innerHTML = "<strong>El Archivador Automatizado:</strong> La función desestructuradora recibe el objeto y te entrega exactamente las propiedades necesarias en su firma."; // Actualiza contenido en el DOM
            }
        }
    }
}

// Inicializamos la aplicación interactiva cuando el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    AppController.init();
});
