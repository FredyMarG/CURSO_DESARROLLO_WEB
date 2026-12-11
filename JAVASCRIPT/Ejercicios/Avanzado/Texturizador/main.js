/**
 * ==============================================================================
 * 🎨 EJERCICIO PRÁCTICO: TEXTURIZADOR INTERACTIVO CON LA API DE DRAG & DROP
 * ==============================================================================
 * Archivo: main.js
 * Propósito: Permitir arrastrar cualquiera de las miniaturas (.textura1, .textura2,
 *            .textura3), transferir su identificador numérico mediante el objeto
 *            nativo 'e.dataTransfer' y aplicar dinámicamente la textura sobre la
 *            zona receptora ('.zona').
 * Documentación pedagógica detallada línea por línea.
 * ==============================================================================
 */

// ==============================================================================
// 1. DIRECTIVA DE MODO ESTRICTO Y SELECCIÓN DE ELEMENTOS DEL DOM
// ==============================================================================

// Activamos el modo estricto para garantizar código seguro y prevenir variables no declaradas
"use strict";

// Seleccionamos la zona receptora ('.zona') donde se soltarán y aplicarán las texturas
const zona = document.querySelector(".zona");

// Seleccionamos el contenedor padre ('.texturas') que agrupa todas las miniaturas arrastrables
const hijos = document.querySelector(".texturas");

// Seleccionamos los elementos auxiliares de la interfaz (píldora de estado y botón de reinicio)
const estadoTransfer = document.getElementById("estadoTransfer");
// Referencia el nodo "btnResetZona" en btnResetZona para leer entradas o reflejar cambios en pantalla.
const btnResetZona = document.getElementById("btnResetZona");


// ==============================================================================
// 2. FUNCIÓN PARA CARGAR EL DATO EN dataTransfer (cambiarTextura)
// ==============================================================================

// Declaramos 'cambiarTextura' antes del bucle 'for' por buena práctica de orden de declaración.
// Esta función recibe el número de textura 'n' (1, 2 o 3) y el objeto del evento 'e':
const cambiarTextura = (n, e) => {
    // Almacenamos el índice 'n' bajo la clave "textura" dentro del contenedor temporal e.dataTransfer
    e.dataTransfer.setData("textura", n);

    // Añadimos la clase visual '.arrastrando' a la miniatura que el usuario acaba de sujetar
    e.currentTarget.classList.add("arrastrando");

    // Actualizamos la píldora superior para mostrar en vivo qué valor viaja dentro de dataTransfer
    if (estadoTransfer) {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        estadoTransfer.textContent = `dragstart ➔ e.dataTransfer.setData("textura", "${n}")`;
    }

    // Registramos en consola el inicio del transporte de la textura
    console.log(`[dragstart] Transportando textura #${n} en e.dataTransfer`);
};


// ==============================================================================
// 3. REGISTRO DINÁMICO DE EVENTOS DEL OBJETO EN CADA MINIATURA (.textura1..N)
// ==============================================================================

