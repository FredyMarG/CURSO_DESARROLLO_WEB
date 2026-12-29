/**
 * @file main.js
 * @description Lógica del ejercicio 19: Notas de Cofla (JavaScript, Intermedio).
 * Simula la consulta asíncrona de materias y calificaciones almacenadas
 * en un arreglo local (sin servidor ni HTTP real) mediante Promesas y async/await,
 * renderizando progresivamente los resultados en el DOM.
 * @author Curso de Desarrollo Web
 */

// ==========================================================================
// 1. REFERENCIAS A ELEMENTOS DEL DOM
// ==========================================================================

// Contenedor principal donde se inyectará dinámicamente el HTML de cada materia
const materiasHTML = document.querySelector(".materias");

// Botón de interacción que inicia la visualización y consulta de notas
const button = document.querySelector("#aceptar");

// Contenedor de la sección de solución (oculto inicialmente por el atributo hidden)
const solucion = document.querySelector("#solucion");
// Escenario explícito de prueba sin servidor.
const escenario = document.getElementById("coflaEscenario");


// ==========================================================================
// 2. FUENTE DE DATOS (Simulación de Base de Datos en Servidor Remoto)
// ==========================================================================

/**
 * Arreglo de objetos que simula el registro académico del estudiante en la base de datos.
 * Cada objeto contiene el nombre de la asignatura y su respectiva calificación final.
 */
const materias = [
    {
        nombre: "Fisica 4",
        nota: 7
    },
    {
        nombre: "Calculo 4",
        nota: 8
    },
    {
        nombre: "Base de Datos 4",
        nota: 9
    },
    {
        nombre: "Matemáticas Discretas 3",
        nota: 7
    },
    {
        nombre: "Programación 4",
        nota: 8
    }
];


// ==========================================================================
// 3. PETICIÓN ASÍNCRONA SIMULADA (PROMESAS)
// ==========================================================================

/**
 * Simula la espera y el rechazo de una consulta; solo acepta un índice entero del arreglo.
 * Utiliza un temporizador fijo para representar una espera de red, sin petición real.
 * 
 * @param {number} id - Posición o índice de la materia en el arreglo.
 * @returns {Promise<Object>} Promesa que resuelve con el objeto de la materia si existe,
 *                            o rechaza con un mensaje de error si no se encuentra.
 */
const obtenerMateria = (id) => {
    // Devuelve la promesa inmediatamente, antes de que finalice el temporizador.
    return new Promise((resolve, reject) => {
        // Rechaza índices inválidos antes de leer el arreglo; length y propiedades heredadas no son materias.
        if (!Number.isInteger(id) || id < 0 || id >= materias.length) {
            reject(new Error("La materia no existe"));
            return; // No programa ninguna consulta si el índice no cumple el contrato.
        }
        const materia = materias[id]; // El índice comprobado corresponde a un registro de datos.
        // Solicita una espera de 150 ms; el entorno puede demorar más.
        setTimeout(() => {
            resolve(materia); // Cumple la promesa con ese registro simulado.
        }, 150);
    });
};


// ==========================================================================
// 4. CONSUMO ASÍNCRONO Y RENDERIZADO EN EL DOM (ASYNC / AWAIT)
// ==========================================================================

/**
 * Función asíncrona que itera sobre la colección de materias, espera la resolución
 * de cada petición de forma secuencial y construye la interfaz visual dinámicamente.
 */
const devolverMaterias = async () => {
    // Sustituye la salida anterior por un encabezado de texto.
    const heading = document.createElement("h2");
    heading.textContent = "Notas Cofla — Consultando...";
    materiasHTML.replaceChildren(heading);
    // Valor numérico inicial sumaNotas (0) usado como punto de partida o límite.
    let sumaNotas = 0;

    // Recorremos secuencialmente todas las materias disponibles
    for (let i = 0; i < materias.length; i++) {
        // Prepara item con el valor derivado de await obtenerMateria(i).
        const item = await obtenerMateria(i);
        sumaNotas += item.nota;

        // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
        const row = document.createElement("div");
        row.className = "materia academy-progress-row";

        // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
        const nombreEl = document.createElement("div");
        nombreEl.className = "nombre";
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        nombreEl.textContent = item.nombre;

        // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
        const notaEl = document.createElement("div");
        notaEl.className = "nota";
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        notaEl.textContent = `${item.nota} / 10`;

        row.append(nombreEl, notaEl);
        materiasHTML.appendChild(row);
    }

    // Prepara promedio con el valor derivado de (sumaNotas / materias.length).toFixed(2).
    const promedio = (sumaNotas / materias.length).toFixed(2);
    // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
    const resumen = document.createElement("div");
    resumen.className = "materia academy-feedback-result academy-feedback-success";
    // El resumen hereda el componente compartido de resultado.
    const nombreResumen = document.createElement("div");
    nombreResumen.className = "nombre";
    const titulo = document.createElement("strong");
    titulo.textContent = "Promedio General";
    nombreResumen.append(titulo);
    const valorResumen = document.createElement("div");
    valorResumen.className = "nota";
    const valor = document.createElement("strong");
    valor.textContent = promedio;
    valorResumen.append(valor);
    resumen.append(nombreResumen, valorResumen);
    materiasHTML.appendChild(resumen);
    // El encabezado original marca la finalización de las cinco consultas.
    heading.textContent = "Notas Cofla (Completado)";
};

// Bandera booleana cargandoMaterias (false) que controla el estado activo de esta operación.
let cargandoMaterias = false;

// Escucha el evento "click" en button para actualizar el estado y la vista ante la interacción.
button.addEventListener("click", async () => {
    // Bifurca la lógica cuando se cumple (cargandoMaterias).
    if (cargandoMaterias) return;
    cargandoMaterias = true;
    const recuperarFoco = document.activeElement === button; // Recuerda si se inició desde el botón enfocado.
    button.disabled = true;
    escenario.disabled = true; // Conserva el escenario durante la consulta.
    button.textContent = "Consultando notas…";
    materiasHTML.setAttribute("aria-busy", "true");

    solucion.hidden = false; // Muestra el panel común.

    // Captura rechazos de las consultas; finally restaura los controles tanto si hay éxito como error.
    try {
        // Aguarda la resolución de la promesa (devolverMaterias()) antes de procesar el resultado.
        if (escenario.value === "error") await obtenerMateria(99);
        await devolverMaterias();
    } catch (error) {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        materiasHTML.textContent = "No se pudieron consultar las notas: " + error.message;
    } finally {
        cargandoMaterias = false;
        button.disabled = false;
        escenario.disabled = false; // Permite recuperar tras el rechazo.
        button.textContent = "👀 Solución";
        materiasHTML.setAttribute("aria-busy", "false");
        // Si deshabilitar el botón hizo perder el foco, devuélvelo; no interrumpas a quien navegó a otro control.
        if (recuperarFoco && (document.activeElement === document.body || document.activeElement === button)) {
            button.focus();
        }
    }
});