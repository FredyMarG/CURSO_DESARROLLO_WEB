/**
 * Práctica: leer un archivo elegido o arrastrado sin enviarlo a un servidor.
 * Dependencias: DOM, FileReader y URL de objeto; la plantilla global aporta los estilos.
 * La misma función valida ambos caminos y solo la lectura vigente puede actualizar la vista.
 */
"use strict";

if (typeof document !== "undefined") {
    const zona = document.querySelector(".zona-arrastre"); // Destino del arrastre.
    const selector = document.getElementById("archivoLocal"); // Alternativa nativa sin gesto de arrastre.
    const result = document.querySelector(".resultado"); // Vista previa de datos locales.
    const barra = document.querySelector(".barra-de-carga"); // Representación visual del avance.
    const contenedor = document.querySelector(".contenedor-barra"); // Pista y valor accesible del progreso.
    const porcentaje = document.querySelector(".porcentaje-carga"); // Texto visible del avance.
    const estado = document.getElementById("estadoArchivo"); // Comunica cambios sin mover el foco.
    const limite = 20 * 1024 * 1024; // Límite didáctico: evita leer archivos enormes enteros en memoria.
    let version = 0; // Identifica la selección más reciente, incluso si la anterior ya encoló eventos.
    let reader = null; // Referencia al lector para cancelar una operación anterior.
    let objectURL = null; // La vista multimedia necesita la URL hasta que sea retirada.
    let media = null; // Permite pausar el vídeo y liberar la fuente al reemplazarlo.

    function liberarVista() {
        if (media) {
            if (media.tagName === "VIDEO") media.pause(); // Detiene reproducción anterior antes de liberar.
            media.removeAttribute("src"); // Desvincula el recurso local del nodo.
            if (media.tagName === "VIDEO") media.load(); // Cancela el procesamiento multimedia pendiente.
            media = null;
        }
        if (objectURL !== null) URL.revokeObjectURL(objectURL); // Devuelve al navegador la referencia temporal.
        objectURL = null;
    }

    function cancelarAnterior() {
        version++; // Invalida primero: abort() también puede emitir eventos.
        if (reader?.readyState === FileReader.LOADING) reader.abort();
        reader = null;
        liberarVista();
    }

    function progreso(valor, completo = false) {
        // Los bytes leídos determinan el progreso; no se finge una descarga ni un porcentaje.
        const n = Math.max(0, Math.min(100, Math.round(valor)));
        barra.style.width = n + "%";
        porcentaje.textContent = n + "%" + (completo ? " - ¡Carga Completa!" : "");
        contenedor.setAttribute("aria-valuenow", String(n));
        contenedor.classList.add("activo");
        barra.classList.toggle("academy-load-complete", completo);
    }

    function fallo(mensaje) {
        liberarVista(); // Una vista que no se puede decodificar no debe conservar su URL.
        result.textContent = mensaje; // Un nombre o texto de archivo nunca se interpreta como HTML.
        result.classList.remove("academy-feedback-success", "animar-aparicion");
        result.classList.add("academy-feedback-error");
        zona.dataset.feedback = "idle";
        barra.classList.remove("academy-load-complete");
        estado.textContent = mensaje;
    }

    function tipoArchivo(archivo) {
        // El MIME es orientativo; el navegador todavía debe poder decodificar el contenido.
        const tipo = archivo.type.toLowerCase();
        if (tipo.startsWith("image/") || (!tipo && /\.(jpe?g|png|gif|webp|svg|bmp)$/i.test(archivo.name))) return "imagen";
        if (tipo.startsWith("video/") || (!tipo && /\.(mp4|webm|ogg|mov|mkv|avi)$/i.test(archivo.name))) return "video";
        if (tipo.startsWith("text/") || ["application/json", "application/xml"].includes(tipo) ||
            (!tipo && /\.(txt|json|csv|md|log|xml)$/i.test(archivo.name))) return "texto";
        return null;
    }

    function procesarArchivo(archivo) {
        if (!archivo) return; // Cancelar el selector no altera una vista válida.
        cancelarAnterior();
        const vigente = version; // Las funciones de este lector capturan exclusivamente esta selección.
        result.replaceChildren();
        result.classList.remove("animar-aparicion", "academy-feedback-error", "academy-feedback-success");
        zona.dataset.feedback = "idle";
        progreso(0);
        if (archivo.size === 0) { fallo("El archivo está vacío."); return; }
        if (archivo.size > limite) { fallo("El archivo supera el límite de 20 MiB de esta práctica."); return; }
        const tipo = tipoArchivo(archivo);
        if (!tipo) { fallo("Tipo de archivo no admitido."); return; }
        const actual = new FileReader();
        reader = actual;
        estado.textContent = "Leyendo " + archivo.name + "…";

        // El total fiable proviene del evento nativo; el tamaño se validó antes de dividir.
        actual.addEventListener("progress", event => {
            if (vigente === version && event.lengthComputable && event.total > 0) {
                progreso(Math.min(99, event.loaded / event.total * 100));
            }
        });
        actual.addEventListener("error", () => {
            if (vigente === version) { reader = null; fallo("No se pudo leer el archivo."); }
        });
        actual.addEventListener("abort", () => {
            if (vigente === version) { reader = null; fallo("Lectura cancelada."); }
        });
        // load indica lectura exitosa; loadend también se emite ante error o cancelación.
        actual.addEventListener("load", () => {
            if (vigente !== version) return; // Descarta lecturas que llegaron tarde.
            reader = null;
            progreso(100, true);
            if (tipo === "texto") {
                result.textContent = actual.result; // Incluye cualquier etiqueta del texto como caracteres literales.
                estado.textContent = "Texto leído correctamente.";
            } else {
                // Usamos el resultado binario leído: no codificamos y descartamos una copia Base64.
                const blob = new Blob([actual.result], { type: archivo.type });
                objectURL = URL.createObjectURL(blob);
                media = document.createElement(tipo === "imagen" ? "img" : "video");
                if (tipo === "imagen") media.alt = archivo.name; // Descripción del archivo local.
                else {
                    media.controls = true; // El estudiante inicia la reproducción voluntariamente.
                    media.setAttribute("aria-label", "Vista previa de " + archivo.name);
                }
                // Cargar bytes no garantiza que el formato sea reproducible.
                media.addEventListener("error", () => {
                    if (vigente === version) fallo("El navegador no pudo abrir la vista multimedia.");
                });
                media.src = objectURL;
                result.append(media);
                estado.textContent = "Lectura completa; vista multimedia local.";
            }
            result.classList.add("animar-aparicion");
            zona.dataset.feedback = "success";
        });
        try {
            if (tipo === "texto") actual.readAsText(archivo); // UTF-8 por defecto.
            else actual.readAsArrayBuffer(archivo); // Datos binarios sin convertirlos en una cadena.
        } catch {
            if (vigente === version) { reader = null; fallo("No se pudo iniciar la lectura."); }
        }
    }

    zona.addEventListener("dragover", event => {
        event.preventDefault(); // Cancela la acción predeterminada para admitir drop.
        zona.dataset.feedback = "drag";
    });
    zona.addEventListener("dragleave", event => {
        // Pasar a un descendiente no equivale a salir del destino.
        if (!zona.contains(event.relatedTarget)) zona.dataset.feedback = "idle";
    });
    zona.addEventListener("drop", event => {
        event.preventDefault(); // Impide abrir el archivo en lugar de procesarlo.
        zona.dataset.feedback = "idle";
        procesarArchivo(event.dataTransfer.files[0]); // En drop el navegador expone los archivos.
    });
    selector.addEventListener("change", () => {
        procesarArchivo(selector.files[0]); // Mismo flujo para teclado, toque y ratón.
        selector.value = ""; // Elegir otra vez el mismo archivo debe volver a emitir change.
    });
    window.addEventListener("pagehide", cancelarAnterior); // No deja lectores ni URLs vivos al abandonar.
} else {
    console.log("Drag & Drop File Reader: ejecuta la práctica en un navegador; Node solo comprueba sintaxis.");
}
