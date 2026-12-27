/**
 * M51 · Dashboard nativo de IndexedDB. Conserva LaboratorioMasterDB/usuarios,
 * separado del ejercicio 25 (BD/nombres). Nunca abre la base de datos del ejercicio.
 * La plantilla común controla carrusel, quiz y navegación. No hay fallback ficticio.
 */
(function () {
    "use strict";
    const DB = "LaboratorioMasterDB", STORE = "usuarios";

    // La solicitud puede tener éxito y después abortar: solo complete acredita la transacción.
    function transaccion(db, modo, operar) {
        return new Promise((resolve, reject) => {
            let tx = null, resultado;
            try {
                tx = db.transaction(STORE, modo); // La operación tiene alcance de almacén/mode.
                tx.oncomplete = () => resolve(resultado());
                tx.onabort = () => reject(tx.error || new Error("Transacción abortada"));
                // No llamar preventDefault en error: el comportamiento normal aborta.
                tx.onerror = () => {}; // onabort entrega el error final.
                const req = operar(tx.objectStore(STORE));
                resultado = () => req.result; // Leer el resultado solo cuando complete confirma.
            } catch (error) {
                // Una excepción síncrona no debe dejar una escritura parcial activa.
                if (tx) { try { tx.abort(); } catch { /* Puede estar finalizada. */ } }
                reject(error);
            }
        });
    }

    // Abre exactamente el almacén histórico, sin sobreescribir datos existentes.
    function abrir(factory, informar, versionCambio) {
        return new Promise((resolve, reject) => {
            let req;
            try { req = factory.open(DB, 1); }
            catch (error) { reject(error); return; }
            req.onupgradeneeded = () => {
                // Solo en la transacción de actualización se puede definir el esquema.
                const db = req.result;
                if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { autoIncrement: true });
                informar("upgradeneeded: esquema usuarios; los registros existentes se conservan.");
            };
            req.onblocked = () => informar("Apertura bloqueada: cierra otras pestañas de esta práctica.");
            req.onerror = () => reject(req.error || new Error("Error de apertura"));
            req.onsuccess = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains(STORE)) {
                    db.close();reject(new Error("No existe el almacén esperado; no se reinicia la base."));return;
                }
                db.onversionchange = () => { db.close();versionCambio(); };
                resolve(db);
            };
        });
    }

    // Lee con cursor y confirma la transacción de lectura antes de mostrar la vista completa.
    function listar(db) {
        return new Promise((resolve, reject) => {
            try {
                const tx = db.transaction(STORE, "readonly"), filas = [];
                tx.onabort = () => reject(tx.error || new Error("Lectura abortada"));
                tx.oncomplete = () => resolve(filas);
                const req = tx.objectStore(STORE).openCursor();
                req.onsuccess = () => {
                    const cursor = req.result;
                    if (cursor) {
                        filas.push({ key: cursor.key, val: cursor.value }); // Mantiene tipo de la clave.
                        cursor.continue(); // Continúa dentro del evento, no tras un temporizador.
                    }
                };
            } catch (error) { reject(error); }
        });
    }

    if (typeof module !== "undefined" && module.exports) {
        module.exports = { transaccion, abrir, listar };
        return;
    }

    document.addEventListener("DOMContentLoaded", () => {
        const by = id => document.getElementById(id);
        const terminal = by("idbLogTerminal"), estado = by("idbConnStatus");
        const tbody = by("idbTableBody"), contador = by("idbRecordCount");
        const nombre = by("idbInputNombre"), rol = by("idbInputRol"), nivel = by("idbInputNivel");
        const add = by("idbBtnAdd"), refresh = by("idbBtnRefresh"), clear = by("idbBtnClear");
        const examples = by("idbBtnExamples"), connect = by("idbBtnConnect"), cancel = by("idbBtnCancel");
        // Los nodos ya fueron trasladados a la tarjeta; conserva el ámbito CSS existente.
        terminal.closest(".jr-card")?.classList.add("academy-js-module-content", "academy-js-simulator");
        document.querySelector(".jr-doc-slides")?.classList.add("academy-js-module-content");
        let db = null, busy = false, editando = null;

        function log(texto) {
            // Nunca interpolar datos persistidos ni mensajes de error como HTML.
            const linea = document.createElement("div"), tiempo = document.createElement("span");
            linea.className = "idb-log-line";tiempo.className = "idb-log-time";
            tiempo.textContent = "[" + new Date().toTimeString().split(" ")[0] + "] ";
            linea.append(tiempo, document.createTextNode(texto));
            terminal.append(linea);terminal.scrollTop = terminal.scrollHeight;
            // Mantener un límite razonable del registro visual; no toca la base.
            while (terminal.childElementCount > 100) terminal.firstElementChild.remove();
        }
        function controles() {
            for (const b of [add, refresh, clear, examples]) b.disabled = !db || busy;
            connect.disabled = !!db || busy;
            cancel.disabled = !db || busy || editando === null;
            tbody.querySelectorAll("button").forEach(b => b.disabled = !db || busy);
        }
        function textoCelda(tr, valor) {
            const td = document.createElement("td");
            td.textContent = String(valor ?? ""); // El texto de cada registro es literal.
            tr.append(td);return td;
        }
        function restablecerEdicion() {
            editando = null;add.textContent = "➕ Agregar (addObjeto)";
            nombre.value = "";rol.value = "";nivel.value = "";
            controles();
        }
        async function pintar() {
            const filas = await listar(db); // Esperar lectura completa, no repintar por cada cursor.
            contador.textContent = filas.length + (filas.length === 1 ? " registro" : " registros");
            tbody.replaceChildren();
            if (!filas.length) {
                const tr = document.createElement("tr");
                const td = textoCelda(tr, "El almacén usuarios está vacío. Agrega un registro o carga ejemplos.");
                td.colSpan = 5;td.className = "idb-table-empty";tbody.append(tr);
            }
            for (const {key, val} of filas) {
                const tr = document.createElement("tr");
                textoCelda(tr, "#" + String(key));
                textoCelda(tr, val?.nombre ?? "Sin nombre");
                textoCelda(tr, val?.rol ?? "General");
                textoCelda(tr, val?.nivel ?? "N/A");
                const acciones = textoCelda(tr, "");
                const editar = document.createElement("button"), borrar = document.createElement("button");
                editar.type = borrar.type = "button";
                editar.className = "nav-btn idb-btn";borrar.className = "nav-btn idb-btn idb-btn-danger";
                editar.textContent = "Editar";borrar.textContent = "Borrar";
                editar.setAttribute("aria-label", "Editar registro " + String(key));
                borrar.setAttribute("aria-label", "Borrar registro " + String(key));
                borrar.dataset.del = String(key);
                editar.addEventListener("click", () => {
                    editando = key;nombre.value = String(val?.nombre ?? "");rol.value = String(val?.rol ?? "");
                    nivel.value = String(val?.nivel ?? "");add.textContent = "Guardar (put)";
                    controles();nombre.focus();log("Edición de clave " + String(key) + ".");
                });
                borrar.addEventListener("click", () => realizar(async () => {
                    await transaccion(db, "readwrite", store => store.delete(key));
                    log("Eliminación confirmada por complete: " + String(key));
                    if (editando === key) restablecerEdicion();
                    await pintar();
                }, refresh));
                acciones.append(editar, borrar);tbody.append(tr);
            }
            controles();
        }
        async function realizar(trabajo, foco = null) {
            if (!db || busy) return; // Evita carreras y acciones antes de apertura.
            busy = true;controles();
            try { await trabajo(); }
            catch (error) { log("No se confirmó la operación: " + (error?.message || error?.name || error)); }
            finally { busy = false;controles();if (foco && !foco.disabled) foco.focus(); }
        }
        async function conectar() {
            if (busy || db) return;
            busy = true;estado.textContent = "Abriendo…";controles();
            try {
                // Incluso el acceso a indexedDB puede lanzar SecurityError según el entorno.
                if (!window.indexedDB) throw new Error("IndexedDB no disponible");
                db = await abrir(window.indexedDB, log, () => {
                    db = null;estado.textContent = "Conexión cerrada por cambio de versión";
                    log("Otra pestaña solicitó cambiar la versión. Vuelve a abrir cuando corresponda.");controles();
                });
                estado.textContent = "Conectado · API nativa";
                log("Apertura confirmada; no se insertan muestras automáticamente.");
                await pintar();
            } catch (error) {
                if (db) db.close();db = null;estado.textContent = "No disponible";
                log("No se pudo abrir o leer IndexedDB: " + (error?.message || error?.name || error));
            } finally { busy = false;controles(); }
        }
        nombre.closest("form").addEventListener("submit", event => {
            event.preventDefault();
            const n = nombre.value.trim(); // El nombre vacío no crea un registro.
            if (!n) { nombre.setAttribute("aria-invalid","true");log("Escribe un nombre.");nombre.focus();return; }
            nombre.removeAttribute("aria-invalid");
            const datos = { nombre:n, rol:rol.value.trim() || "Desarrollador", nivel:nivel.value.trim() || "Master" };
            const clave = editando;
            realizar(async () => {
                // put actualiza o inserta la clave indicada (upsert); add asigna una nueva.
                const guardada = await transaccion(db, "readwrite", store => clave === null ? store.add(datos) : store.put(datos, clave));
                log((clave === null ? "Alta" : "Put") + " confirmada por complete: " + String(guardada));
                restablecerEdicion();await pintar();nombre.focus();
            });
        });
        cancel.addEventListener("click", () => {restablecerEdicion();nombre.focus();});
        refresh.addEventListener("click", () => realizar(async () => { await pintar();log("Cursor: lectura completa."); }, refresh));
        examples.addEventListener("click", () => realizar(async () => {
            // Carga voluntaria: nunca repuebla un almacén que el estudiante decidió vaciar.
            await transaccion(db, "readwrite", store => {
                store.add({ nombre:"Fredy Developer", rol:"Tech Lead", nivel:"Master" });
                return store.add({ nombre:"Ana Gómez", rol:"Frontend Architect", nivel:"Senior" });
            });
            log("Dos registros de muestra confirmados.");await pintar();
        }, examples));
        clear.addEventListener("click", () => {
            if (!confirm("¿Vaciar únicamente el almacén usuarios de este laboratorio?")) return;
            realizar(async () => {
                await transaccion(db, "readwrite", store => store.clear());
                log("Clear confirmado: solo se vació usuarios.");restablecerEdicion();await pintar();
            }, refresh);
        });
        connect.addEventListener("click", conectar);
        window.addEventListener("pagehide", () => { if (db) db.close(); });
        controles();conectar();
    });
})();
