/**
 * ==============================================================================
 * 📍 JAVASCRIPT (AVANZADO): GEOLOCATION API
 * ==============================================================================
 * Archivo: app.js
 * Propósito: Motor interactivo de la presentación web, rastreador de satélites en vivo,
 *            laboratorio de simulación de errores y playground interactivo.
 * Documentación pedagógica línea por línea para fines de estudio y aprendizaje.
 * ==============================================================================
 */

// El modo estricto convierte determinados fallos silenciosos en errores; no aísla el código
"use strict"; // Activa el modo estricto de JavaScript

// --- ESTADO GLOBAL DE LA APLICACIÓN ---
const AppState = {
    // Índice de la diapositiva actualmente visible (inicia en 1: Portada)
    currentSlide: 1,
    // Cantidad total de diapositivas en la presentación (13 diapositivas)
    totalSlides: 13,
    // Booleano: true para modo diapositivas (slides), false para modo documento continuo
    isPresentationMode: true,
    activeScenario: "denied",
    // Estado de la analogía seleccionada en el Slide 8 ('gps' o 'foto')
    activeOfficeState: "gps"
};



// --- PRESETS DE CÓDIGO PARA EL PLAYGROUND (SLIDE 9 & RETOS) ---
const CodePresets = {
    // Preset 1: Código Base de getCurrentPosition()
    "preset-geo-1": `// ==========================================
// 1. CÓDIGO BASE DE GEOLOCALIZACIÓN
// ==========================================
"use strict";

const geolocation = navigator.geolocation;

// Callback de éxito
const posicion = (pos) => {
    console.log("Objeto position completo:", pos);
    console.log("Coordenadas recibidas:", pos.coords);
};

// Callback de error
const err = (error) => {
    console.warn("Error al geolocalizar:", error.message);
};

// Opciones
const options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
};

console.log("Consultando geolocalización...");
geolocation.getCurrentPosition(posicion, err, options);`,

    // Preset 2: Extracción y Formato de coords
    "preset-geo-2": `// ==========================================
// 2. EXTRACCIÓN Y FORMATO DE COORDENADAS
// ==========================================
"use strict";

const onSuccess = (position) => {
    // Desestructuración limpia de coords y timestamp
    const { latitude, longitude, accuracy, altitude } = position.coords;
    const fechaLectura = new Date(position.timestamp).toLocaleTimeString();

    console.log("--- DATOS DE POSICIÓN ---");
    console.log("Latitud      :", latitude.toFixed(6) + "°");
    console.log("Longitud     :", longitude.toFixed(6) + "°");
    console.log("Precisión    : ±" + Math.round(accuracy) + " metros");
    console.log("Altitud      :", altitude !== null ? altitude + " m" : "No disponible");
    console.log("Hora lectura :", fechaLectura);
};

navigator.geolocation.getCurrentPosition(onSuccess, err => console.error(err.message));`,

    // Preset 3: Manejo Completo de Errores con switch(error.code)
    "preset-geo-3": `// ==========================================
// 3. GESTIÓN PROFESIONAL DE ERRORES
// ==========================================
"use strict";

const onError = (error) => {
    console.warn("Código numérico de error:", error.code);

    switch (error.code) {
        case error.PERMISSION_DENIED: // Código 1
            console.error("❌ PERMISSION_DENIED: El usuario denegó el acceso.");
            console.log("💡 Consejo: ofrece una alternativa manual y explica cómo cambiar los permisos si el usuario lo desea.");
            break;

        case error.POSITION_UNAVAILABLE: // Código 2
            console.error("❌ POSITION_UNAVAILABLE: No se pudo triangular la posición.");
            console.log("💡 Consejo: Comprueba si el dispositivo tiene señal de satélite o Wi-Fi.");
            break;

        case error.TIMEOUT: // Código 3
            console.error("❌ TIMEOUT: Se agotó el tiempo máximo de espera.");
            console.log("💡 Consejo: Intenta de nuevo o aumenta el valor de 'options.timeout'.");
            break;

        default:
            console.error("❌ Error desconocido:", error.message);
            break;
    }
};

navigator.geolocation.getCurrentPosition(pos => console.log("OK:", pos.coords), onError);`,

    // Preset 4: Calibrando Hardware con options
    "preset-geo-4": `// ==========================================
// 4. CONFIGURACIÓN TÉCNICA DEL OBJETO options
// ==========================================
"use strict";

const opcionesGPS = {
    // 1. enableHighAccuracy: Solicita mayor precisión sin imponer una fuente concreta
    enableHighAccuracy: true,

    // 2. timeout: Espera como máximo 6 segundos antes de disparar error
    timeout: 6000,

    // 3. maximumAge: 0 fuerza una lectura fresca sin usar caché previa
    maximumAge: 0
};

console.log("Configuración aplicada:", opcionesGPS);

navigator.geolocation.getCurrentPosition(
    ({ coords }) => console.log("Precisión obtenida: ±" + coords.accuracy + " metros"),
    err => console.error(err.message),
    opcionesGPS
);`,

    // Preset 5: Typo enableHightAccuracy vs enableHighAccuracy
    "preset-geo-5": `// ==========================================
// 5. EVITANDO EL ERROR COMÚN DE TYPO
// ==========================================
"use strict";

// ❌ ERROR TÍPICO: Escribir con 't' intermedia ("enableHightAccuracy")
const opcionesErroneas = {
    enableHightAccuracy: true // El navegador lo ignora silenciosamente -> usa false
};

// ✅ FORMA CORRECTA: Termina en "-gh" ("enableHighAccuracy")
const opcionesCorrectas = {
    enableHighAccuracy: true // Solicita correctamente una mayor precisión
};

console.log("¿Existe 'enableHighAccuracy' en opcionesCorrectas?:", "enableHighAccuracy" in opcionesCorrectas);
console.log("¿Existe typo en opcionesErroneas?:", "enableHightAccuracy" in opcionesErroneas, "❌ (Ignorado)");`,

    // Preset 6: Rastreador con Enlace a OpenStreetMap
    "preset-geo-6": `// ==========================================
// 6. RASTREADOR CON ENLACE A MAPA OPENSTREETMAP
// ==========================================
"use strict";

navigator.geolocation.getCurrentPosition(
    ({ coords, timestamp }) => {
        const { latitude, longitude, accuracy } = coords;
        const osmUrl = \`https://www.openstreetmap.org/?mlat=\${latitude}&mlon=\${longitude}#map=16/\${latitude}/\${longitude}\`;

        console.log("✅ Coordenadas capturadas con éxito:");
        console.log("Latitud   :", latitude);
        console.log("Longitud  :", longitude);
        console.log("Precisión : ±" + Math.round(accuracy) + " m");
        console.log("🗺️ Enlace al mapa:", osmUrl);
    },
    (err) => console.error("Error al obtener posición:", err.message),
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
);`,

    // Retos del Temario
    "preset-ex-geo1": `// RETO NIVEL 1 (Junior): Consulta Simple de Coordenadas
"use strict";

navigator.geolocation.getCurrentPosition((pos) => {
    const { latitude, longitude, accuracy } = pos.coords;
    console.log("Latitud   :", latitude);
    console.log("Longitud  :", longitude);
    console.log("Precisión : ±" + accuracy + " metros");
});`,

    "preset-ex-geo2": `// RETO NIVEL 2 (Semi-Senior): Gestor de Errores con switch(error.code)
"use strict";

const onError = (error) => {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            console.error("Permiso denegado por el usuario.");
            break;
        case error.POSITION_UNAVAILABLE:
            console.error("Ubicación física no disponible.");
            break;
        case error.TIMEOUT:
            console.error("Se agotó el tiempo de espera.");
            break;
    }
};

navigator.geolocation.getCurrentPosition(pos => console.log(pos.coords), onError);`,

    "preset-ex-geo3": `// RETO NIVEL 3 (Producción): Calibrador con Objeto options y Enlace
"use strict";

const options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
};

navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
        const url = \`https://www.openstreetmap.org/#map=16/\${coords.latitude}/\${coords.longitude}\`;
        console.log("Enlace generado:", url);
    },
    (err) => console.warn(err.message),
    options
);`
};


