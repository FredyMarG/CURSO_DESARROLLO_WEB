/* Offline Productivity PWA: interacción de tareas, temporizador y estado del worker.
 * Depende de los controles de index.html; usa exclusivamente API nativas del navegador.
 * Los datos de tareas y las respuestas precargadas son independientes. */
'use strict';
(() => {
    const by = id => document.getElementById(id); // Resuelve el identificador declarado en el HTML.
    const netBadge = by('netBadge'); // Estado orientativo del adaptador de red.
    const swBadge = by('swBadge'); // Resultado de la operación explícita sobre el worker.
    const CACHE = 'curso-pwa-v2'; // Versión de las respuestas, no de los datos de tareas.
    const OLD_CACHE = 'curso-pwa-v1'; // Única versión anterior propia publicada, nunca un prefijo.
    const scope = new URL('./', location.href).href; // Conserva el prefijo real de Pages.
    const script = new URL('./sw.js', scope).href; // Verifica la identidad del registro.
    const probe = new URL('./__pwa_probe__', scope).href; // Respuesta creada dentro de la caché, no un archivo de red.
    const workerButtons = [...document.querySelectorAll('[data-pwa-worker]')]; // Controles con semántica nativa.
    let workerBusy = false; // Serializa registro, inspección y retirada.

    function updateNet() {
        netBadge.textContent = navigator.onLine ? 'Estado de red: en línea (orientativo).' : 'Estado de red: sin conexión (orientativo).'; // No infiere acceso al servidor.
    }
    window.addEventListener('online', updateNet); // Refresca la señal cuando cambia la conexión.
    window.addEventListener('offline', updateNet); // La señal no acredita la disponibilidad del origen.
    updateNet(); // Presenta la información inicial sin registrar nada.

    function workerContainer() {
        if (!window.isSecureContext || !('serviceWorker' in navigator) || !('caches' in window)) throw new Error('La precarga requiere HTTPS o localhost y acceso a Cache API.');
        return navigator.serviceWorker; // El navegador puede restringir el acceso incluso en contexto seguro.
    }
    async function ownRegistration() {
        const reg = await workerContainer().getRegistration(scope); // Puede devolver un registro superior.
        if (!reg) return undefined; // Ausencia de registro no es un error.
        const versions = [reg.active, reg.waiting, reg.installing].filter(Boolean); // Inspecciona cada estado.
        if (reg.scope !== scope || !versions.length || versions.some(worker => worker.scriptURL !== script)) throw new Error('Registro superior o ajeno: no se modifica.');
        return reg; // El registro corresponde exactamente a este proyecto.
    }
    function controlled() { return workerContainer().controller?.scriptURL === script; } // El registro activo no basta; necesita controlador.
    const workerActions = {
        async register() {
            const sw = workerContainer(); // Valida disponibilidad antes de solicitar registro.
            const existing = await ownRegistration(); // Si ya existe, solicita comprobación de la versión publicada.
            const reg = existing ? await existing.update() : await sw.register('./sw.js', {scope:'./'}); // Registro o actualización solo por acción explícita.
            if (reg.scope !== scope) throw new Error('El alcance devuelto no coincide.');
            return 'Registro propio solicitado. Consulta el controlador y la caché; si hay otra versión esperando, cierra las demás pestañas del proyecto y recarga.';
        },
        async status() {
            const reg = await ownRegistration(); // Leer no crea caché ni registro.
            return (reg ? 'Registro propio: sí' : 'Registro propio: no') + '; controlador: ' + (controlled() ? 'sí' : 'no') + '; caché v2: ' + (await caches.has(CACHE) ? 'sí' : 'no') + '.'; // Distingue los tres estados.
        },
        async probe() {
            if (!controlled()) throw new Error('Sin controlador propio. Prepara el uso offline y consulta el estado.');
            const response = await fetch(probe, {cache:'no-store'}); // No acepta la caché HTTP como prueba.
            if (!response.ok || response.headers.get('X-PWA-Cache') !== CACHE) throw new Error('No se recibió la sonda de la versión actual; revisa la activación.');
            return 'HIT: ' + await response.text(); // El contenido proviene de la respuesta sintética.
        },
        async remove() {
            const reg = await ownRegistration(); // Evita retirar registros ajenos o superiores.
            if (reg?.installing) throw new Error('Espera a que termine la instalación antes de retirar.');
            const removed = reg ? await reg.unregister() : false; // El controlador de la pestaña se libera al navegar.
            await Promise.all([CACHE, OLD_CACHE].map(name => caches.delete(name))); // Solo dos nombres propios exactos.
            return (removed ? 'Registro propio retirado' : 'Sin registro propio retirado') + '; cachés propias retiradas o ausentes. Las tareas permanecen; recarga con conexión.';
        }
    };
    async function runWorker(button) {
        if (workerBusy) return; // Evita operaciones concurrentes.
        workerBusy = true; // Adquiere el estado de trabajo.
        workerButtons.forEach(control => { control.disabled = true; }); // Impide repetición durante una petición.
        swBadge.textContent = 'Operación en curso…'; // Feedback accesible desde la región status.
        try { swBadge.textContent = await workerActions[button.dataset.pwaWorker](); }
        catch (error) { swBadge.textContent = 'Error: ' + (error?.message || String(error)); } // No anuncia éxito si falla.
        finally {
            workerBusy = false; // Libera el estado incluso ante error.
            workerButtons.forEach(control => { control.disabled = false; }); // Restablece los controles.
            button.focus(); // Devuelve el foco al origen.
        }
    }
    workerButtons.forEach(button => button.addEventListener('click', () => runWorker(button))); // No registra al visitar.

    // Temporizador: calcula tiempo por fecha límite, no por cantidad de callbacks (que pueden retrasarse).
    const DURATION = 25 * 60; // Segundos de una sesión Pomodoro.
    const pomo = by('pomoDisplay'); // role=timer evita anunciar cada segundo.
    const start = by('btnPomoStart'); // Alterna inicio y pausa con nombre visible.
    const reset = by('btnPomoReset'); // Restablece siempre el tiempo inicial.
    const pomoStatus = by('pomoStatus'); // Solo anuncia transiciones relevantes.
    let remaining = DURATION; // Segundos visibles; no se almacenan al recargar.
    let deadline = 0; // Fecha límite cuando existe un intervalo activo.
    let timer = null; // Identificador del intervalo o null cuando está en pausa.
    function renderPomo() {
        pomo.textContent = String(Math.floor(remaining / 60)).padStart(2,'0') + ':' + String(remaining % 60).padStart(2,'0'); // Formato MM:SS.
    }
    function stopTimer() {
        if (timer !== null) clearInterval(timer); // Detiene únicamente el intervalo de este proyecto.
        timer = null; // Marca estado detenido.
        start.textContent = remaining === 0 ? 'Iniciar nuevo ciclo' : 'Iniciar'; // La etiqueta comunica la acción siguiente.
    }
    function tick() {
        remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000)); // Redondea hacia arriba sin segundos negativos.
        renderPomo(); // Presenta el tiempo calculado.
        if (remaining === 0) {
            stopTimer(); // No deja intervalos ejecutándose al terminar.
            pomoStatus.textContent = 'Sesión completada.'; // Anuncia solo el final.
        }
    }
    start.addEventListener('click', () => {
        if (timer !== null) {
            tick(); // Actualiza el tiempo antes de pausar.
            if (timer !== null) {
                stopTimer(); // Conserva los segundos restantes.
                pomoStatus.textContent = 'Temporizador en pausa.';
            }
            return;
        }
        if (remaining === 0) remaining = DURATION; // Permite comenzar un ciclo nuevo luego de finalizar.
        deadline = Date.now() + remaining * 1000; // Calcula una fecha límite desde el tiempo pendiente.
        timer = setInterval(tick, 250); // Actualiza la pantalla sin depender de la precisión del intervalo.
        start.textContent = 'Pausar';
        pomoStatus.textContent = 'Temporizador iniciado.';
        renderPomo();
    });
    reset.addEventListener('click', () => {
        remaining = DURATION; // Restaura el tiempo inicial.
        stopTimer(); // Cancelación idempotente.
        renderPomo(); // Presenta 25:00.
        pomoStatus.textContent = 'Temporizador reiniciado.';
    });
    window.addEventListener('pagehide', stopTimer); // Libera el recurso al abandonar el documento.

    // Tareas: mantiene la clave v1 y la representación histórica de arreglo de cadenas.
    const LS_KEY = 'curso_pwa_tasks_v1';
    const taskForm = by('pwaTaskForm'); // Envío nativo con Enter y botón.
    const input = by('pwaTaskInput'); // Campo con etiqueta asociada.
    const add = by('pwaTaskAdd'); // Control de envío.
    const list = by('pwaTaskList'); // Lista semántica del estado persistido.
    const taskStatus = by('pwaTaskStatus'); // Informa resultados y errores.
    let tasks = []; // Espejo en memoria del último estado leído o escrito correctamente.
    let storageReady = false; // Un formulario disparado por código tampoco puede sobrescribir datos ilegibles.
    let lastRaw = null; // Detecta cambios de otra pestaña antes de escribir (no es un bloqueo transaccional).
    function readTasks() {
        try {
            const raw = localStorage.getItem(LS_KEY); // Puede lanzar SecurityError en contextos bloqueados.
            const parsed = raw === null ? [] : JSON.parse(raw); // JSON inválido no se convierte silenciosamente en arreglo vacío.
            if (!Array.isArray(parsed) || parsed.some(task => typeof task !== 'string' || !task.trim())) throw new Error('Formato de tareas no válido.');
            tasks = parsed; // Conserva el formato y los datos válidos existentes, incluso cadenas antiguas largas.
            lastRaw = raw; // Mantiene la representación exacta leída.
            storageReady = true; // Solo habilita escrituras tras recuperar datos válidos.
            taskStatus.textContent = tasks.length ? tasks.length + ' tarea(s) recuperada(s).' : 'Sin tareas pendientes.';
        } catch (error) {
            storageReady = false; // Impide sobrescribir incluso al disparar submit desde código.
            input.disabled = add.disabled = true; // No permite sobrescribir contenido ilegible.
            taskStatus.textContent = 'No se pueden recuperar las tareas. Conserva la clave ' + LS_KEY + ' y revisa almacenamiento antes de recargar.';
        }
    }
    function commit(next) {
        if (!storageReady) return false; // Una lectura fallida exige recuperación antes de escribir.
        const serialized = JSON.stringify(next); // Representación histórica: arreglo de cadenas.
        try {
            if (localStorage.getItem(LS_KEY) !== lastRaw) { // No sobrescribe una modificación posterior detectada.
                taskStatus.textContent = 'Las tareas cambiaron en otra pestaña. Recarga antes de editar.';
                return false;
            }
            localStorage.setItem(LS_KEY, serialized); // Primero confirma la escritura del nuevo arreglo completo.
        }
        catch (error) {
            taskStatus.textContent = 'Error al guardar; las tareas anteriores se conservan.'; // Sin falsa confirmación de éxito.
            return false;
        }
        lastRaw = serialized; // La próxima operación debe partir de esta escritura confirmada.
        tasks = next; // Solo modifica la interfaz si se pudo escribir.
        renderTasks(); // Vuelve a dibujar la lista desde el estado confirmado.
        return true;
    }
    function renderTasks() {
        list.replaceChildren(); // Elimina solo elementos visuales de esta lista.
        tasks.forEach((task, index) => {
            const row = document.createElement('li'); // Cada tarea tiene una fila semántica.
            row.className = 'task-row'; // Conserva la clase central existente.
            const text = document.createElement('span'); // Contenido separado de la acción.
            text.textContent = task; // No interpreta HTML aportado por el estudiante.
            const done = document.createElement('button'); // Control de completar focable por teclado.
            done.type = 'button';
            done.className = 'academy-btn'; // Reutiliza estilos centrales, sin CSS inline.
            done.textContent = 'Completar';
            done.setAttribute('aria-label', 'Completar: ' + task); // Distingue botones con texto visible igual.
            done.addEventListener('click', () => {
                const next = tasks.filter((_, i) => i !== index); // Retira únicamente la fila seleccionada, incluso con nombres duplicados.
                if (!commit(next)) return; // Mantiene el botón y foco si no se pudo guardar.
                taskStatus.textContent = 'Tarea completada. Quedan ' + tasks.length + '.';
                (list.querySelectorAll('button')[Math.min(index, tasks.length - 1)] || input).focus(); // Recupera foco tras eliminar la fila.
            });
            row.append(text, done); // Agrupa contenido y control sin HTML interpolado.
            list.append(row);
        });
    }
    taskForm.addEventListener('submit', event => {
        event.preventDefault(); // Impide recargar la página por el formulario.
        if (!storageReady) return; // Conserva el diagnóstico de recuperación del almacenamiento.
        const task = input.value.trim(); // Rechaza entradas vacías o solo espacios.
        if (!task || task.length > 160) {
            taskStatus.textContent = 'Escribe una tarea de 1 a 160 caracteres.';
            input.focus();
            return;
        }
        if (!commit([...tasks, task])) { input.focus(); return; } // No borra la entrada si falla el almacenamiento.
        taskForm.reset(); // Limpia el campo únicamente después de guardar.
        taskStatus.textContent = 'Tarea guardada. Total: ' + tasks.length + '.';
        input.focus(); // Permite agregar otra tarea sin perder el contexto.
    });
    readTasks(); // Lee sin modificar almacenamiento al cargar.
    renderTasks(); // Muestra datos válidos del historial.
})();
