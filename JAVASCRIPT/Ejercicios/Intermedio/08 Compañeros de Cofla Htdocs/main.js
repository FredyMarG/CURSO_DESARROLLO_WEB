// Busca el contenedor donde se mostrará la cantidad de personas aprobadas.
const aprobados = document.querySelector(".aprobados");
// Busca el contenedor donde se mostrará la cantidad de personas desaprobadas.
const desaprobados = document.querySelector(".desaprobados");
// Busca el panel que se muestra cuando el usuario elige ver la solución.
const solucion = document.querySelector(".solucion");
// Busca el botón que revela el panel de la solución.
const aceptar = document.querySelector("#aceptar");
// Busca el botón que solicita los datos del archivo.
const botonInfo = document.querySelector("#getInfo");
// Busca el espacio reservado para mostrar errores de carga.
const errorMsg = document.querySelector(".error-msg");

// Al hacer clic en "Solución", añade la clase que hace visible el panel.
aceptar.addEventListener("click", () => {
    // La clase .mostrar activa la animación CSS y revela el panel.
    solucion.hidden = false;
});

// Respaldo local equivalente a informacion.txt para funcionar sin servidor HTTP o sin conexión
const RESPALDO_OFFLINE = { aprobados: 1456, desaprobados: 34 };

// Al hacer clic en "Obtener Info", solicita los datos y actualiza la página.
botonInfo.addEventListener("click", async () => {
    if (botonInfo.disabled) return; // Impide solicitudes simultáneas.
    botonInfo.disabled = true;
    botonInfo.textContent = "Consultando…";
    errorMsg.textContent = "Consultando datos…";
    // Prepara data con el valor derivado de null.
    let data = null;
    // Prepara origen con el valor derivado de "servidor".
    let origen = "servidor";

    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en 7 Compañeros de Cofla Htdocs.
    try {
        // Compara valor y tipo sin coerción implícita (typeof axios !== "undefined").
        if (typeof axios !== "undefined") {
            // Prepara resultado con el valor derivado de await axios.get("informacion.txt").
            const resultado = await axios.get("informacion.txt");
            data = typeof resultado.data === "string" ? JSON.parse(resultado.data) : resultado.data;
        } else {
            // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
            const res = await fetch("informacion.txt");
            // Corta la ejecución temprana si falta res.ok) throw new Error("HTTP " + res.s para evitar referencias nulas.
            if (!res.ok) throw new Error("HTTP " + res.status);
            data = await res.json();
        }
        // Corta la ejecución temprana si falta [data?.aprobados,data?.desaprobados].ev para evitar referencias nulas.
        if (![data?.aprobados,data?.desaprobados].every(n => Number.isInteger(n) && n >= 0)) throw new Error("Datos inválidos");
    } catch (error) {
        // Si se abre con file:// o sin servidor local, activa respaldo offline educativo
        console.warn("Usando respaldo offline porque informacion.txt no es accesible vía HTTP:", error);
        data = RESPALDO_OFFLINE;
        origen = "offline";
    }

    botonInfo.disabled = false;
    botonInfo.textContent = "Obtener Info";
    aprobados.replaceChildren("Aprobados: ");
    // Prepara totalAprobados con el valor derivado de document.createElement("b").
    const totalAprobados = document.createElement("b");
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    totalAprobados.textContent = data.aprobados;
    aprobados.append(totalAprobados);

    desaprobados.replaceChildren("Desaprobados: ");
    // Prepara totalDesaprobados con el valor derivado de document.createElement("b").
    const totalDesaprobados = document.createElement("b");
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    totalDesaprobados.textContent = data.desaprobados;
    desaprobados.append(totalDesaprobados);

    // Compara valor y tipo sin coerción implícita (origen === "offline").
    if (origen === "offline") {
        errorMsg.className = "error-msg academy-feedback-result academy-feedback-warning";
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        errorMsg.textContent = "ℹ️ Modo offline activo: datos cargados desde respaldo local (abre con Live Server / htdocs para probar Axios sobre HTTP).";
        // Ejecuta esta operación dentro del flujo interactivo (errorMsg.classList.remove("error");).
        errorMsg.classList.remove("error");
    } else {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        errorMsg.textContent = "Datos recibidos correctamente.";
        errorMsg.className = "error-msg academy-feedback-result academy-feedback-success";
        // Ejecuta esta operación dentro del flujo interactivo (errorMsg.classList.remove("error");).
        errorMsg.classList.remove("error");
    }
});