// --- CONTROLADOR PRINCIPAL DE LA APLICACIÓN (AppController) ---
class AppController { // Define clase
    static init() {


        this.bindEvents();
        this.bindGeoLiveDemos();
        // Solo se aceptan resultados del marco actual de origen opaco.
        window.addEventListener("message", event => {
            const data = event.data;
            if (!this.playgroundFrame || event.source !== this.playgroundFrame.contentWindow ||
                event.origin !== "null" || data?.tipo !== "geo-demo" ||
                data.token !== this.playgroundToken || typeof data.texto !== "string") return;
            this.printLog(data.clase, data.texto);
        });
        window.addEventListener("pagehide", () => this.clearPlayground());

        this.loadPlaygroundPreset("preset-geo-1");
    }







    static goToSlide(slideNum) {
        // Delega el salto de los retos al motor de la academia.
        window.AcademySlides.goToSlide(slideNum);
    }















    static showToast(message, isError = false) {
        const toast = document.getElementById("toastNotification"); // Declara e inicializa variable local
        const toastMsg = document.getElementById("toastMsg"); // Declara e inicializa variable local
        const toastIcon = document.getElementById("toastIcon"); // Declara e inicializa variable local
        if (!toast || !toastMsg) return; // Evalúa condición lógica

        toastMsg.textContent = message; // Actualiza contenido en el DOM
        if (toastIcon) { // Evalúa condición lógica
            toastIcon.textContent = isError ? "⚠️" : "✔"; // Actualiza contenido en el DOM
        }

        // Muestra la notificación emergente activando su estado visible.
        toast.classList.add("active");
        setTimeout(() => {
            // Oculta la notificación emergente tras expirar su temporizador.
            toast.classList.remove("active");
        }, 3000);
    }

