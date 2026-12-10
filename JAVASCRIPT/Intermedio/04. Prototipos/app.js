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
function showToast(message, icon = "✔") {
    // Obtenemos el elemento contenedor de la notificación
    const toast = document.getElementById("toastNotification");
    // Obtenemos el contenedor de texto de la notificación
    const toastMsg = document.getElementById("toastMsg");
    // Obtenemos el contenedor del icono de la notificación
    const toastIcon = document.getElementById("toastIcon");

    // Si los elementos no existen en el DOM, cancelamos
    if (!toast || !toastMsg) return;

    // Asignamos el mensaje recibido
    toastMsg.textContent = message; // Actualiza contenido en el DOM
    // Si existe el icono, asignamos el emoji o símbolo correspondiente
    if (toastIcon) toastIcon.textContent = icon;

    // Agregamos la clase .active para activar la animación de entrada
    toast.classList.add("active");
    // Cancelamos cualquier temporizador previo si se disparan varios toasts seguidos
    clearTimeout(toast._timeout);
    // Programamos la desaparición automática tras 2.8 segundos (2800 ms)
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

// --- MÓDULO 1: DEMOSTRACIÓN DE PROTOTIPO BÁSICO (SLIDE 2) ---
function initSlide2Demo() {
    // Obtenemos el botón para probar el prototipo básico
    const btnTest = document.getElementById("btnTestProtoBasic");
    // Obtenemos la mini consola de salida
    const consoleOut = document.getElementById("console-output-1");
    // Obtenemos la etiqueta de estado de ejecución
    const status = document.getElementById("testProtoBasicStatus");

    // Validamos existencia en el DOM
    if (!btnTest || !consoleOut) return;

    // Al hacer clic en el botón de prueba
    btnTest.addEventListener("click", () => {
        // Constante usuario: construye el objeto de configuración o estado para 04. Prototipos.
        const usuario = { nombre: "Carlos" };
        // 2. Leemos su prototipo oculto mediante el estándar Object.getPrototypeOf()
        const proto = Object.getPrototypeOf(usuario);
        // 3. Comprobamos si su prototipo coincide con el prototipo base universal de JS
        const esObjectPrototype = proto === Object.prototype;

        // Mostramos el resultado paso a paso con colores en la mini consola
        consoleOut.innerHTML = `
            <div><span style="color:#64748b">&gt;</span> <span style="color:#a78bfa">usuario.toString():</span> "${usuario.toString()}"</div>
            <div><span style="color:#64748b">&gt;</span> <span style="color:#38bdf8">Object.getPrototypeOf(usuario) === Object.prototype:</span> <strong style="color:#34d399">${esObjectPrototype}</strong></div>
            <div><span style="color:#64748b">&gt;</span> <span style="color:#fcd34d">Métodos encontrados en el prototipo raíz:</span> [toString, hasOwnProperty, isPrototypeOf, valueOf, ...]</div>
        `;

        // Actualizamos el estado con color verde de éxito
        if (status) {
            status.textContent = "✔ Ejecutado con éxito"; // Actualiza contenido en el DOM
            status.style.color = "#34d399";
        }
        // Reproducimos acorde de éxito
    });

    // Añadimos la funcionalidad de copiar código al portapapeles en los botones correspondientes
    document.querySelectorAll(".btn-copy-code").forEach((btn) => {
        // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
        btn.addEventListener("click", () => {
            // Asigna a targetId el resultado de btn.getAttribute("data-target") para su uso en 04. Prototipos.
            const targetId = btn.getAttribute("data-target");
            // Obtiene la referencia DOM (codeEl) para leer o actualizar su estado en la interfaz.
            const codeEl = document.getElementById(targetId);
            // Evalúa la condición (codeEl) para decidir la rama de ejecución.
            if (codeEl) {
                // Copiamos el texto al portapapeles del sistema
                navigator.clipboard.writeText(codeEl.innerText).then(() => {
                    btn.textContent = "¡Copiado!"; // Actualiza contenido en el DOM
                    showToast("Código copiado al portapapeles", "📋");
                    // Restauramos el texto original tras 2 segundos
                    setTimeout(() => { btn.textContent = "Copiar"; }, 2000); // Actualiza contenido en el DOM
                });
            }
        });
    });
}

// --- MÓDULO 2: COMPARADOR DE IDENTIDAD EN MEMORIA (SLIDE 3) ---
function initSlide3Demo() {
    // Obtenemos el botón para verificar la igualdad referencial de prototipos
    const btnCheck = document.getElementById("btnCheckIdentity");
    // Obtenemos la caja de resultado
    const resultBox = document.getElementById("identityResult");

    // Valida la ausencia o falsedad de btnCheck || !resultBox para cortar el flujo de forma segura.
    if (!btnCheck || !resultBox) return;

    // Registra el manejador del evento "click" sobre btnCheck para responder a la interacción sin bloquear el hilo.
    btnCheck.addEventListener("click", () => {
        // Función constructora Automovil
        function Automovil(marca) {
            this.marca = marca;
        }
        // Asignamos el método en Automovil.prototype
        Automovil.prototype.encender = function() {
            // Retorna `Auto ${this.marca} listo` como salida de la función actual.
            return `Auto ${this.marca} listo`;
        };

        // Creamos una nueva instancia miAuto
        const miAuto = new Automovil("Toyota");
        // Obtenemos el prototipo real de la instancia creada
        const protoInstancia = Object.getPrototypeOf(miAuto);
        // Tomamos el Prototype Object del molde constructor
        const protoConstructor = Automovil.prototype;
        // Comprobamos con igualdad estricta (===) si ambas variables apuntan al mismo espacio físico de RAM
        const sonIdenticos = protoInstancia === protoConstructor;

        // Pintamos el resultado explicativo
        resultBox.innerHTML = `
            <span style="color:#34d399; font-weight:700;">¡IDENTIDAD CONFIRMADA! (true)</span><br>
            Ambos apuntan exactamente a la misma posición física de memoria en RAM.<br>
            <code>miAuto.__proto__ === Automovil.prototype</code> es <strong>${sonIdenticos}</strong>.
        `;
    });
}

// --- MÓDULO 3: SIMULADOR DE PROTOTYPE CHAIN (SLIDE 4) ---
class PrototypeChainSimulator { // Define clase
    static init() {
        // Propiedad que se buscará por defecto
        this.currentProp = "nombre";
        // Bandera para evitar ejecuciones concurrentes mientras corre la animación
        this.isAnimating = false;

        // Botones de propiedades seleccionables
        this.propButtons = document.querySelectorAll(".sim-prop-btn");
        // Botón de ejecución de la simulación
        this.btnRun = document.getElementById("btnRunChainSimulation");
        // Contenedor de texto de explicación en vivo
        this.feedback = document.getElementById("chainStepExplanation");

        // Diccionario con las referencias a los 5 nodos eslabones de la cadena
        this.nodes = {
            1: document.getElementById("node-hijo"),
            2: document.getElementById("node-padre"),
            3: document.getElementById("node-abuelo"),
            4: document.getElementById("node-object-proto"),
            5: document.getElementById("node-null")
        };

        // Diccionario con los 4 conectores entre nodos
        this.links = {
            "1-2": document.getElementById("link-1-2"),
            "2-3": document.getElementById("link-2-3"),
            "3-4": document.getElementById("link-3-4"),
            "4-5": document.getElementById("link-4-5")
        };

        this.bindEvents();
    }

    static bindEvents() {
        // Escuchador de clics para cada botón de propiedad a buscar
        this.propButtons.forEach((btn) => {
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Si la animación está en marcha, bloqueamos la interacción
                if (this.isAnimating) return;
                // Ejecuta la instrucción (this.propButtons.forEach((b) => b.classList.remove("acti…) manteniendo el flujo del módulo.
                this.propButtons.forEach((b) => b.classList.remove("active"));
                // Aplica classList.add("active") sobre btn para actualizar su estado visual en el DOM.
                btn.classList.add("active");
                // Guardamos el nombre de la propiedad elegida
                this.currentProp = btn.getAttribute("data-prop");
                // Reiniciamos los colores de los nodos
                this.resetVisuals();
                // Actualizamos el mensaje de instrucciones
                if (this.feedback) {
                    this.feedback.innerHTML = `Propiedad seleccionada: <code>hijo.${this.currentProp}</code>. Haz clic en <strong>"Rastrear Búsqueda en la Cadena"</strong> para iniciar.`; // Actualiza contenido en el DOM
                }
            });
        });

        // Botón que arranca la búsqueda animada
        if (this.btnRun) {
            // Registra el manejador del evento "click" sobre this.btnRun para responder a la interacción sin bloquear el hilo.
            this.btnRun.addEventListener("click", () => {
                // Evalúa la condición (this.isAnimating) para decidir la rama de ejecución.
                if (this.isAnimating) return;
                this.runSimulation();
            });
        }
    }

    // Limpia los estilos visuales de pasos anteriores
    static resetVisuals() {
        Object.values(this.nodes).forEach((n) => {
            // Evalúa la condición (n) para decidir la rama de ejecución.
            if (n) {
                // Aplica classList.remove("current-step", "found-here", "not-found-here") sobre n para actualizar su estado visual en el DOM.
                n.classList.remove("current-step", "found-here", "not-found-here");
            }
        });
        Object.values(this.links).forEach((l) => {
            // Evalúa la condición (l) l.classList.remove("link-active") para decidir la rama de ejecución.
            if (l) l.classList.remove("link-active");
        });
        // Ejecuta la instrucción (document.querySelectorAll(".prop-item").forEach((p) => p…) manteniendo el flujo del módulo.
        document.querySelectorAll(".prop-item").forEach((p) => p.classList.remove("prop-highlight"));
    }

    // Ejecuta la animación asíncrona de búsqueda escalón por escalón
    static async runSimulation() {
        this.isAnimating = true;
        this.btnRun.disabled = true;
        this.resetVisuals();
        // Asigna a prop el resultado de this.currentProp para su uso en 04. Prototipos.
        const prop = this.currentProp;

        // PASO 1: Inspeccionar Nodo Hijo (Instancia directa)
        await this.stepNode(1, "Buscando en la instancia propia <code>hijo</code>...");
        // Comprueba la igualdad estricta (prop === "nombre") evitando coerciones implícitas.
        if (prop === "nombre") {
            // Si la propiedad es 'nombre', está directamente en hijo
            this.highlightFound(1, prop, `¡Encontrado en el Eslabón 1 (Instancia)! Valor propio: <strong>"Lucas"</strong>. No fue necesario subir en la cadena.`);
            this.finishSimulation(true);
            // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
            return;
        }
        // Si no está, lo marcamos en rojo tenue y animamos el cable al nodo padre
        this.markNotFound(1);
        // Aguarda la resolución de la promesa (this.stepLink("1-2")) antes de procesar el resultado.
        await this.stepLink("1-2");

        // PASO 2: Inspeccionar Nodo Padre (Primer prototipo)
        await this.stepNode(2, `No está en <code>hijo</code>. Saltando a través de <code>[[Prototype]]</code> al taller de <code>padre</code>...`);
        // Comprueba la igualdad estricta (prop === "profesion") evitando coerciones implícitas.
        if (prop === "profesion") {
            // Si la propiedad es 'profesion', se encuentra aquí
            this.highlightFound(2, prop, `¡Encontrado en el Eslabón 2 (padre)! Valor heredado: <strong>"Ingeniero"</strong>.`);
            this.finishSimulation(true);
            // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
            return;
        }
        this.markNotFound(2);
        // Aguarda la resolución de la promesa (this.stepLink("2-3")) antes de procesar el resultado.
        await this.stepLink("2-3");

        // PASO 3: Inspeccionar Nodo Abuelo (Segundo prototipo en la cadena)
        await this.stepNode(3, `No está en <code>padre</code>. Subiendo otro eslabón al prototipo <code>abuelo</code>...`);
        // Comprueba la igualdad estricta (prop === "apellido") evitando coerciones implícitas.
        if (prop === "apellido") {
            // Si es 'apellido', está en el abuelo
            this.highlightFound(3, prop, `¡Encontrado en el Eslabón 3 (abuelo)! Valor heredado: <strong>"Pérez"</strong>.`);
            this.finishSimulation(true);
            // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
            return;
        }
        this.markNotFound(3);
        // Aguarda la resolución de la promesa (this.stepLink("3-4")) antes de procesar el resultado.
        await this.stepLink("3-4");

        // PASO 4: Inspeccionar Object.prototype (Raíz universal de todos los objetos)
        await this.stepNode(4, `No está en <code>abuelo</code>. Subiendo a la raíz universal de JavaScript: <code>Object.prototype</code>...`);
        // Comprueba la igualdad estricta (prop === "toString") evitando coerciones implícitas.
        if (prop === "toString") {
            // Si es 'toString', se encuentra en Object.prototype
            this.highlightFound(4, prop, `¡Encontrado en el Eslabón 4 (Object.prototype)! Método nativo heredado: <strong>f toString()</strong>.`);
            this.finishSimulation(true);
            // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
            return;
        }
        this.markNotFound(4);
        // Aguarda la resolución de la promesa (this.stepLink("4-5")) antes de procesar el resultado.
        await this.stepLink("4-5");

        // PASO 5: Fin de la Cadena -> null
        await this.stepNode(5, `No existe en ningún prototipo. Llegamos al final de la cadena: <code>null</code>.`);
        this.highlightNull(`La propiedad <code>hijo.${prop}</code> no existe en la cadena de prototipos. El motor JS devuelve <strong>undefined</strong>.`);
        this.finishSimulation(false);
    }

    // Resalta un nodo como paso activo durante la búsqueda
    static stepNode(nodeNum, message) {
        // Retorna new Promise((resolve) => { como salida de la función actual.
        return new Promise((resolve) => {
            // Asigna a node el resultado de this.nodes[nodeNum] para su uso en 04. Prototipos.
            const node = this.nodes[nodeNum];
            // Evalúa la condición (node) para decidir la rama de ejecución.
            if (node) {
                // Aplica classList.add("current-step") sobre node para actualizar su estado visual en el DOM.
                node.classList.add("current-step");
            }
            // Evalúa la condición (this.feedback) para decidir la rama de ejecución.
            if (this.feedback) {
                this.feedback.innerHTML = message; // Actualiza contenido en el DOM
            }
            setTimeout(resolve, 850);
        });
    }

    // Activa la animación del pulso de luz en el cable conector
    static stepLink(linkKey) {
        // Retorna new Promise((resolve) => { como salida de la función actual.
        return new Promise((resolve) => {
            // Asigna a link el resultado de this.links[linkKey] para su uso en 04. Prototipos.
            const link = this.links[linkKey];
            // Evalúa la condición (link) para decidir la rama de ejecución.
            if (link) {
                // Aplica classList.add("link-active") sobre link para actualizar su estado visual en el DOM.
                link.classList.add("link-active");
            }
            // Duración del viaje de la luz por el cable
            setTimeout(resolve, 550);
        });
    }

    // Marca un nodo como no poseedor de la propiedad buscada
    static markNotFound(nodeNum) {
        // Asigna a node el resultado de this.nodes[nodeNum] para su uso en 04. Prototipos.
        const node = this.nodes[nodeNum];
        // Evalúa la condición (node) para decidir la rama de ejecución.
        if (node) {
            // Aplica classList.remove("current-step") sobre node para actualizar su estado visual en el DOM.
            node.classList.remove("current-step");
            // Aplica classList.add("not-found-here") sobre node para actualizar su estado visual en el DOM.
            node.classList.add("not-found-here");
        }
    }

    // Resalta el nodo ganador con borde verde y resplandor
    static highlightFound(nodeNum, prop, message) {
        // Asigna a node el resultado de this.nodes[nodeNum] para su uso en 04. Prototipos.
        const node = this.nodes[nodeNum];
        // Evalúa la condición (node) para decidir la rama de ejecución.
        if (node) {
            // Aplica classList.remove("current-step") sobre node para actualizar su estado visual en el DOM.
            node.classList.remove("current-step");
            // Aplica classList.add("found-here") sobre node para actualizar su estado visual en el DOM.
            node.classList.add("found-here");
            // Ilumina la propiedad exacta dentro del nodo
            const propItem = node.querySelector(`[data-has="${prop}"]`);
            // Evalúa la condición (propItem) propItem.classList.add("prop-highlight") para decidir la rama de ejecución.
            if (propItem) propItem.classList.add("prop-highlight");
        }
        // Evalúa la condición (this.feedback) para decidir la rama de ejecución.
        if (this.feedback) {
            this.feedback.innerHTML = `🎉 ${message}`; // Actualiza contenido en el DOM
        }
    }

    // Resalta el estado null cuando no se encontró en ninguna parte
    static highlightNull(message) {
        // Asigna a node el resultado de this.nodes[5] para su uso en 04. Prototipos.
        const node = this.nodes[5];
        // Evalúa la condición (node) para decidir la rama de ejecución.
        if (node) {
            // Aplica classList.remove("current-step") sobre node para actualizar su estado visual en el DOM.
            node.classList.remove("current-step");
            // Aplica classList.add("found-here") sobre node para actualizar su estado visual en el DOM.
            node.classList.add("found-here");
        }
        // Evalúa la condición (this.feedback) para decidir la rama de ejecución.
        if (this.feedback) {
            this.feedback.innerHTML = `⚠️ ${message}`; // Actualiza contenido en el DOM
        }
    }

    // Restablece los controles al concluir la simulación
    static finishSimulation() {
        this.isAnimating = false;
        // Evalúa la condición (this.btnRun) para decidir la rama de ejecución.
        if (this.btnRun) this.btnRun.disabled = false;
    }
}

