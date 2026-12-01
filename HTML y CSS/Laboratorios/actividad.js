/**
 * ==========================================================================
 * CONTROLADOR DE LABORATORIOS M01 DE HTML Y CSS (Laboratorios/actividad.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Implementa las simulaciones educativas interactivas de M01 (cliente-servidor,
 *   descomposición de URL, petición/respuesta HTTP y separación HTML/CSS/JS).
 *   Código de infraestructura de plataforma; no es prerrequisito para M01.
 *
 * Dependencias:
 *   - HTML: `HTML y CSS/Laboratorios/index.html`.
 * ==========================================================================
 */

"use strict";

(function () {
    // --- Laboratorio 1: Flujo cliente-servidor ---
    const domainInput = document.getElementById("labDomainInput");
    const csBtn = document.getElementById("labClientServerBtn");
    const csOut = document.getElementById("labClientServerOut");

    csBtn?.addEventListener("click", () => {
        const domain = (domainInput?.value || "").trim();
        if (!domain || /\s/.test(domain) || !domain.includes(".")) {
            csOut.dataset.state = "error";
            csOut.textContent = "Introduce un nombre de dominio válido (ejemplo: academia.ejemplo).";
            return;
        }
        csOut.dataset.state = "ok";
        csOut.textContent = `1) DNS resuelve "${domain}" → 93.184.216.34 | 2) Cliente envía GET /index.html | 3) Servidor responde 200 OK | 4) Navegador construye DOM + CSSOM.`;
    });

    // --- Laboratorio 2: Descomposición de URL ---
    const urlInput = document.getElementById("labUrlInput");
    const urlBtn = document.getElementById("labUrlBtn");
    const urlOut = document.getElementById("labUrlOut");

    urlBtn?.addEventListener("click", () => {
        try {
            const parsed = new URL((urlInput?.value || "").trim());
            urlOut.dataset.state = "ok";
            urlOut.textContent = `Esquema: ${parsed.protocol} · Host: ${parsed.hostname} · Puerto: ${parsed.port || "por defecto"} · Ruta: ${parsed.pathname} · Query: ${parsed.search || "(vacía)"} · Fragmento: ${parsed.hash || "(ninguno)"}`;
        } catch (_) {
            urlOut.dataset.state = "error";
            urlOut.textContent = "Formato de URL inválido. Incluye el protocolo (https:// o http://).";
        }
    });

    // --- Laboratorio 3: Simulador HTTP ---
    const httpMethod = document.getElementById("labHttpMethod");
    const httpPath = document.getElementById("labHttpPath");
    const httpBtn = document.getElementById("labHttpBtn");
    const httpOut = document.getElementById("labHttpOut");

    httpBtn?.addEventListener("click", () => {
        const method = httpMethod?.value || "GET";
        const path = httpPath?.value || "/index.html";
        let status = "200 OK";
        let body = "<!doctype html><html><body><h1>Inicio</h1></body></html>";
        if (path === "/ruta-inexistente.html") {
            status = "404 Not Found";
            body = "Recurso no encontrado en el servidor.";
        } else if (path === "/antiguo") {
            status = "301 Moved Permanently (Location: /nuevo)";
            body = "Redirección hacia la nueva ubicación.";
        }
        httpOut.textContent = `> ${method} ${path} HTTP/1.1\n> Host: 127.0.0.1:8080\n\n< HTTP/1.1 ${status}\n< Content-Type: text/html; charset=utf-8\n\n${body}`;
    });

    // --- Laboratorio 4: Capas HTML, CSS y JavaScript ---
    const toggleCss = document.getElementById("labToggleCss");
    const toggleJs = document.getElementById("labToggleJs");
    const demoCard = document.getElementById("labDemoCard");
    const demoAction = document.getElementById("labDemoAction");
    let clicks = 0;

    toggleCss?.addEventListener("change", () => {
        if (!demoCard) return;
        demoCard.dataset.state = toggleCss.checked ? "ok" : "";
    });

    demoAction?.addEventListener("click", () => {
        if (!toggleJs?.checked) {
            demoAction.textContent = "JS desactivado (sin respuesta dinámica)";
            return;
        }
        clicks += 1;
        demoAction.textContent = `Probar acción (${clicks} clic${clicks === 1 ? "" : "s"})`;
    });
})();
