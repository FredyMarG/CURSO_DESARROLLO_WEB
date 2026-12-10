// ===================================================================
// EXPLICACIÓN DE PROMESAS EN JAVASCRIPT
// ===================================================================
// Una promesa es un objeto que representa el éxito o fracaso
// eventual de una operación. Tiene 3 estados:
//   - Pendiente (Pending): Estado inicial, no se ha completado.
//   - Resuelta (Fulfilled): Operación exitosa (se llama a resolve).
//   - Rechazada (Rejected): Operación fallida (se llama a reject).
// ===================================================================

// 1. Declaración de una variable de prueba
// Este valor lo usaremos dentro de la promesa para evaluar la condición.
let nombre = 'fredy';

// 2. Creación de la Promesa (new Promise)
// El constructor recibe una función ejecutora con dos callbacks:
//   - resolve: Se invoca si la promesa se cumple con éxito.
//   - reject: Se invoca si la promesa falla.
const promesa = new Promise((resolve, reject) => {
    
    // Al crearse la promesa, entra en estado "PENDIENTE" (Pending)

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (nombre !== 'fredy') {
        // Si el nombre es incorrecto, rechazamos la promesa.
        // Esto cambia el estado a "RECHAZADA" (Rejected).
        reject("El nombre no es Fredy");
    } else {
        // Si el nombre es correcto, resolvemos la promesa con éxito.
        // Esto cambia el estado a "RESUELTA" (Fulfilled) y envía el valor.
        resolve(nombre);
    }

});

// 3. Consumo de la Promesa
// Escuchamos el resultado de la promesa usando .then() y .catch():
promesa
    // .then() se ejecuta si la promesa es RESUELTA con éxito.
    // El parámetro "resultado" recibe el valor que pasamos en resolve(nombre).
    .then((resultado) => {
        console.log(resultado); // Imprime: 'fredy'
    })
    // .catch() se ejecuta si la promesa es RECHAZADA por un error.
    // El parámetro "e" recibe el mensaje que pasamos en reject().
    .catch((e) => {
        console.log(e); // Imprime el error si la validación falla
    });

// ===================================================================
// EJEMPLO PRÁCTICO: ENCADENAMIENTO DE PROMESAS (PROMISE CHAINING)
// ===================================================================

// 4. Definición de la clase Persona que servirá como nuestro modelo de datos.
class Persona { // Define clase
    constructor(nombre, instagram) {
        this.nombre = nombre;
        this.instagram = instagram;
    }
}

// 5. Datos simulados (Base de Datos en memoria)
const data = [
    ['fredy', '@fredy'],
    ['ana', '@ana'],
    ['luis', '@luis'],
];

// Creamos un array de instancias de la clase Persona a partir de la matriz de datos
const personas = [];
// Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
for (let i = 0; i < data.length; i++) {
    personas[i] = new Persona(data[i][0], data[i][1]);
}

// 6. Función para obtener una Persona por su ID (índice del array)
// Retorna una promesa para simular una consulta asíncrona a una base de datos.
const obtenerPersona = (id) => {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return new Promise((res, rej) => {
        // Si el elemento no existe en el índice indicado, rechazamos la promesa
        if (personas[id] == undefined) {
            rej("No se ha encontrado la persona");
        } else {
            // Si existe, resolvemos la promesa enviando el objeto de la persona
            res(personas[id]);
        }
    });
};

// 7. Función para obtener el Instagram de una Persona por su ID
// También retorna una promesa que resuelve con el handle de instagram.
const obtenerInstagram = (id) => {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return new Promise((res, rej) => {
        // Si la propiedad instagram no existe o no está definida, rechazamos la promesa
        if (personas[id].instagram == undefined) {
            rej("No se ha encontrado el Instagram");
        } else {
            // Si existe, resolvemos la promesa enviando el instagram de la persona
            res(personas[id].instagram);
        }
    });
};

// 8. Consumo de Promesas Encadenadas (Promise Chaining)
// El encadenamiento nos ayuda a evitar el "Callback Hell" (anidación excesiva).
let id = 2;

obtenerPersona(id)
    // Primer .then(): Se ejecuta cuando obtenerPersona se resuelve correctamente.
    .then((persona) => {
        console.log(persona.nombre); // Imprime el nombre de la persona encontrada
        
        // Retornamos una nueva promesa (obtenerInstagram) dentro del .then()
        // Esto permite encadenar el siguiente .then() al mismo nivel.
        return obtenerInstagram(id);
    })
    // Segundo .then(): Recibe el resultado de la promesa retornada en el paso anterior.
    .then((instagram) => {
        console.log(instagram); // Imprime el instagram obtenido
    })
    // Un único .catch(): Captura cualquier error que ocurra en CUALQUIERA
    // de las promesas de la cadena anterior (ya sea obtenerPersona u obtenerInstagram).
    .catch((err) => {
        console.log(err); // Muestra el mensaje de error correspondiente
    });