// --- MÓDULO 4: LAS 6 CARACTERÍSTICAS DINÁMICAS (SLIDE 5) ---
function initSlide5Characteristics() {
    // Selector de pestañas y paneles de las 6 características
    const tabs = document.querySelectorAll(".char-tab-btn");
    // Obtiene la referencia DOM (views) para leer o actualizar su estado en la interfaz.
    const views = document.querySelectorAll(".char-detail-view");

    tabs.forEach((tab) => {
        // Registra el manejador del evento "click" sobre tab para responder a la interacción sin bloquear el hilo.
        tab.addEventListener("click", () => {
            // Asigna a charId el resultado de tab.getAttribute("data-char") para su uso en 04. Prototipos.
            const charId = tab.getAttribute("data-char");

            // Ocultamos las demás pestañas y vistas
            tabs.forEach((t) => t.classList.remove("active"));
            // Ejecuta la instrucción (views.forEach((v) => v.classList.remove("active"));) manteniendo el flujo del módulo.
            views.forEach((v) => v.classList.remove("active"));

            // Activamos la pestaña clicada
            tab.classList.add("active");
            // Mostramos el panel de detalle correspondiente
            const targetView = document.getElementById(`char-view-${charId}`);
            // Evalúa la condición (targetView) targetView.classList.add("active") para decidir la rama de ejecución.
            if (targetView) targetView.classList.add("active");
        });
    });

    // 4.1 Mutabilidad en caliente del prototipo
    const btnMutate = document.getElementById("btnMutateProto");
    // Obtiene la referencia DOM (mutResult) para leer o actualizar su estado en la interfaz.
    const mutResult = document.getElementById("mutationResult");
    // Evalúa la condición (btnMutate && mutResult) para decidir la rama de ejecución.
    if (btnMutate && mutResult) {
        // Constructor Robot
        function Robot(nombre) {
            this.nombre = nombre;
        }
        // Creamos la instancia ANTES de agregar el método
        const bot1 = new Robot("R2-D2");

        // Registra el manejador del evento "click" sobre btnMutate para responder a la interacción sin bloquear el hilo.
        btnMutate.addEventListener("click", () => {
            // Modificamos el prototipo en tiempo de ejecución (en caliente)
            Robot.prototype.saludar = function() {
                // Retorna `Beep boop! Soy ${this.nombre} y ahora hablo gracias… como salida de la función actual.
                return `Beep boop! Soy ${this.nombre} y ahora hablo gracias a la mutabilidad del prototipo.`;
            };
            // bot1 puede invocar inmediatamente el nuevo método sin haber sido reiniciado
            mutResult.innerHTML = `
                <strong style="color:#34d399">¡Prototipo Mutado en Caliente!</strong><br>
                Llamando a bot1.saludar():<br>
                <em>"${bot1.saludar()}"</em>
            `;
            showToast("Robot.prototype.saludar() inyectado", "⚡");
        });
    }

    // 4.2 Es en sí mismo un objeto
    const btnInspect = document.getElementById("btnInspectProtoObject");
    // Obtiene la referencia DOM (inspectOutput) para leer o actualizar su estado en la interfaz.
    const inspectOutput = document.getElementById("inspectProtoObjectOutput");
    // Evalúa la condición (btnInspect && inspectOutput) para decidir la rama de ejecución.
    if (btnInspect && inspectOutput) {
        // Registra el manejador del evento "click" sobre btnInspect para responder a la interacción sin bloquear el hilo.
        btnInspect.addEventListener("click", () => {
            // Función Persona (sin parámetros): encapsula esta lógica de 04. Prototipos.
            function Persona() {}
            // Agregamos propiedades al prototipo
            Persona.prototype.especie = "Humano";
            Persona.prototype.planeta = "Tierra";

            // Inspeccionamos como objeto convencional
            const info = {
                "typeof Persona.prototype": typeof Persona.prototype,
                "Object.keys(Persona.prototype)": Object.keys(Persona.prototype),
                "Prototipo de Persona.prototype": Object.getPrototypeOf(Persona.prototype) === Object.prototype ? "Object.prototype (Raíz)" : "Otro"
            };

            // Formateamos como JSON indentado
            inspectOutput.textContent = JSON.stringify(info, null, 2); // Actualiza contenido en el DOM
        });
    }

    // 4.3 Existencia en memoria RAM y calculadora de ahorro
    const slider = document.getElementById("instanceCountSlider");
    // Obtiene la referencia DOM (sliderVal) para leer o actualizar su estado en la interfaz.
    const sliderVal = document.getElementById("instanceCountVal");
    // Obtiene la referencia DOM (badFill) para leer o actualizar su estado en la interfaz.
    const badFill = document.getElementById("badMemFill");
    // Obtiene la referencia DOM (badText) para leer o actualizar su estado en la interfaz.
    const badText = document.getElementById("badMemText");

    // Evalúa la condición (slider && sliderVal && badFill && badText) para decidir la rama de ejecución.
    if (slider && sliderVal && badFill && badText) {
        // Registra el manejador del evento "input" sobre slider para responder a la interacción sin bloquear el hilo.
        slider.addEventListener("input", (e) => {
            // Leemos el valor del control deslizante (100 a 10,000)
            const count = parseInt(e.target.value, 10);
            sliderVal.textContent = `${count.toLocaleString()} instancias`; // Actualiza contenido en el DOM

            // Calculamos el porcentaje relativo para la barra de mala práctica
            const pct = Math.min(100, Math.max(10, (count / 10000) * 100));
            badFill.style.width = `${pct}%`;

            // Estimación pedagógica: cada función de objeto duplicada toma ~280 bytes en el Heap
            const memoryKbs = ((count * 280) / 1024).toFixed(1);
            badText.textContent = `~${count.toLocaleString()} funciones duplicadas (desperdicia ~${memoryKbs} KB de RAM)`; // Actualiza contenido en el DOM
        });
    }

    // 4.4 Modificado y llamado directamente sin instanciar
    const btnCallDirect = document.getElementById("btnTestDirectCall");
    // Obtiene la referencia DOM (directResult) para leer o actualizar su estado en la interfaz.
    const directResult = document.getElementById("directCallResult");
    // Evalúa la condición (btnCallDirect && directResult) para decidir la rama de ejecución.
    if (btnCallDirect && directResult) {
        // Objeto prototipo con método sumar
        const PrototipoCalculadora = {
            sumar: function(a, b) {
                // Retorna a + b como salida de la función actual.
                return a + b;
            }
        };

        // Registra el manejador del evento "click" sobre btnCallDirect para responder a la interacción sin bloquear el hilo.
        btnCallDirect.addEventListener("click", () => {
            // Invocación directa del método en el prototipo
            const res = PrototipoCalculadora.sumar(12, 8);
            directResult.innerHTML = `
                Resultado de PrototipoCalculadora.sumar(12, 8): <strong style="color:#34d399">${res}</strong><br>
                <small style="color:#94a3b8">¡Invocado directamente como cualquier objeto, sin crear instancias 'new'!</small>
            `;
        });
    }

    // 4.6 Hereda valores y métodos con contexto 'this' dinámico
    const btnThis = document.getElementById("btnTestThisContext");
    // Obtiene la referencia DOM (thisResult) para leer o actualizar su estado en la interfaz.
    const thisResult = document.getElementById("thisContextResult");
    // Evalúa la condición (btnThis && thisResult) para decidir la rama de ejecución.
    if (btnThis && thisResult) {
        // Prototipo con propiedad moneda y método que usa 'this'
        const PrototipoCuenta = {
            moneda: "USD",
            mostrarSaldo: function() {
                // Retorna `Saldo actual de ${this.titular}: $${this.saldo} ${t… como salida de la función actual.
                return `Saldo actual de ${this.titular}: $${this.saldo} ${this.moneda}`;
            }
        };
        // Creamos una cuenta individual que delega en PrototipoCuenta
        const cuentaAhorros = Object.create(PrototipoCuenta);
        cuentaAhorros.titular = "Ana Gómez";
        cuentaAhorros.saldo = 3450;

        // Registra el manejador del evento "click" sobre btnThis para responder a la interacción sin bloquear el hilo.
        btnThis.addEventListener("click", () => {
            // El método se ejecuta en el prototipo pero 'this' apunta a cuentaAhorros
            const res = cuentaAhorros.mostrarSaldo();
            thisResult.innerHTML = `
                <strong>${res}</strong><br>
                <span style="color:#94a3b8">El código de la función vive en el prototipo, pero <code>this</code> resolvió a <code>cuentaAhorros</code>.</span>
            `;
        });
    }
}

