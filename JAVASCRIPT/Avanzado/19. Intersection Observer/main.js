/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: INTERSECTION OBSERVER API
 * ARCHIVO: main.js
 * Guía y modelo de consola para Node.js; el observador nativo se practica en app.js.
 * Documentación pedagógica LÍNEA POR LÍNEA al 100%
 * ============================================================================
 */

// Activamos el modo estricto de ECMAScript para asegurar código limpio y evitar errores silenciosos
"use strict";

/* ==========================================================================
   0. MODELO DIDÁCTICO CON MUESTRAS EXPLÍCITAS (NO ES UN POLYFILL)
   ========================================================================== */
// Este modelo recibe proporciones inventadas; no calcula geometría ni usa un navegador.
// Las entregas son síncronas y separadas por target para facilitar la predicción.
class IntersectionObserverSimulado {
    constructor(callback, options = {}) {
        if (typeof callback !== "function") throw new TypeError("Se requiere callback");
        this.callback = callback; // Recibe entradas calculadas por el modelo y esta instancia.
        this.root = options.root ?? null; // Se conserva la opción; no se calcula su geometría.
        this.rootMargin = options.rootMargin ?? "0px"; // Dato descriptivo, no interpreta CSS.
        const valores = Array.isArray(options.threshold) ? options.threshold : [options.threshold ?? 0];
        if (valores.some(v => typeof v !== "number" || !Number.isFinite(v) || v < 0 || v > 1)) throw new RangeError("Umbral fuera de [0,1]");
        this.thresholds = (valores.length ? [...valores] : [0]).sort((a, b) => a - b); // Hitos ordenados.
        this._observados = new Map(); // Guarda el último intervalo y booleano de cada objetivo.
    }
    _notificar(target, isIntersecting, intersectionRatio) {
        // El primer umbral estrictamente mayor ubica la proporción en un intervalo.
        const mayor = this.thresholds.findIndex(t => t > intersectionRatio);
        const index = mayor === -1 ? this.thresholds.length : mayor;
        const anterior = this._observados.get(target);
        // Una primera muestra, cambio de intervalo o cambio de intersección genera una entrada.
        if (anterior && anterior.index === index && anterior.isIntersecting === isIntersecting) return;
        this._observados.set(target, { index, isIntersecting });
        this.callback([{ target, isIntersecting, intersectionRatio, time: Date.now() }], this);
    }
    observe(target) {
        if (this._observados.has(target)) return; // Observar dos veces no duplica la suscripción.
        this._notificar(target, Boolean(target._simVisible), target._simVisible ? 1 : 0);
    }
    unobserve(target) {
        this._observados.delete(target); // Deja de conservar métricas de ese objetivo.
    }
    disconnect() {
        this._observados.clear(); // Retira todos los objetivos de este modelo.
    }
    _simularCruce(target, estaVisible, ratio = 1) {
        if (!this._observados.has(target)) return; // No entrega después de unobserve/disconnect.
        if (typeof ratio !== "number" || !Number.isFinite(ratio) || ratio < 0 || ratio > 1) throw new RangeError("Proporción fuera de [0,1]");
        target._simVisible = Boolean(estaVisible);
        this._notificar(target, Boolean(estaVisible), estaVisible ? ratio : 0);
    }
}

