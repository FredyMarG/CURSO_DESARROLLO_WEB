/** Consulta información de navegación mediante window.location. */
const solucion = document.getElementById("solucion"); // Contenedor de resultados.
document.getElementById("aceptar").addEventListener("click", () => {
    const datos = {protocol: "Protocolo: " + location.protocol, host: "Host: " + location.hostname, path: "Ruta: " + location.pathname, href: "URL completa: " + location.href}; // Lee los campos disponibles.
    for (const [id, texto] of Object.entries(datos)) { // Recorre cada campo de navegación.
        document.getElementById(id).textContent = texto; // Renderiza como texto seguro.
    }
    solucion.hidden = false; // Presenta los resultados.
});