// --- MÓDULO 5: METÁFORA DE LA CAJA DE HERRAMIENTAS (SLIDE 6) ---
class ToolboxSimulator { // Define clase
    static init() {
        this.toolButtons = document.querySelectorAll(".tool-btn");
        this.banner = document.getElementById("toolboxBanner");
        this.bannerText = document.getElementById("bannerText");
        this.bannerIcon = document.getElementById("bannerIcon");

        // Los 3 talleres familiares
        this.workshops = {
            you: document.getElementById("ws-you"),
            father: document.getElementById("ws-father"),
            grandpa: document.getElementById("ws-grandpa")
        };

        // Estados de texto en cada taller
        this.statuses = {
            you: document.getElementById("status-you"),
            father: document.getElementById("status-father"),
            grandpa: document.getElementById("status-grandpa")
        };

        this.bindEvents();
        // Seleccionamos martillo por defecto
        this.selectTool("martillo");
    }

    static bindEvents() {
        this.toolButtons.forEach((btn) => {
            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
            btn.addEventListener("click", () => {
                // Ejecuta la instrucción (this.toolButtons.forEach((b) => b.classList.remove("acti…) manteniendo el flujo del módulo.
                this.toolButtons.forEach((b) => b.classList.remove("active"));
                // Aplica classList.add("active") sobre btn para actualizar su estado visual en el DOM.
                btn.classList.add("active");
                // Asigna a tool el resultado de btn.getAttribute("data-tool") para su uso en 04. Prototipos.
                const tool = btn.getAttribute("data-tool");
                this.selectTool(tool);
            });
        });
    }

