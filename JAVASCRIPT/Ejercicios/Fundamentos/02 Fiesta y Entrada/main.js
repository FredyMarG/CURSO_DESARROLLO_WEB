/**
 * EJERCICIO: validación de edad, horario y primer pase gratuito para entrar a una fiesta.
 */

/**
 * Evalúa todas las ramas de acceso a la fiesta (edad, horario y disponibilidad del primer pase gratis).
 * @param {number} edad - Edad declarada del visitante.
 * @param {number} time - Hora en formato decimal de madrugada (0 a 24).
 * @param {boolean} freeYaUsado - Indica si el único pase gratuito posterior a las 02:00 ya fue otorgado.
 * @returns {{ permitido: boolean, gratis: boolean, nuevoFree: boolean, mensaje: string, horaTexto: string }}
 */
function evaluarEntradaFiesta(edad, time, freeYaUsado) {
    if (!Number.isFinite(edad) || edad < 0) {
        return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "Ingresa una edad numérica válida.", horaTexto: "" };
    }
    if (edad < 18) {
        return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "Eres menor de edad, no puedes pasar.", horaTexto: "" };
    }
    if (!Number.isFinite(time) || time < 0 || time >= 24) {
        return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "Ingresa una hora válida entre 0 y 23.99.", horaTexto: "" };
    }
    const horaTexto = `Son las ${time}:00 AM`;
    if (time < 0.5) {
        return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "Es muy temprano, debes esperar a la hora de entrada (00:30 AM).", horaTexto };
    }
    if (time < 2) {
        return { permitido: true, gratis: false, nuevoFree: freeYaUsado, mensaje: "Puedes entrar, pero debes pagar la entrada.", horaTexto };
    }
    if (time >= 2 && time < 7) {
        if (!freeYaUsado) {
            return { permitido: true, gratis: true, nuevoFree: true, mensaje: "Puedes entrar gratis porque eres la primera persona después de las 02:00 AM.", horaTexto };
        }
        return { permitido: true, gratis: false, nuevoFree: true, mensaje: "Puedes entrar, pero debes pagar la entrada porque el pase gratuito ya fue otorgado.", horaTexto };
    }
    return { permitido: false, gratis: false, nuevoFree: freeYaUsado, mensaje: "La fiesta ya finalizó (horario de ingreso entre 00:30 y 07:00 AM).", horaTexto };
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
    const edad = parseInt(prompt("¿Cuál es tu edad?"), 10);
    if (anos) anos.textContent = Number.isFinite(edad) ? `Tienes ${edad} años` : "Edad no válida";
    const time = Number.isFinite(edad) && edad >= 18 ? parseFloat(prompt("¿Qué hora es? (ej. 2.5 para 02:30 AM)")) : 0;
    const res = evaluarEntradaFiesta(edad, time, free);
    free = res.nuevoFree;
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
    module.exports = { evaluarEntradaFiesta };
}