    static loadPlaygroundPreset(presetKey) {
        const textarea = document.getElementById("liveCodeEditor"); // Declara e inicializa variable local
        if (!textarea) return; // Evalúa condición lógica
        const code = CodePresets[presetKey] || "// Código no disponible";
        textarea.value = code;

        const select = document.getElementById("codePresetSelect"); // Declara e inicializa variable local
        if (select && CodePresets[presetKey]) { // Evalúa condición lógica
            select.value = presetKey;
            const scenario = document.getElementById("geoSimulationScenario");
            if (scenario) scenario.value = presetKey === "preset-geo-3" || presetKey === "preset-ex-geo2" ? "denied" : "success";
        }
    }

    static clearPlayground() {
        // Eliminar el marco detiene los temporizadores de la simulación anterior.
        this.playgroundFrame?.remove();
        this.playgroundFrame = null;
        this.playgroundToken = null;
        document.getElementById("consoleLogsContainer")?.replaceChildren();
    }

    static printLog(type, text) {
        const logs = document.getElementById("consoleLogsContainer");
        if (!logs) return;
        const line = document.createElement("div");
        line.className = "log-line " + (["info", "warn", "error"].includes(type) ? type : "info") + "-line";
        // Los mensajes y las coordenadas de práctica se muestran como texto, no HTML.
        line.textContent = "[" + new Date().toLocaleTimeString() + "] " + text;
        logs.append(line);
        while (logs.children.length > 100) logs.firstElementChild.remove();
        logs.scrollTop = logs.scrollHeight;
    }

    static runPlaygroundCode() {
        const textarea = document.getElementById("liveCodeEditor");
        if (!textarea) return;
        this.clearPlayground();
        const frame = document.createElement("iframe");
        frame.setAttribute("sandbox", "allow-scripts");
        frame.title = "Simulación aislada de geolocalización";
        frame.hidden = true;
        this.playgroundFrame = frame;
        const token = this.playgroundToken = String(Date.now()) + "-" + Math.random();
        const serializar = valor => JSON.stringify(valor).replace(/</g, "\\u003c");
        const scenario = document.getElementById("geoSimulationScenario")?.value ?? "success";
        // El editor usa coordenadas ficticias; nunca solicita un permiso real.
        frame.srcdoc = `<!doctype html><html lang="es"><meta charset="utf-8">
            <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'">
            <script>
            const token = ${serializar(token)};
            const codigo = ${serializar(textarea.value)};
            const escenario = ${serializar(scenario)};
            const enviar = (clase,...args) => {
                const texto = args.map(valor => {
                    try { return typeof valor === "object" ? JSON.stringify(valor) : String(valor); }
                    catch { return String(valor); }
                }).join(" ");
                parent.postMessage({tipo:"geo-demo", token, clase, texto},"*");
            };
            for (const [metodo,clase] of Object.entries({log:"info",info:"info",warn:"warn",error:"error"}))
                console[metodo] = (...args) => enviar(clase,...args);
            // Datos constantes y errores reproducibles, no emulación del proveedor de ubicación.
            const resultado = (ok,error,options={}) => {
                const code = {denied:1,unavailable:2,timeout:3}[escenario];
                if (code) error?.({code,message:["","Permiso denegado","Posición no disponible","Tiempo agotado"][code],
                    PERMISSION_DENIED:1,POSITION_UNAVAILABLE:2,TIMEOUT:3});
                else ok({coords:{latitude:4.710989,longitude:-74.072092,accuracy:options.enableHighAccuracy?12:100,
                    altitude:null,altitudeAccuracy:null,heading:null,speed:null},timestamp:Date.now()});
            };
            const geolocation = {
                getCurrentPosition(ok,error,options) { setTimeout(()=>resultado(ok,error,options),50); },
                watchPosition(ok,error,options) { return setInterval(()=>resultado(ok,error,options),1000); },
                clearWatch(id) { clearInterval(id); }
            };
            const navegador = {geolocation};
            addEventListener("error", e=>enviar("error",e.message));
            addEventListener("unhandledrejection", e=>enviar("error",String(e.reason)));
            try { new Function("navigator","console",codigo)(navegador,console); }
            catch (error) { enviar("error",error.name + ": " + error.message); }
            enviar("info","Simulación: datos ficticios; los callbacks pueden seguir informando.");
            </script></html>`;
        document.body.append(frame);
    }

