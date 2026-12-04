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
    let data = null;
    let origen = "servidor";

    try {
        if (typeof axios !== "undefined") {
            const resultado = await axios.get("informacion.txt");
            data = typeof resultado.data === "string" ? JSON.parse(resultado.data) : resultado.data;
        } else {
            const res = await fetch("informacion.txt");
            if (!res.ok) throw new Error("HTTP " + res.status);
            data = await res.json();
        }
        if (![data?.aprobados,data?.desaprobados].every(n => Number.isInteger(n) && n >= 0)) throw new Error("Datos inválidos");
    } catch (error) {
        // Si se abre con file:// o sin servidor local, activa respaldo offline educativo
        console.warn("Usando respaldo offline porque informacion.txt no es accesible vía HTTP:", error);
        data = RESPALDO_OFFLINE;
        origen = "offline";
    }

    botonInfo.disabled = false;
    aprobados.replaceChildren("Aprobados: ");
    const totalAprobados = document.createElement("b");
    totalAprobados.textContent = data.aprobados;
    aprobados.append(totalAprobados);

    desaprobados.replaceChildren("Desaprobados: ");
    const totalDesaprobados = document.createElement("b");
    totalDesaprobados.textContent = data.desaprobados;
    desaprobados.append(totalDesaprobados);

    if (origen === "offline") {
        errorMsg.textContent = "ℹ️ Modo offline activo: datos cargados desde respaldo local (abre con Live Server / htdocs para probar Axios sobre HTTP).";
        errorMsg.classList.remove("error");
    } else {
        errorMsg.textContent = "";
        errorMsg.classList.remove("error");
    }
});
