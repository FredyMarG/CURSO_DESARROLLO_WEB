/* Lab 12: interfaz de experimentación nativa de IndexedDB, Cache API y Service Worker.
 * Depende de los controles declarados en index.html y de las API del navegador; sin librerías. */
'use strict';
(() => {
    const DB = 'curso-desarrollo-web-js-lab12-v1'; // Base de datos exclusiva de la práctica.
    const STORE = 'notas'; // Almacén de registros creado en la primera apertura.
    const KEY = 'nota'; // Solo se modifica o elimina este registro del laboratorio.
    const CACHE = 'curso-desarrollo-web-js-lab12-v2'; // Debe coincidir con el worker publicado.
    const OLD_CACHE = 'curso-desarrollo-web-js-lab12-v1'; // Única versión anterior publicada; no es la base de datos.
    const scope = new URL('./', location.href).href; // Mantiene el alcance relativo bajo Pages.
    const script = new URL('./sw.js', scope).href; // Distingue nuestro worker de registros superiores.
    const probe = new URL('./__lab12_probe__', scope).href; // Sonda sintética atendida por el worker.
    const by = id => document.getElementById(id); // Acceso a controles locales por ID.
    const status = by('lab12Status'); // Anuncia resultados y errores sin HTML interpolado.
    const input = by('lab12Nota'); // Campo de texto del registro de prueba.
    const buttons = [...document.querySelectorAll('[data-lab12-action]')]; // Bloquea operaciones concurrentes.
    let busy = false; // Impide carreras incluso si una acción se dispara por código.

    // Una transacción se considera persistida solo al recibir complete, no al resolver put.
    async function transaction(mode, operation) {
        const db = await new Promise((resolve, reject) => {
            const request = indexedDB.open(DB, 1); // Crea o abre únicamente la base de la práctica.
            let blocked = false; // Un open bloqueado puede completarse más tarde; evita dejar conexiones abiertas.
            request.onupgradeneeded = () => request.result.createObjectStore(STORE); // Primera versión: almacén de clave explícita.
            request.onerror = () => reject(request.error); // Bloqueo de almacenamiento o error real.
            request.onblocked = () => { blocked = true; reject(new Error('Base bloqueada; cierra otras pestañas del laboratorio.')); };
            request.onsuccess = () => { // Cierra conexiones tardías y permite cambios de versión de otra pestaña.
                if (blocked) { request.result.close(); return; }
                const connection = request.result;
                connection.onversionchange = () => connection.close();
                resolve(connection);
            };
        });
        try {
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE, mode); // Solo el almacén y modo necesarios.
                const request = operation(tx.objectStore(STORE)); // put/get/delete del registro propio.
                tx.oncomplete = () => resolve(request.result); // La sincronización real se observa aquí.
                tx.onabort = () => reject(tx.error || request.error || new Error('Transacción abortada.'));
                tx.onerror = () => reject(tx.error || request.error || new Error('Error de transacción.'));
            });
        } finally { db.close(); } // No retiene conexiones ni bloquea actualizaciones.
    }

    // El acceso a SW se comprueba al ejecutar, no al cargar la página.
    function container() {
        if (!window.isSecureContext || !('serviceWorker' in navigator)) throw new Error('Service Worker requiere HTTPS o localhost.');
        return navigator.serviceWorker; // Puede lanzar una excepción en contextos restringidos.
    }
    // Solo acepta nuestro registro exacto; registro superior o worker ajeno nunca se retira.
    async function registration() {
        const reg = await container().getRegistration(scope);
        if (!reg) return undefined;
        if (reg.scope !== scope) throw new Error('Hay un registro superior; utiliza un entorno de práctica aislado.');
        const workers = [reg.installing, reg.waiting, reg.active].filter(Boolean);
        if (!workers.length || workers.some(w => w.scriptURL !== script)) throw new Error('Registro de otro script; no se modifica.');
        return reg;
    }
    // La presencia del registro no significa que controle este documento.
    function controlled() { return container().controller?.scriptURL === script; }

    const actions = {
        async guardar() {
            const value = input.value.trim(); // No guarda espacios ni texto vacío.
            if (!value || value.length > 120) throw new Error('Escribe una nota de 1 a 120 caracteres.');
            await transaction('readwrite', store => store.put(value, KEY)); // Espera commit de IndexedDB.
            return 'Nota guardada en IndexedDB.';
        },
        async leer() {
            const value = await transaction('readonly', store => store.get(KEY)); // Lectura sin escritura.
            return value === undefined ? 'Sin nota guardada.' : 'Nota: ' + value; // Se renderiza como texto.
        },
        async borrar() {
            await transaction('readwrite', store => store.delete(KEY)); // Borra solo nota, no la base de datos.
            return 'Nota retirada; otras bases no se modifican.';
        },
        async registrar() {
            const sw = container(); // Falla de forma explícita si la API no funciona.
            const existing = await registration(); // Si existe, comprueba si hay una versión publicada posterior.
            const reg = existing ? await existing.update() : await sw.register('./sw.js', {scope:'./'}); // Acción voluntaria y local.
            if (reg.scope !== scope) throw new Error('El alcance devuelto no coincide.');
            return controlled() ? 'Worker propio controla esta página.' : 'Registro propio creado; espera activación y consulta el estado.';
        },
        async consultar() {
            const reg = await registration(); // No instala ni crea una caché por consultar.
            const exists = await caches.has(CACHE); // No abre almacenes ausentes.
            return (reg ? 'Registro propio: ' + (reg.active?.state || reg.installing?.state || reg.waiting?.state || 'pendiente') : 'Sin registro propio') +
                '; controlador: ' + (controlled() ? 'sí' : 'no') + '; caché propia: ' + (exists ? 'sí' : 'no');
        },
        async sonda() {
            if (!controlled()) throw new Error('Sin controlador propio: espera activación o recarga.');
            const response = await fetch(probe, {cache:'no-store'}); // Debe pasar por el SW, no caché HTTP.
            if (!response.ok || response.headers.get('X-Lab12-Cache') !== CACHE) throw new Error('MISS o respuesta no perteneciente a la caché propia.');
            return 'HIT: ' + await response.text(); // Confirma contenido y encabezado reales.
        },
        async retirar() {
            const reg = await registration(); // Verifica identidad antes de cualquier modificación.
            if (reg?.installing) throw new Error('Espera a que termine la instalación antes de retirar el registro y la caché.'); // No compite con la precarga en curso.
            const unregistered = reg ? await reg.unregister() : false; // Solo retira el registro propio si existe.
            const deleted = (await Promise.all([CACHE, OLD_CACHE].map(name => caches.delete(name)))).some(Boolean); // Solo versiones propias conocidas y sin borrar la base de datos.
            return (unregistered ? 'Registro retirado' : 'Sin registro propio retirado') + '; caché propia: ' + (deleted ? 'eliminada' : 'ausente') + '. Recarga para dejar de estar controlado.';
        }
    };
    // Cada acción registra su salida, garantiza foco recuperable y maneja excepciones.
    async function run(button) {
        if (busy) return; // No superpone una escritura y una eliminación.
        busy = true;
        buttons.forEach(control => { control.disabled = true; }); // Estado de operación visible.
        status.textContent = 'Operación en curso…';
        try { status.textContent = await actions[button.dataset.lab12Action](); } // Salida real.
        catch (error) { status.textContent = 'Error: ' + (error?.message || String(error)); } // Nunca atribuye éxito.
        finally {
            busy = false;
            buttons.forEach(control => { control.disabled = false; }); // Restablece controles incluso si falla.
            button.focus(); // Devuelve el foco al origen tras completar la acción.
        }
    }
    buttons.forEach(button => button.addEventListener('click', () => run(button))); // Solo hay actividad por acción explícita.
})();
