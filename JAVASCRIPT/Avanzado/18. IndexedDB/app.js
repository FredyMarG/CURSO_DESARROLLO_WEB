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
                // Sale de la función sin ejecutar acciones adicionales.
                return;
            }

            // Solicitud de apertura
            const request = window.indexedDB.open(AppState.idbLab.dbName, AppState.idbLab.version);

            // Evento upgradeneeded para crear almacén
            request.addEventListener('upgradeneeded', (e) => {
                // Prepara db con el valor derivado de e.target.result.
                const db = e.target.result;
                this.log("🛠️ Evento 'upgradeneeded': Inicializando Object Store 'usuarios'...");

                // Corta la ejecución temprana si falta db.objectStoreNames.contains(AppState.i para evitar referencias nulas.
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
            // Referencia el nodo 'idbLogTerminal' en terminal para leer entradas o reflejar cambios en pantalla.
            const terminal = document.getElementById('idbLogTerminal');
            // Corta la ejecución temprana si falta terminal para evitar referencias nulas.
            if (!terminal) return;

            // Obtiene la marca temporal actual en ahora para formatear o medir el instante.
            const ahora = new Date();
            // Prepara tiempo con el valor derivado de ahora.toTimeString().split(' ')[0].
            const tiempo = ahora.toTimeString().split(' ')[0];

            // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
            const linea = document.createElement('div');
            linea.className = 'idb-log-line';
            linea.innerHTML = `<span class="idb-log-time">[${tiempo}]</span> ${mensaje}`; // Actualiza contenido en el DOM

            terminal.appendChild(linea);
            terminal.scrollTop = terminal.scrollHeight;
        },

        // Si la base está vacía, inserta 2 registros de muestra
        inicializarRegistrosSiVacia() {
            // Prepara db con el valor derivado de AppState.idbLab.dbInstance.
            const db = AppState.idbLab.dbInstance;
            // Corta la ejecución temprana si falta db para evitar referencias nulas.
            if (!db) return;

            // Prepara tx con el valor derivado de db.transaction(AppState.idbLab.storeName, 'r….
            const tx = db.transaction(AppState.idbLab.storeName, 'readonly');
            // Prepara store con el valor derivado de tx.objectStore(AppState.idbLab.storeName).
            const store = tx.objectStore(AppState.idbLab.storeName);
            // Prepara countReq con el valor derivado de store.count().
            const countReq = store.count();

            countReq.onsuccess = () => {
                // Compara valor y tipo sin coerción implícita (countReq.result === 0).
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
            // Prepara db con el valor derivado de AppState.idbLab.dbInstance.
            const db = AppState.idbLab.dbInstance;
            // Corta la ejecución temprana si falta db para evitar referencias nulas.
            if (!db) return;

            // Prepara tx con el valor derivado de db.transaction(AppState.idbLab.storeName, 'r….
            const tx = db.transaction(AppState.idbLab.storeName, 'readwrite');
            // Prepara store con el valor derivado de tx.objectStore(AppState.idbLab.storeName).
            const store = tx.objectStore(AppState.idbLab.storeName);
            // Prepara req con el valor derivado de store.add(objeto).
            const req = store.add(objeto);

            req.onsuccess = () => {
                // Bifurca la lógica cuando se cumple (callback) callback(req.result).
                if (callback) callback(req.result);
            };
        },

        // Refresca la tabla del DOM leyendo con cursor
        refrescarTabla() {
            // Prepara db con el valor derivado de AppState.idbLab.dbInstance.
            const db = AppState.idbLab.dbInstance;
            // Referencia el nodo 'idbTableBody' en tbody para leer entradas o reflejar cambios en pantalla.
            const tbody = document.getElementById('idbTableBody');
            // Referencia el nodo 'idbRecordCount' en badgeCount para leer entradas o reflejar cambios en pantalla.
            const badgeCount = document.getElementById('idbRecordCount');
            // Corta la ejecución temprana si falta db || !tbody para evitar referencias nulas.
            if (!db || !tbody) return;

            tbody.innerHTML = ''; // Actualiza contenido en el DOM
            // Constante lista: inicializa el arreglo de elementos ([]).
            const lista = [];

            // Prepara tx con el valor derivado de db.transaction(AppState.idbLab.storeName, 'r….
            const tx = db.transaction(AppState.idbLab.storeName, 'readonly');
            // Prepara store con el valor derivado de tx.objectStore(AppState.idbLab.storeName).
            const store = tx.objectStore(AppState.idbLab.storeName);
            // Prepara cursorReq con el valor derivado de store.openCursor().
            const cursorReq = store.openCursor();

            // Escucha el evento "success" en cursorReq para actualizar el estado y la vista ante la interacción.
            cursorReq.addEventListener('success', (e) => {
                // Prepara cursor con el valor derivado de e.target.result.
                const cursor = e.target.result;
                // Bifurca la lógica cuando se cumple (cursor).
                if (cursor) {
                    lista.push({ key: cursor.key, val: cursor.value });
                    cursor.continue();
                } else {
                    AppState.idbLab.registros = lista;
                    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
                    if (badgeCount) badgeCount.textContent = `${lista.length} registros`;

                    // Compara valor y tipo sin coerción implícita (lista.length === 0).
                    if (lista.length === 0) {
                        tbody.innerHTML = `<tr><td colspan="5" class="idb-table-empty">El almacén 'usuarios' está vacío. Utiliza el formulario superior para agregar registros.</td></tr>`; // Actualiza contenido en el DOM
                    } else {
                        lista.forEach(item => {
                            // Construye un nodo <tr> en memoria para renderizar el resultado sin usar innerHTML.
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
                            // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
                            btn.addEventListener('click', () => {
                                // Prepara k con el valor derivado de parseInt(btn.getAttribute('data-del'), 10).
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
            // Prepara db con el valor derivado de AppState.idbLab.dbInstance.
            const db = AppState.idbLab.dbInstance;
            // Corta la ejecución temprana si falta db para evitar referencias nulas.
            if (!db) return;

            // Prepara tx con el valor derivado de db.transaction(AppState.idbLab.storeName, 'r….
            const tx = db.transaction(AppState.idbLab.storeName, 'readwrite');
            // Prepara store con el valor derivado de tx.objectStore(AppState.idbLab.storeName).
            const store = tx.objectStore(AppState.idbLab.storeName);
            // Prepara req con el valor derivado de store.delete(key).
            const req = store.delete(key);

            req.onsuccess = () => {
                this.log(`🗑️ [deleteObjeto] Registro con clave #${key} eliminado.`);
                this.refrescarTabla();
            };
        },

        // Vincula controles interactivos
        bindControls() {
            // Referencia el nodo 'idbBtnAdd' en btnAdd para leer entradas o reflejar cambios en pantalla.
            const btnAdd = document.getElementById('idbBtnAdd');
            // Referencia el nodo 'idbBtnRefresh' en btnRefresh para leer entradas o reflejar cambios en pantalla.
            const btnRefresh = document.getElementById('idbBtnRefresh');
            // Referencia el nodo 'idbBtnClear' en btnClear para leer entradas o reflejar cambios en pantalla.
            const btnClear = document.getElementById('idbBtnClear');

            // Referencia el nodo 'idbInputNombre' en inputNombre para leer entradas o reflejar cambios en pantalla.
            const inputNombre = document.getElementById('idbInputNombre');
            // Referencia el nodo 'idbInputRol' en inputRol para leer entradas o reflejar cambios en pantalla.
            const inputRol = document.getElementById('idbInputRol');
            // Referencia el nodo 'idbInputNivel' en inputNivel para leer entradas o reflejar cambios en pantalla.
            const inputNivel = document.getElementById('idbInputNivel');

            // Agregar registro
            if (btnAdd) {
                // Escucha el evento "click" en btnAdd para actualizar el estado y la vista ante la interacción.
                btnAdd.addEventListener('click', (e) => {
                    e.preventDefault();
                    // Captura el valor actual ingresado en el control para procesarlo en nombre.
                    const nombre = inputNombre ? inputNombre.value.trim() : '';
                    // Captura el valor actual ingresado en el control para procesarlo en rol.
                    const rol = inputRol ? inputRol.value.trim() : '';
                    // Captura el valor actual ingresado en el control para procesarlo en nivel.
                    const nivel = inputNivel ? inputNivel.value.trim() : '';

                    // Corta la ejecución temprana si falta nombre para evitar referencias nulas.
                    if (!nombre) {
                        this.log('⚠️ Por favor introduce un nombre para el registro.');
                        // Bifurca la lógica cuando se cumple (inputNombre) inputNombre.focus().
                        if (inputNombre) inputNombre.focus();
                        // Sale de la función sin ejecutar acciones adicionales.
                        return;
                    }

                    // Constante nuevo: construye el objeto de configuración o estado para 18. IndexedDB.
                    const nuevo = { nombre, rol: rol || 'Desarrollador', nivel: nivel || 'Master' };
                    this.insertarRegistroDirecto(nuevo, (keyGenerada) => {
                        this.log(`🟢 [addObjeto] Registro agregado con clave autoincremental: #${keyGenerada}`);
                        // Bifurca la lógica cuando se cumple (inputNombre).
                        if (inputNombre) inputNombre.value = '';
                        // Bifurca la lógica cuando se cumple (inputRol).
                        if (inputRol) inputRol.value = '';
                        this.refrescarTabla();
                    });
                });
            }

            // Refrescar lista con cursor
            if (btnRefresh) {
                // Escucha el evento "click" en btnRefresh para actualizar el estado y la vista ante la interacción.
                btnRefresh.addEventListener('click', () => {
                    this.log("🔄 [leerObjetos] Recorriendo almacén con openCursor()...");
                    this.refrescarTabla();
                });
            }

            // Vaciar almacén con .clear()
            if (btnClear) {
                // Escucha el evento "click" en btnClear para actualizar el estado y la vista ante la interacción.
                btnClear.addEventListener('click', () => {
                    // Corta la ejecución temprana si falta confirm("¿Deseas vaciar todos los regis para evitar referencias nulas.
                    if (!confirm("¿Deseas vaciar todos los registros del almacén 'usuarios'?")) return;
                    // Prepara db con el valor derivado de AppState.idbLab.dbInstance.
                    const db = AppState.idbLab.dbInstance;
                    // Corta la ejecución temprana si falta db para evitar referencias nulas.
                    if (!db) return;

                    // Prepara tx con el valor derivado de db.transaction(AppState.idbLab.storeName, 'r….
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