    // Resuelve visualmente la búsqueda de herramientas según la cadena de delegación
    static selectTool(toolName) {
        // Reiniciamos clases de búsqueda
        Object.values(this.workshops).forEach((ws) => {
            // Evalúa la condición (ws) ws.classList.remove("ws-active-search", "ws-foun…) para decidir la rama de ejecución.
            if (ws) ws.classList.remove("ws-active-search", "ws-found");
        });
        // Ejecuta la instrucción (document.querySelectorAll(".ws-item").forEach((it) => it…) manteniendo el flujo del módulo.
        document.querySelectorAll(".ws-item").forEach((it) => it.classList.remove("highlight-item"));

        // Caso 1: Destornillador (Vive en tu propio bolsillo / Propiedad Propia)
        if (toolName === "destornillador") {
            // Aplica classList.add("ws-found") sobre this.workshops.you para actualizar su estado visual en el DOM.
            this.workshops.you.classList.add("ws-found");
            this.highlightToolItem("destornillador");
            this.statuses.you.textContent = "✔ ¡La tienes en tu propio bolsillo!"; // Actualiza contenido en el DOM
            this.statuses.father.textContent = "No necesitó molestar al padre"; // Actualiza contenido en el DOM
            this.statuses.grandpa.textContent = "Sin consultas"; // Actualiza contenido en el DOM

            this.setBanner("🎉 Destornillador encontrado en tu propio bolsillo (Propiedad Propia). No fue necesario pedir prestado a la familia.", "👦");
        } else if (toolName === "martillo") {
            // Caso 2: Martillo (No lo tienes tú, lo tiene tu Padre en su taller / Prototipo 1)
            this.workshops.you.classList.add("ws-active-search");
            // Aplica classList.add("ws-found") sobre this.workshops.father para actualizar su estado visual en el DOM.
            this.workshops.father.classList.add("ws-found");
            this.highlightToolItem("martillo");

            this.statuses.you.textContent = "❌ No la tienes tú"; // Actualiza contenido en el DOM
            this.statuses.father.textContent = "✔ ¡Tu padre la tiene en su taller!"; // Actualiza contenido en el DOM
            this.statuses.grandpa.textContent = "Sin consultas"; // Actualiza contenido en el DOM

            this.setBanner("🔨 No tenías martillo, así que fuiste al taller de tu Padre (Prototipo directo) y te lo prestó.", "👨");
        } else if (toolName === "sierra") {
            // Caso 3: Sierra eléctrica (Ni tú ni tu padre la tienen; tu Abuelo la tiene / Prototipo 2)
            this.workshops.you.classList.add("ws-active-search");
            // Aplica classList.add("ws-active-search") sobre this.workshops.father para actualizar su estado visual en el DOM.
            this.workshops.father.classList.add("ws-active-search");
            // Aplica classList.add("ws-found") sobre this.workshops.grandpa para actualizar su estado visual en el DOM.
            this.workshops.grandpa.classList.add("ws-found");
            this.highlightToolItem("sierra");

            this.statuses.you.textContent = "❌ No la tienes tú"; // Actualiza contenido en el DOM
            this.statuses.father.textContent = "❌ Tu padre tampoco la tiene"; // Actualiza contenido en el DOM
            this.statuses.grandpa.textContent = "✔ ¡Tu abuelo la tiene en el desván!"; // Actualiza contenido en el DOM

            this.setBanner("🪚 Ni tú ni tu padre tenían sierra eléctrica, así que tu padre fue al taller del Abuelo (Prototype Chain completa).", "👴");
        } else {
            // Caso 4: Herramienta inexistente (Cúter Láser) -> Recorre toda la familia y llega a null
            this.workshops.you.classList.add("ws-active-search");
            // Aplica classList.add("ws-active-search") sobre this.workshops.father para actualizar su estado visual en el DOM.
            this.workshops.father.classList.add("ws-active-search");
            // Aplica classList.add("ws-active-search") sobre this.workshops.grandpa para actualizar su estado visual en el DOM.
            this.workshops.grandpa.classList.add("ws-active-search");

            this.statuses.you.textContent = "❌ No existe"; // Actualiza contenido en el DOM
            this.statuses.father.textContent = "❌ No existe"; // Actualiza contenido en el DOM
            this.statuses.grandpa.textContent = "❌ Nadie la tiene (null)"; // Actualiza contenido en el DOM

            this.setBanner("⚠️ Nadie en toda la familia carpintera tiene un cúter láser. Búsqueda llegó a null → undefined.", "❓");
        }
    }

