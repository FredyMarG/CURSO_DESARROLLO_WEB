// DevTools Lab — Pestaña Sources (Debugging)

// Obtiene la referencia DOM (sourcesOutput) para leer o actualizar su estado en la interfaz.
const sourcesOutput = document.getElementById("sourcesOutput");

// Función aplicarDescuento (recibiendo (precio, porcentaje)): encapsula esta lógica de Resources.
function aplicarDescuento(precio, porcentaje) {
    // Retorna precio - precio * (porcentaje / 100) como salida de la función actual.
    return precio - precio * (porcentaje / 100);
}

// Función calcularTotal (sin parámetros): encapsula esta lógica de Resources.
function calcularTotal() {
    // Inicializa acumulado con el valor 0 (estado reasignable) en Resources.
    let acumulado = 0;
    // Recorre la secuencia (let i = 1; i <= 10; i++) aplicando la lógica por iteración.
    for (let i = 1; i <= 10; i++) {
        // Ideal para practicar Conditional Breakpoint: i === 5
        acumulado += aplicarDescuento(i * 10, 10);
    }
    // Retorna acumulado como salida de la función actual.
    return acumulado;
}

document.getElementById("btnRunLoop").addEventListener("click", () => {
    // Asigna a total el resultado de calcularTotal() para su uso en Resources.
    const total = calcularTotal();
    sourcesOutput.textContent = `calcularTotal() completado.\nResultado final: $${total.toFixed(2)}`; // Actualiza contenido en el DOM
});

document.getElementById("btnDebugger").addEventListener("click", () => {
    // Constante contexto: construye el objeto de configuración o estado para Resources.
    const contexto = { usuario: "dev", paso: "inspección manual" };
    // Si DevTools está abierto, esta sentencia pausa aquí automáticamente:
    debugger;
    sourcesOutput.textContent = `Ejecución reanudada tras debugger; (${JSON.stringify(contexto)})`; // Actualiza contenido en el DOM
});
