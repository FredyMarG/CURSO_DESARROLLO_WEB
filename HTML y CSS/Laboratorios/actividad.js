/**
 * ==========================================================================
 * CONTROLADOR DE LABORATORIOS — FUNDAMENTOS 01 (Laboratorios/actividad.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Implementa las simulaciones educativas interactivas iniciales
 *   (cliente-servidor, descomposición de URL, petición/respuesta HTTP y
 *   separación de responsabilidades HTML/CSS/JS).
 *   Código de infraestructura de plataforma; no es prerrequisito del módulo.
 *
 * Dependencias:
 *   - HTML: `HTML y CSS/Laboratorios/index.html`.
 * ==========================================================================
 */

"use strict";

(function () {
    // --- Laboratorio 1: Simulación educativa de flujo cliente-servidor ---
    const domainInput = document.getElementById("labDomainInput"); // Campo donde se escribe el dominio a simular.
    const csBtn = document.getElementById("labClientServerBtn"); // Botón que dispara la secuencia simulada.
    const csOut = document.getElementById("labClientServerOut"); // Región viva que muestra los 4 pasos.

    csBtn?.addEventListener("click", () => {
        const domain = (domainInput?.value || "").trim(); // Limpia espacios sobrantes del dominio introducido.
        if (!domain || /\s/.test(domain) || !domain.includes(".")) {
            csOut.dataset.state = "error"; // Marca estado visual de error ante dominio incompleto.
            csOut.textContent = "Introduce un nombre de dominio válido (ejemplo: academia.ejemplo).";
            return; // Detiene la simulación hasta recibir un dominio sintácticamente válido.
        }
        csOut.dataset.state = "ok"; // Aplica estilo visual de éxito.
        csOut.textContent = `(Simulación) 1) DNS (caché TTL / múltiples IPs posibles) resuelve "${domain}" → p. ej. 93.184.216.34 | 2) Cliente envía GET /index.html | 3) Servidor responde 200 OK | 4) Navegador construye DOM + CSSOM.`;
    });

    // --- Laboratorio 2: Simulación educativa de descomposición de URL ---
    const urlInput = document.getElementById("labUrlInput"); // Campo de texto para probar distintas URLs.
    const urlBtn = document.getElementById("labUrlBtn"); // Botón para analizar la URL introducida.
    const urlOut = document.getElementById("labUrlOut"); // Región viva donde se muestran las partes.

    urlBtn?.addEventListener("click", () => {
        try {
            const parsed = new URL((urlInput?.value || "").trim()); // Usa el parser nativo WHATWG URL del navegador.
            urlOut.dataset.state = "ok"; // Marca estado válido.
            urlOut.textContent = `Esquema: ${parsed.protocol} · Host: ${parsed.hostname} · Puerto: ${parsed.port || "por defecto"} · Ruta: ${parsed.pathname} · Query: ${parsed.search || "(vacía)"} · Fragmento (solo navegador): ${parsed.hash || "(ninguno)"}`;
        } catch (_) {
            urlOut.dataset.state = "error"; // Indica formato inválido si falta esquema o la URL está mal formada.
            urlOut.textContent = "Formato de URL inválido. Incluye el protocolo (https:// o http://).";
        }
    });

    // --- Laboratorio 3: Simulador educativo HTTP ---
    const httpMethod = document.getElementById("labHttpMethod"); // Selector de método HTTP (GET o POST).
    const httpPath = document.getElementById("labHttpPath"); // Selector de ruta simulada.
    const httpBtn = document.getElementById("labHttpBtn"); // Botón que genera la traza simulada.
    const httpOut = document.getElementById("labHttpOut"); // Bloque <pre> que muestra petición y respuesta.

    httpBtn?.addEventListener("click", () => {
        const method = httpMethod?.value || "GET"; // Lee el método seleccionado (GET por defecto).
        const path = httpPath?.value || "/index.html"; // Lee la ruta seleccionada.
        let status = "200 OK"; // Estado exitoso por defecto cuando existe el recurso.
        let body = "<!doctype html><html><body><h1>Inicio</h1></body></html>"; // Cuerpo HTML de ejemplo.
        if (path === "/ruta-inexistente.html") {
            status = "404 Not Found"; // El servidor respondió y entendió la petición, pero no encontró recurso en esa URL.
            body = "El servidor respondió correctamente, pero no existe ningún recurso en esa URL.";
        } else if (path === "/antiguo") {
            status = "301 Moved Permanently (Location: /nuevo)"; // Redirección permanente hacia la nueva ruta.
            body = "Redirección hacia la nueva ubicación.";
        } else if (method === "POST") {
            status = "201 Created"; // Ejemplo de respuesta exitosa distinta de 200 al crear un recurso.
            body = "Recurso creado correctamente tras recibir los datos del formulario.";
        }
        httpOut.textContent = `(Simulación educativa)\n> ${method} ${path} HTTP/1.1\n> Host: 127.0.0.1:5500\n\n< HTTP/1.1 ${status}\n< Content-Type: text/html; charset=utf-8\n\n${body}`;
    });

    // --- Laboratorio 4: Simulación educativa de capas HTML, CSS y JavaScript ---
    const toggleCss = document.getElementById("labToggleCss"); // Casilla para activar/desactivar estilo CSS simulado.
    const toggleJs = document.getElementById("labToggleJs"); // Casilla para activar/desactivar interacción JS.
    const demoCard = document.getElementById("labDemoCard"); // Tarjeta HTML base de demostración.
    const demoAction = document.getElementById("labDemoAction"); // Botón de prueba dentro de la tarjeta.
    let clicks = 0; // Contador en memoria del número de pulsaciones mientras JS está activo.

    toggleCss?.addEventListener("change", () => {
        if (!demoCard) return; // Evita error si el contenedor no existe en el DOM.
        demoCard.dataset.state = toggleCss.checked ? "ok" : ""; // Alterna la apariencia visual CSS.
    });

    demoAction?.addEventListener("click", () => {
        if (!toggleJs?.checked) {
            demoAction.textContent = "JS desactivado (sin respuesta dinámica)"; // Demuestra HTML sin comportamiento JS.
            return; // Sale sin incrementar el contador.
        }
        clicks += 1; // Incrementa el contador cuando la capa JS está activa.
        demoAction.textContent = `Probar acción (${clicks} clic${clicks === 1 ? "" : "s"})`; // Actualiza texto.
    });
})();
