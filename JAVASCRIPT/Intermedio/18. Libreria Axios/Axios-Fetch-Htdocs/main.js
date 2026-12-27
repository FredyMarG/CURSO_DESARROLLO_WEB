// Práctica M39: compara el modelo local con POST real opcional y GET del archivo local. Depende del DOM, Fetch nativo y Axios solo si se carga expresamente.
// Busca el formulario usado para enviar los datos del usuario.
const formulario = document.querySelector("#user-form");
// Busca el botón que envía el formulario con el cliente seleccionado.
const botonEnviar = document.querySelector("#submit-button");
// Busca el contenedor visual que indica el estado de la petición.
const areaEstado = document.querySelector("#request-status");
// Busca el texto accesible donde se muestra el mensaje de estado.
const mensajeEstado = document.querySelector("#status-message");
// Busca el elemento de código que mostrará la respuesta JSON del servidor.
const salidaRespuesta = document.querySelector("#response-output code");
// Busca el texto que explica el cliente HTTP seleccionado.
const descripcionCliente = document.querySelector("#client-description");
// Busca los botones que permiten alternar entre Fetch y Axios.
const opcionesCliente = document.querySelectorAll(".client-option");
// Busca el botón que consulta el nombre guardado en el archivo local.
const botonNombre = document.querySelector("#nombre");
// Busca el botón que consulta la edad guardada en el archivo local.
const botonEdad = document.querySelector("#edad");
// Busca el elemento donde se mostrará el nombre obtenido.
const salidaNombre = document.querySelector(".nombre");
// Busca el elemento donde se mostrará la edad obtenida.
const salidaEdad = document.querySelector(".edad");

// Define la dirección del servicio de prueba para crear usuarios.
const urlUsuarios = "https://jsonplaceholder.typicode.com/users";
// Guarda el texto explicativo asociado a cada cliente HTTP.
const descripcionesCliente = {
    // Describe Fetch, que ya está incluido en los navegadores modernos.
    fetch: "Fetch viene integrado en el navegador; hay que comprobar manualmente si la respuesta HTTP fue exitosa.",
    // Describe Axios y su manejo automático de JSON y errores HTTP.
    axios: "Axios es una biblioteca externa; transforma el cuerpo según configuración y rechaza estados fuera de 2xx por defecto."
}; // Termina el objeto con las descripciones de los clientes.

// Selecciona Fetch como cliente inicial de la demostración.
let clienteSeleccionado = "fetch";
const modo = document.querySelector("#request-mode"); // Distingue modelo y petición verdadera.
const loadButton = document.querySelector("#loadAxiosOptional");
const dependencyStatus = document.querySelector("#axiosDependencyStatus");
// Se pide la biblioteca sólo bajo acción explícita; no es requisito del modo local.
loadButton.addEventListener("click", () => {
    if (typeof window.axios !== "undefined") { dependencyStatus.textContent = "Axios disponible."; return; }
    loadButton.disabled = true;
    dependencyStatus.textContent = "Cargando biblioteca externa…";
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/axios@1/dist/axios.min.js";
    let done = false;
    const finish = ok => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        loadButton.disabled = false;
        if (!ok) script.remove();
        dependencyStatus.textContent = ok ? "Axios disponible." : "Axios no disponible; utiliza el modo local o Fetch.";
    };
    const timer = setTimeout(() => finish(false), 10000);
    script.addEventListener("load", () => finish(typeof window.axios !== "undefined"), {once:true});
    script.addEventListener("error", () => finish(false), {once:true});
    document.head.append(script);
});

// Recorre cada opción para registrar su interacción de clic.
opcionesCliente.forEach((opcion) => { // Inicia el registro de opciones.
    // Ejecuta este código cuando se selecciona Fetch o Axios.
    opcion.addEventListener("click", () => { // Inicia el controlador del clic.
        // Actualiza el cliente que se usará al enviar el formulario.
        clienteSeleccionado = opcion.dataset.client;

        // Recorre las opciones para actualizar su estado visual y accesible.
        opcionesCliente.forEach((elemento) => { // Inicia la actualización de opciones.
            // Prepara seleccionado con el valor derivado de elemento === opcion.
            const seleccionado = elemento === opcion;
            // Añade o quita el estilo visual de selección.
            elemento.classList.toggle("is-selected", seleccionado);
            // Informa a tecnologías de asistencia si el botón está seleccionado.
            elemento.setAttribute("aria-pressed", String(seleccionado));
        }); // Termina la actualización visual y accesible de las opciones.

        // Muestra la descripción del cliente que quedó seleccionado.
        descripcionCliente.textContent = descripcionesCliente[clienteSeleccionado];
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        botonEnviar.querySelector("span:first-child").textContent = `Enviar con ${clienteSeleccionado === "axios" ? "Axios" : "Fetch"}`;
    }); // Termina el controlador del clic de una opción.
}); // Termina el registro de eventos de las opciones.

