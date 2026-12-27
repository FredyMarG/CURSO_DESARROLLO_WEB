/**
 * Ejercicio 25 · Gestor de nombres, IndexedDB nativo.
 * Conserva la base histórica BD y su almacén nombres; no usa LaboratorioMasterDB.
 * La interfaz solo anuncia cambios confirmados por complete y no sustituye errores con memoria.
 */
"use strict";

// Ejecutar en Node solo verifica que el archivo puede cargarse, no acredita persistencia.
if (typeof document === "undefined") {
    console.log("Ejercicio 25: abre el HTML en un navegador con IndexedDB.");
} else {
    const by = id => document.getElementById(id);
    const nameInput = by("name"), addBtn = by("add"), buscarInput = by("buscarNombre");
    const contador = by("contadorNombres"), btnLimpiar = by("btnLimpiarIdb");
    const estado = by("estadoIdb"), reintentar = by("btnIdbRetry");
    const lista = document.querySelector(".nombres");
    let db = null, ocupado = false, filas = [], borrador = null;

    function mostrarEstado(texto, tipo = "warning") {
        estado.textContent = texto; // Los mensajes no interpretan HTML.
        estado.className = "estado-idb academy-feedback-result academy-feedback-" + tipo;
    }
    function actualizarControles() {
        // Previene transacciones antes de abrir, durante otra operación o con edición pendiente.
        addBtn.disabled = !db || ocupado || borrador !== null;
        btnLimpiar.disabled = !db || ocupado || borrador !== null;
        reintentar.disabled = !!db || ocupado;
        lista.querySelectorAll(".nombre").forEach(fila => {
            const key = fila._clave; // Conserva el tipo real de IDBKey, no parseInt.
            const actual = borrador && indexedDB.cmp(key, borrador.key) === 0;
            fila.querySelector(".delete").disabled = !db || ocupado || borrador !== null;
            const guardar = fila.querySelector(".guardar-nombre");
            guardar.disabled = !db || ocupado || !actual;
            guardar.classList.toggle("posible", !!actual);
            guardar.classList.toggle("imposible", !actual);
            fila.querySelector("h2").contentEditable = db && !ocupado && (!borrador || actual) ? "plaintext-only" : "false";
        });
    }

    // Resuelve al terminar la transacción; un request exitoso todavía puede abortar.
    function escribir(operar) {
        return new Promise((resolve, reject) => {
            let tx;
            try {
                tx = db.transaction("nombres", "readwrite");
                tx.onabort = () => reject(tx.error || new Error("Transacción abortada"));
                const req = operar(tx.objectStore("nombres"));
                tx.oncomplete = () => resolve(req.result);
            } catch (error) {
                if (tx) { try { tx.abort(); } catch { /* Ya terminó. */ } }
                reject(error);
            }
        });
    }

    function leerObjetos() {
        return new Promise((resolve, reject) => {
            try {
                const tx = db.transaction("nombres", "readonly"), registros = [];
                tx.onabort = () => reject(tx.error || new Error("Lectura abortada"));
                tx.oncomplete = () => resolve(registros);
                const req = tx.objectStore("nombres").openCursor();
                req.onsuccess = () => {
                    const cursor = req.result;
                    if (cursor) {
                        registros.push({ key:cursor.key, valor:cursor.value });
                        cursor.continue(); // El cursor sigue activo en el evento.
                    }
                };
            } catch (error) { reject(error); }
        });
    }

    function aplicarFiltro() {
        const q = buscarInput.value.trim().toLocaleLowerCase("es");
        let visibles = 0;
        lista.querySelectorAll(".nombre").forEach(fila => {
            // No oculta el campo en edición aunque cambie el filtro; puede guardarse o cancelarse.
            const actual = borrador && indexedDB.cmp(fila._clave,borrador.key) === 0;
            fila.hidden = !actual && !fila.querySelector("h2").textContent.toLocaleLowerCase("es").includes(q);
            if (!fila.hidden) visibles++;
        });
        contador.textContent = filas.length + (filas.length === 1 ? " registro" : " registros") +
            (q ? " · " + visibles + " coinciden" : "");
    }

    // Construcción segura de cada fila: conserva clases históricas y resaltado de altas.
    function nombresHTML(registro, claveNueva) {
        const {key,valor} = registro;
        const container = document.createElement("div"), titulo = document.createElement("h2");
        const options = document.createElement("div"), guardar = document.createElement("button"), borrar = document.createElement("button");
        container.className = "nombre";container._clave = key;
        if (claveNueva !== null && indexedDB.cmp(key,claveNueva) === 0) container.classList.add("academy-feedback-added");
        titulo.textContent = String(valor?.nombre ?? ""); // Nunca usar innerHTML con datos almacenados.
        titulo.contentEditable = "plaintext-only";titulo.spellcheck = false;
        titulo.setAttribute("role","textbox");titulo.setAttribute("aria-label","Editar nombre " + String(key));
        titulo.setAttribute("aria-multiline","false");
        options.className = "options";
        guardar.className = "guardar-nombre imposible";guardar.type = "button";guardar.textContent = "Guardar";
        borrar.className = "delete";borrar.type = "button";borrar.textContent = "Eliminar";
        borrar.setAttribute("aria-label","Eliminar registro " + String(key));
        guardar.setAttribute("aria-label","Guardar nombre " + String(key));
        options.append(guardar,borrar);container.append(titulo,options);

        titulo.addEventListener("input", () => {
            // Una sola edición pendiente. El valor original sigue en filas hasta confirmar.
            borrador = {key,texto:titulo.textContent};titulo.removeAttribute("aria-invalid");
            mostrarEstado("Edición pendiente: Guarda o pulsa Escape para cancelar.");
            actualizarControles();aplicarFiltro();
        });
        titulo.addEventListener("keydown", event => {
            if (event.key === "Enter") {event.preventDefault();guardar.click();}
            if (event.key === "Escape") {
                event.preventDefault();
                titulo.textContent = String(valor?.nombre ?? "");titulo.removeAttribute("aria-invalid");
                borrador = null;actualizarControles();aplicarFiltro();mostrarEstado("Edición cancelada; valor almacenado sin cambios.");
            }
        });
        guardar.addEventListener("click", () => {
            const nombre = titulo.textContent.trim();
            if (!nombre) {
                titulo.setAttribute("aria-invalid","true");mostrarEstado("Escribe un nombre o cancela con Escape.");titulo.focus();return;
            }
            ejecutar(async () => {
                // put usa la misma clave; se conserva cualquier otra propiedad del registro.
                await escribir(store => store.put({...valor,nombre},key));
                borrador = null;mostrarEstado("Cambios confirmados por complete.","success");
                await refrescar();
            }, () => {
                const fila = [...lista.querySelectorAll(".nombre")].find(f => indexedDB.cmp(f._clave,key) === 0);
                (fila?.hidden ? nameInput : fila?.querySelector("h2") || nameInput).focus();
            });
        });
        borrar.addEventListener("click", () => ejecutar(async () => {
            await escribir(store => store.delete(key)); // No retira la fila antes del commit.
            mostrarEstado("Registro eliminado de IndexedDB.","success");await refrescar();
        }, () => nameInput.focus()));
        return container;
    }

    async function refrescar(claveNueva = null) {
        // Mantiene la vista anterior si falla la lectura; solo reemplaza tras complete.
        filas = await leerObjetos();
        const fragmento = document.createDocumentFragment();
        for (const reg of filas) fragmento.append(nombresHTML(reg,claveNueva));
        if (!filas.length) {
            const vacio = document.createElement("div");
            vacio.className = "mensaje-vacio";vacio.textContent = "No hay nombres registrados. Añade uno arriba.";
            fragmento.append(vacio);
        }
        lista.replaceChildren(fragmento);aplicarFiltro();actualizarControles();
    }

    async function ejecutar(operacion, devolverFoco = null) {
        if (!db || ocupado) return;
        ocupado = true;actualizarControles();
        try { await operacion(); }
        catch (error) { mostrarEstado("No se pudo completar la operación: " + (error?.name || error)); }
        finally {
            ocupado = false;actualizarControles();
            // Regresa al control editable si está disponible. Un fallo conserva el borrador.
            if (devolverFoco && db) devolverFoco();
        }
    }

    function agregar() {
        const nombre = nameInput.value.trim();
        if (!nombre) {
            nameInput.setAttribute("aria-invalid","true");mostrarEstado("El nombre no puede estar vacío.");nameInput.focus();return;
        }
        if (borrador) {mostrarEstado("Guarda o cancela la edición pendiente.");return;}
        nameInput.removeAttribute("aria-invalid");
        ejecutar(async () => {
            const clave = await escribir(store => store.add({nombre}));
            nameInput.value = "";mostrarEstado("Registro guardado en IndexedDB.","success");
            await refrescar(clave);
        }, () => nameInput.focus());
    }
    addBtn.addEventListener("click", agregar);
    nameInput.addEventListener("keydown", event => {if (event.key === "Enter") {event.preventDefault();agregar();}});
    buscarInput.addEventListener("input", aplicarFiltro);
    btnLimpiar.addEventListener("click", () => {
        if (!confirm("¿Vaciar solo BD/nombres de este ejercicio?")) return;
        ejecutar(async () => {
            await escribir(store => store.clear());
            mostrarEstado("Almacén nombres vaciado.","success");await refrescar();
        }, () => nameInput.focus());
    });

    async function conectar() {
        if (db || ocupado) return;
        ocupado = true;actualizarControles();mostrarEstado("Conectando con IndexedDB…");
        try {
            if (!window.indexedDB) throw new Error("IndexedDB no disponible");
            db = await new Promise((resolve,reject) => {
                const req = indexedDB.open("BD",1); // Identidad histórica de datos del ejercicio.
                req.onupgradeneeded = () => {
                    if (!req.result.objectStoreNames.contains("nombres")) req.result.createObjectStore("nombres",{ autoIncrement:true });
                };
                req.onerror = () => reject(req.error);
                req.onblocked = () => mostrarEstado("Apertura bloqueada. Cierra otra pestaña de este ejercicio.");
                req.onsuccess = () => {
                    if (!req.result.objectStoreNames.contains("nombres")) {
                        req.result.close();reject(new Error("Falta el almacén nombres; no se reinicia la base."));return;
                    }
                    resolve(req.result);
                };
            });
            db.onversionchange = () => {
                db.close();db = null;mostrarEstado("Conexión cerrada por cambio de versión.");actualizarControles();
            };
            await refrescar();mostrarEstado("Conectado · datos reales del navegador.","success");
        } catch (error) {
            if (db) db.close();db = null;mostrarEstado("IndexedDB no disponible: " + (error?.message || error));
        } finally { ocupado = false;actualizarControles(); }
    }
    reintentar.addEventListener("click", conectar);
    window.addEventListener("pagehide", () => {if(db) db.close();});
    conectar();
}
