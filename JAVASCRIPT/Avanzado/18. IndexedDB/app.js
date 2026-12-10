/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: INDEXEDDB (BASE DE DATOS NOSQL)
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
        // Indicador heredado de configuración visual (sin audio en la interfaz).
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
    // Indicador heredado de configuración visual (sin audio en la interfaz).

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
                // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
                return;
            }

            // Solicitud de apertura
            const request = window.indexedDB.open(AppState.idbLab.dbName, AppState.idbLab.version);

            // Evento upgradeneeded para crear almacén
            request.addEventListener('upgradeneeded', (e) => {
                // Asigna a db el resultado de e.target.result para su uso en 18. IndexedDB.
                const db = e.target.result;
                this.log("🛠️ Evento 'upgradeneeded': Inicializando Object Store 'usuarios'...");

                // Valida la ausencia o falsedad de db.objectStoreNames.contains(AppState.idbLab para cortar el flujo de forma segura.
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
            // Obtiene la referencia DOM (terminal) para leer o actualizar su estado en la interfaz.
            const terminal = document.getElementById('idbLogTerminal');
            // Valida la ausencia o falsedad de terminal para cortar el flujo de forma segura.
            if (!terminal) return;

            // Instancia Date en la constante ahora para gestionar su ciclo de vida o datos.
            const ahora = new Date();
            // Normaliza el texto en tiempo mediante ahora.toTimeString().split(' ')[0].
            const tiempo = ahora.toTimeString().split(' ')[0];

            // Crea dinámicamente un elemento DOM en linea para insertarlo sin inyectar HTML inseguro.
            const linea = document.createElement('div');
            linea.className = 'idb-log-line';
            linea.innerHTML = `<span class="idb-log-time">[${tiempo}]</span> ${mensaje}`; // Actualiza contenido en el DOM

            terminal.appendChild(linea);
            terminal.scrollTop = terminal.scrollHeight;
        },

        // Si la base está vacía, inserta 2 registros de muestra
        inicializarRegistrosSiVacia() {
            // Asigna a db el resultado de AppState.idbLab.dbInstance para su uso en 18. IndexedDB.
            const db = AppState.idbLab.dbInstance;
            // Valida la ausencia o falsedad de db para cortar el flujo de forma segura.
            if (!db) return;

            // Asigna a tx el resultado de db.transaction(AppState.idbLab.storeName, 'reado… para su uso en 18. IndexedDB.
            const tx = db.transaction(AppState.idbLab.storeName, 'readonly');
            // Asigna a store el resultado de tx.objectStore(AppState.idbLab.storeName) para su uso en 18. IndexedDB.
            const store = tx.objectStore(AppState.idbLab.storeName);
            // Asigna a countReq el resultado de store.count() para su uso en 18. IndexedDB.
            const countReq = store.count();

            countReq.onsuccess = () => {
                // Comprueba la igualdad estricta (countReq.result === 0) evitando coerciones implícitas.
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
            // Asigna a db el resultado de AppState.idbLab.dbInstance para su uso en 18. IndexedDB.
            const db = AppState.idbLab.dbInstance;
            // Valida la ausencia o falsedad de db para cortar el flujo de forma segura.
            if (!db) return;

            // Asigna a tx el resultado de db.transaction(AppState.idbLab.storeName, 'readw… para su uso en 18. IndexedDB.
            const tx = db.transaction(AppState.idbLab.storeName, 'readwrite');
            // Asigna a store el resultado de tx.objectStore(AppState.idbLab.storeName) para su uso en 18. IndexedDB.
            const store = tx.objectStore(AppState.idbLab.storeName);
            // Asigna a req el resultado de store.add(objeto) para su uso en 18. IndexedDB.
            const req = store.add(objeto);

            req.onsuccess = () => {
                // Evalúa la condición (callback) callback(req.result) para decidir la rama de ejecución.
                if (callback) callback(req.result);
            };
        },

        // Refresca la tabla del DOM leyendo con cursor
        refrescarTabla() {
            // Asigna a db el resultado de AppState.idbLab.dbInstance para su uso en 18. IndexedDB.
            const db = AppState.idbLab.dbInstance;
            // Obtiene la referencia DOM (tbody) para leer o actualizar su estado en la interfaz.
            const tbody = document.getElementById('idbTableBody');
            // Obtiene la referencia DOM (badgeCount) para leer o actualizar su estado en la interfaz.
            const badgeCount = document.getElementById('idbRecordCount');
            // Valida la ausencia o falsedad de db || !tbody para cortar el flujo de forma segura.
            if (!db || !tbody) return;

            tbody.innerHTML = ''; // Actualiza contenido en el DOM
            // Constante lista: inicializa el arreglo de elementos ([]).
            const lista = [];

            // Asigna a tx el resultado de db.transaction(AppState.idbLab.storeName, 'reado… para su uso en 18. IndexedDB.
            const tx = db.transaction(AppState.idbLab.storeName, 'readonly');
            // Asigna a store el resultado de tx.objectStore(AppState.idbLab.storeName) para su uso en 18. IndexedDB.
            const store = tx.objectStore(AppState.idbLab.storeName);
            // Asigna a cursorReq el resultado de store.openCursor() para su uso en 18. IndexedDB.
            const cursorReq = store.openCursor();

            // Registra el manejador del evento "success" sobre cursorReq para responder a la interacción sin bloquear el hilo.
            cursorReq.addEventListener('success', (e) => {
                // Asigna a cursor el resultado de e.target.result para su uso en 18. IndexedDB.
                const cursor = e.target.result;
                // Evalúa la condición (cursor) para decidir la rama de ejecución.
                if (cursor) {
                    lista.push({ key: cursor.key, val: cursor.value });
                    cursor.continue();
                } else {
                    AppState.idbLab.registros = lista;
                    // Evalúa la condición (badgeCount) para decidir la rama de ejecución.
                    if (badgeCount) badgeCount.textContent = `${lista.length} registros`;

                    // Comprueba la igualdad estricta (lista.length === 0) evitando coerciones implícitas.
                    if (lista.length === 0) {
                        tbody.innerHTML = `<tr><td colspan="5" class="idb-table-empty">El almacén 'usuarios' está vacío. Utiliza el formulario superior para agregar registros.</td></tr>`; // Actualiza contenido en el DOM
                    } else {
                        lista.forEach(item => {
                            // Crea dinámicamente un elemento DOM en tr para insertarlo sin inyectar HTML inseguro.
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
                            // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
                            btn.addEventListener('click', () => {
                                // Asigna a k el resultado de parseInt(btn.getAttribute('data-del'), 10) para su uso en 18. IndexedDB.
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
            // Asigna a db el resultado de AppState.idbLab.dbInstance para su uso en 18. IndexedDB.
            const db = AppState.idbLab.dbInstance;
            // Valida la ausencia o falsedad de db para cortar el flujo de forma segura.
            if (!db) return;

            // Asigna a tx el resultado de db.transaction(AppState.idbLab.storeName, 'readw… para su uso en 18. IndexedDB.
            const tx = db.transaction(AppState.idbLab.storeName, 'readwrite');
            // Asigna a store el resultado de tx.objectStore(AppState.idbLab.storeName) para su uso en 18. IndexedDB.
            const store = tx.objectStore(AppState.idbLab.storeName);
            // Asigna a req el resultado de store.delete(key) para su uso en 18. IndexedDB.
            const req = store.delete(key);

            req.onsuccess = () => {
                this.log(`🗑️ [deleteObjeto] Registro con clave #${key} eliminado.`);
                this.refrescarTabla();
            };
        },

        // Vincula controles interactivos
        bindControls() {
            // Obtiene la referencia DOM (btnAdd) para leer o actualizar su estado en la interfaz.
            const btnAdd = document.getElementById('idbBtnAdd');
            // Obtiene la referencia DOM (btnRefresh) para leer o actualizar su estado en la interfaz.
            const btnRefresh = document.getElementById('idbBtnRefresh');
            // Obtiene la referencia DOM (btnClear) para leer o actualizar su estado en la interfaz.
            const btnClear = document.getElementById('idbBtnClear');

            // Obtiene la referencia DOM (inputNombre) para leer o actualizar su estado en la interfaz.
            const inputNombre = document.getElementById('idbInputNombre');
            // Obtiene la referencia DOM (inputRol) para leer o actualizar su estado en la interfaz.
            const inputRol = document.getElementById('idbInputRol');
            // Obtiene la referencia DOM (inputNivel) para leer o actualizar su estado en la interfaz.
            const inputNivel = document.getElementById('idbInputNivel');

            // Agregar registro
            if (btnAdd) {
                // Registra el manejador del evento "click" sobre btnAdd para responder a la interacción sin bloquear el hilo.
                btnAdd.addEventListener('click', (e) => {
                    e.preventDefault();
                    // Normaliza el texto en nombre mediante inputNombre ? inputNombre.value.trim() : '.
                    const nombre = inputNombre ? inputNombre.value.trim() : '';
                    // Normaliza el texto en rol mediante inputRol ? inputRol.value.trim() : ''.
                    const rol = inputRol ? inputRol.value.trim() : '';
                    // Normaliza el texto en nivel mediante inputNivel ? inputNivel.value.trim() : ''.
                    const nivel = inputNivel ? inputNivel.value.trim() : '';

                    // Valida la ausencia o falsedad de nombre para cortar el flujo de forma segura.
                    if (!nombre) {
                        this.log('⚠️ Por favor introduce un nombre para el registro.');
                        // Evalúa la condición (inputNombre) inputNombre.focus() para decidir la rama de ejecución.
                        if (inputNombre) inputNombre.focus();
                        // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
                        return;
                    }

                    // Constante nuevo: construye el objeto de configuración o estado para 18. IndexedDB.
                    const nuevo = { nombre, rol: rol || 'Desarrollador', nivel: nivel || 'Master' };
                    this.insertarRegistroDirecto(nuevo, (keyGenerada) => {
                        this.log(`🟢 [addObjeto] Registro agregado con clave autoincremental: #${keyGenerada}`);
                        // Evalúa la condición (inputNombre) para decidir la rama de ejecución.
                        if (inputNombre) inputNombre.value = '';
                        // Evalúa la condición (inputRol) para decidir la rama de ejecución.
                        if (inputRol) inputRol.value = '';
                        this.refrescarTabla();
                    });
                });
            }

            // Refrescar lista con cursor
            if (btnRefresh) {
                // Registra el manejador del evento "click" sobre btnRefresh para responder a la interacción sin bloquear el hilo.
                btnRefresh.addEventListener('click', () => {
                    this.log("🔄 [leerObjetos] Recorriendo almacén con openCursor()...");
                    this.refrescarTabla();
                });
            }

            // Vaciar almacén con .clear()
            if (btnClear) {
                // Registra el manejador del evento "click" sobre btnClear para responder a la interacción sin bloquear el hilo.
                btnClear.addEventListener('click', () => {
                    // Valida la ausencia o falsedad de confirm("¿Deseas vaciar todos los registros  para cortar el flujo de forma segura.
                    if (!confirm("¿Deseas vaciar todos los registros del almacén 'usuarios'?")) return;
                    // Asigna a db el resultado de AppState.idbLab.dbInstance para su uso en 18. IndexedDB.
                    const db = AppState.idbLab.dbInstance;
                    // Valida la ausencia o falsedad de db para cortar el flujo de forma segura.
                    if (!db) return;

                    // Asigna a tx el resultado de db.transaction(AppState.idbLab.storeName, 'readw… para su uso en 18. IndexedDB.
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
