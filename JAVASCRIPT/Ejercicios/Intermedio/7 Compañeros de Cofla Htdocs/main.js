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
    // Inicializa data con el valor null (estado reasignable) en 7 Compañeros de Cofla Htdocs.
    let data = null;
    // Inicializa origen con el valor "servidor" (estado reasignable) en 7 Compañeros de Cofla Htdocs.
    let origen = "servidor";

    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en 7 Compañeros de Cofla Htdocs.
    try {
        // Verifica el tipo en tiempo de ejecución (typeof axios !== "undefined") para evitar errores de tipo.
        if (typeof axios !== "undefined") {
            // Asigna a resultado el resultado de await axios.get("informacion.txt") para su uso en 7 Compañeros de Cofla Htdocs.
            const resultado = await axios.get("informacion.txt");
            data = typeof resultado.data === "string" ? JSON.parse(resultado.data) : resultado.data;
        } else {
            // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
            const res = await fetch("informacion.txt");
            // Valida la ausencia o falsedad de res.ok) throw new Error("HTTP " + res.status para cortar el flujo de forma segura.
            if (!res.ok) throw new Error("HTTP " + res.status);
            data = await res.json();
        }
        // Valida la ausencia o falsedad de [data?.aprobados,data?.desaprobados].every(n para cortar el flujo de forma segura.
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

    // Comprueba la igualdad estricta (origen === "offline") evitando coerciones implícitas.
    if (origen === "offline") {
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        errorMsg.textContent = "ℹ️ Modo offline activo: datos cargados desde respaldo local (abre con Live Server / htdocs para probar Axios sobre HTTP).";
        // Aplica classList.remove("error") sobre errorMsg para actualizar su estado visual en el DOM.
        errorMsg.classList.remove("error");
    } else {
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        errorMsg.textContent = "";
        // Aplica classList.remove("error") sobre errorMsg para actualizar su estado visual en el DOM.
        errorMsg.classList.remove("error");
    }
});
