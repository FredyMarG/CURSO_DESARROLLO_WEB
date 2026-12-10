// DevTools Lab — Pestaña Sources (Debugging)

// Obtiene la referencia DOM (sourcesOutput) para leer o actualizar su estado en la interfaz.
const sourcesOutput = document.getElementById("sourcesOutput");

// Función aplicarDescuento(precio, porcentaje): ejecuta esta operación dentro de resources.js.
function aplicarDescuento(precio, porcentaje) {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return precio - precio * (porcentaje / 100);
}

// Función calcularTotal(sin parámetros): ejecuta esta operación dentro de resources.js.
function calcularTotal() {
    // Declara la variable acumulado con su valor inicial para utilizarla en este bloque lógico.
    let acumulado = 0;
    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (let i = 1; i <= 10; i++) {
        // Ideal para practicar Conditional Breakpoint: i === 5
        acumulado += aplicarDescuento(i * 10, 10);
    }
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return acumulado;
}

document.getElementById("btnRunLoop").addEventListener("click", () => {
    // Declara la constante total con su valor inicial para utilizarla en este bloque lógico.
    const total = calcularTotal();
    sourcesOutput.textContent = `calcularTotal() completado.\nResultado final: $${total.toFixed(2)}`; // Actualiza contenido en el DOM
});

document.getElementById("btnDebugger").addEventListener("click", () => {
    // Declara la constante contexto con su valor inicial para utilizarla en este bloque lógico.
    const contexto = { usuario: "dev", paso: "inspección manual" };
    // Si DevTools está abierto, esta sentencia pausa aquí automáticamente:
    debugger;
    sourcesOutput.textContent = `Ejecución reanudada tras debugger; (${JSON.stringify(contexto)})`; // Actualiza contenido en el DOM
});
