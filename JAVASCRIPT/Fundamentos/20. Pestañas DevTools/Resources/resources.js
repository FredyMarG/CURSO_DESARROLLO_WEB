// DevTools Lab — Pestaña Sources (Debugging)

// Referencia el nodo "sourcesOutput" en sourcesOutput para leer entradas o reflejar cambios en pantalla.
const sourcesOutput = document.getElementById("sourcesOutput");

// Función aplicarDescuento (recibiendo (precio, porcentaje)): encapsula esta lógica de Resources.
function aplicarDescuento(precio, porcentaje) {
    // Entrega precio - precio * (porcentaje / 100) al invocador.
    return precio - precio * (porcentaje / 100);
}

// Función calcularTotal (sin parámetros): encapsula esta lógica de Resources.
function calcularTotal() {
    // Valor numérico inicial acumulado (0) usado como punto de partida o límite.
    let acumulado = 0;
    // Itera paso a paso sobre la colección o rango hasta agotar la condición.
    for (let i = 1; i <= 10; i++) {
        // Ideal para practicar Conditional Breakpoint: i === 5
        acumulado += aplicarDescuento(i * 10, 10);
    }
    // Entrega acumulado al invocador.
    return acumulado;
}

document.getElementById("btnRunLoop").addEventListener("click", () => {
    // Prepara total con el valor derivado de calcularTotal().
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