// Escucha el envío del formulario para iniciar la petición HTTP.
formulario.addEventListener("submit", async (evento) => { // Inicia el controlador asíncrono del formulario.
    // Evita que el navegador recargue la página al enviar el formulario.
    evento.preventDefault();
    if (botonEnviar.disabled) return; // Bloquea reenvíos por teclado o eventos programáticos.
    const externo = modo.value === "external"; // Captura la opción para toda la operación.

    // Lee los campos del formulario como pares nombre y valor.
    const datosFormulario = new FormData(formulario);
    // Prepara los datos con los nombres de propiedades que espera el servicio.
    const usuario = {
        // Obtiene y elimina espacios sobrantes del nombre ingresado.
        name: datosFormulario.get("name").trim(),
        // Obtiene y elimina espacios sobrantes de la ocupación ingresada.
        job: datosFormulario.get("job").trim()
    }; // Termina el objeto de datos del usuario.

    if (!usuario.name || !usuario.job) {
        actualizarEstado("error", "Escribe nombre y ocupación ficticios, no sólo espacios.");
        salidaRespuesta.textContent = "No se envió ningún dato.";
        return;
    }
    // El modelo local no usa Axios ni presupone un servidor de escritura.
    if (!externo) {
        salidaRespuesta.textContent = JSON.stringify({ ...usuario, id: 1 }, null, 2);
        actualizarEstado("success", "Modelo local · 201 hipotético, sin transmisión ni creación real.");
        return;
    }
    // Comunica qué cliente está enviando la petición.
    actualizarEstado("loading", `Enviando datos con ${clienteSeleccionado === "axios" ? "Axios" : "Fetch"}...`);
    // Deshabilita el botón mientras se procesa el envío.
    botonEnviar.disabled = true;
    modo.disabled = true; // No permite cambiar el alcance de una petición en curso.
    // Deshabilita las opciones para no cambiar el cliente durante la petición.
    opcionesCliente.forEach((opcion) => { // Inicia el bloqueo de las opciones.
        // Impide que se pulse esta opción mientras se envían los datos.
        opcion.disabled = true;
    }); // Termina el bloqueo de las opciones.
    // Indica en el panel de respuesta que la petición está en curso.
    salidaRespuesta.textContent = "Procesando petición...";

    const controller = new AbortController();
    const plazo = setTimeout(() => controller.abort(new DOMException("Tiempo agotado", "TimeoutError")), 10000);
    // Inicia el bloque que gestiona el resultado y los posibles errores.
    try { // Comienza la operación de red.
        // Ejecuta esta operación dentro del flujo interactivo (let respuesta;).
        let respuesta;

        // Compara valor y tipo sin coerción implícita (clienteSeleccionado === "axios").
        if (clienteSeleccionado === "axios") { // Inicia la rama de Axios.
            // Compara valor y tipo sin coerción implícita (typeof axios === "undefined").
            if (typeof axios === "undefined") { // Inicia la comprobación de Axios.
                // Informa de forma explícita que no se pudo cargar Axios.
                throw new Error("Axios no disponible. Carga la biblioteca explícitamente o elige Fetch.");
            } // Termina la comprobación de disponibilidad de Axios.

            // Envía los datos con Axios y limita la espera a diez segundos.
            const resultado = await axios.post(urlUsuarios, usuario, {
                // Ejecuta esta operación dentro del flujo interactivo (headers: { "Content-Type": "application/json).
                headers: { "Content-Type": "application/json" },
                // Cancela la petición si tarda más de diez segundos.
                timeout: 10000,
                signal: controller.signal
            }); // Termina la petición POST realizada con Axios.
            // Conserva el estado HTTP y los datos de la respuesta de Axios.
            respuesta = { status: resultado.status, data: resultado.data };
        } else { // Inicia la rama de Fetch.
            // Envía una petición POST con los datos del usuario en formato JSON.
            const resultado = await fetch(urlUsuarios, {
                // Indica que se enviarán datos para crear un recurso.
                method: "POST",
                // Ejecuta esta operación dentro del flujo interactivo (headers: { "Content-Type": "application/json).
                headers: { "Content-Type": "application/json" },
                // Convierte el objeto del usuario a texto JSON para enviarlo.
                body: JSON.stringify(usuario),
                signal: controller.signal
            }); // Termina la petición POST realizada con Fetch.
            // Conserva el estado HTTP aunque el error tenga HTML o no tenga cuerpo.
            if (!resultado.ok) {
                salidaRespuesta.textContent = await resultado.text();
                throw new Error("La solicitud falló con el estado HTTP " + resultado.status + ".");
            }
            const datos = resultado.status === 204 || resultado.status === 205 ? null : await resultado.json();
            respuesta = { status: resultado.status, data: datos };
        } // Termina la selección entre Axios y Fetch.

        // Muestra los datos recibidos como JSON con sangría legible.
        salidaRespuesta.textContent = JSON.stringify(respuesta.data, null, 2);
        // Indica que la petición terminó correctamente y muestra su estado HTTP.
        actualizarEstado("success", `Respuesta recibida correctamente (HTTP ${respuesta.status}).`);
    } catch (error) { // Captura errores HTTP, de red o de configuración.
        // Bifurca la lógica cuando se cumple (error.response).
        if (error.response) { // Inicia el manejo de errores de respuesta Axios.
            // Muestra los detalles JSON que acompañan la respuesta fallida.
            salidaRespuesta.textContent = JSON.stringify(error.response.data, null, 2);
            // Informa el código HTTP de la respuesta de error.
            actualizarEstado("error", `La solicitud falló con el estado HTTP ${error.response.status}.`);
        } else { // Maneja errores sin una respuesta HTTP disponible.
            // Evita reemplazar detalles existentes salvo que siga el texto de carga.
            if (!salidaRespuesta.textContent || salidaRespuesta.textContent === "Procesando petición...") { // Inicia la comprobación del panel.
                // Muestra el mensaje del error en el panel de respuesta.
                salidaRespuesta.textContent = error.message;
            } // Termina la comprobación del contenido del panel.
            // Muestra el mensaje del error o uno general si no existe.
            actualizarEstado("error", error.message || "No fue posible completar la petición.");
        } // Termina el manejo alternativo de errores.
    } finally { // Esta sección se ejecuta tanto si hay éxito como si hay error.
        clearTimeout(plazo); // Evita un timeout tardío después de terminar.
        modo.disabled = false;
        // Reactiva el botón principal cuando termina la petición.
        botonEnviar.disabled = false;
        // Reactiva las opciones para permitir elegir el cliente otra vez.
        opcionesCliente.forEach((opcion) => { // Inicia la reactivación de opciones.
            // Permite volver a pulsar esta opción de cliente HTTP.
            opcion.disabled = false;
        }); // Termina la reactivación de las opciones.
    } // Termina la gestión de la petición y sus estados.
}); // Termina el controlador de envío del formulario.

