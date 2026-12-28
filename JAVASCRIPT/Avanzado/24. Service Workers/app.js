/**
 * M57 — controlador de la demostración, independiente del motor de diapositivas.
 * Depende del DOM de la lámina 9, del modelo main.js y, bajo petición, de
 * ServiceWorkerContainer, MessageChannel y CacheStorage del navegador.
 */
(function () {
    'use strict';

    function iniciar() {
        const by = id => document.getElementById(id); // Los ID históricos se mantienen para el carrusel.
        const mode = by('swModeSelect'), status = by('swStateText'), log = by('swLogTerminal');
        if (!mode || !status || !log) return; // Evita inicializar en una vista sin el panel.
        const badge = by('swModeBadge'), banner = by('swStatusBanner');
        const nombresPaso = ['Registro', 'Instalación', 'Controlador', 'Sonda HIT'];
        const pasos = ['stepRegister','stepInstall','stepActivate','stepFetch'].map(by);
        const ids = ['btnSwRegister','btnSwStatus','btnSwMessage','btnSwFetch','btnSwUnregister','btnClearSwLogs'];
        const botones = ids.map(by); // Todos los mandos se bloquean mientras hay una operación pendiente.
        const scope = new URL('./', window.location.href).href; // Conserva prefijo y carpeta histórica.
        const script = new URL('./sw.js', scope).href;
        const cacheName = 'curso-desarrollo-web-js-m57-v1'; // Único almacén que el panel puede borrar.
        const sonda = new URL('./__m57_probe__', scope).href;
        const modelo = crearModeloM57(); // El modelo es local y nunca llama a APIs nativas.
        let ocupado = false; // Evita operaciones concurrentes de registro y retirada.
        let sondaOk = false; // Un HIT se acredita solo tras leer encabezado y cuerpo.

        function registrarLinea(message) {
            const linea = document.createElement('div'); // Construye nodos en lugar de interpretar HTML.
            linea.className = 'sw-log-line';
            const hora = document.createElement('span');
            hora.className = 'sw-log-time';
            hora.textContent = '[' + new Date().toLocaleTimeString('es-CO') + ']';
            const texto = document.createElement('span');
            texto.textContent = message; // Un error recibido no puede insertar marcado ejecutable.
            linea.append(hora, texto);
            log.append(linea);
            // Acota el historial en sesiones largas para no crecer indefinidamente.
            while (log.children.length > 100) log.firstElementChild.remove();
            log.scrollTop = log.scrollHeight;
        }

        function informar(message) {
            status.textContent = message; // aria-live anuncia el resultado sin mover el foco.
            registrarLinea(message);
        }

        function marcar(flags) {
            pasos.forEach((paso, i) => {
                paso.classList.toggle('is-done', !!flags[i]); // Color secundario, nunca la única señal.
                paso.textContent = (i+1) + '. ' + nombresPaso[i] + ': ' + (flags[i] ? 'sí' : 'no acreditado');
            });
            banner.classList.toggle('is-active', !!flags[2]);
        }

        function api() {
            // La comprobación se hace a demanda: file:// o una política restrictiva no accede al registro.
            if (!window.isSecureContext || window.location.protocol === 'file:' || !('serviceWorker' in navigator)) {
                throw new Error('Modo real no disponible: usa HTTPS/localhost o selecciona el modelo.');
            }
            return navigator.serviceWorker;
        }

        function trabajadorPropio(worker) {
            return !!worker && worker.scriptURL === script; // Nunca usar el controlador de otro módulo.
        }

        async function registroPropio(container) {
            const registro = await container.getRegistration(scope); // Puede devolver un registro padre.
            if (!registro) return null;
            const workers = [registro.installing, registro.waiting, registro.active].filter(Boolean);
            if (registro.scope !== scope || !workers.length || !workers.every(trabajadorPropio)) {
                throw new Error('Existe un registro distinto o de alcance superior; no se modifica.');
            }
            return registro;
        }

        function controladorPropio(container) {
            // active no equivale a control de la página. Se observa el objeto controller real.
            const controlador = container.controller;
            return trabajadorPropio(controlador) && controlador.state === 'activated' ? controlador : null;
        }

        async function observar(container) {
            const reg = await registroPropio(container); // No registra ni abre caché.
            const controlled = !!reg && !!controladorPropio(container);
            if (!controlled) sondaOk = false; // Una prueba anterior no acredita un controlador ausente.
            marcar([!!reg, !!reg && !!(reg.waiting || reg.active), controlled, controlled && sondaOk]);
            if (!reg) return 'Sin registro propio. Un controlador anterior puede durar hasta recargar.';
            const estado = reg.installing?.state || reg.waiting?.state || reg.active?.state || 'desconocido';
            return 'Registro propio: ' + estado + '; controlador de esta página: ' + (controlled ? 'sí' : 'no') +
                (reg.waiting ? '; existe una versión en espera' : '') + '.';
        }

        async function registrar(container) {
            await registroPropio(container); // Rechaza el alcance ajeno antes de escribir.
            await container.register(script, { scope }); // La promesa no acredita activación.
            // Espera acotada al controlador; una actualización puede quedar legítimamente en espera.
            for (let i=0; i<40 && !controladorPropio(container); i++) {
                await new Promise(resolve => setTimeout(resolve, 100));
            }
            return await observar(container);
        }

        async function mensaje(container) {
            if (!(await registroPropio(container))) throw new Error('Registra primero.');
            const controller = controladorPropio(container);
            if (!controller) throw new Error('No hay controlador propio activo; revisa el estado o recarga.');
            const channel = new MessageChannel(); // El puerto delimita la respuesta de esta solicitud.
            try {
                return await new Promise((resolve, reject) => {
                    const timer = setTimeout(() => reject(new Error('Tiempo de espera de PONG agotado.')), 3500);
                    channel.port1.onmessage = event => {
                        clearTimeout(timer);
                        const data = event.data;
                        if (data?.respuesta === 'PONG' && data.version === cacheName) resolve('PONG real: ' + data.version);
                        else reject(new Error('Respuesta inesperada del worker.'));
                    };
                    channel.port1.onmessageerror = () => { clearTimeout(timer); reject(new Error('Mensaje no deserializable.')); };
                    try { controller.postMessage({tipo:'PING'}, [channel.port2]); }
                    catch (error) { clearTimeout(timer); reject(error); }
                });
            } finally { channel.port1.close(); channel.port2.close(); } // Libera puertos tras éxito o fallo.
        }

        async function probar(container) {
            if (!(await registroPropio(container)) || !controladorPropio(container)) {
                throw new Error('No hay controlador propio; no se solicita una URL inexistente a la red.');
            }
            sondaOk = false;
            const response = await fetch(sonda); // El worker responde la URL sintética desde su caché.
            const body = await response.text();
            sondaOk = response.ok && response.headers.get('X-Academy-Cache') === cacheName &&
                body === 'Sonda M57 desde CacheStorage';
            await observar(container);
            if (!sondaOk) throw new Error('Sonda sin HIT comprobado (HTTP ' + response.status + ').');
            return 'HIT real: ' + body;
        }

        async function retirar(container) {
            const reg = await registroPropio(container); // No toca otros registros, incluso los antiguos de raíz.
            const retirado = reg ? await reg.unregister() : false;
            // Borra solo el nombre exacto del módulo, tras una acción explícita.
            const borrado = await window.caches.delete(cacheName);
            sondaOk = false;
            marcar([]);
            return 'Solicitud de retirada aceptada: ' + retirado + '; caché propia eliminada: ' + borrado +
                '. Recarga o cierra esta pestaña para dejar de estar controlada.';
        }

        async function operar(id) {
            if (ocupado) return;
            ocupado = true;
            const foco = document.activeElement === by(id);
            botones.forEach(b => { b.disabled = true; });
            mode.disabled = true;
            try {
                let result;
                if (mode.value === 'model') {
                    const acciones = {btnSwRegister:modelo.registrar,btnSwStatus:()=>modelo.estado()?'Modelo: registrado (simulado)':'Modelo: sin registro',
                        btnSwMessage:modelo.mensaje,btnSwFetch:modelo.sonda,btnSwUnregister:modelo.retirar};
                    result = acciones[id]();
                    if (id === 'btnSwFetch') sondaOk = modelo.estado();
                    if (!modelo.estado()) sondaOk = false;
                    marcar([modelo.estado(), modelo.estado(), modelo.estado(), sondaOk]);
                } else {
                    const container = api();
                    const acciones = {btnSwRegister:registrar,btnSwStatus:observar,btnSwMessage:mensaje,
                        btnSwFetch:probar,btnSwUnregister:retirar};
                    result = await acciones[id](container); // Las operaciones reales notifican sus errores.
                }
                informar(result);
            } catch (error) {
                // Conserva el modo seleccionado: un fallo no se transforma en éxito simulado.
                if (mode.value === 'native') { sondaOk = false; marcar([]); }
                informar('No completado: ' + (error?.message || String(error)));
            } finally {
                ocupado = false;
                botones.forEach(b => { b.disabled = false; });
                mode.disabled = false;
                if (foco) by(id).focus(); // La acción que inició la operación vuelve a estar disponible.
            }
        }

        // No consulta el registro, no instala ni borra al visitar la presentación.
        mode.value = window.isSecureContext && window.location.protocol !== 'file:' && 'serviceWorker' in navigator ? 'native' : 'model';
        function cambiarModo() {
            sondaOk = false;
            badge.textContent = mode.value === 'native' ? 'Real (a demanda)' : 'Modelo en memoria';
            marcar([]);
            informar(mode.value === 'native' ? 'Modo real: consulta el estado o registra explícitamente.' :
                'Modo modelo: las fases y respuestas son simuladas, sin persistencia.');
        }
        mode.addEventListener('change', cambiarModo);
        ids.slice(0,-1).forEach(id => by(id).addEventListener('click', () => operar(id)));
        by('btnClearSwLogs').addEventListener('click',()=>{ log.replaceChildren(); registrarLinea('Registro visual limpiado; sin efectos nativos.'); });
        cambiarModo();
    }

    // main.js (modelo) se carga antes que app.js; los controles existen tras analizar el DOM.
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
})();
