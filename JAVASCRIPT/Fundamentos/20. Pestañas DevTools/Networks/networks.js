// DevTools Lab — Pestaña Network

// Obtiene la referencia DOM (netOutput) para leer o actualizar su estado en la interfaz.
const netOutput = document.getElementById("netOutput");

// Función asíncrona ejecutarPeticion(url, options = {}): ejecuta esta operación dentro de networks.js.
async function ejecutarPeticion(url, options = {}) {
    netOutput.textContent = `Enviando ${options.method || "GET"} ${url}...`; // Actualiza contenido en el DOM
    try { // Inicia bloque protegido contra errores
        // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
        const res = await fetch(url, {
            ...options,
            signal: AbortSignal.timeout(5000)
        });
        // Declara la constante text con su valor inicial para utilizarla en este bloque lógico.
        const text = await res.text();
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        netOutput.textContent =
            `Status: ${res.status} ${res.statusText} (ok=${res.ok})\n\n${text.slice(0, 350)}`;
    } catch (err) {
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