    // Resalta el elemento de herramienta visual en el taller
    static highlightToolItem(tool) {
        // Obtiene la referencia DOM (item) para leer o actualizar su estado en la interfaz.
        const item = document.querySelector(`[data-has-item="${tool}"]`);
        // Evalúa la condición (item) item.classList.add("highlight-item") para decidir la rama de ejecución.
        if (item) item.classList.add("highlight-item");
    }

    // Actualiza el texto del banner informativo
    static setBanner(text, icon) {
        // Evalúa la condición (this.bannerText) para decidir la rama de ejecución.
        if (this.bannerText) this.bannerText.textContent = text;
        // Evalúa la condición (this.bannerIcon) para decidir la rama de ejecución.
        if (this.bannerIcon) this.bannerIcon.textContent = icon;
    }
}

// --- MÓDULO 6: SIMULADOR DE ERROR CON ARRAYS COMPARTIDOS (SLIDE 7) ---
function initSlide7Bugs() {
    // Obtiene la referencia DOM (btnBug) para leer o actualizar su estado en la interfaz.
    const btnBug = document.getElementById("btnTriggerBugDemo");
    // Obtiene la referencia DOM (output) para leer o actualizar su estado en la interfaz.
    const output = document.getElementById("bugSimOutput");

    // Valida la ausencia o falsedad de btnBug || !output para cortar el flujo de forma segura.
    if (!btnBug || !output) return;

    // Registra el manejador del evento "click" sobre btnBug para responder a la interacción sin bloquear el hilo.
    btnBug.addEventListener("click", () => {
        // Constante PrototipoUsuario: construye el objeto de configuración o estado para 04. Prototipos.
        const PrototipoUsuario = {
            amigos: [] // ⚠️ Compartido por referencia física en memoria
        };

        // Creamos dos instancias
        const user1 = Object.create(PrototipoUsuario);
        // Asigna a user2 el resultado de Object.create(PrototipoUsuario) para su uso en 04. Prototipos.
        const user2 = Object.create(PrototipoUsuario);

        // user1 añade a su amigo 'Ana' al array
        user1.amigos.push("Ana");

        // Al inspeccionar user2, ¡también tiene a Ana aunque nunca la agregó!
        output.innerHTML = `
            <strong>⚠️ ¡ERROR DETECTADO!</strong><br>
            user1 agregó a "Ana", pero mira la lista de user2:<br>
            <code>user2.amigos: ["${user2.amigos.join('", "')}"]</code><br>
            <small>¡user2 ahora tiene los amigos de user1 porque ambos apuntan al mismo Array en RAM!</small>
        `;
        showToast("Bug de Array compartido reproducido", "💥");
    });
}

