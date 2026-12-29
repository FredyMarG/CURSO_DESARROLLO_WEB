/**
 * ==============================================================================
 * 🎨 EJERCICIO PRÁCTICO: TEXTURIZADOR INTERACTIVO CON LA API DE DRAG & DROP
 * ==============================================================================
 * Archivo: main.js
 * Propósito: Aplicar cualquiera de las ocho texturas locales (1–8) de index.html
 *            mediante Drag & Drop, clic o teclado. Solo un arrastre real usa
 *            dataTransfer; el estado diferencia los tres caminos.
 * Documentación pedagógica detallada línea por línea.
 * ==============================================================================
 */

// ==============================================================================
// 1. DIRECTIVA DE MODO ESTRICTO Y SELECCIÓN DE ELEMENTOS DEL DOM
// ==============================================================================

// El modo estricto detecta, entre otros casos, asignaciones a variables no declaradas; no garantiza por sí solo seguridad.
"use strict";

// Seleccionamos la zona receptora ('.zona') donde se soltarán y aplicarán las texturas
const zona = document.querySelector(".zona");

// Seleccionamos el contenedor padre ('.texturas') que agrupa todas las miniaturas arrastrables
const hijos = document.querySelector(".texturas");

// Seleccionamos los elementos auxiliares de la interfaz (píldora de estado y botón de reinicio)
const estadoTransfer = document.getElementById("estadoTransfer");
// Referencia el nodo "btnResetZona" en btnResetZona para leer entradas o reflejar cambios en pantalla.
const btnResetZona = document.getElementById("btnResetZona");
let arrastrePendiente = false; // Distingue dragend sin drop de un arrastre que ya terminó en la zona.

// Quita el borde de arrastre y restaura la instrucción acorde con el fondo que permanece.
const restaurarZona = () => {
    zona.classList.remove("zona-activa"); // Elimina la señal temporal de que se puede soltar.
    zona.setAttribute("data-mensaje", zona.classList.contains("zona-aplicada")
        ? "Arrastra otra miniatura para cambiar la textura" : "Arrastra y suelta una textura aquí");
};


// ==============================================================================
// 2. FUNCIÓN PARA CARGAR EL DATO EN dataTransfer (cambiarTextura)
// ==============================================================================

// Declaramos 'cambiarTextura' antes del bucle 'for' por buena práctica de orden de declaración.
// Recibe el índice local n (1–8) y el evento dragstart que contiene DataTransfer.
const cambiarTextura = (n, e) => {
    // Almacenamos el índice 'n' bajo la clave "textura" dentro del contenedor temporal e.dataTransfer
    e.dataTransfer.setData("textura", String(n)); // DataTransfer transporta cadenas, incluso si el identificador es numérico.
    arrastrePendiente = true; // Aún no hay confirmación de que el dato llegue a la zona.

    // Añadimos la clase visual '.arrastrando' a la miniatura que el usuario acaba de sujetar
    e.currentTarget.classList.add("arrastrando");

    // Actualizamos la píldora superior para mostrar en vivo qué valor viaja dentro de dataTransfer
    if (estadoTransfer) {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        estadoTransfer.textContent = `dragstart ➔ e.dataTransfer.setData("textura", "${n}")`;
        estadoTransfer.classList.remove("academy-feedback-success", "academy-feedback-error"); // Todavía no se ha aplicado una textura.
    }

    // Registramos en consola el inicio del transporte de la textura
    console.log(`[dragstart] Transportando textura #${n} en e.dataTransfer`);
};


// ==============================================================================
// 3. REGISTRO DINÁMICO DE EVENTOS DEL OBJETO EN CADA MINIATURA (.textura1..N)
// ==============================================================================

