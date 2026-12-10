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
    // Declara la variable data con su valor inicial para utilizarla en este bloque lógico.
    let data = null;
    // Declara la variable origen con su valor inicial para utilizarla en este bloque lógico.
    let origen = "servidor";

    // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
    try {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (typeof axios !== "undefined") {
            // Declara la constante resultado con su valor inicial para utilizarla en este bloque lógico.
            const resultado = await axios.get("informacion.txt");
            data = typeof resultado.data === "string" ? JSON.parse(resultado.data) : resultado.data;
        } else {
            // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
            const res = await fetch("informacion.txt");
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (!res.ok) throw new Error("HTTP " + res.status);
            data = await res.json();
        }
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (![data?.aprobados,data?.desaprobados].every(n => Number.isInteger(n) && n >= 0)) throw new Error("Datos inválidos");
    } catch (error) {
        // Si se abre con file:// o sin servidor local, activa respaldo offline educativo
        console.warn("Usando respaldo offline porque informacion.txt no es accesible vía HTTP:", error);
        data = RESPALDO_OFFLINE;
        origen = "offline";
    }

    botonInfo.disabled = false;
    aprobados.replaceChildren("Aprobados: ");
    // Crea dinámicamente un elemento DOM en totalAprobados para insertarlo sin inyectar HTML inseguro.
    const totalAprobados = document.createElement("b");
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    totalAprobados.textContent = data.aprobados;
    aprobados.append(totalAprobados);

    desaprobados.replaceChildren("Desaprobados: ");
    // Crea dinámicamente un elemento DOM en totalDesaprobados para insertarlo sin inyectar HTML inseguro.
    const totalDesaprobados = document.createElement("b");
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    totalDesaprobados.textContent = data.desaprobados;
    desaprobados.append(totalDesaprobados);

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (origen === "offline") {
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        errorMsg.textContent = "ℹ️ Modo offline activo: datos cargados desde respaldo local (abre con Live Server / htdocs para probar Axios sobre HTTP).";
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        errorMsg.classList.remove("error");
    } else {
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        errorMsg.textContent = "";
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        errorMsg.classList.remove("error");
    }
});
