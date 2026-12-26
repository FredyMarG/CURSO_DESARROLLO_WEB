/** Inspector Location y URL: depende de location.html, nunca navega ni solicita recursos externos. */
const locationTable = document.getElementById("locationTable"); // Filas de dirección actual.
const urlInput = document.getElementById("urlInput"); // Cadena editable que se analizará.
const urlOutput = document.getElementById("urlOutput"); // Región viva para datos o error.

function renderLocation() {
    const props = [ // Lee componentes del documento y conserva diferencias entre host y hostname.
        ["location.href", location.href],
        ["location.protocol", location.protocol],
        ["location.host", location.host || "(sin host)"],
        ["location.hostname", location.hostname || "(sin nombre de host)"],
        ["location.port", location.port || "(predeterminado o vacío)"],
        ["location.pathname", location.pathname],
        ["location.search", location.search || "(vacío)"],
        ["location.hash", location.hash || "(vacío)"]
    ];
    locationTable.replaceChildren(); // Sustituye filas sin interpretar HTML.
    for (const [key, value] of props) {
        const row = document.createElement("div"); // Una fila por propiedad.
        row.className = "kv-item"; // Estilo común del componente.
        const label = document.createElement("span"); // Nombre de la propiedad.
        label.textContent = key;
        const content = document.createElement("strong"); // Valor observable.
        content.textContent = value; // La URL nunca se convierte en marcado.
        row.append(label, content);
        locationTable.appendChild(row);
    }
}
function analizarUrl() {
    try {
        const parsed = new URL(urlInput.value.trim()); // Análisis de URL absoluta; puede lanzar TypeError.
        urlInput.setAttribute("aria-invalid", "false");
        const params = [...parsed.searchParams]; // Conserva valores repetidos, vacíos y orden.
        urlOutput.textContent = [
            "origin:   " + parsed.origin, // Puede ser "null" para origen opaco.
            "hostname: " + parsed.hostname,
            "host:     " + parsed.host,
            "pathname: " + parsed.pathname,
            "hash:     " + (parsed.hash || "(ninguno)"),
            "params:   " + JSON.stringify(params, null, 2)
        ].join("\n");
    } catch {
        urlInput.setAttribute("aria-invalid", "true");
        urlOutput.textContent = "Error: ingresa una URL absoluta válida (p. ej. https://curso.dev/).";
    }
}
document.getElementById("btnParseUrl").addEventListener("click", analizarUrl); // Lee sin navegar.
document.getElementById("btnAddParam").addEventListener("click", () => {
    try {
        const parsed = new URL(urlInput.value.trim()); // Trabaja con una copia de la dirección.
        parsed.searchParams.set("promo", "2026"); // Sustituye todas las apariciones de promo.
        urlInput.value = parsed.toString(); // Conserva fragmento y otros parámetros.
        analizarUrl(); // Refresca el análisis de la cadena modificada.
    } catch {
        urlInput.setAttribute("aria-invalid", "true");
        urlOutput.textContent = "Error: URL inválida.";
    }
});
window.addEventListener("hashchange", renderLocation); // Refresca la dirección actual tras cambiar el fragmento.
renderLocation(); // Primera lectura real del documento.
analizarUrl(); // Evalúa la URL de ejemplo.
