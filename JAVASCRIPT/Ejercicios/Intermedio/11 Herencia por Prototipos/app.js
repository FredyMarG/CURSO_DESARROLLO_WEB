/**
 * Demuestra la cadena de prototipos con Object.create y Object.hasOwn.
 */
(function () {
    const select = document.getElementById("ex22a-prop");
    const btn = document.getElementById("ex22a-run");
    const salida = document.getElementById("ex22a-out");
    if (!btn || !salida) return;

    // Prototipo base compartido sin duplicar métodos en cada instancia.
    const vehiculoProto = {
        tipo: "Transporte",
        describir() {
            return `${this.marca} (${this.tipo})`;
        }
    };

    // Crea la instancia enlazada al prototipo vehiculoProto.
    const bici = Object.create(vehiculoProto);
    bici.marca = "Orbea";

    btn.addEventListener("click", () => {
        const clave = select.value;
        const esPropia = Object.hasOwn(bici, clave);
        const enCadena = clave in bici;
        const origen = esPropia
            ? "Propiedad propia de la instancia"
            : enCadena
                ? (Object.hasOwn(vehiculoProto, clave) ? "Heredada de vehiculoProto" : "Heredada de Object.prototype")
                : "No encontrada en la cadena de prototipos";
        salida.className = "output academy-feedback-result academy-feedback-success"; // Identifica el estado de la práctica con la plantilla global.
        salida.textContent = `Clave "${clave}": Object.hasOwn = ${esPropia} | en cadena (in) = ${enCadena} | Origen: ${origen}`;
    });
})();
