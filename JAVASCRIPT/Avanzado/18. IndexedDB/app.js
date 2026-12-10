/**
 * ============================================================================
 * JAVASCRIPT MASTER LEVEL - MÓDULO: INDEXEDDB (BASE DE DATOS NOSQL)
 * ARCHIVO: app.js
 * CONTROLADOR PRINCIPAL DE DIAPOSITIVAS, LABORATORIO INTERACTIVO Y SONIDO
 * Documentación pedagógica LÍNEA POR LÍNEA al 100%
 * ============================================================================
 */

(function () {
    // Activamos el modo estricto de ECMAScript para código riguroso y sin variables implícitas
    'use strict'; // Activa el modo estricto de JavaScript

    /* ==========================================================================
       1. ESTADO GLOBAL DE LA APLICACIÓN (AppState)
       ========================================================================== */
    // Objeto central que almacena el estado reactivo del visor y los simuladores
    const AppState = {
        // Índice de la diapositiva actualmente visible (1 a 11)
        currentSlide: 1,
        // Cantidad total de diapositivas interactivas
        totalSlides: 12,
        // Modo de visualización activo: 'slides' (presentación) o 'guide' (documento continuo)
        viewMode: 'slides',
        // Estado del sintetizador de audio para efectos sonoros
        overviewOpen: false,

        // Estado del laboratorio interactivo de IndexedDB
        idbLab: {
            // Nombre de la base de datos del laboratorio interactivo
            dbName: 'LaboratorioMasterDB',
            // Versión activa de la base de datos
            version: 1,
            // Nombre del almacén de objetos principal
            storeName: 'usuarios',
            // Referencia a la instancia de IDBDatabase abierta
            dbInstance: null,
            // Registros en memoria para refresco visual en tiempo real
            registros: []
        }
    };

    /* ==========================================================================
       2. MÓDULO DE AUDIO: SINTETIZADOR WEB AUDIO API
       ========================================================================== */
    // Generador de efectos de sonido procedurales sin dependencias de archivos externos

    /* ==========================================================================
       3. NAVEGACIÓN Y CONTROLADOR DE DIAPOSITIVAS
       ========================================================================== */
    // Controlador de navegación y modo de vista
    // La navegación se controla desde slides.js.

    /* ==========================================================================
       4. LABORATORIO INTERACTIVO DE INDEXEDDB (CRUD EN VIVO)
       ========================================================================== */
    // Motor que conecta con la API nativa de IndexedDB para el laboratorio de la Diapositiva 10
    const IDBLabController = {
        // Inicialización del laboratorio
        init() {
            // Conectamos y abrimos la base de datos del laboratorio
            this.abrirBaseDeDatos();
            // Vinculamos botones de la interfaz
            this.bindControls();
        },

        // Abre la base de datos nativa con almacén 'usuarios'
        abrirBaseDeDatos() {
            // Validamos que el navegador soporte IndexedDB
            if (!('indexedDB' in window)) {
                this.log('❌ IndexedDB no es compatible con este navegador.');
                return;
            }

            // Solicitud de apertura
            const request = window.indexedDB.open(AppState.idbLab.dbName, AppState.idbLab.version);

            // Evento upgradeneeded para crear almacén
            request.addEventListener('upgradeneeded', (e) => {
                const db = e.target.result;
                this.log("🛠️ Evento 'upgradeneeded': Inicializando Object Store 'usuarios'...");

                if (!db.objectStoreNames.contains(AppState.idbLab.storeName)) {
                    // Creamos con clave autoincremental
                    db.createObjectStore(AppState.idbLab.storeName, { autoIncrement: true });
                    this.log("  ↳ Object Store 'usuarios' creado con { autoIncrement: true }.");
                }
            });

            // Evento success
            request.addEventListener('success', (e) => {
                AppState.idbLab.dbInstance = e.target.result;
                this.log(`✅ Base de datos '${AppState.idbLab.dbName}' abierta con éxito.`);
                // Cargamos registros iniciales si está vacía
                this.inicializarRegistrosSiVacia();
            });

            // Evento error
            request.addEventListener('error', (e) => {
                this.log(`❌ Error al abrir IndexedDB: ${e.target.error}`);
            });
        },

        // Escribe una línea en el terminal visual del laboratorio
        log(mensaje) {
            const terminal = document.getElementById('idbLogTerminal');
            if (!terminal) return;

            const ahora = new Date();
            const tiempo = ahora.toTimeString().split(' ')[0];

            const linea = document.createElement('div');
            linea.className = 'idb-log-line';
            linea.innerHTML = `<span class="idb-log-time">[${tiempo}]</span> ${mensaje}`; // Actualiza contenido en el DOM

            terminal.appendChild(linea);
            terminal.scrollTop = terminal.scrollHeight;
        },

        // Si la base está vacía, inserta 2 registros de muestra
        inicializarRegistrosSiVacia() {
            const db = AppState.idbLab.dbInstance;
            if (!db) return;

            const tx = db.transaction(AppState.idbLab.storeName, 'readonly');
            const store = tx.objectStore(AppState.idbLab.storeName);
            const countReq = store.count();

            countReq.onsuccess = () => {
                if (countReq.result === 0) {
                    this.log('ℹ️ Base vacía: insertando registros de ejemplo...');
                    this.insertarRegistroDirecto({ nombre: 'Fredy Developer', rol: 'Tech Lead', nivel: 'Master' }, () => {
                        this.insertarRegistroDirecto({ nombre: 'Ana Gómez', rol: 'Frontend Architect', nivel: 'Senior' }, () => {
                            this.refrescarTabla();
                        });
                    });
                } else {
                    this.refrescarTabla();
                }
            };
        },

        // Inserción directa de registro
        insertarRegistroDirecto(objeto, callback) {
            const db = AppState.idbLab.dbInstance;
            if (!db) return;

            const tx = db.transaction(AppState.idbLab.storeName, 'readwrite');
            const store = tx.objectStore(AppState.idbLab.storeName);
            const req = store.add(objeto);

            req.onsuccess = () => {
                if (callback) callback(req.result);
            };
        },

        // Refresca la tabla del DOM leyendo con cursor
        refrescarTabla() {
            const db = AppState.idbLab.dbInstance;
            const tbody = document.getElementById('idbTableBody');
            const badgeCount = document.getElementById('idbRecordCount');
            if (!db || !tbody) return;

            tbody.innerHTML = ''; // Actualiza contenido en el DOM
            const lista = [];

            const tx = db.transaction(AppState.idbLab.storeName, 'readonly');
            const store = tx.objectStore(AppState.idbLab.storeName);
            const cursorReq = store.openCursor();

            cursorReq.addEventListener('success', (e) => {
                const cursor = e.target.result;
                if (cursor) {
                    lista.push({ key: cursor.key, val: cursor.value });
                    cursor.continue();
                } else {
                    AppState.idbLab.registros = lista;
                    if (badgeCount) badgeCount.textContent = `${lista.length} registros`;

                    if (lista.length === 0) {
                        tbody.innerHTML = `<tr><td colspan="5" class="idb-table-empty">El almacén 'usuarios' está vacío. Utiliza el formulario superior para agregar registros.</td></tr>`; // Actualiza contenido en el DOM
                    } else {
                        lista.forEach(item => {
                            const tr = document.createElement('tr');
                            tr.innerHTML = `
                                <td><span class="idb-badge-pk">#${item.key}</span></td>
                                <td><strong>${item.val.nombre || 'Sin nombre'}</strong></td>
                                <td>${item.val.rol || 'General'}</td>
                                <td><span class="badge badge-purple">${item.val.nivel || 'N/A'}</span></td>
                                <td>
                                    <button class="idb-btn idb-btn-danger" style="padding: 0.25rem 0.6rem; font-size: 0.74rem;" data-del="${item.key}">
                                        🗑️ Borrar
                                    </button>
                                </td>
                            `;
                            tbody.appendChild(tr);
                        });

                        // Eventos para botones de borrado individual
                        tbody.querySelectorAll('[data-del]').forEach(btn => {
                            btn.addEventListener('click', () => {
                                const k = parseInt(btn.getAttribute('data-del'), 10);
                                this.eliminarRegistro(k);
                            });
                        });
                    }
                }
            });
        },

        // Elimina un registro por clave
        eliminarRegistro(key) {
            const db = AppState.idbLab.dbInstance;
            if (!db) return;

            const tx = db.transaction(AppState.idbLab.storeName, 'readwrite');
            const store = tx.objectStore(AppState.idbLab.storeName);
            const req = store.delete(key);

            req.onsuccess = () => {
                this.log(`🗑️ [deleteObjeto] Registro con clave #${key} eliminado.`);
                this.refrescarTabla();
            };
        },

        // Vincula controles interactivos
        bindControls() {
            const btnAdd = document.getElementById('idbBtnAdd');
            const btnRefresh = document.getElementById('idbBtnRefresh');
            const btnClear = document.getElementById('idbBtnClear');

            const inputNombre = document.getElementById('idbInputNombre');
            const inputRol = document.getElementById('idbInputRol');
            const inputNivel = document.getElementById('idbInputNivel');

            // Agregar registro
            if (btnAdd) {
                btnAdd.addEventListener('click', (e) => {
                    e.preventDefault();
                    const nombre = inputNombre ? inputNombre.value.trim() : '';
                    const rol = inputRol ? inputRol.value.trim() : '';
                    const nivel = inputNivel ? inputNivel.value.trim() : '';

                    if (!nombre) {
                        this.log('⚠️ Por favor introduce un nombre para el registro.');
                        if (inputNombre) inputNombre.focus();
                        return;
                    }

                    const nuevo = { nombre, rol: rol || 'Desarrollador', nivel: nivel || 'Master' };
                    this.insertarRegistroDirecto(nuevo, (keyGenerada) => {
                        this.log(`🟢 [addObjeto] Registro agregado con clave autoincremental: #${keyGenerada}`);
                        if (inputNombre) inputNombre.value = '';
                        if (inputRol) inputRol.value = '';
                        this.refrescarTabla();
                    });
                });
            }

            // Refrescar lista con cursor
            if (btnRefresh) {
                btnRefresh.addEventListener('click', () => {
                    this.log("🔄 [leerObjetos] Recorriendo almacén con openCursor()...");
                    this.refrescarTabla();
                });
            }

            // Vaciar almacén con .clear()
            if (btnClear) {
                btnClear.addEventListener('click', () => {
                    if (!confirm("¿Deseas vaciar todos los registros del almacén 'usuarios'?")) return;
                    const db = AppState.idbLab.dbInstance;
                    if (!db) return;

                    const tx = db.transaction(AppState.idbLab.storeName, 'readwrite');
                    tx.objectStore(AppState.idbLab.storeName).clear().onsuccess = () => {
                        this.log("🧹 [clear] Almacén de objetos vaciado completamente.");
                        this.refrescarTabla();
                    };
                });
            }
        }
    };

    /* ==========================================================================
       5. ARRANQUE DEL APLICATIVO
       ========================================================================== */
    // Inicialización al cargar el DOM completo
    document.addEventListener('DOMContentLoaded', () => {
        // El motor común se monta antes del simulador.
        IDBLabController.init();
    });

})();
