/**
 * ==============================================================================
 * ⚡ JAVASCRIPT MASTER LEVEL: FUNCIONES FLECHA & CONCEPTOS AVANZADOS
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
    // Booleano: true si los efectos de sonido sintetizados están activos
    activeThisCase: "callback",
    // Caso seleccionado en las analogías del mundo real (Slide 9: 'mirror' o 'robot')
    activeAnalogy: "mirror",
    // Contador interno para la demostración del closure en vivo (Slide 7)
    closureCounterInstance: null
};

// --- MÓDULO DE EFECTOS DE SONIDO SINTETIZADOS (Web Audio API) ---
// Clase estática que genera efectos de sonido procedimentales sin requerir archivos mp3 externos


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
const crearUsuarioErroneo = (id, nombre) => { id: id, nombre: nombre };
console.log("Sin paréntesis (devuelve undefined):", crearUsuarioErroneo(1, "Ana"));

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

// En funciones flecha, 'arguments' no existe.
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

const CreadorAuto = (marca) => {
    this.marca = marca;
};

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
            lista.push({ nombre, precio });
            console.log(\`  + Agregado: \${nombre} ($ \${precio})\`);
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

    "preset-ex-arrow3": `// RETO 3: Forzar .call() e Instanciar con new (Avanzado)
const Servicio = (url) => {
    this.url = url;
};

// 1. call() procesa argumentos pero descarta el contexto:
Servicio.call({ contexto: "invalido" }, "https://api.com");
console.log("Prueba call() completada: contexto ignorado con éxito.");

// 2. new arroja TypeError técnico:
try {
    const s = new Servicio("https://api.com");
} catch (error) {
    console.error("Excepción capturada:", error.name);
    console.error("Mensaje oficial   :", error.message);
    console.log("Diagnóstico técnico : Carece de [[Construct]] y prototype");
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

        // Slide 2: Comparativa de sintaxis en vivo
        const btnTestArrowIntro = document.getElementById("btnTestArrowIntro");
        // Obtiene la referencia DOM (statusArrowIntro) para leer o actualizar su estado en la interfaz.
        const statusArrowIntro = document.getElementById("testArrowIntroStatus");
        // Obtiene la referencia DOM (consoleOutput1) para leer o actualizar su estado en la interfaz.
        const consoleOutput1 = document.getElementById("console-output-1");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestArrowIntro && consoleOutput1) {
            // Registra el manejador del evento "click" sobre btnTestArrowIntro para responder a la interacción sin bloquear el hilo.
            btnTestArrowIntro.addEventListener("click", () => {
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
        // Obtiene la referencia DOM (objectReturnResult) para leer o actualizar su estado en la interfaz.
        const objectReturnResult = document.getElementById("objectReturnResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCheckObjectReturn && objectReturnResult) {
            // Registra el manejador del evento "click" sobre btnCheckObjectReturn para responder a la interacción sin bloquear el hilo.
            btnCheckObjectReturn.addEventListener("click", () => {
                // Declara la constante crearUsuario con su valor inicial para utilizarla en este bloque lógico.
                const crearUsuario = (id, nombre) => ({ id, nombre });
                // Declara la constante resultado con su valor inicial para utilizarla en este bloque lógico.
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
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                simBtns.forEach(b => b.classList.remove("active"));
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                btn.classList.add("active");
                AppState.activeThisCase = btn.getAttribute("data-this-case");
            });
        });

        // Obtiene la referencia DOM (btnCompareThisModes) para leer o actualizar su estado en la interfaz.
        const btnCompareThisModes = document.getElementById("btnCompareThisModes");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCompareThisModes) {
            // Registra el manejador del evento "click" sobre btnCompareThisModes para responder a la interacción sin bloquear el hilo.
            btnCompareThisModes.addEventListener("click", () => {
                this.runThisSimulation(AppState.activeThisCase);
            });
        }

        // Slide 5: Pestañas de Contexto (call, apply, strict)
        const ctxTabs = document.querySelectorAll("[data-ctx]");
        ctxTabs.forEach(tab => {
            // Registra el manejador del evento "click" sobre tab para responder a la interacción sin bloquear el hilo.
            tab.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                ctxTabs.forEach(t => t.classList.remove("active"));
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                tab.classList.add("active");
                // Declara la constante viewId con su valor inicial para utilizarla en este bloque lógico.
                const viewId = `ctx-view-${tab.getAttribute("data-ctx")}`;
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                document.querySelectorAll(".char-detail-view").forEach(v => v.classList.remove("active"));
                // Obtiene la referencia DOM (targetView) para leer o actualizar su estado en la interfaz.
                const targetView = document.getElementById(viewId);
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (targetView) targetView.classList.add("active");
            });
        });

        // Slide 5: Botón Probar call()
        const btnTestCallIgnored = document.getElementById("btnTestCallIgnored");
        // Obtiene la referencia DOM (callIgnoredResult) para leer o actualizar su estado en la interfaz.
        const callIgnoredResult = document.getElementById("callIgnoredResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestCallIgnored && callIgnoredResult) {
            // Registra el manejador del evento "click" sobre btnTestCallIgnored para responder a la interacción sin bloquear el hilo.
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
        // Obtiene la referencia DOM (applyIgnoredResult) para leer o actualizar su estado en la interfaz.
        const applyIgnoredResult = document.getElementById("applyIgnoredResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestApplyIgnored && applyIgnoredResult) {
            // Registra el manejador del evento "click" sobre btnTestApplyIgnored para responder a la interacción sin bloquear el hilo.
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
        // Obtiene la referencia DOM (strictThisResult) para leer o actualizar su estado en la interfaz.
        const strictThisResult = document.getElementById("strictThisResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestStrictThis && strictThisResult) {
            // Registra el manejador del evento "click" sobre btnTestStrictThis para responder a la interacción sin bloquear el hilo.
            btnTestStrictThis.addEventListener("click", () => {
                strictThisResult.innerHTML = `
                    <strong>En Ámbito Global con "use strict":</strong><br>
                    1. <code>function trad() { return this; }</code> ➔ <code>undefined</code><br>
                    2. <code>const flecha = () =&gt; this;</code> ➔ <code>window / global</code><br>
                    <small>Las funciones flecha no se convierten en undefined porque buscan el 'this' léxico del entorno padre.</small>
                `;
            });
        }

        // Slide 7: Prueba de Recursividad
        const btnTestRecursion = document.getElementById("btnTestRecursion");
        // Obtiene la referencia DOM (recursionResult) para leer o actualizar su estado en la interfaz.
        const recursionResult = document.getElementById("recursionResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestRecursion && recursionResult) {
            // Registra el manejador del evento "click" sobre btnTestRecursion para responder a la interacción sin bloquear el hilo.
            btnTestRecursion.addEventListener("click", () => {
                // Declara la constante factorial con su valor inicial para utilizarla en este bloque lógico.
                const factorial = n => (n <= 1 ? 1 : n * factorial(n - 1));
                // Declara la constante res con su valor inicial para utilizarla en este bloque lógico.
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
        // Obtiene la referencia DOM (closureResult) para leer o actualizar su estado en la interfaz.
        const closureResult = document.getElementById("closureResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestClosure && closureResult) {
            // Registra el manejador del evento "click" sobre btnTestClosure para responder a la interacción sin bloquear el hilo.
            btnTestClosure.addEventListener("click", () => {
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (!AppState.closureCounterInstance) {
                    // Declara la constante crearContador con su valor inicial para utilizarla en este bloque lógico.
                    const crearContador = () => {
                        // Declara la variable cuentaPrivada con su valor inicial para utilizarla en este bloque lógico.
                        let cuentaPrivada = 0;
                        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
                        return {
                            incrementar: () => ++cuentaPrivada,
                            obtener: () => cuentaPrivada
                        };
                    };
                    AppState.closureCounterInstance = crearContador();
                }
                // Declara la constante nuevoValor con su valor inicial para utilizarla en este bloque lógico.
                const nuevoValor = AppState.closureCounterInstance.incrementar();
                closureResult.innerHTML = `
                    Valor protegido en memoria: <strong>#${nuevoValor}</strong><br>
                    <small style="color: var(--cyan);">La variable <code>cuentaPrivada</code> no es accesible desde el exterior, solo vive en el closure.</small>
                `;
            });
        }

        // Slide 8: Prueba de Desestructuración en Parámetros
        const btnTestDestructuringParam = document.getElementById("btnTestDestructuringParam");
        // Obtiene la referencia DOM (destructuringParamResult) para leer o actualizar su estado en la interfaz.
        const destructuringParamResult = document.getElementById("destructuringParamResult");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnTestDestructuringParam && destructuringParamResult) {
            // Registra el manejador del evento "click" sobre btnTestDestructuringParam para responder a la interacción sin bloquear el hilo.
            btnTestDestructuringParam.addEventListener("click", () => {
                // Declara la constante procesar con su valor inicial para utilizarla en este bloque lógico.
                const procesar = ({ id, nombre, precio = 0 }) => `Item #${id}: ${nombre} ($${precio} USD)`;
                // Declara la constante sample con su valor inicial para utilizarla en este bloque lógico.
                const sample = { id: 701, nombre: "Auriculares Noise-Cancelling", precio: 199, extras: "Bluetooth 5.3" };
                // Declara la constante output con su valor inicial para utilizarla en este bloque lógico.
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
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                analogyBtns.forEach(b => b.classList.remove("active"));
                // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                btn.classList.add("active");
                AppState.activeAnalogy = btn.getAttribute("data-analogy");
                this.updateAnalogyView(AppState.activeAnalogy);
            });
        });

        // Slide 10: Playground select preset
        const codePresetSelect = document.getElementById("codePresetSelect");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (codePresetSelect) {
            // Registra el manejador del evento "change" sobre codePresetSelect para responder a la interacción sin bloquear el hilo.
            codePresetSelect.addEventListener("change", (e) => {
                this.loadPlaygroundPreset(e.target.value);
            });
        }

        // Slide 10: Botón restaurar preset
        const btnResetCode = document.getElementById("btnResetCode");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnResetCode) {
            // Registra el manejador del evento "click" sobre btnResetCode para responder a la interacción sin bloquear el hilo.
            btnResetCode.addEventListener("click", () => {
                // Declara la constante currentPreset con su valor inicial para utilizarla en este bloque lógico.
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-arrow-1";
                this.loadPlaygroundPreset(currentPreset);
                this.showToast("Código restaurado");
            });
        }

        // Slide 10: Botón ejecutar código
        const btnRunEditorCode = document.getElementById("btnRunEditorCode");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnRunEditorCode) {
            // Registra el manejador del evento "click" sobre btnRunEditorCode para responder a la interacción sin bloquear el hilo.
            btnRunEditorCode.addEventListener("click", () => {
                this.runPlaygroundCode();
            });
        }

        // Slide 10: Botón limpiar consola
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

        // Slide 11: Botones "Cargar en Playground" de los retos
        document.querySelectorAll("[data-load-preset]").forEach(btn => {
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Declara la constante presetKey con su valor inicial para utilizarla en este bloque lógico.
                const presetKey = btn.getAttribute("data-load-preset");
                this.loadPlaygroundPreset(presetKey);
                this.goToSlide(10); // Salta al playground
                this.showToast("Reto cargado en el Playground");
            });
        });

        // Slide 11: Botones "Ver Solución"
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

        // Slide 11: Reiniciar presentación
        const btnRestart = document.getElementById("btnRestartPresentation");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnRestart) {
            // Registra el manejador del evento "click" sobre btnRestart para responder a la interacción sin bloquear el hilo.
            btnRestart.addEventListener("click", () => {
                this.goToSlide(1);
            });
        }

        // Slide 11: Copiar chuleta rápida en markdown
        const btnCopySummaryCheat = document.getElementById("btnCopySummaryCheat");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCopySummaryCheat) {
            // Registra el manejador del evento "click" sobre btnCopySummaryCheat para responder a la interacción sin bloquear el hilo.
            btnCopySummaryCheat.addEventListener("click", () => {
                // Declara la constante cheatText con su valor inicial para utilizarla en este bloque lógico.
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
   - Sin 'arguments' (usar Rest: ...args).
   - Prohibido saltos de línea antes de '=>' y prohibido 'yield'.

5. **Patrones Modernos:**
   - Recursividad: factorial = n => (n <= 1 ? 1 : n * factorial(n - 1));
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
        // Obtiene la referencia DOM (terminalTrad) para leer o actualizar su estado en la interfaz.
        const terminalTrad = document.getElementById("terminalTrad");
        // Obtiene la referencia DOM (terminalArrow) para leer o actualizar su estado en la interfaz.
        const terminalArrow = document.getElementById("terminalArrow");
        // Obtiene la referencia DOM (feedbackText) para leer o actualizar su estado en la interfaz.
        const feedbackText = document.getElementById("thisFeedbackText");
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!terminalTrad || !terminalArrow) return;

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
                <div class="term-line" style="color: var(--emerald);">&gt; flecha() ➔ Window / Objeto Global</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Caso 3 (Ámbito Global):</strong> La función flecha ignora la regla de 'this = undefined' de modo estricto en el ámbito global.";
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
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (feedbackText) feedbackText.innerHTML = "<strong>Caso 4 (Métodos de Objetos):</strong> ¡Antipatrón! Las funciones flecha no sirven como métodos de objetos literales porque capturan el entorno exterior.";
        }
    }

    // Actualiza la visualización de las analogías en el Slide 9
    static updateAnalogyView(analogyType) {
        // Obtiene la referencia DOM (titleLeft) para leer o actualizar su estado en la interfaz.
        const titleLeft = document.getElementById("analogTitleLeft");
        // Obtiene la referencia DOM (subLeft) para leer o actualizar su estado en la interfaz.
        const subLeft = document.getElementById("analogSubLeft");
        // Obtiene la referencia DOM (avatarLeft) para leer o actualizar su estado en la interfaz.
        const avatarLeft = document.getElementById("analogAvatarLeft");
        // Obtiene la referencia DOM (itemsLeft) para leer o actualizar su estado en la interfaz.
        const itemsLeft = document.getElementById("analogItemsLeft");
        // Obtiene la referencia DOM (statusLeft) para leer o actualizar su estado en la interfaz.
        const statusLeft = document.getElementById("analogStatusLeft");

        // Obtiene la referencia DOM (titleRight) para leer o actualizar su estado en la interfaz.
        const titleRight = document.getElementById("analogTitleRight");
        // Obtiene la referencia DOM (subRight) para leer o actualizar su estado en la interfaz.
        const subRight = document.getElementById("analogSubRight");
        // Obtiene la referencia DOM (avatarRight) para leer o actualizar su estado en la interfaz.
        const avatarRight = document.getElementById("analogAvatarRight");
        // Obtiene la referencia DOM (itemsRight) para leer o actualizar su estado en la interfaz.
        const itemsRight = document.getElementById("analogItemsRight");
        // Obtiene la referencia DOM (statusRight) para leer o actualizar su estado en la interfaz.
        const statusRight = document.getElementById("analogStatusRight");

        // Obtiene la referencia DOM (bannerText) para leer o actualizar su estado en la interfaz.
        const bannerText = document.getElementById("analogyBannerText");
        // Obtiene la referencia DOM (bannerIcon) para leer o actualizar su estado en la interfaz.
        const bannerIcon = document.getElementById("analogyBannerIcon");

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (analogyType === "mirror") {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarLeft) avatarLeft.textContent = "📷";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleLeft) titleLeft.textContent = "Cámara con Flash Propio";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subLeft) subLeft.textContent = "Función Tradicional (this dinámico)";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Al disparar, genera su propia luz contextual</div>
                <div class="ws-item">Altera la iluminación del cuarto según cómo se llame</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusLeft) statusLeft.textContent = "'this' cambia dinámicamente según la llamada";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarRight) avatarRight.textContent = "🪞";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleRight) titleRight.textContent = "Espejo Plano Empotrado";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subRight) subRight.textContent = "Función Flecha (this léxico)";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">No tiene luz propia ni la crea</div>
                <div class="ws-item highlight-item">Refleja la iluminación del cuarto donde fue instalado</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusRight) statusRight.textContent = "'this' es inmutable y hereda el del padre";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerIcon) bannerIcon.textContent = "🪞";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerText) {
                bannerText.innerHTML = "<strong>El Espejo Reflectante:</strong> La función flecha nunca altera el contexto: refleja fielmente el 'this' que ya existía donde fue creada."; // Actualiza contenido en el DOM
            }
        } else {
            // Analogía 2: Archivador automatizado (Desestructuración)
            if (avatarLeft) avatarLeft.textContent = "📦";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleLeft) titleLeft.textContent = "Caja Llena de Carpetas";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subLeft) subLeft.textContent = "Sin Desestructuración (Extracción Manual)";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Recibes un objeto entero y pesado</div>
                <div class="ws-item">Tienes que sacar cada propiedad línea por línea: const t = obj.t;</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusLeft) statusLeft.textContent = "Verbosidad y código repetitivo innecesario";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (avatarRight) avatarRight.textContent = "🤖";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (titleRight) titleRight.textContent = "Archivador Robotizado";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (subRight) subRight.textContent = "Con Desestructuración ({ nombre, precio })";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Entrega directamente en mano los datos exactos</div>
                <div class="ws-item highlight-item">Desecha el envoltorio del objeto al instante</div>
            `;
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (statusRight) statusRight.textContent = "Código conciso, limpio y autodocumentado";

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (bannerIcon) bannerIcon.textContent = "🗂️";
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
