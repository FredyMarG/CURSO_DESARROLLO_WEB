/**
 * Ejercicio 26 · Render por lotes del catálogo local.
 * fetch lee TODO el JSON una vez por visita; IntersectionObserver difiere las tarjetas.
 * La carga manual funciona sin observador. Los comentarios solo existen en la vista.
 */
"use strict";

// Separa el cálculo del lote de la red y el DOM para poder probar límites sin navegador.
function siguienteLote(datos, inicio, cantidad) {
    if (!Array.isArray(datos) || !Number.isInteger(inicio) || inicio < 0 || inicio > datos.length || !Number.isInteger(cantidad) || cantidad < 1) {
        throw new TypeError("Lote inválido"); // Un índice incorrecto no se interpreta como fin del catálogo.
    }
    const registros = datos.slice(inicio, inicio + cantidad); // No modifica el arreglo original.
    const siguiente = inicio + registros.length; // Avanza por lo realmente disponible, no por la cantidad solicitada.
    return {registros,siguiente,fin:siguiente === datos.length};
}
if (typeof module !== "undefined" && module.exports) module.exports = {siguienteLote}; // Expone el cálculo puro a Node para probarlo sin DOM.

if (typeof document !== "undefined") { // Mantiene la parte interactiva exclusivamente en el navegador.
    const lista = document.querySelector(".publicaciones"), hud = document.getElementById("lazyHud"); // Destinos del lote y de su estado textual.
    const cargarBtn = document.getElementById("lazyLoadMore"), auto = document.getElementById("lazyAuto"); // Controles alternativos para el mismo flujo.
    let datos = null, indice = 0, lotes = 0, cargando = false, fin = false, centinela = null;
    // Se mantiene una sola petición/lote activo y la referencia a la última tarjeta.
    const modoNativo = typeof window.IntersectionObserver === "function";
    let observer = null, animacion = null;

    function publicarEstado(mensaje, error = false) {
        hud.textContent = mensaje + " · Lotes: " + lotes + " · Publicaciones: " + indice; // Refleja solo resultados ya insertados.
        hud.classList.toggle("academy-feedback-error",error); // Retira el estado de error al recuperarse.
        cargarBtn.disabled = cargando || fin; // Evita clics duplicados y acciones después del final.
        cargarBtn.textContent = fin ? "Catálogo completo" : cargando ? "Cargando…" : error ? "Reintentar carga" : "Cargar más";
    }
    function desconectar() {
        if (observer) observer.disconnect();
        if (animacion) animacion.disconnect();
        observer = null;animacion = null; // Las referencias antiguas no se reutilizan al regresar.
    }
    function conectar() {
        if (!modoNativo) {
            auto.checked = false;auto.disabled = true;
            return; // La vía manual sigue accesible sin fabricar eventos.
        }
        observer = new IntersectionObserver(entries => {
            // Solo la tarjeta actualmente vigilada puede iniciar otro lote.
            if (auto.checked && !cargando && !fin && entries.some(e => e.target === centinela && e.isIntersecting)) cargar(4);
        });
        animacion = new IntersectionObserver((entries, instancia) => {
            for (const entry of entries) {
                if (!entry.isIntersecting || entry.intersectionRatio < 0.1) continue; // El umbral por sí solo no equivale a intersección.
                entry.target.classList.add("visible");instancia.unobserve(entry.target); // La animación se activa como máximo una vez por tarjeta.
            }
        },{threshold:0.1});
    }

    function crearPublicacion(registro, n) {
        const card = document.createElement("article"), h = document.createElement("h3"), p = document.createElement("p");
        card.className = "publicacion"; // La tarjeta es legible antes de animar; la clase visible solo inicia el efecto.
        h.textContent = registro.nombre;p.textContent = registro.contenido; // Transfiere ambos campos como texto, incluso si contienen etiquetas.
        const form = document.createElement("form"), input = document.createElement("input"), btn = document.createElement("button");
        const comentarios = document.createElement("ul"), estado = document.createElement("p");
        form.className = "comentarios";input.className = "comentario";btn.className = "enviar";
        input.type = "text";input.maxLength = 200;input.placeholder = "Introduce un comentario";
        input.setAttribute("aria-label","Comentario para publicación " + n); // Distingue cada campo para tecnologías de asistencia.
        btn.type = "submit";btn.textContent = "Añadir";
        comentarios.className = "comentarios-locales";comentarios.setAttribute("aria-label","Comentarios locales de publicación " + n);
        estado.setAttribute("role","status");
        form.append(input,btn);card.append(h,p,form,estado,comentarios); // El formulario nativo acepta Enter y clic.
        form.addEventListener("submit", event => {
            event.preventDefault(); // Agrega un comentario en esta vista, nunca envía una petición.
            const valor = input.value.trim(); // Descarta espacios en blanco antes de validar.
            if (!valor) {
                input.setAttribute("aria-invalid","true");estado.textContent = "Escribe un comentario.";input.focus();return;
            }
            const li = document.createElement("li"); // El nuevo comentario tiene estructura de lista.
            li.textContent = valor; // El contenido introducido no interpreta etiquetas.
            comentarios.append(li);input.value = "";input.removeAttribute("aria-invalid");
            estado.textContent = "Comentario añadido en esta visita; no se envía ni persiste.";input.focus();
        });
        return card;
    }

    function observarUltima() {
        if (observer) observer.disconnect(); // Evita repetir la suscripción del lote anterior.
        if (observer && auto.checked && !cargando && !fin && centinela) observer.observe(centinela);
    }

    async function cargar(cantidad) {
        if (cargando || fin) return; // Ignora callbacks y pulsaciones repetidos.
        cargando = true;publicarEstado("Leyendo catálogo");
        if (observer) observer.disconnect(); // Ignora notificaciones hasta completar la operación.
        try {
            if (!datos) {
                const request = await fetch("informacion.txt"); // Requiere HTTP local; no pide páginas remotas.
                if (!request.ok) throw new Error("HTTP " + request.status); // Fetch no rechaza por sí mismo un 4xx/5xx.
                const json = await request.json(); // El archivo local completo llega en esta petición.
                if (!Array.isArray(json.content) || json.content.some(item => !item || typeof item.nombre !== "string" || typeof item.contenido !== "string")) {
                    throw new Error("Catálogo inválido");
                }
                datos = json.content; // Solo se conserva la respuesta válida.
            }
            const lote = siguienteLote(datos,indice,cantidad); // Función pura que determina el límite y el final.
            const fragment = document.createDocumentFragment(), nuevas = [];
            lote.registros.forEach((registro,i) => {
                const card = crearPublicacion(registro,indice+i+1); // Numera controles con el índice global.
                fragment.append(card);nuevas.push(card);
            });
            lista.append(fragment); // Una inserción por lote; ahora los objetivos pertenecen al DOM.
            indice = lote.siguiente;fin = lote.fin; // Confirma avances después de insertar en el DOM.
            if (nuevas.length) lotes++; // Un catálogo vacío no cuenta como lote.
            nuevas.forEach(card => { if (animacion) animacion.observe(card); });
            centinela = nuevas.at(-1) || centinela; // La última tarjeta sustituye el objetivo anterior.
            if (fin) {
                const final = document.createElement("h3");
                final.className = "sin-mas academy-feedback-result academy-feedback-success";
                final.textContent = "No hay más publicaciones";
                lista.append(final);if (observer) observer.disconnect();
            }
            cargando = false;
            publicarEstado(fin ? "Catálogo completo" : auto.checked && modoNativo ? "Carga automática activa" : "Carga manual");
            observarUltima();
        } catch (error) {
            cargando = false; // No adelanta los contadores tras un fallo de red/JSON.
            publicarEstado("No se pudo cargar: " + error.message + (location.protocol === "file:" ? ". Abre con HTTP local." : ""),true);
        }
    }
    auto.addEventListener("change",() => {
        if (!cargando && !fin) {publicarEstado(auto.checked ? "Carga automática activa" : "Carga manual");observarUltima();}
    });
    cargarBtn.addEventListener("click",() => cargar(indice === 0 ? 5 : 4)); // Reintenta el primer lote o continúa con cuatro.
    window.addEventListener("pagehide",desconectar); // Libera observadores al salir, incluso con la caché de navegación.
    window.addEventListener("pageshow",event => {if(event.persisted){conectar();observarUltima();}});
    conectar();cargar(5); // Primer lote explícito; las siguientes llamadas respetan el bloqueo.
}