// Aplica una textura local; origen distingue un drop de una selección directa sin dataTransfer.
const aplicarTextura = (n, origen) => {
    const indice = Number(n); // Convierte el identificador de texto recibido por drop.
    // Acepta solo los identificadores canónicos que emite la galería; no URL, espacios ni notación exponencial.
    if (!Number.isInteger(indice) || indice < 1 || indice > hijos.children.length || String(indice) !== String(n)) return false;
    n = indice; // Desde aquí la selección y la ruta se calculan con el entero validado.
    const ext = Number(n) <= 3 ? "jpg" : "svg"; // Texturas 1–3 en JPG y 4–8 en SVG
    const ruta = `img/textura${n}.${ext}`; // Ruta relativa de la textura

    // Usamos style.backgroundImage para preservar background-size: cover y background-repeat
    zona.style.backgroundImage = `url("${ruta}")`;
    // Finaliza el resaltado temporal del arrastre, ya que el fondo está aplicado.
    zona.classList.remove("zona-activa");
    // Conserva el estado visual de selección hasta que se cambie o reinicie.
    zona.classList.add("zona-aplicada");
    zona.setAttribute("data-mensaje", `✅ Textura ${n} aplicada (${ruta})`);

    // Resalta la miniatura activa en la galería superior
    Array.from(hijos.children).forEach((el, idx) => {
        // idx empieza en 0; la numeración visible de la textura empieza en 1.
        el.classList.toggle("textura-activa", idx + 1 === Number(n));
        el.setAttribute("aria-pressed", String(idx + 1 === Number(n))); // Expone la textura seleccionada.
    });

    // Bifurca la lógica cuando se cumple (estadoTransfer).
    if (estadoTransfer) {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        estadoTransfer.textContent = origen === "drop"
            ? `drop ➔ e.dataTransfer.getData("textura") === "${n}" ✅`
            : `Textura ${n} aplicada por ${origen}; sin dataTransfer ✅`;
        estadoTransfer.classList.remove("academy-feedback-error"); // Retira el diagnóstico de un intento previo.
        estadoTransfer.classList.add("academy-feedback-success"); // Confirma la aplicación de la textura.
    }
    console.log(`[textura] Textura #${n} aplicada por ${origen}: url("${ruta}")`);
    return true; // Permite al evento drop distinguir dato válido y rechazado.
};

// Recorremos dinámicamente todos los hijos de '.texturas' desde 1 hasta 'hijos.children.length':
for (let i = 1; i <= hijos.children.length; i++) {
    // Seleccionamos cada miniatura específica usando plantillas literales (`.textura1`, `.textura2`, etc.)
    const miniatura = document.querySelector(`.textura${i}`);

    // Garantizamos por código que el atributo HTML 'draggable="true"' esté activo en el div
    miniatura.draggable = true;
    miniatura.tabIndex = 0; // Permite alcanzar la textura mediante Tab.
    miniatura.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault(); // Evita el desplazamiento con Espacio al activar el control.
            aplicarTextura(i, "teclado"); // Usa la misma validación, sin inventar un DataTransfer.
        }
    });

    // 1. Evento 'dragstart': Se dispara en el instante en que el usuario comienza a arrastrar la miniatura
    miniatura.addEventListener("dragstart", (e) => cambiarTextura(i, e));

    // 2. Evento 'click': Respaldo táctil/directo para aplicar la textura con un solo clic
    miniatura.addEventListener("click", () => aplicarTextura(i, "clic"));

    // 3. Evento 'dragend': Se dispara cuando termina el arrastre (se haya soltado dentro o fuera de la zona)
    miniatura.addEventListener("dragend", (e) => {
        // Quitamos la clase '.arrastrando' para devolverle el 100% de opacidad a la miniatura
        e.currentTarget.classList.remove("arrastrando");
        // Si el drop no terminó en la zona, no dejamos borde ni diagnóstico de transporte pendiente.
        if (arrastrePendiente) {
            restaurarZona();
            arrastrePendiente = false; // El dragend ya consumió la cancelación.
            if (estadoTransfer) {
                estadoTransfer.textContent = "Arrastre cancelado; el fondo no cambió.";
                estadoTransfer.classList.remove("academy-feedback-success", "academy-feedback-error");
            }
        }
    });
}


