/**
 * M50 · Laboratorio de cookies. La plantilla común conserva ruta, progreso, quiz y navegación.
 * Los únicos datos nativos son cookies de práctica con prefijo y ruta de este módulo.
 * En file:// se selecciona explícitamente un modelo efímero; no se simula éxito HTTP.
 */
(function () {
    "use strict";

    // La función se prueba con un documento controlado y con la API real en Chrome.
    function crearLaboratorioCookies(documento, ubicacion, ahora = Date.now) {
        const prefijo = "academy_m50_";
        // Limita el envío normal de las cookies al directorio educativo. Path no es una frontera de seguridad.
        const ruta = ubicacion.pathname.slice(0, ubicacion.pathname.lastIndexOf("/") + 1).replace(/;/g, "%3B") || "/";
        // file:// no ofrece un entorno HTTP reproducible; nunca afirmar que el modelo escribió una cookie.
        const modo = ubicacion.protocol === "file:" ? "modelo" : "nativo";
        const modelo = new Map(); // Pares y vencimiento independientes del documento real.

        function propias() {
            if (modo === "modelo") {
                // La práctica en memoria modela Max-Age y olvida todo al recargar.
                for (const [clave, dato] of modelo) if (dato.vence <= ahora()) modelo.delete(clave);
                return [...modelo].map(([clave, dato]) => [clave, dato.valor]);
            }
            // No mostrar ni exportar otras cookies visibles en el origen.
            return documento.cookie.split(";").map(par => par.trim())
                .filter(par => par.startsWith(prefijo) && par.indexOf("=") > prefijo.length)
                .map(par => [par.slice(0, par.indexOf("=")), par.slice(par.indexOf("=") + 1)]);
        }

        function clave(nombre) {
            // Un token ASCII acotado evita introducir separadores o atributos en el nombre.
            if (!/^[A-Za-z0-9_-]{1,48}$/.test(nombre)) throw new TypeError("Nombre: usa 1–48 letras ASCII, números, _ o -.");
            return prefijo + nombre;
        }

        function leer(nombre, codificar) {
            try {
                const k = clave(nombre);
                // El getter no informa ruta/dominio. No elegir arbitrariamente si hay varias coincidencias.
                const coincidencias = propias().filter(([key]) => key === k);
                if (coincidencias.length > 1) return { ok: false, mensaje: "Nombre ambiguo: comprueba las rutas en DevTools." };
                const par = coincidencias[0];
                if (!par) return { ok: true, valor: null };
                if (!codificar) return { ok: true, valor: par[1] };
                // El porcentaje mal formado puede lanzar URIError y no debe romper la página.
                return { ok: true, valor: decodeURIComponent(par[1]) };
            } catch (error) {
                return { ok: false, mensaje: error.message };
            }
        }

        function escribir(nombre, valor, edad, sameSite, secure, codificar) {
            try {
                const k = clave(nombre);
                // Convierte explícitamente la edad; un campo vacío o fraccionario no es válido.
                if (String(edad).trim() === "" || !Number.isSafeInteger(Number(edad)) || Number(edad) < 0)
                    throw new RangeError("Max-Age debe ser un entero no negativo.");
                const segundos = Number(edad);
                if (!["Lax", "Strict", "None"].includes(sameSite)) throw new TypeError("SameSite no válido.");
                if (sameSite === "None" && !secure) throw new Error("SameSite=None requiere Secure.");
                const v = codificar ? encodeURIComponent(valor) : String(valor); // Representación, no cifrado.
                // cookie-octet excluye controles, espacios, comas, comillas, punto y coma y barra inversa.
                if (!/^[\x21\x23-\x2b\x2d-\x3a\x3c-\x5b\x5d-\x7e]*$/.test(v))
                    throw new TypeError("Valor sin codificar inválido: activa encodeURIComponent.");
                const cadena = k + "=" + v + "; Max-Age=" + segundos + "; Path=" + ruta + "; SameSite=" + sameSite + (secure ? "; Secure" : "");
                if (modo === "modelo") {
                    if (segundos === 0) modelo.delete(k);
                    else modelo.set(k, { valor: v, vence: ahora() + segundos * 1000 });
                } else {
                    documento.cookie = cadena;
                }
                // El setter puede no lanzar aunque el navegador rechace la escritura.
                // Leer de vuelta acredita el valor observable, no la renovación del vencimiento.
                const observables = propias().filter(([key]) => key === k);
                const ok = segundos === 0 ? observables.length === 0 : observables.length === 1 && observables[0][1] === v;
                return { ok, cadena, mensaje: ok ? (segundos === 0 ? "Eliminación observable" : "Valor observable") :
                    "No se verificó la escritura/eliminación: revisa política, HTTPS, atributos y cuota." };
            } catch (error) {
                return { ok: false, mensaje: error.message };
            }
        }

        return {
            modo, prefijo,
            leer, escribir,
            listar() {
                try { return propias().map(([k, v]) => k + "=" + v).join("; ") || "(ninguna clave de práctica)"; }
                catch (error) { return "No se pudo leer el área de cookies: " + error.name; }
            }
        };
    }

    // Exporta solo la fábrica educativa, no un objeto con datos del navegador.
    if (typeof module !== "undefined" && module.exports) {
        module.exports = { crearLaboratorioCookies };
        return;
    }
    // Los nodos se trasladan a la plantilla visible conservando sus listeners.
    const by = id => document.getElementById(id);
    const nombre = by("ckName"), valor = by("ckValue"), edad = by("ckMaxAge");
    const sameSite = by("ckSameSite"), secure = by("ckSecure"), codificar = by("ckEncode");
    const salida = by("ckConsole"), laboratorio = crearLaboratorioCookies(document, location);

    function mostrar(texto) {
        salida.textContent = (laboratorio.modo === "modelo" ?
            "MODELO file:// (memoria, sin HTTP y se pierde al recargar)" :
            "API nativa · solo claves de práctica · resultado observable") +
            "\n" + texto + "\n\nCookies de práctica:\n" + laboratorio.listar();
    }
    function escribir(borrar = false) {
        // La identidad de borrado no depende de la opción SameSite seleccionada en el formulario.
        const resultado = laboratorio.escribir(nombre.value.trim(), borrar ? "" : valor.value,
            borrar ? 0 : edad.value, borrar ? "Lax" : sameSite.value, secure.checked, codificar.checked);
        mostrar((resultado.ok ? "Correcto: " : "No confirmado: ") + resultado.mensaje +
            (resultado.cadena ? "\nExpresión: document.cookie = " + JSON.stringify(resultado.cadena) : ""));
    }
    by("btnSetCookie").addEventListener("click", () => escribir());
    by("btnGetCookie").addEventListener("click", () => {
        const resultado = laboratorio.leer(nombre.value.trim(), codificar.checked);
        mostrar(resultado.ok ? (resultado.valor === null ? "No existe esa clave de práctica." : "Valor leído: " + resultado.valor) : "Error de lectura: " + resultado.mensaje);
    });
    by("btnDelCookie").addEventListener("click", () => escribir(true));
    by("presetTema").addEventListener("click", () => {
        nombre.value = "tema"; valor.value = "oscuro-neon"; edad.value = "86400";
        sameSite.value = "Lax"; secure.checked = false; codificar.checked = true; escribir();
    });
    by("presetEspecial").addEventListener("click", () => {
        nombre.value = "perfil"; valor.value = "María José; rol=admin"; edad.value = "3600";
        sameSite.value = "Lax"; secure.checked = false; codificar.checked = true; escribir();
    });
    by("presetBorrar").addEventListener("click", () => {
        const resultados = ["tema", "perfil"].map(n => laboratorio.escribir(n, "", 0, "Lax", false, true));
        mostrar(resultados.every(r => r.ok) ? "Presets eliminados del área de práctica." : "No se pudo confirmar la limpieza de los presets.");
    });
    mostrar("Listo. Las acciones solo afectan al prefijo " + laboratorio.prefijo + ".");

    // La plantilla mueve los nodos; restituye únicamente las clases de ámbito ya existentes.
    document.addEventListener("DOMContentLoaded", () => {
        salida.closest(".jr-card")?.classList.add("academy-js-module-content", "academy-js-simulator");
        document.querySelector(".jr-doc-slides")?.classList.add("academy-js-module-content");
    });
})();
