/** Lee la URL actual y dimensiones de ventana/pantalla; no navega ni envía datos. */
const solucion = document.getElementById("solucion"); // Contenedor de resultados.
document.getElementById("aceptar").addEventListener("click", () => {
    const datos = { // Descompone la URL sin cortar cadenas manualmente.
        protocol: "Protocolo: " + location.protocol,
        host: "Hostname: " + (location.hostname || "(sin hostname)"),
        path: "Ruta: " + location.pathname,
        href: "URL completa: " + location.href,
        hostPort: "Host (incluye puerto si se especifica): " + (location.host || "(sin host)"),
        query: "Consulta: " + (location.search || "(vacía)"),
        fragment: "Fragmento: " + (location.hash || "(vacío)"),
        viewport: "Viewport: " + innerWidth + " × " + innerHeight + " px CSS",
        screenSize: "Pantalla reportada: " + screen.width + " × " + screen.height + " px CSS",
        barra: "locationbar.visible (indicador, no pantalla completa): " + (window.locationbar?.visible ?? "N/D"),
        exterior: "Ventana exterior: " + outerWidth + " × " + outerHeight + " px CSS",
        desplazamiento: "Desplazamiento de página: " + Math.round(scrollY) + " px CSS"
    };
    for (const [id, texto] of Object.entries(datos)) { // Renderiza cada campo de la lectura actual.
        document.getElementById(id).textContent = texto; // Texto, nunca HTML.
    }
    solucion.hidden = false; // Presenta los resultados sin mover el foco.
});
