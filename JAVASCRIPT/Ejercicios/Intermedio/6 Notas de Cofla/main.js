/**
 * @file main.js
 * @description Lógica del Ejercicio 6: Notas de Cofla (JavaScript Mid Level).
 * Simula la consulta asíncrona de materias y calificaciones almacenadas
 * en un servidor remoto mediante el uso de Promesas (Promise) y Async/Await,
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

// Contenedor de la sección de solución (oculto inicialmente mediante CSS)
const solucion = document.querySelector("#solucion");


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
 * Simula una petición HTTP a un servidor externo para obtener la materia por su índice.
 * Utiliza setTimeout con un retardo aleatorio para emular la latencia real de red.
 * 
 * @param {number} id - Posición o índice de la materia en el arreglo.
 * @returns {Promise<Object>} Promesa que resuelve con el objeto de la materia si existe,
 *                            o rechaza con un mensaje de error si no se encuentra.
 */
const obtenerMateria = (id) => {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return new Promise((resolve, reject) => {
        // Accedemos a la materia en el arreglo según el índice recibido
        const materia = materias[id];

        // Verificamos si la materia no existe (índice fuera de rango)
        if (materia == undefined) {
            reject(new Error("La materia no existe"));
        } else {
            // Emulamos tiempo de respuesta del servidor (entre 0 y 1400 milisegundos)
            setTimeout(() => {
                resolve(materia);
            }, Math.random() * 1400);
        }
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
    materiasHTML.innerHTML = "<h2>Notas Cofla — Consultando...</h2>";
    // Declara la variable sumaNotas con su valor inicial para utilizarla en este bloque lógico.
    let sumaNotas = 0;

    // Recorremos secuencialmente todas las materias disponibles
    for (let i = 0; i < materias.length; i++) {
        // Declara la constante item con su valor inicial para utilizarla en este bloque lógico.
        const item = await obtenerMateria(i);
        sumaNotas += item.nota;

        // Crea dinámicamente un elemento DOM en row para insertarlo sin inyectar HTML inseguro.
        const row = document.createElement("div");
        row.className = "materia";

        // Crea dinámicamente un elemento DOM en nombreEl para insertarlo sin inyectar HTML inseguro.
        const nombreEl = document.createElement("div");
        nombreEl.className = "nombre";
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        nombreEl.textContent = item.nombre;

        // Crea dinámicamente un elemento DOM en notaEl para insertarlo sin inyectar HTML inseguro.
        const notaEl = document.createElement("div");
        notaEl.className = "nota";
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        notaEl.textContent = `${item.nota} / 10`;

        row.append(nombreEl, notaEl);
        materiasHTML.appendChild(row);
    }

    // Declara la constante promedio con su valor inicial para utilizarla en este bloque lógico.
    const promedio = (sumaNotas / materias.length).toFixed(2);
    // Crea dinámicamente un elemento DOM en resumen para insertarlo sin inyectar HTML inseguro.
    const resumen = document.createElement("div");
    resumen.className = "materia";
    resumen.style.borderTop = "1px solid rgba(250, 204, 21, 0.35)";
    resumen.innerHTML = `<div class="nombre"><strong>Promedio General</strong></div><div class="nota"><strong>${promedio}</strong></div>`;
    materiasHTML.appendChild(resumen);
    // Declara la constante heading con su valor inicial para utilizarla en este bloque lógico.
    const heading = materiasHTML.querySelector("h2");
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (heading) heading.textContent = "Notas Cofla (Completado)";
};

// Declara la variable cargandoMaterias con su valor inicial para utilizarla en este bloque lógico.
let cargandoMaterias = false;

// Registra el manejador del evento "click" sobre button para responder a la interacción sin bloquear el hilo.
button.addEventListener("click", async () => {
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (cargandoMaterias) return;
    cargandoMaterias = true;
    button.disabled = true;

    solucion.hidden = false; // Muestra el panel común.

    // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
    try {
        // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
        await devolverMaterias();
    } catch (error) {
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        materiasHTML.textContent = "No se pudieron consultar las notas: " + error.message;
    } finally {
        cargandoMaterias = false;
        button.disabled = false;
    }
});