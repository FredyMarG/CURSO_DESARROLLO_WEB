/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: NOTIFICATIONS API
 * ARCHIVO: app.js
 * CONTROLADOR PRINCIPAL DE DIAPOSITIVAS, LABORATORIO EN VIVO Y SONIDO
 * Documentación pedagógica LÍNEA POR LÍNEA al 100%
 * ============================================================================
 */

(function () {
    // Activamos el modo estricto para garantizar rigor en la ejecución de JavaScript
    'use strict'; // Activa el modo estricto de JavaScript

    // La vista consulta permisos reales solo al iniciar y al volver a la pestaña.
    // No pide permiso ni crea notificaciones automáticamente.
    const NTLabController = {
        pendiente: false,

        init() {
            // Conserva referencias a los controles de la plantilla; no cambia rutas ni progreso.
            const by = id => document.getElementById(id);
            this.banner = by('ntPermissionBanner');
            this.permText = by('ntPermissionText');
            this.supportBadge = by('ntSupportBadge');
            this.titleInput = by('ntTitleInput');
            this.bodyInput = by('ntBodyInput');
            this.tagInput = by('ntTagInput');
            this.btnRequestPerm = by('btnRequestPerm');
            this.btnSendNotif = by('btnSendNotif');
            this.btnSimNotif = by('btnSimNotif');
            this.btnClearLogs = by('btnClearNtLogs');
            this.terminal = by('ntLogTerminal');
            this.status = by('ntLabStatus');
            this.bindControls();
            this.updatePermissionUI();
            // Un cambio manual en los ajustes del navegador puede modificar el permiso.
            window.addEventListener('focus', () => this.updatePermissionUI());
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) this.updatePermissionUI();
            });
        },

        // El soporte no garantiza que la API pueda utilizarse en el contexto actual.
        estado() {
            if (!window.isSecureContext) return 'inseguro';
            if (typeof window.Notification !== 'function') return 'no soportado';
            return window.Notification.permission;
        },

        updatePermissionUI() {
            const perm = this.estado();
            const disponible = ['default', 'granted', 'denied'].includes(perm);
            if (this.supportBadge) {
                this.supportBadge.textContent = disponible ? 'API disponible; verifica el permiso' : 'Modo simulado: ' + perm;
                this.supportBadge.className = disponible ? 'badge badge-emerald' : 'badge badge-purple';
            }
            if (this.permText) {
                this.permText.textContent = disponible ? 'Notification.permission === "' + perm + '"' : perm;
            }
            if (this.banner) {
                this.banner.className = 'nt-permission-banner';
                if (perm === 'granted') this.banner.classList.add('is-granted');
                if (perm === 'denied') this.banner.classList.add('is-denied');
            }
            // No se insiste si el permiso está bloqueado o la solicitud sigue pendiente.
            if (this.btnRequestPerm) this.btnRequestPerm.disabled = this.pendiente || perm !== 'default';
            if (this.btnSendNotif) this.btnSendNotif.disabled = this.pendiente || perm !== 'granted';
            return perm;
        },

        // La salida accesible es interna: no equivale a mostrar una alerta del SO.
        anunciar(mensaje) {
            if (this.status) this.status.textContent = mensaje;
            this.log(mensaje);
        },

        // Los valores del alumno se mantienen como texto. No se envían a un servicio.
        datos() {
            return {
                title: this.titleInput?.value.trim() || 'Notificación de prueba',
                body: this.bodyInput?.value.trim() || 'Contenido de prueba',
                tag: this.tagInput?.value.trim() || 'demo-notificacion'
            };
        },

        async solicitar() {
            // Este método solo se invoca desde el botón; la llamada conserva el gesto.
            if (this.pendiente || this.estado() !== 'default') return;
            this.pendiente = true;
            this.updatePermissionUI();
            try {
                const resultado = await window.Notification.requestPermission();
                this.anunciar(resultado === 'granted' ? 'Permiso concedido. Pulsa Enviar si quieres probar una alerta real.' :
                    resultado === 'denied' ? 'Permiso denegado. Usa el aviso interno; revisa ajustes si decides cambiarlo.' :
                        'Solicitud sin decisión. El aviso interno sigue disponible.');
            } catch (error) {
                this.anunciar('No se pudo solicitar permiso: ' + error.message + '. Usa la simulación.');
            } finally {
                this.pendiente = false;
                const estado = this.updatePermissionUI();
                // La solicitud puede deshabilitar el control enfocado; restaura un destino útil.
                if (estado === 'granted') this.btnSendNotif?.focus();
                else if (estado === 'default') this.btnRequestPerm?.focus();
                else this.btnSimNotif?.focus();
            }
        },

        emitir() {
            // Reconsulta el permiso: el usuario pudo revocarlo entre interacciones.
            if (this.updatePermissionUI() !== 'granted') {
                this.anunciar('Aviso interno disponible: falta permiso para la notificación real.');
                this.btnSimNotif?.focus();
                return;
            }
            const { title, body, tag } = this.datos();
            try {
                // Constructor de escritorio no persistente: algunos móviles lo rechazan.
                const noti = new window.Notification(title, { body, tag });
                this.anunciar('Notificación solicitada al sistema (no confirma visualización): ' + title);
                noti.addEventListener('show', () => this.anunciar('Evento show recibido.'));
                noti.addEventListener('click', () => {
                    window.focus(); // El navegador decide si permite enfocar la ventana.
                    noti.close();
                    this.anunciar('Evento click recibido; se solicitó foco y cierre.');
                });
                noti.addEventListener('close', () => this.anunciar('Evento close recibido.'));
                noti.addEventListener('error', () => this.anunciar('Evento error: usa el aviso interno.'));
            } catch (error) {
                // Permiso concedido no evita TypeError ni restricciones del dispositivo.
                this.anunciar('No se pudo crear la alerta: ' + error.message + '. Usa el aviso interno.');
            }
        },

        bindControls() {
            this.btnRequestPerm?.addEventListener('click', () => this.solicitar());
            this.btnSendNotif?.addEventListener('click', () => this.emitir());
            this.btnSimNotif?.addEventListener('click', () => {
                const { title, body, tag } = this.datos();
                this.anunciar('[Simulación · aviso interno] ' + title + ' — ' + body + ' (tag: ' + tag + ')');
            });
            this.btnClearLogs?.addEventListener('click', () => {
                this.terminal?.replaceChildren();
                this.anunciar('Terminal de eventos limpiado.');
            });
        },

        log(message) {
            if (!this.terminal) return;
            // Creación de nodos: message proviene en parte de entradas libres.
            const line = document.createElement('div');
            line.className = 'nt-log-line';
            const time = document.createElement('span');
            time.className = 'nt-log-time';
            time.textContent = '[' + new Date().toLocaleTimeString() + ']';
            const text = document.createElement('span');
            text.textContent = message;
            line.append(time, text);
            this.terminal.append(line);
            // Limita el número de líneas sin afectar preferencias o almacenamiento.
            while (this.terminal.children.length > 100) this.terminal.firstElementChild.remove();
            this.terminal.scrollTop = this.terminal.scrollHeight;
        }
    };

    /* ==========================================================================
       5. ARRANQUE DE LA APLICACIÓN (DOM READY)
       ========================================================================== */
    function startApplication() { // Define función reutilizable
        // El motor común ya controla las diapositivas.
        NTLabController.init();
    }

    if (document.readyState === 'loading') { // Evalúa condición lógica
        // Escucha el evento "DOMContentLoaded" en document para actualizar el estado y la vista ante la interacción.
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        startApplication();
    }
})();

