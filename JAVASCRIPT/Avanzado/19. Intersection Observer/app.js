/**
 * M52 · Panel REAL de IntersectionObserver sobre un contenedor con scroll.
 * Depende del DOM de la presentación; navegación y estilos pertenecen a la plantilla.
 * El editor y modelo de consola tienen propósito distinto y no alteran esta observación.
 */
(function () {
    "use strict";
    function iniciar() {
        const by = id => document.getElementById(id); // Resuelve una referencia única a cada control.
        const root = by("ioScrollViewport"), terminal = by("ioLogTerminal"); // Raíz geométrica y salida de notificaciones.
        const status = by("ioObserverStatus"); // Anuncia opciones y disponibilidad sin mover el foco.
        if (!root || !terminal || !status) return; // El script no interviene en otras vistas.
        const objetivos = [1, 2, 3].map(n => ({ // Vincula cada destino con sus métricas independientes.
            el: by("ioTarget" + n), badge: by("badgeIo" + n),
            ratio: by("ratioText" + n), bar: by("ratioBar" + n),
            name: "Objetivo #" + n
        }));
        const thresholds = [ // Cada botón conserva el valor de threshold que construirá la instancia.
            [by("btnThresh0"), 0], [by("btnThresh05"), 0.5], [by("btnThresh1"), 1],
            [by("btnThreshArray"), [0, 0.25, 0.5, 0.75, 1]]
        ];
        const margins = [[by("btnMargin0"),"0px"], [by("btnMarginPos"),"40px"], [by("btnMarginNeg"),"-40px"]]; // Valores de expansión o contracción en todos los lados.
        let activeThreshold = thresholds[3][1], activeMargin = "0px", observer = null; // Inicia con cinco hitos y sin ampliar la raíz.
        const anteriores = new Map(); // Separa muestra inicial y cambios reales de estado.

        function log(message) {
            const line = document.createElement("div"), stamp = document.createElement("span"), msg = document.createElement("span");
            line.className = "io-log-line";stamp.className = "io-log-time";
            stamp.textContent = "[" + new Date().toLocaleTimeString("es", {hour12:false}) + "]";
            msg.textContent = message; // Los mensajes son datos, no marcado.
            line.append(stamp,msg);terminal.append(line); // Inserta las partes del evento en orden de lectura.
            while (terminal.childElementCount > 80) terminal.firstElementChild.remove(); // Acota el historial visible.
            terminal.scrollTop = terminal.scrollHeight; // Muestra el evento más reciente sin mover el foco.
        }
        function actualizarOpciones() {
            // El estado seleccionado es accesible además de visible en el rótulo.
            thresholds.forEach(([btn,value]) => btn.setAttribute("aria-pressed", String(value === activeThreshold)));
            margins.forEach(([btn,value]) => btn.setAttribute("aria-pressed", String(value === activeMargin)));
        }
        function detener() {
            if (observer) observer.disconnect(); // Desregistra todos los targets.
            observer = null; anteriores.clear(); // La siguiente instancia empieza sin muestras previas.
        }
        function crear() {
            detener();actualizarOpciones(); // Retira la instancia previa y publica las nuevas opciones.
            objetivos.forEach(item => {
                item.badge.textContent = "Pendiente de muestra"; // Evita presentar una medición antigua al cambiar opciones.
                item.badge.className = "io-badge-state is-false";
                item.ratio.textContent = "—";item.bar.style.width = "0%"; // La barra es solo una representación, el texto será el dato.
                item.el.classList.remove("is-visible");
            });
            if (typeof window.IntersectionObserver !== "function") {
                status.textContent = "IntersectionObserver no disponible; no se inventan mediciones.";
                thresholds.concat(margins).forEach(([btn]) => {btn.disabled = true;});
                return;
            }
            status.textContent = "Observación nativa · threshold: " + JSON.stringify(activeThreshold) + " · rootMargin: " + activeMargin;
            const instance = new IntersectionObserver(entries => {
                if (observer !== instance) return; // Descarta entregas pendientes de una instancia sustituida.
                entries.forEach(entry => {
                    const item = objetivos.find(t => t.el === entry.target); // Encuentra el destino concreto de la notificación.
                    if (!item) return;
                    const previo = anteriores.get(item.el); // Consulta si ya hubo muestra para ese mismo destino.
                    const estado = !previo ? "MUESTRA INICIAL" :
                        previo.isIntersecting !== entry.isIntersecting ? (entry.isIntersecting ? "ENTRA" : "SALE") : "CAMBIA PROPORCIÓN";
                    anteriores.set(item.el, {isIntersecting:entry.isIntersecting,ratio:entry.intersectionRatio}); // Guarda solo la muestra entregada por el navegador.
                    // La clase representa intersección geométrica, no cumplimiento de threshold.
                    item.el.classList.toggle("is-visible",entry.isIntersecting);
                    item.badge.textContent = "isIntersecting: " + entry.isIntersecting;
                    item.badge.className = "io-badge-state " + (entry.isIntersecting ? "is-true" : "is-false");
                    const pct = Math.round(entry.intersectionRatio * 100); // Expresa la fracción de área como porcentaje redondeado.
                    item.ratio.textContent = pct + "%";item.bar.style.width = pct + "%";
                    log(estado + " · " + item.name + " · ratio: " + pct + "% · intersecta: " + entry.isIntersecting);
                });
            }, {root,rootMargin:activeMargin,threshold:activeThreshold});
            observer = instance; // Identifica la única instancia activa.
            objetivos.forEach(item => instance.observe(item.el)); // Solicita las muestras iniciales de los tres destinos.
        }
        thresholds.forEach(([btn,value]) => btn.addEventListener("click", () => {
            activeThreshold = value;crear(); // Las opciones son inmutables en una instancia; se sustituye.
        }));
        margins.forEach(([btn,value]) => btn.addEventListener("click", () => {
            activeMargin = value;crear();
        }));
        by("btnResetScroll").addEventListener("click", () => {
            root.scrollTo({top:0,behavior:"auto"});root.focus(); // Recupera el área desplazable desde teclado.
        });
        by("btnClearIoLogs").addEventListener("click", () => {
            terminal.replaceChildren();status.textContent = "Registro limpiado; observación continúa con las opciones activas.";
        });
        window.addEventListener("pagehide", detener); // Libera la instancia al salir de la página.
        window.addEventListener("pageshow", event => {if(event.persisted) crear();}); // Restablece al volver desde BFCache.
        crear();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",iniciar,{once:true});
    else iniciar();
})();