// Actualiza el estilo visual y el texto accesible del estado actual.
function actualizarEstado(tipo, mensaje) { // Declara el ayudante para actualizar estados.
    // Cambia las clases CSS según el estado, por ejemplo éxito o error.
    areaEstado.className = `status status-${tipo}`;
    // Inserta el mensaje de estado como texto seguro.
    mensajeEstado.textContent = mensaje;
} // Termina la función que actualiza el estado.

// Consulta un campo específico del archivo y lo muestra en su propia salida.
async function cargarDato(propiedad, salida, boton) { // Declara el cargador compartido de campos.
    // Deshabilita solo el botón que inició esta consulta.
    boton.disabled = true;
    // Indica en el campo correspondiente que la lectura está en curso.
    salida.textContent = "Cargando...";

    // Inicia la lectura del archivo y el manejo de posibles errores.
    try { // Comienza la petición del archivo de información.
        // Solicita el archivo local que contiene el nombre y la edad.
        const respuesta = await fetch("informacion.txt", {signal: AbortSignal.timeout(5000)});
        // Corta la ejecución temprana si falta respuesta.ok para evitar referencias nulas.
        if (!respuesta.ok) { // Inicia la validación de la respuesta.
            // Informa del código HTTP si no se pudo leer el archivo.
            throw new Error(`No se pudo leer informacion.txt (HTTP ${respuesta.status}).`);
        } // Termina la validación de la respuesta.

        // Convierte el JSON del archivo en un objeto JavaScript.
        const informacion = await respuesta.json();
        // Corta la ejecución temprana si falta (propiedad in informacion para evitar referencias nulas.
        if (!informacion || typeof informacion !== "object" || !Object.hasOwn(informacion, propiedad)) { // Inicia la validación del campo solicitado.
            // Informa qué propiedad falta en el archivo de datos.
            throw new Error(`No se encontró el campo "${propiedad}" en informacion.txt.`);
        } // Termina la validación del campo solicitado.

        // Actualiza solo la salida del nombre o la edad seleccionada.
        salida.textContent = informacion[propiedad];
    } catch (error) { // Captura errores de red, HTTP o formato JSON.
        // Muestra el error en el campo que corresponde al botón pulsado.
        salida.textContent = error.message || "No fue posible cargar la información.";
    } finally { // Reactiva el botón después de completar la consulta.
        // Reactiva únicamente el botón que inició la lectura.
        boton.disabled = false;
    } // Termina la gestión de la lectura del campo.
} // Termina la función que carga un dato individual.

// Al pulsar este botón, consulta y actualiza únicamente el nombre.
botonNombre.addEventListener("click", () => cargarDato("Nombre", salidaNombre, botonNombre));
// Al pulsar este botón, consulta y actualiza únicamente la edad.
botonEdad.addEventListener("click", () => cargarDato("Edad", salidaEdad, botonEdad));