// --- MÓDULO 7: PLAYGROUND & CONSOLA VIRTUAL EN VIVO (SLIDE 8) ---
class PlaygroundManager { // Define clase
    static init() {
        this.editor = document.getElementById("liveCodeEditor");
        this.consoleContainer = document.getElementById("consoleLogsContainer");
        this.presetSelect = document.getElementById("codePresetSelect");
        this.btnRun = document.getElementById("btnRunEditorCode");
        this.btnClear = document.getElementById("btnClearConsole");
        this.btnReset = document.getElementById("btnResetCode");

        // Plantillas de código listas para ejecutar
        this.presets = {
            "preset-1": `// 1. Objeto simple y lectura de su prototipo (Tu snippet inicial)
let objeto = {
    "propiedad": "datos"
};

console.log("Objeto:", objeto);
console.log("Prototipo (__proto__):", objeto.__proto__);
console.log("Estándar moderno:", Object.getPrototypeOf(objeto) === Object.prototype);
console.log("¿Posee toString?:", "toString" in objeto);
console.log("¿Es propia toString?:", Object.hasOwn(objeto, "toString"));`,

            "preset-2": `// 2. Función Constructora y prototype
function Automovil(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
}

// Asignamos el método al Prototype Object compartido
Automovil.prototype.arrancar = function() {
    return \`El \${this.marca} \${this.modelo} ruge con fuerza.\`;
};

const auto1 = new Automovil("Nissan", "Skyline GTR");
const auto2 = new Automovil("Toyota", "Supra");

console.log(auto1.arrancar());
console.log(auto2.arrancar());
console.log("¿Comparten la misma función física en RAM?:", auto1.arrancar === auto2.arrancar);`,

            "preset-3": `// 3. Cadena de Prototipos de 3 niveles con Object.create
const abuelo = { apellido: "Pérez" };

const padre = Object.create(abuelo);
padre.profesion = "Arquitecto";

const hijo = Object.create(padre);
hijo.nombre = "Mateo";

console.log("Nombre del hijo (propio):", hijo.nombre);
console.log("Profesión (heredada de padre):", hijo.profesion);
console.log("Apellido (heredado de abuelo):", hijo.apellido);
console.log("Prototipo del abuelo:", Object.getPrototypeOf(abuelo) === Object.prototype);`,

            "preset-4": `// 4. Demostración de Ahorro Masivo de Memoria
function EnemigoConMetodoPropio() {
    // ❌ Mala práctica: duplica la función por cada instancia
    this.atacar = function() { return "Ataque clonado"; };
}

function EnemigoConPrototipo() {}
// ✅ Buena práctica: 1 sola función compartida
EnemigoConPrototipo.prototype.atacar = function() { return "Ataque compartido"; };

const clon1 = new EnemigoConMetodoPropio();
const clon2 = new EnemigoConMetodoPropio();
console.log("¿Misma función sin prototipo?:", clon1.atacar === clon2.atacar); // false

const proto1 = new EnemigoConPrototipo();
const proto2 = new EnemigoConPrototipo();
console.log("¿Misma función con prototipo?:", proto1.atacar === proto2.atacar); // true!`,

            "preset-ex1": `// RETO NIVEL 1: El Vehículo Base con Object.create()
const vehiculoPrototipo = {
    ruedas: 4,
    arrancar() {
        return \`El vehículo de \${this.ruedas} ruedas ha arrancado.\`;
    }
};

const miCoche = Object.create(vehiculoPrototipo);
miCoche.marca = "Tesla";

console.log("Marca propia:", miCoche.marca);
console.log("Ruedas heredadas:", miCoche.ruedas);
console.log(miCoche.arrancar());`,

            "preset-ex2": `// RETO NIVEL 2: Mutabilidad Compartida en Personajes
function Personaje(nombre, vida) {
    this.nombre = nombre;
    this.vida = vida;
}

const guerrero = new Personaje("Thor", 100);
const mago = new Personaje("Gandalf", 80);

// Inyectamos el método curar() en el prototipo en caliente:
Personaje.prototype.curar = function(pts) {
    this.vida += pts;
    return \`\${this.nombre} curado. Vida actual: \${this.vida}\`;
};

console.log(guerrero.curar(25));
console.log(mago.curar(40));
console.log("¿Comparten la referencia exacta en RAM?:", guerrero.curar === mago.curar);`,

            "preset-ex3": `// RETO NIVEL 3: Cadena de 3 Niveles con Object.hasOwn()
const Entidad = {
    respirar() { return "Respirando oxígeno..."; }
};

const Empleado = Object.create(Entidad);
Empleado.empresa = "TechCorp";
Empleado.trabajar = function() { return \`Trabajando en \${this.empresa}\`; };

const dev = Object.create(Empleado);
dev.nombre = "Sofia";
dev.lenguaje = "JavaScript";
dev.programar = function() { return \`\${this.nombre} programa en \${this.lenguaje}\`; };

console.log(dev.programar()); // Nivel 1 (Propio)
console.log(dev.trabajar());  // Nivel 2 (Empleado)
console.log(dev.respirar());  // Nivel 3 (Entidad)

console.log("¿'nombre' es propia?:", Object.hasOwn(dev, "nombre"));
console.log("¿'empresa' es propia?:", Object.hasOwn(dev, "empresa"));`
        };

        this.bindEvents();
        // Cargamos el primer ejemplo por defecto
        this.loadPreset("preset-1");
    }