// Los ejemplos de consola se ejecutan deliberadamente en Node; no abren observadores ni imágenes al visitar la lección.
function ejecutarModelo() {
const IOClass = IntersectionObserverSimulado;

/* ==========================================================================
   UTILIDAD DE IMPRESIÓN PEDAGÓGICA EN CONSOLA
   ========================================================================== */
// Función auxiliar para imprimir títulos de bloque bien formateados en consola
function imprimirTitulo(numero, titulo) {
    // Imprimimos una línea divisoria superior
    console.log("\n" + "=".repeat(78));
    // Imprimimos el número y título del bloque
    console.log(`📌 BLOQUE ${numero}: ${titulo}`);
    // Imprimimos la línea divisoria inferior
    console.log("=".repeat(78));
}

/* ==========================================================================
   BLOQUE 1: ¿QUÉ ES Y PARA QUÉ SIRVE INTERSECTION OBSERVER?
   ========================================================================== */
// Imprimimos la cabecera del primer bloque temático
imprimirTitulo(1, "¿QUÉ ES Y CUÁNDO COMPLEMENTA AL EVENTO 'scroll'?");

// Explicamos en consola la diferencia arquitectónica respecto al enfoque tradicional
console.log("⚠️ Enfoque Antiguo (window.addEventListener('scroll')):");
console.log("   - Se dispara decenas de veces por segundo al mover la rueda del ratón.");
console.log("   - Medir geometría repetidamente tras escrituras de DOM puede forzar recálculos de layout.");
console.log("   - El trabajo excesivo en el controlador puede causar saltos visuales (jank).");
console.log("\n✅ Enfoque Moderno (IntersectionObserver API):");
console.log("   - El navegador programa notificaciones asíncronas; el callback JS corre en el hilo principal.");
console.log("   - Puede reducir mediciones manuales; también notifica estado inicial y cambios de intersección.");
console.log("   - Ideal para Lazy Loading, Scroll Infinito, Animaciones y Control de Video.");

/* ==========================================================================
   BLOQUE 2: EL CONSTRUCTOR Y EL MÉTODO .observe()
   ========================================================================== */
// Imprimimos la cabecera del segundo bloque
imprimirTitulo(2, "EL CONSTRUCTOR new IntersectionObserver() Y .observe()");

// Creamos un objetivo de datos para el modelo.
const elementoDemo = { id: "caja-objetivo", tagName: "DIV", _simVisible: false, classList: new Set() };

// Definimos una función callback sencilla que recibe las entradas y la instancia del observador
const callbackBasico = (entries, observer) => {
    // Recorremos el arreglo de entradas notificadas en este ciclo
    entries.forEach((entry) => {
        // Mostramos el identificador del elemento y su estado de intersección
        console.log(`👁️ Evaluando elemento '${entry.target.id}' -> isIntersecting: ${entry.isIntersecting}`);
    });
};

// Instanciamos el observador pasando el callback y un objeto de opciones vacío
const observadorBasico = new IOClass(callbackBasico, {});

// Indicamos al observador que comience a vigilar nuestro elemento objetivo
observadorBasico.observe(elementoDemo);

// Entregamos una muestra explícita de intersección.
{
    // Simulamos la entrada del elemento al viewport con 100% de visibilidad
    observadorBasico._simularCruce(elementoDemo, true, 1.0);
}

/* ==========================================================================
   BLOQUE 3: ANATOMÍA DE 'entries' Y LA PROPIEDAD 'isIntersecting'
   ========================================================================== */
// Imprimimos la cabecera del tercer bloque
imprimirTitulo(3, "ANATOMÍA DE 'IntersectionObserverEntry' Y 'isIntersecting'");

// Explicamos las propiedades más importantes de cada objeto entry recibido en el callback
console.log("🔍 Propiedades clave dentro de cada 'entry':");
console.log("   1. entry.isIntersecting (Boolean): true si intersecta la raíz, incluso en contacto de bordes; no significa superar el umbral.");
console.log("   2. entry.intersectionRatio (Number): proporción de área intersectada (0..1), no percepción visual real.");
console.log("   3. entry.target (Element): referencia al objetivo de la muestra.");
console.log("   4. observer (2do parámetro): referencia a la propia instancia para llamar a .unobserve().");

// Creamos un objetivo de datos para alternar su estado de intersección.
const targetTarjeta = { id: "tarjeta-animada", _simVisible: false, visible: false };

// Callback que reacciona tanto a la entrada como a la salida del área visible
const callbackVisibilidad = (entries) => {
    // Iteramos sobre cada entrada reportada
    entries.forEach((entry) => {
        // Comprobamos obligatoriamente la propiedad booleana isIntersecting
        if (entry.isIntersecting) {
            // Marcamos el elemento como visible
            entry.target.visible = true;
            // Informamos en consola la entrada
            console.log(`   ✨ [INTERSECTA] '${entry.target.id}' es visible (${Math.round(entry.intersectionRatio * 100)}%).`);
        } else {
            // Marcamos el elemento como oculto fuera del viewport
            entry.target.visible = false;
            // Informamos en consola la salida
            console.log(`   🌑 [NO INTERSECTA] '${entry.target.id}' dejó de ser visible.`);
        }
    });
};

// Creamos el observador con el callback de visibilidad
const observadorTarjeta = new IOClass(callbackVisibilidad);
// Iniciamos la vigilancia (esto dispara la evaluación inicial: false)
observadorTarjeta.observe(targetTarjeta);

// En Node.js simulamos entrada y luego salida de la tarjeta
{
    // El usuario baja el scroll y la tarjeta entra al 75%
    observadorTarjeta._simularCruce(targetTarjeta, true, 0.75);
    // El usuario sigue bajando y la tarjeta sale por arriba
    observadorTarjeta._simularCruce(targetTarjeta, false, 0.0);
}

/* ==========================================================================
   BLOQUE 4: CONFIGURACIÓN AVANZADA DE 'options' (root, rootMargin, threshold)
   ========================================================================== */
// Imprimimos la cabecera del cuarto bloque
imprimirTitulo(4, "CONFIGURACIÓN DE 'options': root, rootMargin y threshold");

// Definimos un objeto options completo siguiendo las especificaciones W3C
const opcionesAvanzadas = {
    // root: null indica que se usa la ventana completa del navegador (viewport) como marco
    root: null,
    // rootMargin: "0px 0px 200px 0px" expande la detección 200px hacia abajo para precargar antes de ver
    rootMargin: "0px 0px 200px 0px",
    // threshold: arreglo de hitos para disparar el callback al 0%, 25%, 50%, 75% y 100% de visibilidad
    threshold: [0, 0.25, 0.5, 0.75, 1.0]
};

// Mostramos la configuración en consola
console.log("⚙️ Objeto de configuración avanzado:", opcionesAvanzadas);
console.log("   • root: Elemento contenedor padre con scroll o null para todo el viewport.");
console.log("   • rootMargin: Margen estilo CSS; positivo (+) anticipa la carga, negativo (-) la retrasa.");
console.log("   • threshold define hitos 0, 0.5, 1; compara también isIntersecting e intersectionRatio.");

/* ==========================================================================
   BLOQUE 5: MÉTODOS DE CONTROL DEL CICLO DE VIDA (unobserve y disconnect)
   ========================================================================== */
// Imprimimos la cabecera del quinto bloque
imprimirTitulo(5, "MÉTODOS DE CONTROL: observe(), unobserve() y disconnect()");

// Creamos un objetivo de datos para demostrar unobserve().
const bannerUnico = { id: "banner-promocional", _simVisible: false };

// Creamos un observador de un solo disparo (One-shot Observer)
const observadorUnico = new IOClass((entries, observer) => {
    // Recorremos las entradas
    entries.forEach((entry) => {
        // Si el elemento aún no es visible, no hacemos nada
        if (!entry.isIntersecting) return;
        // Ejecutamos la lógica deseada una única vez
        console.log(`   🚀 [ACCIÓN ÚNICA] '${entry.target.id}' apareció en pantalla. Animación ejecutada.`);
        // Dejamos de observar este elemento inmediatamente para ahorrar memoria y CPU
        observer.unobserve(entry.target);
        // Confirmamos en consola la liberación del recurso
        console.log(`   🧹 [OBSERVACIÓN RETIRADA] observer.unobserve('${entry.target.id}') ejecutado.`);
    });
});

// Iniciamos la observación
observadorUnico.observe(bannerUnico);

// En Node.js simulamos dos cruces para demostrar que el segundo ya NO se dispara tras unobserve()
{
    // Primer cruce: dispara la acción y ejecuta unobserve()
    observadorUnico._simularCruce(bannerUnico, true, 1.0);
    // Segundo cruce: no produce salida porque el observador ya dejó de vigilarlo
    observadorUnico._simularCruce(bannerUnico, false, 0.0);
    // Finalmente desconectamos cualquier resto del observador
    observadorUnico.disconnect();
    // Confirmamos el cierre global
    console.log("   🔌 observer.disconnect() ejecutado: instancia completamente detenida.");
}

/* ==========================================================================
   BLOQUE 6: ANALOGÍAS DEL MUNDO REAL
   ========================================================================== */
// Imprimimos la cabecera del sexto bloque
imprimirTitulo(6, "ANALOGÍAS DEL MUNDO REAL: SENSOR DE PUERTA Y MARCO DE FOTO");

// Describimos las dos analogías pedagógicas de la guía
console.log("🚪 1. El Sensor Infrarrojo de una Puerta Automática:");
console.log("   - El sensor es una analogía: el navegador puede notificar cambios sin escuchar cada scroll.");
console.log("   - El 'rootMargin' positivo es el alcance previo para abrir la puerta antes de chocar.");
console.log("\n🖼️ 2. El Marco de una Fotografía:");
console.log("   - 'root' es el marco físico; 'isIntersecting' es true cuando la foto asoma por el cristal.");
console.log("   - 'threshold: 1.0' es un hito de notificación; verifica ratio >= 1 si necesitas todo el marco.");

/* ==========================================================================
   BLOQUE 7: PROYECTO INTEGRADOR: LAZY LOADING DE IMÁGENES
   ========================================================================== */
// Imprimimos la cabecera del séptimo bloque
imprimirTitulo(7, "PROYECTO INTEGRADOR: LAZY LOADING DE IMÁGENES DE ALTA CALIDAD");

// Función auxiliar para construir los datos de cada imagen del modelo.
const crearImagenLazy = (id, urlReal) => {
    // Objeto de datos: no crea una imagen ni solicita la URL.
    return { id, src: "placeholder.jpg", dataset: { src: urlReal }, _simVisible: false };
};

// Simulamos una galería de 3 imágenes cuyo atributo data-src guarda la URL pesada real
const galeriaSimulada = [
    crearImagenLazy("img-1", "https://cdn.ejemplo.com/paisaje-hd-1.jpg"),
    crearImagenLazy("img-2", "https://cdn.ejemplo.com/paisaje-hd-2.jpg"),
    crearImagenLazy("img-3", "https://cdn.ejemplo.com/paisaje-hd-3.jpg")
];

// 1. Configuramos el observador para ampliar 150px el marco inferior de observación (solo se conserva como dato en el modelo)
const opcionesLazy = {
    // Usamos el viewport del navegador como raíz
    root: null,
    // Margen inferior positivo de 150px para anticipar la descarga de red
    rootMargin: "0px 0px 150px 0px",
    // Hito de 0.1: valida también el ratio en el callback.
    threshold: 0.1
};

// 2. Definimos la función encargada de reemplazar el placeholder por la imagen real
const cargarImagenDiferida = (entries, observer) => {
    // Recorremos cada imagen que haya cambiado de estado
    entries.forEach((entry) => {
        // Regla de oro: ignoramos el evento si la imagen está saliendo o aún no entra
        if (!entry.isIntersecting || entry.intersectionRatio < 0.1) return;

        // En el modelo solo cambia src; no se descarga ningún recurso.
        const img = entry.target;
        // Transferimos la URL real de alta resolución desde data-src hacia src
        img.src = img.dataset.src;
        // Notificamos en consola la descarga bajo demanda
        console.log(`   🖼️ [LAZY LOAD] '${img.id}' src asignado (modelo, sin descarga) -> ${img.src}`);
        // Detenemos la vigilancia de esta imagen ya que no necesita volver a cargarse
        observer.unobserve(img);
    });
};

// 3. Instanciamos un ÚNICO observador reutilizable para todas las imágenes (Buena práctica)
const observadorLazy = new IOClass(cargarImagenDiferida, opcionesLazy);

// 4. Registramos cada imagen en el observador mediante un bucle
galeriaSimulada.forEach((imagen) => observadorLazy.observe(imagen));

// En Node.js simulamos que el usuario hace scroll progresivamente descubriendo las 2 primeras fotos
{
    // El usuario baja hasta la imagen 1
    observadorLazy._simularCruce(galeriaSimulada[0], true, 0.25);
    // El usuario baja hasta la imagen 2 (la imagen 3 sigue sin descargarse ahorrando datos)
    observadorLazy._simularCruce(galeriaSimulada[1], true, 0.5);
    // Verificamos el estado de la tercera imagen
    console.log(`   ⏳ '${galeriaSimulada[2].id}' sigue esperando fuera de pantalla (src: ${galeriaSimulada[2].src}).`);
}

/* ==========================================================================
   BLOQUE 8: RESUMEN TÉCNICO Y BUENAS PRÁCTICAS
   ========================================================================== */
// Imprimimos la cabecera del bloque final
imprimirTitulo(8, "RESUMEN TÉCNICO Y RECOMENDACIONES DE PRODUCCIÓN");

// Listamos los puntos esenciales del módulo
console.log("1. 🎯 Reutiliza una sola instancia de IntersectionObserver para observar múltiples tarjetas.");
console.log("2. 🛡️ Valida isIntersecting y la proporción si tu regla exige un mínimo; puede haber varias entradas.");
console.log("3. 🧹 Llama a 'observer.unobserve(entry.target)' en tareas de un solo disparo (Lazy Load).");
console.log("4. ⚠️ Un objetivo mayor que la raíz puede no alcanzar ratio 1, aunque reciba la notificación inicial.");
console.log("=".repeat(78));
console.log("Modelo ejecutado. Contrasta con geometría real en el panel del navegador; no acredita dominio.");
console.log("=".repeat(78));

// Los modelos no son requisitos de runtime ni scripts activos de la presentación.
}
if (typeof module !== "undefined" && module.exports) {
    module.exports = { IntersectionObserverSimulado, ejecutarModelo };
    if (require.main === module) ejecutarModelo();
}