// Aplica una textura sobre .zona (usado tanto en drop como al hacer clic directo en móvil)
const aplicarTextura = (n) => {
    const indice = Number(n); // Solo acepta índices de texturas locales existentes.
    if (!Number.isInteger(indice) || indice < 1 || indice > hijos.children.length) return;
    n = indice;
    const ext = Number(n) <= 3 ? "jpg" : "svg"; // Texturas 1–3 en JPG y 4–8 en SVG
    const ruta = `img/textura${n}.${ext}`; // Ruta relativa de la textura

    // Usamos style.backgroundImage para preservar background-size: cover y background-repeat
    zona.style.backgroundImage = `url("${ruta}")`;
    // Ejecuta esta operación dentro del flujo interactivo (zona.classList.remove("zona-activa");).
    zona.classList.remove("zona-activa");
    // Ejecuta esta operación dentro del flujo interactivo (zona.classList.add("zona-aplicada");).
    zona.classList.add("zona-aplicada");
    zona.setAttribute("data-mensaje", `✅ Textura ${n} aplicada (${ruta})`);

    // Resalta la miniatura activa en la galería superior
    Array.from(hijos.children).forEach((el, idx) => {
        // Ejecuta esta operación dentro del flujo interactivo (el.classList.toggle("textura-activa", idx + ).
        el.classList.toggle("textura-activa", idx + 1 === Number(n));
        el.setAttribute("aria-pressed", String(idx + 1 === Number(n))); // Expone la textura seleccionada.
    });

    // Bifurca la lógica cuando se cumple (estadoTransfer).
    if (estadoTransfer) {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        estadoTransfer.textContent = `drop ➔ e.dataTransfer.getData("textura") === "${n}" ✅`;
        estadoTransfer.classList.add("academy-feedback-success"); // Confirma la aplicación de la textura.
    }
    console.log(`[textura] Textura #${n} aplicada con éxito: url("${ruta}")`);
};

// Recorremos dinámicamente todos los hijos de '.texturas' desde 1 hasta 'hijos.children.length':
for (let i = 1; i <= hijos.children.length; i++) {
    // Seleccionamos cada miniatura específica usando plantillas literales (`.textura1`, `.textura2`, etc.)
    const miniatura = document.querySelector(`.textura${i}`);

    // Garantizamos por código que el atributo HTML 'draggable="true"' esté activo en el div
    miniatura.draggable = true;
    miniatura.tabIndex = 0; // Permite alcanzar la textura mediante Tab.
    miniatura.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); aplicarTextura(i); }
    });

    // 1. Evento 'dragstart': Se dispara en el instante en que el usuario comienza a arrastrar la miniatura
    miniatura.addEventListener("dragstart", (e) => cambiarTextura(i, e));

    // 2. Evento 'click': Respaldo táctil/directo para aplicar la textura con un solo clic
    miniatura.addEventListener("click", () => aplicarTextura(i));

    // 3. Evento 'dragend': Se dispara cuando termina el arrastre (se haya soltado dentro o fuera de la zona)
    miniatura.addEventListener("dragend", (e) => {
        // Quitamos la clase '.arrastrando' para devolverle el 100% de opacidad a la miniatura
        e.currentTarget.classList.remove("arrastrando");
        // Quitamos el resaltado temporal de la zona por si el usuario canceló el arrastre
        zona.classList.remove("zona-activa");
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
    // Removemos el borde iluminado cian
    zona.classList.remove("zona-activa");

    // Restauramos el texto orientativo según haya o no una textura previamente aplicada
    const tieneTextura = zona.classList.contains("zona-aplicada");
    zona.setAttribute(
        "data-mensaje",
        tieneTextura ? "Arrastra otra miniatura para cambiar la textura" : "Arrastra y suelta una textura aquí"
    );
});

// 4. Evento 'drop': Se dispara cuando el usuario suelta el clic del ratón dentro de '.zona'
zona.addEventListener("drop", (e) => {
    // Prevenimos el comportamiento por defecto del navegador (evita abrir imágenes/archivos como URL)
    e.preventDefault();

    // Extraemos el número de textura que fue guardado durante 'dragstart' bajo la clave "textura"
    let n = e.dataTransfer.getData("textura");

    // Validamos que 'n' exista (por si el usuario arrastró un texto o elemento externo ajeno)
    if (!n) return;

    // Aplica la textura correspondiente (.jpg o .svg) sobre la zona receptora
    aplicarTextura(n);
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
        // Ejecuta esta operación dentro del flujo interactivo (zona.classList.remove("zona-activa", "zona-a).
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
            estadoTransfer.classList.remove("academy-feedback-success"); // Retira la confirmación anterior.
        }

        console.log("[reset] Lienzo .zona restaurado a su estado inicial.");
    });
}