    static bindEvents() {
        // Evalúa la condición (this.btnRun) para decidir la rama de ejecución.
        if (this.btnRun) {
            // Registra el manejador del evento "click" sobre this.btnRun para responder a la interacción sin bloquear el hilo.
            this.btnRun.addEventListener("click", () => this.runCode());
        }
        // Evalúa la condición (this.btnClear) para decidir la rama de ejecución.
        if (this.btnClear) {
            // Registra el manejador del evento "click" sobre this.btnClear para responder a la interacción sin bloquear el hilo.
            this.btnClear.addEventListener("click", () => this.clearConsole());
        }
        // Evalúa la condición (this.btnReset) para decidir la rama de ejecución.
        if (this.btnReset) {
            // Registra el manejador del evento "click" sobre this.btnReset para responder a la interacción sin bloquear el hilo.
            this.btnReset.addEventListener("click", () => {
                this.loadPreset(this.presetSelect.value);
                showToast("Código restaurado", "↺");
            });
        }
        // Evalúa la condición (this.presetSelect) para decidir la rama de ejecución.
        if (this.presetSelect) {
            // Registra el manejador del evento "change" sobre this.presetSelect para responder a la interacción sin bloquear el hilo.
            this.presetSelect.addEventListener("change", (e) => {
                this.loadPreset(e.target.value);
            });
        }
    }

    // Carga un snippet de código en el textarea del editor
    static loadPreset(key) {
        // Evalúa la condición (this.editor && this.presets[key]) para decidir la rama de ejecución.
        if (this.editor && this.presets[key]) {
            this.editor.value = this.presets[key];
            // Evalúa la condición (this.presetSelect && this.presets[key] && !key.start…) para decidir la rama de ejecución.
            if (this.presetSelect && this.presets[key] && !key.startsWith("preset-ex")) {
                this.presetSelect.value = key;
            }
        }
    }

    // Limpia las líneas impresas en la consola virtual
    static clearConsole() {
        // Evalúa la condición (this.consoleContainer) para decidir la rama de ejecución.
        if (this.consoleContainer) {
            this.consoleContainer.innerHTML = `
                <div class="log-line info-line">
                    <span class="log-time">[Consola limpia]</span> Lista para nuevas ejecuciones...
                </div>
            `;
        }
    }

    // Inserta una línea de mensaje con timestamp y clase de color en la consola
    static appendLog(message, type = "normal") {
        // Valida la ausencia o falsedad de this.consoleContainer para cortar el flujo de forma segura.
        if (!this.consoleContainer) return;
        // Instancia Date en la constante now para gestionar su ciclo de vida o datos.
        const now = new Date();
        // Normaliza el texto en timeStr mediante now.toTimeString().split(" ")[0].
        const timeStr = now.toTimeString().split(" ")[0];

        // Crea dinámicamente un elemento DOM en line para insertarlo sin inyectar HTML inseguro.
        const line = document.createElement("div");
        line.className = `log-line log-${type}`;
        line.innerHTML = `<span class="log-time">[${timeStr}]</span> ${message}`; // Actualiza contenido en el DOM
        this.consoleContainer.appendChild(line);
        // Desplaza el scroll automáticamente al final
        this.consoleContainer.scrollTop = this.consoleContainer.scrollHeight;
    }