// ==============================================================================
// 4. EVENTOS DE LA ZONA RECEPTORA (dragenter, dragover, dragleave Y drop)
// ==============================================================================

// 1. Evento 'dragenter': Se activa cuando el cursor entra por primera vez en los límites de '.zona'
zona.addEventListener("dragenter", (e) => {
    e.preventDefault();
    // Iluminamos el borde del lienzo añadiendo la clase '.zona-activa'
    zona.classList.add("zona-activa");
    zona.setAttribute("data-mensaje", "¡Suelta aquí para aplicar la textura!");
});

// 2. Evento 'dragover': Se ejecuta continuamente mientras el cursor flota encima de '.zona'
zona.addEventListener("dragover", (e) => {
    // ✅ OBLIGATORIO: Por defecto el navegador prohíbe soltar elementos en un <div>;
    // invocar e.preventDefault() desbloquea la zona para permitir que se dispare el evento 'drop'.
    e.preventDefault();
});

// 3. Evento 'dragleave': Se activa si el cursor sale de '.zona' sin haber soltado la textura
zona.addEventListener("dragleave", () => {
    restaurarZona(); // Salir de la zona no cambia el patrón elegido.
});

// 4. Evento 'drop': Se dispara cuando el usuario suelta el clic del ratón dentro de '.zona'
zona.addEventListener("drop", (e) => {
    // Prevenimos el comportamiento por defecto del navegador (evita abrir imágenes/archivos como URL)
    e.preventDefault();

    // Extraemos el número de textura que fue guardado durante 'dragstart' bajo la clave "textura"
    const n = e.dataTransfer.getData("textura");
    arrastrePendiente = false; // El gesto terminó aquí, sea válido o no.
    // Solo una transferencia válida cambia el fondo; un dato externo no deja un estado visual activo.
    if (!aplicarTextura(n, "drop")) {
        restaurarZona();
        if (estadoTransfer) {
            estadoTransfer.textContent = "Textura no válida; el fondo no cambió.";
            estadoTransfer.classList.remove("academy-feedback-success");
            estadoTransfer.classList.add("academy-feedback-error");
        }
    }
});


// ==============================================================================
// 5. BOTÓN PARA REINICIAR EL LIENZO EN CUALQUIER MOMENTO
// ==============================================================================

// Bifurca la lógica cuando se cumple (btnResetZona).
if (btnResetZona) {
    // Escucha el evento "click" en btnResetZona para actualizar el estado y la vista ante la interacción.
    btnResetZona.addEventListener("click", () => {
        // Limpiamos la imagen de fondo en línea y las clases de estado
        zona.style.backgroundImage = "none";
        arrastrePendiente = false; // Reiniciar también cierra cualquier estado transitorio.
        // Quita señales de arrastre y de aplicación; la zona vuelve al estado inicial.
        zona.classList.remove("zona-activa", "zona-aplicada");
        zona.setAttribute("data-mensaje", "Arrastra y suelta una textura aquí");

        // Quitamos el indicador de textura activa de las miniaturas superiores
        Array.from(hijos.children).forEach((el) => { // Restablece cada opción.
            el.classList.remove("textura-activa");
            el.setAttribute("aria-pressed", "false"); // Sincroniza la selección accesible.
        });

        // Restauramos la píldora informativa superior
        if (estadoTransfer) {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            estadoTransfer.textContent = `e.dataTransfer.getData("textura") ➔ esperando arrastre...`;
            estadoTransfer.classList.remove("academy-feedback-success", "academy-feedback-error"); // Retira el diagnóstico anterior.
        }

        console.log("[reset] Lienzo .zona restaurado a su estado inicial.");
    });
}