// ===================================================================
// LÓGICA DE INTERACCIÓN CON EL DOM (DASHBOARD INTERACTIVO)
// ===================================================================

// Registra el manejador del evento "DOMContentLoaded" sobre document para responder a la interacción sin bloquear el hilo.
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONTROL DE PESTAÑAS (TABS) ---
    const tabSingle = document.getElementById('tabSingle');
    // Obtiene la referencia DOM (tabChain) para leer o actualizar su estado en la interfaz.
    const tabChain = document.getElementById('tabChain');
    // Obtiene la referencia DOM (singleTabContent) para leer o actualizar su estado en la interfaz.
    const singleTabContent = document.getElementById('single-tab');
    // Obtiene la referencia DOM (chainTabContent) para leer o actualizar su estado en la interfaz.
    const chainTabContent = document.getElementById('chain-tab');

    // Declara la constante switchTab con su valor inicial para utilizarla en este bloque lógico.
    const switchTab = (activeBtn, activeContent, inactiveBtn, inactiveContent) => {
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        activeBtn.classList.add('active');
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        activeContent.classList.remove('hidden');
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        inactiveBtn.classList.remove('active');
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        inactiveContent.classList.add('hidden');
    };

    // Registra el manejador del evento "click" sobre tabSingle para responder a la interacción sin bloquear el hilo.
    tabSingle.addEventListener('click', () => {
        switchTab(tabSingle, singleTabContent, tabChain, chainTabContent);
    });

    // Registra el manejador del evento "click" sobre tabChain para responder a la interacción sin bloquear el hilo.
    tabChain.addEventListener('click', () => {
        switchTab(tabChain, chainTabContent, tabSingle, singleTabContent);
        // Resalta la fila inicial seleccionada al entrar a la pestaña
        updateSelectedRow(document.getElementById('chainUserSelect').value);
    });

    // --- 2. DEMO 1: PROMESA ÚNICA ---
    const runPromiseBtn = document.getElementById('runPromiseBtn');
    // Obtiene la referencia DOM (delaySelect) para leer o actualizar su estado en la interfaz.
    const delaySelect = document.getElementById('delaySelect');
    // Obtiene la referencia DOM (behaviorSelect) para leer o actualizar su estado en la interfaz.
    const behaviorSelect = document.getElementById('behaviorSelect');
    // Obtiene la referencia DOM (promiseIndicator) para leer o actualizar su estado en la interfaz.
    const promiseIndicator = document.getElementById('promiseIndicator');
    // Obtiene la referencia DOM (promiseStateText) para leer o actualizar su estado en la interfaz.
    const promiseStateText = document.getElementById('promiseStateText');
    // Obtiene la referencia DOM (progressBar) para leer o actualizar su estado en la interfaz.
    const progressBar = document.getElementById('progressBar');
    // Obtiene la referencia DOM (resultText) para leer o actualizar su estado en la interfaz.
    const resultText = document.getElementById('result');
    // Obtiene la referencia DOM (demoNote) para leer o actualizar su estado en la interfaz.
    const demoNote = document.getElementById('demoNote');

    let animationFrameId;

    // Declara la constante animateProgressBar con su valor inicial para utilizarla en este bloque lógico.
    const animateProgressBar = (duration, onComplete) => {
        // Declara la variable startTime con su valor inicial para utilizarla en este bloque lógico.
        let startTime = null;
        // Declara la constante step con su valor inicial para utilizarla en este bloque lógico.
        const step = (timestamp) => {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (!startTime) startTime = timestamp;
            // Declara la constante elapsed con su valor inicial para utilizarla en este bloque lógico.
            const elapsed = timestamp - startTime;
            // Declara la constante progress con su valor inicial para utilizarla en este bloque lógico.
            const progress = Math.min((elapsed / duration) * 100, 100);
            progressBar.style.width = `${progress}%`;

            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (elapsed < duration) {
                animationFrameId = requestAnimationFrame(step);
            } else {
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (onComplete) onComplete();
            }
        };
        cancelAnimationFrame(animationFrameId);
        progressBar.style.width = '0%';
        animationFrameId = requestAnimationFrame(step);
    };

    // Registra el manejador del evento "click" sobre runPromiseBtn para responder a la interacción sin bloquear el hilo.
    runPromiseBtn.addEventListener('click', () => {
        // Deshabilitar botón temporalmente durante la ejecución
        runPromiseBtn.disabled = true;

        // Resetear interfaz a estado PENDIENTE
        promiseIndicator.className = 'promise-indicator state-pending';
        promiseStateText.className = 'state-pending-text';
        promiseStateText.textContent = 'Pendiente (Pending)...'; // Actualiza contenido en el DOM
        progressBar.style.width = '0%';
        resultText.className = 'pending';
        resultText.textContent = 'Esperando resolución de la promesa...'; // Actualiza contenido en el DOM
        demoNote.textContent = 'Estado: Operación asíncrona iniciada'; // Actualiza contenido en el DOM

        // Declara la constante delay con su valor inicial para utilizarla en este bloque lógico.
        const delay = parseInt(delaySelect.value);
        // Declara la constante behavior con su valor inicial para utilizarla en este bloque lógico.
        const behavior = behaviorSelect.value;

        // Determinar el resultado (éxito o fracaso)
        let shouldResolve = true;
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (behavior === 'reject') {
            shouldResolve = false;
        } else if (behavior === 'random') {
            shouldResolve = Math.random() >= 0.5;
        }

        // Crear la Promesa interactiva
        const promesaInteractiva = new Promise((resolve, reject) => {
            setTimeout(() => {
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (shouldResolve) {
                    resolve("¡Promesa Resuelta con éxito! 🎉");
                } else {
                    reject("La promesa ha sido rechazada por el servidor. ❌");
                }
            }, delay);
        });

        // Animar la barra de progreso paralelamente
        animateProgressBar(delay);

        // Consumir la Promesa
        promesaInteractiva
            .then((mensaje) => {
                promiseIndicator.className = 'promise-indicator state-fulfilled';
                promiseStateText.className = 'state-fulfilled-text';
                promiseStateText.textContent = 'Resuelta (Fulfilled)'; // Actualiza contenido en el DOM
                resultText.className = 'fulfilled';
                resultText.textContent = mensaje; // Actualiza contenido en el DOM
                demoNote.textContent = `Operación completada en ${delay}ms`; // Actualiza contenido en el DOM
            })
            .catch((error) => {
                promiseIndicator.className = 'promise-indicator state-rejected';
                promiseStateText.className = 'state-rejected-text';
                promiseStateText.textContent = 'Rechazada (Rejected)'; // Actualiza contenido en el DOM
                resultText.className = 'rejected';
                resultText.textContent = error; // Actualiza contenido en el DOM
                demoNote.textContent = `Operación falló en ${delay}ms`; // Actualiza contenido en el DOM
            })
            .finally(() => {
                runPromiseBtn.disabled = false;
            });
    });

    // --- 3. DEMO 2: ENCADENAMIENTO DE PROMESAS (CHAINING) ---
    const runChainBtn = document.getElementById('runChainBtn');
    // Obtiene la referencia DOM (chainUserSelect) para leer o actualizar su estado en la interfaz.
    const chainUserSelect = document.getElementById('chainUserSelect');
    // Obtiene la referencia DOM (chainResult) para leer o actualizar su estado en la interfaz.
    const chainResult = document.getElementById('chainResult');
    // Obtiene la referencia DOM (chainDemoNote) para leer o actualizar su estado en la interfaz.
    const chainDemoNote = document.getElementById('chainDemoNote');

    // Pasos del Timeline
    const step1Circle = document.getElementById('step1Circle');
    // Obtiene la referencia DOM (step1Status) para leer o actualizar su estado en la interfaz.
    const step1Status = document.getElementById('step1Status');
    // Obtiene la referencia DOM (step2Circle) para leer o actualizar su estado en la interfaz.
    const step2Circle = document.getElementById('step2Circle');
    // Obtiene la referencia DOM (step2Status) para leer o actualizar su estado en la interfaz.
    const step2Status = document.getElementById('step2Status');

    // Función para resaltar la fila seleccionada de la base de datos
    const updateSelectedRow = (selectedId) => {
        // Limpiar selecciones previas
        for (let i = 0; i <= 3; i++) {
            // Obtiene la referencia DOM (row) para leer o actualizar su estado en la interfaz.
            const row = document.getElementById(`db-row-${i}`);
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (row) row.classList.remove('selected-row');
        }
        // Resaltar la fila correspondiente (si existe)
        const activeRow = document.getElementById(`db-row-${selectedId}`);
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (activeRow) activeRow.classList.add('selected-row');
    };

    // Registra el manejador del evento "change" sobre chainUserSelect para responder a la interacción sin bloquear el hilo.
    chainUserSelect.addEventListener('change', (e) => {
        updateSelectedRow(e.target.value);
    });

    // Ejecución de la consulta encadenada interactiva
    runChainBtn.addEventListener('click', () => {
        // Declara la constante idConsulta con su valor inicial para utilizarla en este bloque lógico.
        const idConsulta = parseInt(chainUserSelect.value);
        runChainBtn.disabled = true;

        // Resetear visualización de pasos
        step1Circle.className = 'step-circle state-idle';
        step1Status.className = 'step-status-text state-idle-text';
        step1Status.textContent = 'Esperando...'; // Actualiza contenido en el DOM

        step2Circle.className = 'step-circle state-idle';
        step2Status.className = 'step-status-text state-idle-text';
        step2Status.textContent = 'Esperando...'; // Actualiza contenido en el DOM

        chainResult.className = 'pending';
        chainResult.textContent = 'Consultando secuencia de promesas...'; // Actualiza contenido en el DOM
        chainDemoNote.textContent = 'Estado de la cadena: Ejecutando Paso 1'; // Actualiza contenido en el DOM

        // Iniciamos Paso 1
        step1Circle.className = 'step-circle state-pending';
        step1Status.className = 'step-status-text state-pending-text';
        step1Status.textContent = 'Consultando Persona (id)...'; // Actualiza contenido en el DOM

        // Simulación con retrasos artificiales (1.2 segundos por promesa) para visualización
        new Promise((resolve) => setTimeout(resolve, 1200))
            .then(() => {
                // Ejecutamos la promesa real de búsqueda de persona
                return obtenerPersona(idConsulta);
            })
            .then((persona) => {
                // Paso 1 Exitoso
                step1Circle.className = 'step-circle state-fulfilled';
                step1Status.className = 'step-status-text state-fulfilled-text';
                step1Status.textContent = `Completado. Persona: ${persona.nombre}`; // Actualiza contenido en el DOM
                
                chainDemoNote.textContent = 'Estado de la cadena: Ejecutando Paso 2'; // Actualiza contenido en el DOM

                // Iniciamos Paso 2
                step2Circle.className = 'step-circle state-pending';
                step2Status.className = 'step-status-text state-pending-text';
                step2Status.textContent = 'Buscando Instagram...'; // Actualiza contenido en el DOM

                // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
                return new Promise((resolve) => setTimeout(resolve, 1200))
                    .then(() => {
                        // Ejecutamos la promesa real de instagram
                        return obtenerInstagram(idConsulta);
                    });
            })
            .then((instagram) => {
                // Paso 2 Exitoso
                step2Circle.className = 'step-circle state-fulfilled';
                step2Status.className = 'step-status-text state-fulfilled-text';
                step2Status.textContent = `Completado. Instagram: ${instagram}`; // Actualiza contenido en el DOM

                chainResult.className = 'fulfilled';
                chainResult.textContent = `¡Consulta completada! Se encontró el perfil: @${instagram.replace('@', '')}`; // Actualiza contenido en el DOM
                chainDemoNote.textContent = 'Estado de la cadena: Todo resuelto (Fulfilled)'; // Actualiza contenido en el DOM
            })
            .catch((error) => {
                // Captura el error en cualquier paso de la cadena
                chainResult.className = 'rejected';
                chainResult.textContent = `Cadena falló: "${error}"`; // Actualiza contenido en el DOM
                chainDemoNote.textContent = 'Estado de la cadena: Error / Rechazada (Rejected)'; // Actualiza contenido en el DOM

                // Identificamos dónde falló para pintar el estado visual correcto
                if (step1Status.textContent.includes('Consultando Persona')) {
                    // Falló en obtenerPersona (Paso 1)
                    step1Circle.className = 'step-circle state-rejected';
                    step1Status.className = 'step-status-text state-rejected-text';
                    step1Status.textContent = `Error: ${error}`; // Actualiza contenido en el DOM
                } else {
                    // Falló en obtenerInstagram (Paso 2)
                    step2Circle.className = 'step-circle state-rejected';
                    step2Status.className = 'step-status-text state-rejected-text';
                    step2Status.textContent = `Error: ${error}`; // Actualiza contenido en el DOM
                }
            })
            .finally(() => {
                runChainBtn.disabled = false;
            });
    });
});