    // Las consultas reales se inician únicamente mediante los controles expresos.
    static bindGeoLiveDemos() {
        const get = id => document.getElementById(id);
        const consultar = get("btnTestGeoLive"), iniciar = get("btnTestWatchLive"), detener = get("btnStopWatchLive");
        const banner = get("geoLiveStatusBanner"), estado = get("geoLiveStatusText"), status = get("testGeoLiveStatus");
        const logs = get("console-output-1");
        let watchId = null, generation = 0, tick = 0;
        const feedback = (clase, mensaje) => {
            if (banner) banner.className = "geo-status-banner " + clase;
            if (estado) estado.textContent = mensaje;
            if (status) status.textContent = mensaje;
        };
        const log = (text) => {
            if (!logs) return;
            const node = document.createElement("div");
            node.className = "term-line";
            node.textContent = text;
            logs.append(node);
            while (logs.children.length > 100) logs.firstElementChild.remove();
            logs.scrollTop = logs.scrollHeight;
        };
        const metrics = (pos, prefix="metric") => {
            const lat = get(prefix+"Lat"), lng = get(prefix+"Lng"), acc = get(prefix+"Acc");
            if (lat) lat.textContent = pos ? pos.coords.latitude.toFixed(6)+"°" : "--.------°";
            if (lng) lng.textContent = pos ? pos.coords.longitude.toFixed(6)+"°" : "--.------°";
            if (acc) acc.textContent = pos ? "±"+Math.round(pos.coords.accuracy)+" m" : "±-- m";
        };
        const buttons = active => {
            if (iniciar) iniciar.disabled = active;
            if (consultar) consultar.disabled = active;
            if (detener) detener.style.display = active ? "inline-flex" : "none";
        };
        const release = (notify=false) => {
            // Invalida también callbacks que el navegador ya haya encolado.
            generation++;
            if (watchId !== null) navigator.geolocation.clearWatch(watchId);
            watchId = null;
            buttons(false);
            if (notify) {
                feedback("", "Rastreo detenido.");
                log("> clearWatch(): seguimiento cancelado.");
                iniciar?.focus();
            }
        };
        const supported = () => Boolean(window.isSecureContext && navigator.geolocation);
        const options = {enableHighAccuracy:true,timeout:6000,maximumAge:0};
        iniciar?.addEventListener("click", () => {
            if (!supported()) { feedback("error", "Geolocalización no disponible: utiliza HTTPS o localhost."); return; }
            if (watchId !== null) return;
            const mine = ++generation;
            tick = 0;
            metrics(null);
            buttons(true);
            detener?.focus();
            feedback("warning", "Rastreo activo: esperando actualizaciones.");
            watchId = navigator.geolocation.watchPosition(pos => {
                if (mine !== generation) return;
                tick++;
                metrics(pos);
                feedback("success", "Posición actualizada (lectura "+tick+").");
                log("> watchPosition: lectura "+tick+"; precisión ±"+Math.round(pos.coords.accuracy)+" m.");
            }, err => {
                if (mine !== generation) return;
                // En una denegación no tiene sentido seguir esperando.
                if (err.code === 1) { release(); iniciar?.focus(); }
                feedback("error", "Error de seguimiento ("+err.code+"): "+err.message);
            }, options);
        });
        detener?.addEventListener("click", () => release(true));
        consultar?.addEventListener("click", () => {
            if (!supported()) { feedback("error", "Geolocalización no disponible: utiliza HTTPS o localhost."); return; }
            if (watchId !== null) return;
            const mine = ++generation;
            metrics(null);
            feedback("warning", "Consultando ubicación; puede solicitarse permiso.");
            navigator.geolocation.getCurrentPosition(pos => {
                if (mine !== generation) return;
                metrics(pos);
                feedback("success", "Posición obtenida.");
                log("> Lectura única: precisión ±"+Math.round(pos.coords.accuracy)+" m.");
            }, err => {
                if (mine !== generation) return;
                metrics(null);
                feedback("error", "Error de consulta ("+err.code+"): "+err.message);
                log("> La consulta falló. Puedes utilizar el simulador sin permiso.");
            }, options);
        });
        const trackerBanner = get("trackerBanner"), trackerText = get("trackerBannerText");
        const map = get("trackerMapLink"), result = get("trackerDemoResult");
        let trackerGeneration = 0;
        const trackerStatus = (clase, mensaje) => {
            if (trackerBanner) trackerBanner.className = "geo-status-banner "+clase;
            if (trackerText) trackerText.textContent = mensaje;
            if (result) result.textContent = mensaje;
        };
        const resetTracker = () => {
            if (map) { map.removeAttribute("href"); map.style.display="none"; }
            metrics(null,"tracker");
        };
        const displayTracker = (pos, simulated) => {
            metrics(pos,"tracker");
            trackerStatus("success", simulated ? "Datos ficticios de demostración." : "Posición real obtenida localmente.");
            const {latitude, longitude} = pos.coords;
            // No hay petición externa hasta que el estudiante decida abrir el mapa.
            if (map) {
                map.href = "https://www.openstreetmap.org/?mlat="+latitude+"&mlon="+longitude+"#map=16/"+latitude+"/"+longitude;
                map.style.display="inline-block";
            }
        };
        get("btnRunTrackerDemo")?.addEventListener("click", () => {
            const mine = ++trackerGeneration;
            resetTracker();
            if (!supported()) { trackerStatus("error","Geolocalización real no disponible."); return; }
            trackerStatus("warning","Consultando ubicación; puede solicitarse permiso.");
            navigator.geolocation.getCurrentPosition(pos => {
                if (mine === trackerGeneration) displayTracker(pos,false);
            }, err => {
                if (mine === trackerGeneration) trackerStatus("error","No se obtuvo ubicación ("+err.code+"). Usa la simulación si prefieres.");
            }, options);
        });
        get("btnSimulateTrackerDemo")?.addEventListener("click", () => {
            trackerGeneration++;
            resetTracker();
            displayTracker({coords:{latitude:4.710989,longitude:-74.072092,accuracy:12}},true);
        });
        window.addEventListener("pagehide", () => {
            release();
            trackerGeneration++;
            metrics(null);
            logs?.replaceChildren();
            resetTracker();
            feedback("", "Consulta detenida al salir de la página.");
            trackerStatus("", "Listo para consultar o simular.");
        });
    }