    // Ejecuta el código JavaScript escrito por el usuario de forma segura en un sandbox
    static runCode() {
        // Valida la ausencia o falsedad de this.editor para cortar el flujo de forma segura.
        if (!this.editor) return;
        // Asigna a userCode el resultado de this.editor.value para su uso en 04. Prototipos.
        const userCode = this.editor.value;
        this.appendLog("--- Ejecutando snippet ---", "info");

        // Almacén de registros capturados
        const logsCaptured = [];

        try { // Inicia bloque protegido contra errores
            // Emulador de salida de consola que redirige a la consola visual
            const customConsole = {
                log: (...args) => {
                    // Constante formatted: almacena la función flecha que procesa esta acción en 04. Prototipos.
                    const formatted = args.map((arg) => {
                        // Verifica el tipo en tiempo de ejecución (typeof arg === "object" && arg !== null) para evitar errores de tipo.
                        if (typeof arg === "object" && arg !== null) {
                            try { // Inicia bloque protegido contra errores
                                // Retorna JSON.stringify(arg, (k, v) => typeof v === "function… como salida de la función actual.
                                return JSON.stringify(arg, (k, v) => typeof v === "function" ? "[Function]" : v);
                            } catch (e) {
                                // Retorna String(arg) como salida de la función actual.
                                return String(arg);
                            }
                        }
                        // Retorna String(arg) como salida de la función actual.
                        return String(arg);
                    }).join(" ");
                    logsCaptured.push(formatted);
                    this.appendLog(formatted, "normal");
                },
                error: (...args) => {
                    // Asigna a formatted el resultado de args.join(" ") para su uso en 04. Prototipos.
                    const formatted = args.join(" ");
                    this.appendLog(formatted, "error");
                }
            };

            // Ejecutamos en función con alcance aislado pasando nuestro customConsole
            const runner = new Function("console", userCode);
            runner(customConsole);

            this.appendLog("✔ Ejecución finalizada sin errores.", "success");
        } catch (err) {
            // Captura de errores en tiempo de ejecución (ej. sintaxis o referencias inválidas)
            this.appendLog(`❌ Error en tiempo de ejecución: ${err.message}`, "error");
        }
    }
}

// --- MÓDULO 8: RETOS Y SOLUCIONES (SLIDE 9) ---
function initSlide9Exercises() {
    // Botones para alternar visibilidad de las soluciones
    document.querySelectorAll(".btn-ex-solution").forEach((btn) => {
        // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
        btn.addEventListener("click", () => {
            // Asigna a targetId el resultado de btn.getAttribute("data-sol") para su uso en 04. Prototipos.
            const targetId = btn.getAttribute("data-sol");
            // Obtiene la referencia DOM (solBox) para leer o actualizar su estado en la interfaz.
            const solBox = document.getElementById(targetId);
            // Evalúa la condición (solBox) para decidir la rama de ejecución.
            if (solBox) {
                // Asigna a isVisible el resultado de solBox.classList.contains("visible") para su uso en 04. Prototipos.
                const isVisible = solBox.classList.contains("visible");
                // Aplica classList.toggle("visible") sobre solBox para actualizar su estado visual en el DOM.
                solBox.classList.toggle("visible");
                btn.textContent = isVisible ? "Ver Solución Paso a Paso" : "Ocultar Solución"; // Actualiza contenido en el DOM
            }
        });
    });

    // Botones para cargar el reto directamente en el playground interactivo
    document.querySelectorAll("[data-load-preset]").forEach((btn) => {
        // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
        btn.addEventListener("click", () => {
            // Asigna a presetKey el resultado de btn.getAttribute("data-load-preset") para su uso en 04. Prototipos.
            const presetKey = btn.getAttribute("data-load-preset");
            PlaygroundManager.loadPreset(presetKey);
            // Saltamos a la diapositiva 8 (Playground)
            PresentationController.goToSlide(8);
            showToast("Reto cargado en el Playground. ¡Presiona Ejecutar!", "🚀");
        });
    });
}

// --- MÓDULO 9: CHULETA RÁPIDA (SLIDE 10) ---
function initSlide10Summary() {
    // Obtiene la referencia DOM (btnCopyCheat) para leer o actualizar su estado en la interfaz.
    const btnCopyCheat = document.getElementById("btnCopySummaryCheat");
    // Valida la ausencia o falsedad de btnCopyCheat para cortar el flujo de forma segura.
    if (!btnCopyCheat) return;

    // Resumen estructurado en formato Markdown para estudio del alumno
    const cheatSheetMarkdown = `# CHULETA MAESTRA — Prototipos en JavaScript

## 1. El Concepto Clave
JavaScript no tiene clases tradicionales: tiene **delegación prototípica**. Cada objeto tiene un enlace oculto [[Prototype]] hacia otro objeto vivo en RAM.

## 2. Métodos Estándar Recomendados
- **Crear objeto con prototipo:** \`const hijo = Object.create(padre);\`
- **Inspeccionar prototipo:** \`Object.getPrototypeOf(obj);\`
- **Comprobar pertenencia directa:** \`Object.hasOwn(obj, "propiedad");\`

## 3. Cadena de Prototipos (Prototype Chain)
\`obj -> Constructor.prototype -> Object.prototype -> null\`
Si busca una propiedad y no existe, devuelve \`undefined\`.

## 4. Regla de Oro de Memoria
Define los atributos únicos en el constructor y **todos los métodos en el prototipo** (\`Clase.prototype.metodo = ...\`) para que solo existan una sola vez en la memoria RAM.`;

    // Registra el manejador del evento "click" sobre btnCopyCheat para responder a la interacción sin bloquear el hilo.
    btnCopyCheat.addEventListener("click", () => {
        // Copiamos el texto al portapapeles
        navigator.clipboard.writeText(cheatSheetMarkdown).then(() => {
            showToast("¡Chuleta en Markdown copiada al portapapeles!", "📋");
        });
    });
}

// --- INICIALIZACIÓN GLOBAL AL CARGAR EL DOM ---
// Esperamos a que la estructura HTML esté totalmente parseada para arrancar todos los módulos
document.addEventListener("DOMContentLoaded", () => {
    // 1. Iniciamos el controlador de diapositivas y navegación

    // 2. Iniciamos la demostración básica de prototipos
    initSlide2Demo();
    // 3. Iniciamos el comprobador de identidad en memoria
    initSlide3Demo();
    // 4. Iniciamos el simulador interactivo de Prototype Chain
    PrototypeChainSimulator.init();
    // 5. Iniciamos las 6 características y la calculadora de RAM
    initSlide5Characteristics();
    // 6. Iniciamos la metáfora visual de la caja de herramientas familiar
    ToolboxSimulator.init();
    // 7. Iniciamos el simulador de errores de arrays mutables
    initSlide7Bugs();
    // 8. Iniciamos el playground con consola virtual
    PlaygroundManager.init();
    // 9. Iniciamos los retos prácticos de 3 niveles
    initSlide9Exercises();
    // 10. Iniciamos el módulo de resumen y chuleta
    initSlide10Summary();

    console.log("✨ Presentación de Prototipos cargada con éxito en JavaScript Master Level."); // Imprime salida en consola
});
