// DevTools Lab — Pestaña Network

// Referencia el nodo "netOutput" en netOutput para leer entradas o reflejar cambios en pantalla.
const netOutput = document.getElementById("netOutput");

// Función asíncrona ejecutarPeticion (recibiendo (url, options = {})): encapsula esta lógica de Networks.
let ultimaPeticion = 0; // Solo la petición más reciente puede actualizar la interfaz.
async function ejecutarPeticion(url, options = {}) {
    const id = ++ultimaPeticion;
    netOutput.textContent = `Enviando ${options.method || "GET"} ${url}...`; // Actualiza contenido en el DOM
    try { // Inicia bloque protegido contra errores
        // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
        const res = await fetch(url, {
            ...options,
            ...(typeof AbortSignal.timeout === "function" ? { signal: AbortSignal.timeout(5000) } : {})
        });
        // Prepara text con el valor derivado de await res.text().
        const text = await res.text();
        if (id !== ultimaPeticion) return; // Ignora resultados tardíos que ya no corresponden.
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        netOutput.textContent =
            `Status: ${res.status} ${res.statusText} (ok=${res.ok})\n\n${text.slice(0, 350)}`;
    } catch (err) {
        if (id !== ultimaPeticion) return;
        netOutput.textContent = `Error de red (${err.name}): ${err.message}`; // Actualiza contenido en el DOM
    }
}

document.getElementById("btnGetOk").addEventListener("click", () => {
    ejecutarPeticion("https://jsonplaceholder.typicode.com/todos/1");
});

document.getElementById("btnGet404").addEventListener("click", () => {
    ejecutarPeticion("https://jsonplaceholder.typicode.com/todos/999999");
});

document.getElementById("btnPost").addEventListener("click", () => {
    ejecutarPeticion("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "DevTools Network Test", userId: 1 })
    });
});

// Petición al propio recurso de la práctica: no requiere una API externa; sí un servidor HTTP.
document.getElementById("btnGetLocal").addEventListener("click", () => {
    if (!["http:", "https:"].includes(location.protocol)) {
        netOutput.textContent = "Para una petición HTTP real, sirve la academia con un servidor local.";
        return;
    }
    ejecutarPeticion("./networks.html");
});
