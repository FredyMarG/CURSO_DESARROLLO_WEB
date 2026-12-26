/**
 * EJERCICIO: validación de edad, horario y primer pase gratuito para entrar a una fiesta.
 * Depende de prompt y del DOM de esta actividad; evaluarEntradaFiesta no necesita navegador.
 */

/**
 * Evalúa todas las ramas de acceso a la fiesta (edad, horario y disponibilidad del primer pase gratis).
 * @param {number} edad - Edad declarada del visitante.
 * @param {number} time - Hora en formato decimal de madrugada (0 a 24).
 * @param {boolean} freeYaUsado - Indica si el único pase gratuito posterior a las 02:00 ya fue otorgado.
 * @returns {{ permitido: boolean, gratis: boolean, nuevoFree: boolean, mensaje: string, horaTexto: string }}
 */
function evaluarEntradaFiesta(edad, time, freeYaUsado) {
    if (!Number.isInteger(edad) || edad < 0) { // La edad se declara en años cumplidos.
        return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "Ingresa una edad entera válida.", horaTexto: "" };
    }
    if (edad < 18) { // La mayoría de edad incluye los 18 exactos.
        return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "Eres menor de edad, no puedes pasar.", horaTexto: "" };
    }
    if (!Number.isFinite(time) || time < 0 || time >= 24) { // Horas decimales de 0 (incluido) a 24 (excluido).
        return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "Ingresa una hora decimal válida desde 0 hasta menos de 24.", horaTexto: "" };
    }
    // Convierte hora decimal a minutos transcurridos; muestra HH:mm en formato 24 h.
    const minutosTotales = Math.floor(time * 60);
    const hh = String(Math.floor(minutosTotales / 60)).padStart(2, "0");
    const mm = String(minutosTotales % 60).padStart(2, "0");
    const horaTexto = `Son las ${hh}:${mm}`;
    if (time < 0.5) { // Antes de 00:30 no se permite el ingreso.
        return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "Es muy temprano, debes esperar a la hora de entrada (00:30).", horaTexto };
    }
    if (time < 2) { // Entre 00:30 y 02:00 la entrada es de pago.
        return { permitido: true, gratis: false, nuevoFree: freeYaUsado, mensaje: "Puedes entrar, pero debes pagar la entrada.", horaTexto };
    }
    if (time >= 2 && time < 7) { // La ventana de pase gratuito empieza a las 02:00 y termina antes de las 07:00.
        if (!freeYaUsado) { // Solo el primer adulto válido consume el pase.
            return { permitido: true, gratis: true, nuevoFree: true, mensaje: "Puedes entrar gratis porque eres la primera persona desde las 02:00.", horaTexto };
        }
        return { permitido: true, gratis: false, nuevoFree: true, mensaje: "Puedes entrar, pero debes pagar la entrada porque el pase gratuito ya fue otorgado.", horaTexto };
    }
    return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "La fiesta ya finalizó (horario de ingreso entre 00:30 y 07:00).", horaTexto };
}

// Convierte exclusivamente texto decimal completo. Cancelar y vacío no equivalen a cero.
function parseNumeroFiesta(raw) {
    if (typeof raw !== "string") return NaN; // prompt devuelve null al cancelar.
    const texto = raw.trim(); // Ignora espacios exteriores, no caracteres dentro del número.
    if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(texto)) return NaN; // Rechaza prefijos, signos y texto residual.
    return Number(texto); // La función de dominio valida tipo, rango e integridad.
}

let anos = typeof document !== "undefined" ? document.getElementById("edad") : null,
    msg = typeof document !== "undefined" ? document.getElementById("msg") : null,
    hora = typeof document !== "undefined" ? document.getElementById("hora") : null,
    sol = typeof document !== "undefined" ? document.getElementById("sol") : null,
    mainSol = typeof document !== "undefined" ? document.getElementById("main-sol") : null,
    free = false;

/**
 * Solicita edad y hora al usuario y muestra la decisión correspondiente en el DOM.
 */
const validarCliente = () => {
    const edad = parseNumeroFiesta(prompt("¿Cuál es tu edad en años cumplidos?")); // No acepta "18abc" ni trunca fracciones.
    if (anos) anos.textContent = Number.isInteger(edad) && edad >= 0 ? `Tienes ${edad} años` : "Edad no válida";
    const time = Number.isInteger(edad) && edad >= 18 ? parseNumeroFiesta(prompt("¿Qué hora es? (ej. 2.5 para 02:30)")) : 0; // Los menores no necesitan una hora.
    const res = evaluarEntradaFiesta(edad, time, free);
    free = res.nuevoFree; // Conserva el pase ante rechazo, lo consume solo con la entrada gratuita.
    if (hora) hora.textContent = res.horaTexto;
    if (msg) {
        msg.textContent = res.mensaje;
        msg.className = "academy-feedback-result " + (res.permitido ? "academy-feedback-success" : "academy-feedback-error");
    }
};

if (sol) {
    sol.addEventListener("click", () => {
        if (mainSol) mainSol.style.display = "block";
    });
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { evaluarEntradaFiesta, parseNumeroFiesta }; // Exporta la misma lógica para pruebas sin navegador.
}