    static bindEvents() {
        // Navegación y atajos pertenecen al motor compartido.
        document.querySelectorAll(".btn-copy-code").forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const targetId = btn.getAttribute("data-target"); // Declara e inicializa variable local
                const codeEl = document.getElementById(targetId); // Declara e inicializa variable local
                if (codeEl) { // Evalúa condición lógica
                    navigator.clipboard.writeText(codeEl.textContent.trim()).then(() => { // Actualiza contenido en el DOM
                        this.showToast("Código copiado al portapapeles");
                    });
                }
            });
        });

        // Slide 3: Inspeccionar Desestructuración de Coords
        const btnCheckCoordsExample = document.getElementById("btnCheckCoordsExample"); // Declara e inicializa variable local
        const coordsExampleResult = document.getElementById("coordsExampleResult"); // Declara e inicializa variable local
        if (btnCheckCoordsExample && coordsExampleResult) { // Evalúa condición lógica
            btnCheckCoordsExample.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                coordsExampleResult.innerHTML = `
                    <code>const { latitude, longitude, accuracy } = position.coords;</code><br>
                    <span style="color: var(--cyan);">Latitud:</span> 4.710989° | <span style="color: var(--cyan);">Longitud:</span> -74.072092° | <span style="color: var(--emerald);">Precisión:</span> ±12 m ✅
                `;
            });
        }

        // Slide 4: Comparador de Escenarios de Error
        const scenarioBtns = document.querySelectorAll("[data-scenario]"); // Declara e inicializa variable local
        scenarioBtns.forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                scenarioBtns.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                btn.setAttribute("aria-pressed", "true");
                AppState.activeScenario = btn.getAttribute("data-scenario");
            });
        });

        const btnCompareErrorModes = document.getElementById("btnCompareErrorModes"); // Declara e inicializa variable local
        if (btnCompareErrorModes) { // Evalúa condición lógica
            btnCompareErrorModes.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.runScenarioSimulation(AppState.activeScenario);
            });
        }

        // Slide 5: Pestañas de options
        const flowTabs = document.querySelectorAll("[data-flow]"); // Declara e inicializa variable local
        flowTabs.forEach(tab => {
            tab.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                flowTabs.forEach(t => t.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                tab.classList.add("active");
                const viewId = `flow-view-${tab.getAttribute("data-flow")}`; // Declara e inicializa variable local
                document.querySelectorAll(".char-detail-view").forEach(v => v.classList.remove("active")); // Obtiene referencia al elemento del DOM
                const targetView = document.getElementById(viewId); // Declara e inicializa variable local
                if (targetView) targetView.classList.add("active"); // Evalúa condición lógica
            });
        });

        // Slide 5.1: Botón enableHighAccuracy
        const btnTestHighAccuracy = document.getElementById("btnTestHighAccuracy"); // Declara e inicializa variable local
        const highAccuracyResult = document.getElementById("highAccuracyResult"); // Declara e inicializa variable local
        if (btnTestHighAccuracy && highAccuracyResult) { // Evalúa condición lógica
            btnTestHighAccuracy.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                highAccuracyResult.innerHTML = `
                    <span style="color: var(--amber);">enableHighAccuracy: false</span> ➔ No pide precisión alta; la fuente y la precisión varían<br>
                    <span style="color: var(--emerald);">enableHighAccuracy: true</span> ➔ Solicita mayor precisión; puede aumentar demora y consumo ✅
                `;
            });
        }

        // Slide 5.2: Botón timeout
        const btnTestTimeout = document.getElementById("btnTestTimeout"); // Declara e inicializa variable local
        const timeoutResult = document.getElementById("timeoutResult"); // Declara e inicializa variable local
        if (btnTestTimeout && timeoutResult) { // Evalúa condición lógica
            btnTestTimeout.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                timeoutResult.innerHTML = `
                    <span style="color: var(--cyan);">timeout: 5000 (5 segundos):</span> Si no se obtiene una posición en el intervalo de adquisición, aborta y dispara <code>error.TIMEOUT</code>.<br>
                    <small style="color: var(--emerald);">Nota clave: la espera del permiso y de visibilidad no cuenta para el tiempo de adquisición.</small>
                `;
            });
        }

        // Slide 5.3: Botón maximumAge
        const btnTestMaxAge = document.getElementById("btnTestMaxAge"); // Declara e inicializa variable local
        const maxAgeResult = document.getElementById("maxAgeResult"); // Declara e inicializa variable local
        if (btnTestMaxAge && maxAgeResult) { // Evalúa condición lógica
            btnTestMaxAge.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                maxAgeResult.innerHTML = `
                    <span style="color: var(--amber);">maximumAge: 0:</span> No acepta una posición previamente almacenada.<br>
                    <span style="color: var(--emerald);">maximumAge: 60000:</span> Si hay una lectura de hace menos de 1 minuto, el navegador puede reutilizarla.
                `;
            });
        }

        // Slide 8: Selector de Analogías (Mensajero con Láser vs Foto con Vencimiento)
        const officeBtns = document.querySelectorAll("[data-office]"); // Declara e inicializa variable local
        officeBtns.forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                officeBtns.forEach(b => b.classList.remove("active"));
                // Marca visualmente este control como activo tras la selección.
                btn.classList.add("active");
                AppState.activeOfficeState = btn.getAttribute("data-office");
                this.updateOfficeView(AppState.activeOfficeState);
            });
        });

        // Slide 9: Playground
        const codePresetSelect = document.getElementById("codePresetSelect"); // Declara e inicializa variable local
        if (codePresetSelect) { // Evalúa condición lógica
            codePresetSelect.addEventListener("change", (e) => { // Registra escuchador de evento en el DOM
                this.loadPlaygroundPreset(e.target.value);
            });
        }

        const btnResetCode = document.getElementById("btnResetCode"); // Declara e inicializa variable local
        if (btnResetCode) { // Evalúa condición lógica
            btnResetCode.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const currentPreset = codePresetSelect ? codePresetSelect.value : "preset-geo-1"; // Declara e inicializa variable local
                this.loadPlaygroundPreset(currentPreset);
                this.showToast("Código restaurado");
            });
        }

        const btnRunEditorCode = document.getElementById("btnRunEditorCode"); // Declara e inicializa variable local
        if (btnRunEditorCode) { // Evalúa condición lógica
            btnRunEditorCode.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.runPlaygroundCode();
            });
        }

        const btnClearConsole = document.getElementById("btnClearConsole"); // Declara e inicializa variable local
        const logsContainer = document.getElementById("consoleLogsContainer"); // Declara e inicializa variable local
        if (btnClearConsole && logsContainer) { // Evalúa condición lógica
            btnClearConsole.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.clearPlayground();
                this.printLog("info", "Consola limpiada.");
            });
        }

        document.getElementById("liveCodeEditor")?.addEventListener("keydown", event => {
            if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                event.preventDefault();
                this.runPlaygroundCode();
            }
        });

        // Slide 10: Retos
        document.querySelectorAll("[data-load-preset]").forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const presetKey = btn.getAttribute("data-load-preset"); // Declara e inicializa variable local
                this.loadPlaygroundPreset(presetKey);
                this.goToSlide(9);
                this.showToast("Reto cargado en el Playground");
            });
        });

        document.querySelectorAll("[data-sol]").forEach(btn => {
            btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                const solId = btn.getAttribute("data-sol"); // Declara e inicializa variable local
                const solBox = document.getElementById(solId); // Declara e inicializa variable local
                if (solBox) { // Evalúa condición lógica
                    // Ejecuta esta operación dentro del flujo interactivo (solBox.classList.toggle("active");).
                    solBox.classList.toggle("active");
                    btn.textContent = solBox.classList.contains("active") ? "Ocultar Solución" : "Ver Solución"; // Actualiza contenido en el DOM
                }
            });
        });

        const btnRestart = document.getElementById("btnRestartPresentation"); // Declara e inicializa variable local
        if (btnRestart) { // Evalúa condición lógica
            btnRestart.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                this.goToSlide(1);
            });
        }

        const btnCopySummaryCheat = document.getElementById("btnCopySummaryCheat"); // Declara e inicializa variable local
        if (btnCopySummaryCheat) { // Evalúa condición lógica
            btnCopySummaryCheat.addEventListener("click", () => { // Registra escuchador de evento en el DOM
                // Prepara cheatText con el valor derivado de `# GUÍA MAESTRA: GEOLOCATION API EN JAVASCRI….
                const cheatText = `# GUÍA MAESTRA: GEOLOCATION API EN JAVASCRIPT

1. **Invocación Principal:**
   \`\`\`javascript
   navigator.geolocation.getCurrentPosition(successCallback, errorCallback, options);
   \`\`\`

2. **Callback de Éxito (\`position\`):**
   - \`coords.latitude\`: Latitud decimal.
   - \`coords.longitude\`: Longitud decimal.
   - \`coords.accuracy\`: Margen de error en metros.
   - \`timestamp\`: Hora en milisegundos.

3. **Callback de Error (\`error.code\`):**
   - \`1 (PERMISSION_DENIED)\`: El usuario rechazó el permiso.
   - \`2 (POSITION_UNAVAILABLE)\`: No se pudo triangular.
   - \`3 (TIMEOUT)\`: Tiempo de espera excedido.

4. **Objeto \`options\`:**
   - \`enableHighAccuracy: true\` (Solicita mayor precisión).
   - \`timeout: 5000\` (Límite en ms).
   - \`maximumAge: 0\` (No aceptar una posición almacenada).
`;
                navigator.clipboard.writeText(cheatText).then(() => {
                    this.showToast("Chuleta Markdown copiada al portapapeles");
                });
            });
        }
    }

    static runScenarioSimulation(scenarioKey) {
        const terminalImplicit = document.getElementById("terminalImplicit"); // Declara e inicializa variable local
        const terminalSerialized = document.getElementById("terminalSerialized"); // Declara e inicializa variable local
        const feedbackText = document.getElementById("storageFeedbackText"); // Declara e inicializa variable local
        if (!terminalImplicit || !terminalSerialized) return; // Evalúa condición lógica

        if (scenarioKey === "denied") { // Evalúa condición lógica
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; Diálogo: "¿Permitir conocer tu ubicación?" ➔ El usuario pulsa "Bloquear"</div>
                <div class="term-line" style="color: var(--rose);">&gt; Dispara error con error.code === 1 (PERMISSION_DENIED) ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; if (error.code === error.PERMISSION_DENIED) {</div>
                <div class="term-line" style="color: var(--cyan);">&gt;   mostrarAlerta("Permiso denegado. Puedes usar la opción manual.");</div>
                <div class="term-line" style="color: var(--emerald);">&gt; }</div>
            `;
            if (feedbackText) { // Evalúa condición lógica
                feedbackText.innerHTML = "<strong>PERMISSION_DENIED (1):</strong> Ocurre cuando el acceso está denegado o bloqueado. Ofrece una alternativa y explica los permisos sin presionar al usuario."; // Actualiza contenido en el DOM
            }
        } else if (scenarioKey === "unavailable") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; Dispositivo en un sótano / sin Wi-Fi / sin satélites GPS visibles</div>
                <div class="term-line" style="color: var(--rose);">&gt; Dispara error con error.code === 2 (POSITION_UNAVAILABLE) ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; case error.POSITION_UNAVAILABLE:</div>
                <div class="term-line" style="color: var(--cyan);">&gt;   solicitarIngresoManualDeDireccion(); // Plan de contingencia</div>
            `;
            if (feedbackText) { // Evalúa condición lógica
                feedbackText.innerHTML = "<strong>POSITION_UNAVAILABLE (2):</strong> Falla física de triangulación. La buena práctica es ofrecer al usuario la opción de escribir su ciudad o dirección manualmente."; // Actualiza contenido en el DOM
            }
        } else if (scenarioKey === "timeout") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; options = { timeout: 3000 }; El GPS tarda 4 segundos en fijar satélites</div>
                <div class="term-line" style="color: var(--rose);">&gt; Dispara error con error.code === 3 (TIMEOUT) ❌</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; case error.TIMEOUT:</div>
                <div class="term-line" style="color: var(--cyan);">&gt;   reintentarConMenorPrecision(); // Reintentar con enableHighAccuracy: false</div>
            `;
            if (feedbackText) { // Evalúa condición lógica
                feedbackText.innerHTML = "<strong>TIMEOUT (3):</strong> Se agotó el tiempo configurado. Puedes reintentar la llamada aumentando el tiempo o desactivando <code>enableHighAccuracy</code>."; // Actualiza contenido en el DOM
            }
        } else if (scenarioKey === "inseguro") {
            terminalImplicit.innerHTML = `
                <div class="term-line" style="color: var(--amber);">&gt; Web servida en http://misitio.com (HTTP plano sin SSL)</div>
                <div class="term-line" style="color: var(--rose);">&gt; TypeError / Bloqueo nativo: navigator.geolocation no está disponible 🚫</div>
            `;
            terminalSerialized.innerHTML = `
                <div class="term-line" style="color: var(--emerald);">&gt; Servir la aplicación bajo https:// o en entorno local (http://localhost)</div>
                <div class="term-line" style="color: var(--cyan);">&gt; navigator.geolocation habilitado con protección criptográfica SSL ✅</div>
            `;
            if (feedbackText) { // Evalúa condición lógica
                feedbackText.innerHTML = "<strong>Contexto Seguro Obligatorio:</strong> La API de Geolocalización está prohibida en HTTP inseguro para evitar que atacantes intercepten la posición física del usuario."; // Actualiza contenido en el DOM
            }
        }
    }

    static updateOfficeView(officeState) {
        const avatarLeft = document.getElementById("officeAvatarLeft"); // Declara e inicializa variable local
        const titleLeft = document.getElementById("officeTitleLeft"); // Declara e inicializa variable local
        const subLeft = document.getElementById("officeSubLeft"); // Declara e inicializa variable local
        const itemsLeft = document.getElementById("officeItemsLeft"); // Declara e inicializa variable local
        const statusLeft = document.getElementById("officeStatusLeft"); // Declara e inicializa variable local
        const arrowLabel = document.getElementById("officeArrowLabel"); // Declara e inicializa variable local

        const avatarRight = document.getElementById("officeAvatarRight"); // Declara e inicializa variable local
        const titleRight = document.getElementById("officeTitleRight"); // Declara e inicializa variable local
        const subRight = document.getElementById("officeSubRight"); // Declara e inicializa variable local
        const itemsRight = document.getElementById("officeItemsRight"); // Declara e inicializa variable local
        const statusRight = document.getElementById("officeStatusRight"); // Declara e inicializa variable local
        const bannerText = document.getElementById("officeBannerText"); // Declara e inicializa variable local
        const bannerIcon = document.getElementById("officeBannerIcon"); // Declara e inicializa variable local

        if (officeState === "gps") { // Evalúa condición lógica
            if (avatarLeft) avatarLeft.textContent = "🏙️"; // Evalúa condición lógica
            if (titleLeft) titleLeft.textContent = "1. Modo Ligero (enableHighAccuracy: false)"; // Evalúa condición lógica
            if (subLeft) subLeft.textContent = "Pregunta el nombre del vecindario (Wi-Fi / IP)"; // Evalúa condición lógica
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Puede responder más rápidamente</div>
                <div class="ws-item">Puede reducir el consumo adicional de energía</div>
            `;
            if (statusLeft) statusLeft.textContent = "Precisión moderada a nivel de vecindario o calle"; // Evalúa condición lógica
            if (arrowLabel) arrowLabel.textContent = "Calibración"; // Evalúa condición lógica

            if (avatarRight) avatarRight.textContent = "🛰️"; // Evalúa condición lógica
            if (titleRight) titleRight.textContent = "2. Visor Láser Satelital (enableHighAccuracy: true)"; // Evalúa condición lógica
            if (subRight) subRight.textContent = "Petición de mayor precisión"; // Evalúa condición lógica
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">Ubica la ubicación aproximada de tu casa con margen métrico</div>
                <div class="ws-item highlight-item">Requiere esperar conexión con satélites y gasta más batería</div>
            `;
            if (statusRight) statusRight.textContent = "Precisión de alta fidelidad (±3 a ±10 metros)"; // Evalúa condición lógica

            if (bannerIcon) bannerIcon.textContent = "🛰️"; // Evalúa condición lógica
            if (bannerText) { // Evalúa condición lógica
                bannerText.innerHTML = "<strong>enableHighAccuracy:</strong> Usa <code>false</code> para catálogos locales o tiendas cercanas; activa <code>true</code> únicamente cuando desarrolles navegación por satélite, fitness o mapas paso a paso."; // Actualiza contenido en el DOM
            }
        } else {
            if (avatarLeft) avatarLeft.textContent = "⏱️"; // Evalúa condición lógica
            if (titleLeft) titleLeft.textContent = "1. El Mensaje con Límite de Espera (timeout)"; // Evalúa condición lógica
            if (subLeft) subLeft.textContent = "Esperas que un amigo te envíe su ubicación"; // Evalúa condición lógica
            // Bifurca la lógica cuando se cumple (itemsLeft).
            if (itemsLeft) itemsLeft.innerHTML = `
                <div class="ws-item">Si no responde en X segundos, asumes que no está disponible</div>
                <div class="ws-item">Evita que la aplicación quede congelada indefinidamente</div>
            `;
            if (statusLeft) statusLeft.textContent = "Dispara error.TIMEOUT si se supera el tiempo límite"; // Evalúa condición lógica
            if (arrowLabel) arrowLabel.textContent = "¿Caché o Real?"; // Evalúa condición lógica

            if (avatarRight) avatarRight.textContent = "📸"; // Evalúa condición lógica
            if (titleRight) titleRight.textContent = "2. La Foto con Vencimiento (maximumAge)"; // Evalúa condición lógica
            if (subRight) subRight.textContent = "¿Aceptar foto vieja o pedir una nueva en vivo?"; // Evalúa condición lógica
            // Bifurca la lógica cuando se cumple (itemsRight).
            if (itemsRight) itemsRight.innerHTML = `
                <div class="ws-item highlight-item">maximumAge > 0: Acepta la última foto si tiene menos de X minutos</div>
                <div class="ws-item highlight-item">maximumAge: 0: Pide una foto fresca tomada reciente</div>
            `;
            if (statusRight) statusRight.textContent = "Equilibrio entre inmediatez (caché) y frescura de datos"; // Evalúa condición lógica

            if (bannerIcon) bannerIcon.textContent = "📸"; // Evalúa condición lógica
            if (bannerText) { // Evalúa condición lógica
                bannerText.innerHTML = "<strong>timeout y maximumAge:</strong> Combina ambos parámetros para que tu app responda rápido sin quemar batería calculando posiciones innecesarias cuando ya tiene una lectura reciente."; // Actualiza contenido en el DOM
            }
        }
    }
}

document.addEventListener("DOMContentLoaded", () => { // Registra escuchador de evento en el DOM
    AppController.init();
});

