/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: FILEREADER API
 * ARCHIVO: app.js
 * CONTROLADOR PRINCIPAL, SIMULADORES DE LECTURA, DRAG & DROP Y PLAYGROUND
 * ============================================================================
 */

(function () {
    'use strict'; // Activa el modo estricto de JavaScript

    /* ==========================================================================
       1. ESTADO GLOBAL DE LA APLICACIÓN (AppState)
       ========================================================================== */
    const AppState = {
        currentSlide: 1,
        totalSlides: 11,
        viewMode: 'slides', // 'slides' | 'guide'
        demos: {
            text: `// ==========================================
// CONFIGURACIÓN DE APLICACIÓN - CONFIG.JSON
// ==========================================
{
  "nombreProyecto": "JavaScript Master Level",
  "modulo": "FileReader API",
  "version": "2.4.0",
  "autor": "Comunidad JS Pro",
  "caracteristicas": [
    "Lectura asíncrona en memoria local",
    "Conversión automática a Base64",
    "Soporte para Drag & Drop nativo",
    "Monitoreo de eventos de progreso"
  ],
  "modoOffline": true,
  "fechaCreacion": "${new Date().toISOString()}"
}`,
            // Imagen SVG de demostración codificada en Data URL
            imageSvg: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%236366f1"/><stop offset="100%" stop-color="%2306b6d4"/></linearGradient></defs><rect width="400" height="240" rx="16" fill="%230f172a"/><circle cx="200" cy="100" r="45" fill="url(%23g)"/><path d="M120 190 Q200 130 280 190" stroke="url(%23g)" stroke-width="8" fill="none" stroke-linecap="round"/><text x="200" y="220" text-anchor="middle" fill="%23f8fafc" font-family="sans-serif" font-size="14" font-weight="600">FileReader Demo DataURL</text></svg>',

            gallery: [
                { name: 'dashboard_ui.png', size: '240 KB', color: '#6366f1', icon: '📊' },
                { name: 'avatar_usuario.webp', size: '48 KB', color: '#06b6d4', icon: '👤' },
                { name: 'banner_promocion.jpg', size: '512 KB', color: '#10b981', icon: '🎨' },
                { name: 'grafico_ventas.svg', size: '32 KB', color: '#f59e0b', icon: '📈' }
            ],

            // Lote demo heterogéneo para la sección de carga de múltiples archivos
            multiFiles: [
                {
                    name: 'usuarios_registrados.json',
                    type: 'application/json',
                    size: 1540,
                    method: 'readAsText',
                    icon: '📊',
                    content: '{\n  "total": 3,\n  "usuarios": [\n    {"id": 1, "nombre": "Carlos Gómez", "rol": "Admin"},\n    {"id": 2, "nombre": "Laura Ruiz", "rol": "Desarrollador"},\n    {"id": 3, "nombre": "Mateo Vega", "rol": "Diseñador UI"}\n  ]\n}'
                },
                {
                    name: 'reporte_ventas_2026.csv',
                    type: 'text/csv',
                    size: 890,
                    method: 'readAsText',
                    icon: '📈',
                    content: 'id,mes,ventas_usd,nuevos_alumnos\n1,Enero,18450,142\n2,Febrero,22300,185\n3,Marzo,19800,160'
                },
                {
                    name: 'notas_arquitectura.md',
                    type: 'text/markdown',
                    size: 720,
                    method: 'readAsText',
                    icon: '📄',
                    content: '# Arquitectura de Procesamiento en Cliente\n\n- **Zero Server Overhead**: La lectura ocurre 100% en RAM local.\n- **Concurrencia Segura**: Un objeto FileReader dedicado por archivo.\n- **Detección MIME**: Bifurcación entre readAsText y readAsDataURL.'
                },
                {
                    name: 'avatar_corporativo.png',
                    type: 'image/png',
                    size: 2840,
                    method: 'readAsDataURL',
                    icon: '🖼️',
                    content: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" rx="12" fill="%230f172a"/><circle cx="120" cy="70" r="42" fill="%236366f1"/><text x="120" y="82" text-anchor="middle" font-size="34">👤</text><text x="120" y="135" text-anchor="middle" fill="%23f8fafc" font-family="sans-serif" font-size="12" font-weight="600">Avatar Demo Multiarchivo</text></svg>'
                }
            ]
        },

        // Estado del simulador de progreso
        progressSim: {
            timer: null,
            loaded: 0,
            total: 8192 * 1024, // 8 MiB: la unidad binaria es exacta.
            isRunning: false
        },

        // Analogías visuales
        activeAnalogy: 'traductor'
    };

    /* ==========================================================================
       2. MOTOR DE AUDIO SINTETIZADO (Web Audio API)
       ========================================================================== */

// Ejecuta esta operación dentro del flujo interactivo ().

    /* ==========================================================================
       3. PRESETS DE CÓDIGO EDITABLE PARA EL PLAYGROUND (Slide 9 & Retos)
       ========================================================================== */
    const CodePresets = {
        'preset-file-1': `// 1. Lectura de Archivo de Texto con readAsText()
console.log("=== LECTURA DE TEXTO EN MEMORIA LOCAL ===");

// Creamos un Blob en memoria simulando un archivo seleccionado por el usuario
const contenidoTexto = "Hola Mundo desde la FileReader API.\\nFecha: " + new Date().toLocaleString();
const archivoFalso = new Blob([contenidoTexto], { type: "text/plain" });

const reader = new FileReader();

reader.addEventListener("loadstart", () => {
    console.log("⏳ [1. loadstart] Inicio de la lectura del archivo");
});

reader.addEventListener("load", () => {
    console.log("✅ [2. load] Archivo leído con éxito!");
    console.log("Contenido del archivo (reader.result):");
    console.log(reader.result);
});

reader.addEventListener("loadend", () => {
    console.log("🏁 [3. loadend] Ciclo de vida de lectura finalizado");
});

// Iniciamos la lectura como texto UTF-8
reader.readAsText(archivoFalso, "UTF-8");`,

        'preset-file-2': `// 2. Codificación Base64 con readAsDataURL()
console.log("=== CODIFICACIÓN DE BINARIO A DATA URL ===");

// Creamos un Blob de imagen SVG en memoria
const svgString = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="purple" width="100" height="100"/></svg>';
const blobImagen = new Blob([svgString], { type: "image/svg+xml" });

const reader = new FileReader();

reader.addEventListener("load", () => {
    console.log("✅ Imagen convertida a Data URL:");
    console.log("Esquema Base64:", reader.result.substring(0, 45) + "...");
    console.log("Longitud total de la cadena:", reader.result.length, "caracteres");
    console.log("💡 Puedes asignar esta cadena directamente a: img.src = reader.result");
});

reader.readAsDataURL(blobImagen);`,

        'preset-file-3': `// 3. Procesamiento Paralelo de Galería Múltiple
console.log("=== LECTURA DE MÚLTIPLES ARCHIVOS ===");

// Simulamos una lista de 3 archivos recibidos de <input multiple>
const archivosMock = [
    new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1" fill="red"/></svg>'], { type: "image/svg+xml" }),
    new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1" fill="green"/></svg>'], { type: "image/svg+xml" }),
    new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1" fill="blue"/></svg>'], { type: "image/svg+xml" })
];

console.log("Procesando", archivosMock.length, "archivos en paralelo:");

archivosMock.forEach((archivo, indice) => {
    // REGLA: Cada archivo concurrente usa su propia instancia de FileReader
    const lector = new FileReader();
    
    lector.addEventListener("load", () => {
        console.log(\`🖼️ [Archivo \${indice + 1}] Minisello Base64 generado para tipo: \${archivo.type}\`);
    });
    
    lector.readAsDataURL(archivo);
});`,

        'preset-file-4': `// 4. Integración de FileReader con Eventos Drag & Drop
console.log("=== EVENTOS DE ARRASTRE Y SOLTURA (DRAG & DROP) ===");

function manejarSolturaDeArchivos(eventoDrop) {
    // 1. Evitamos que el navegador abra el archivo en una nueva pestaña
    eventoDrop.preventDefault();
    
    // 2. Extraemos la colección de archivos de dataTransfer
    const archivos = Array.from(eventoDrop.dataTransfer.files);
    console.log("Archivos recibidos en la zona:", archivos.length);
    
    archivos.forEach(file => {
        const reader = new FileReader();
        if (file.type.startsWith("image/")) {
            reader.addEventListener("load", () => console.log("Foto detectada:", file.name));
            reader.readAsDataURL(file);
        } else {
            reader.addEventListener("load", () => console.log("Texto detectado:", file.name));
            reader.readAsText(file);
        }
    });
}

console.log("Función de dropzone lista para escuchar eventos dragover y drop.");
// Demostración de la lógica con un objeto de evento explícitamente simulado.
manejarSolturaDeArchivos({preventDefault(){},dataTransfer:{files:[new File(["hola"],"nota.txt",{type:"text/plain"})]}});`,

        'preset-file-5': `// 5. Monitoreo de Progreso de Lectura con progress
console.log("=== MONITOREO DE EVENTO PROGRESS ===");

// Creamos un Blob de 500 KB para observar avance
const datosGrandes = new Uint8Array(500 * 1024);
const archivoPesado = new Blob([datosGrandes], { type: "application/octet-stream" });

const reader = new FileReader();

reader.addEventListener("progress", (e) => {
    if (e.lengthComputable && e.total > 0) {
        const porcentaje = Math.round((e.loaded / e.total) * 100);
        console.log(\`📊 Progreso: \${porcentaje}% (\${(e.loaded / 1024).toFixed(0)} / \${(e.total / 1024).toFixed(0)} KB)\`);
    }
});

reader.addEventListener("load", () => {
    console.log("🎉 Lectura completada al 100%");
});

reader.readAsArrayBuffer(archivoPesado);`,

        'preset-file-6': `// 6. Cancelación de Lectura con reader.abort()
console.log("=== CANCELACIÓN ASÍNCRONA CON ABORT() ===");

const archivoGrande = new Blob([new Uint8Array(1024 * 1024)]);
const reader = new FileReader();

reader.addEventListener("loadstart", () => {
    console.log("Iniciando lectura pesada...");
    // En este ejemplo se cancela mientras el lector está LOADING.
    // Un temporizador no garantiza que una lectura pequeña siga activa.
    if (reader.readyState === FileReader.LOADING) {
        console.log("🛑 Cancelación explícita de la lectura de prueba.");
        reader.abort();
    }
});

reader.addEventListener("abort", () => {
    console.log("⚠️ Evento 'abort' capturado: La lectura fue cancelada.");
});

reader.addEventListener("loadend", () => {
    console.log("🏁 Evento 'loadend': Operación terminada (éxito, error o aborto).");
});

reader.readAsArrayBuffer(archivoGrande);`,

        // Retos Prácticos
        'preset-ex-file1': `// RETO NIVEL 1: Lector y Validador JSON Seguro con try / catch
function leerYValidarJSON(archivo) {
    if (!archivo) {
        console.error("Error: No se proporcionó ningún archivo.");
        return;
    }

    const reader = new FileReader();

    reader.addEventListener("load", () => {
        try {
            const objetoParseado = JSON.parse(reader.result);
            console.log("✅ JSON válido analizado con éxito:", objetoParseado);
            if (objetoParseado !== null && typeof objetoParseado === "object") console.log("Claves encontradas:", Object.keys(objetoParseado));
            else console.log("JSON válido escalar; no tiene claves de objeto.");
        } catch (error) {
            console.error("❌ Archivo corrompido: La sintaxis no es un JSON válido.", error.message);
        }
    });

    reader.addEventListener("error", () => {
        console.error("Error de lectura de archivo:", reader.error.message);
    });

    reader.readAsText(archivo, "UTF-8");
}

// Prueba con JSON válido
const mockValido = new Blob(['{"modulo":"FileReader","nivel":"Master"}'], { type: "application/json" });
leerYValidarJSON(mockValido);

// Prueba con JSON inválido
const mockInvalido = new Blob(['{ modulo: "invalido", sin_comillas: }'], { type: "application/json" });
leerYValidarJSON(mockInvalido);`,

        'preset-ex-file2': `// RETO NIVEL 2: Discriminación de Tipo MIME en Zona Drag & Drop
function procesarArchivosArrastrados(fileList) {
    const archivos = Array.from(fileList);
    console.log(\`📦 Procesando \${archivos.length} archivos...\`);

    archivos.forEach(file => {
        const reader = new FileReader();

        if (file.type.startsWith("image/")) {
            // Caso Imagen -> Base64 Data URL
            reader.addEventListener("load", () => {
                console.log(\`🖼️ [IMAGEN] \${file.name} (\${(file.size / 1024).toFixed(1)} KB) -> Asignar a galería <img src="\${reader.result.slice(0,30)}...">\`);
            });
            reader.readAsDataURL(file);
        } else if (file.type.startsWith("text/") || file.name.endsWith(".json") || file.name.endsWith(".md")) {
            // Caso Documento -> Texto Plano
            reader.addEventListener("load", () => {
                console.log(\`📄 [DOCUMENTO] \${file.name}: primer renglón -> \${reader.result.split("\\n")[0]}\`);
            });
            reader.readAsText(file, "UTF-8");
        } else {
            console.warn(\`⚠️ Tipo de archivo no admitido: \${file.name} (\${file.type || 'desconocido'})\`);
        }
    });
}

// Prueba
procesarArchivosArrastrados([
    new File(["# Título Markdown"], "notas.md", { type: "text/markdown" }),
    new File(['<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'], "pixel.svg", { type: "image/svg+xml" }),
    new File([new Uint8Array(10)], "datos.zip", { type: "application/zip" })
]);`,

        'preset-ex-file3': `// RETO NIVEL 3: Clase FileUploaderManager con Progreso y Abort
// El nombre histórico se conserva: gestiona una lectura local, no sube datos.
class FileUploaderManager {
    constructor(archivo) {
        this.archivo = archivo;
        this.reader = new FileReader();
        this._configurarEventos();
    }

    _configurarEventos() {
        this.reader.addEventListener("loadstart", () => {
            console.log("▶ [loadstart] Lectura iniciada para:", this.archivo.name || "archivo");
        });

        this.reader.addEventListener("progress", (e) => {
            if (e.lengthComputable && e.total > 0) {
                const pct = Math.round((e.loaded / e.total) * 100);
                console.log(\`📊 [progress] \${pct}% completado\`);
            }
        });

        this.reader.addEventListener("load", () => {
            console.log("✅ [load] Lectura concluida satisfactoriamente");
        });

        this.reader.addEventListener("abort", () => {
            console.warn("🛑 [abort] Operación cancelada por el usuario");
        });

        this.reader.addEventListener("loadend", () => {
            console.log("🏁 [loadend] Operación finalizada");
        });
    }

    iniciar() {
        this.reader.readAsArrayBuffer(this.archivo);
    }

    cancelar() {
        this.reader.abort();
    }
}

const mockPesado = new Blob([new Uint8Array(200 * 1024)]);
const gestor = new FileUploaderManager(mockPesado);
gestor.iniciar();
const cancelado = new FileUploaderManager(mockPesado);
cancelado.iniciar();
if (cancelado.reader.readyState === FileReader.LOADING) cancelado.cancelar();`
    };

    /* ==========================================================================
       4. CONTROLADOR PRINCIPAL DE LA INTERFAZ (AppController)
       ========================================================================== */
    class AppController { // Define clase
        constructor() {
            this.dom = {};
            this.init();
        }

        init() {
            this.cacheDom();
            this.readGroups = new Map(); // Cada vista controla exclusivamente sus lectores actuales.
            this.bindEvents();
            window.addEventListener("message", event => {
                const data = event.data;
                if (event.source !== this.playgroundFrame?.contentWindow || event.origin !== "null" ||
                    data?.tipo !== "file-demo" || data.token !== this.playgroundToken || typeof data.texto !== "string") return;
                this.printToConsole(data.texto.slice(0, 4000), data.clase);
            });
            window.addEventListener("pagehide", () => {
                this.clearConsole();
                for (const channel of this.readGroups.keys()) this.beginReadGroup(channel);
                clearInterval(AppState.progressSim.timer); // El escenario ficticio tampoco sigue al abandonar la página.
                AppState.progressSim.timer = null;
                AppState.progressSim.isRunning = false;
            });


            // Inicializar simuladores específicos
            this.initSlideText();
            this.initSlideImage();
            this.initSlideGallery();
            this.initSlideDropZone();
            this.initSlideProgress();
            this.initAnalogies();
            this.loadCodePreset('preset-file-1');
        }

        cacheDom() {
            this.dom.body = document.body;
            this.dom.slides = document.querySelectorAll('.slide'); // Obtiene referencia al elemento del DOM

            // Navegación
            this.dom.progressBar = document.getElementById('progressBar'); // Obtiene referencia al elemento del DOM
            this.dom.slideIndicator = document.getElementById('slideIndicator'); // Obtiene referencia al elemento del DOM
            this.dom.btnToggleMode = document.getElementById('btnToggleMode'); // Obtiene referencia al elemento del DOM
            this.dom.modeIcon = document.getElementById('modeIcon'); // Obtiene referencia al elemento del DOM
            this.dom.modeText = document.getElementById('modeText'); // Obtiene referencia al elemento del DOM
            this.dom.btnOverview = document.getElementById('btnOverview'); // Obtiene referencia al elemento del DOM
            this.dom.btnFullscreen = document.getElementById('btnFullscreen'); // Obtiene referencia al elemento del DOM
            this.dom.btnPrevSlide = document.getElementById('btnPrevSlide'); // Obtiene referencia al elemento del DOM
            this.dom.btnNextSlide = document.getElementById('btnNextSlide'); // Obtiene referencia al elemento del DOM
            this.dom.slideDotsContainer = document.getElementById('slideDotsContainer'); // Obtiene referencia al elemento del DOM
            this.dom.btnStartPresentation = document.getElementById('btnStartPresentation'); // Obtiene referencia al elemento del DOM
            this.dom.btnRestartPresentation = document.getElementById('btnRestartPresentation'); // Obtiene referencia al elemento del DOM
            this.dom.jumpLinks = document.querySelectorAll('[data-jump]'); // Obtiene referencia al elemento del DOM

            // Slide 2: Lector Texto
            this.dom.dropZoneText = document.getElementById('dropZoneText'); // Obtiene referencia al elemento del DOM
            this.dom.inputLocalText = document.getElementById('inputLocalText'); // Obtiene referencia al elemento del DOM
            this.dom.btnLoadDemoText = document.getElementById('btnLoadDemoText'); // Obtiene referencia al elemento del DOM
            this.dom.textReadStatus = document.getElementById('textReadStatus'); // Obtiene referencia al elemento del DOM
            this.dom.textViewerResult = document.getElementById('textViewerResult'); // Obtiene referencia al elemento del DOM

            // Slide 3: Lector Imagen DataURL
            this.dom.dropZoneImage = document.getElementById('dropZoneImage'); // Obtiene referencia al elemento del DOM
            this.dom.inputLocalImage = document.getElementById('inputLocalImage'); // Obtiene referencia al elemento del DOM
            this.dom.btnLoadDemoImage = document.getElementById('btnLoadDemoImage'); // Obtiene referencia al elemento del DOM
            this.dom.imageReadStatus = document.getElementById('imageReadStatus'); // Obtiene referencia al elemento del DOM
            this.dom.imagePreviewContainer = document.getElementById('imagePreviewContainer'); // Obtiene referencia al elemento del DOM
            this.dom.imagePreviewPlaceholder = document.getElementById('imagePreviewPlaceholder'); // Obtiene referencia al elemento del DOM
            this.dom.imagePreviewElement = document.getElementById('imagePreviewElement'); // Obtiene referencia al elemento del DOM

            // Slide 4: Carga de Múltiples Archivos & Galería
            this.dom.btnSelectMultipleFiles = document.getElementById('btnSelectMultipleFiles'); // Obtiene referencia al elemento del DOM
            this.dom.btnLoadDemoMultiFiles = document.getElementById('btnLoadDemoMultiFiles'); // Obtiene referencia al elemento del DOM
            this.dom.btnClearMultiFiles = document.getElementById('btnClearMultiFiles'); // Obtiene referencia al elemento del DOM
            this.dom.inputMultipleFiles = document.getElementById('inputMultipleFiles'); // Obtiene referencia al elemento del DOM
            this.dom.dropZoneMultiple = document.getElementById('dropZoneMultiple'); // Obtiene referencia al elemento del DOM
            this.dom.multiFilesStatsBar = document.getElementById('multiFilesStatsBar'); // Obtiene referencia al elemento del DOM
            this.dom.multiFilesCount = document.getElementById('multiFilesCount'); // Obtiene referencia al elemento del DOM
            this.dom.multiFilesTotalSize = document.getElementById('multiFilesTotalSize'); // Obtiene referencia al elemento del DOM
            this.dom.multiFilesListContainer = document.getElementById('multiFilesListContainer'); // Obtiene referencia al elemento del DOM
            this.dom.multiFilePreviewBox = document.getElementById('multiFilePreviewBox'); // Obtiene referencia al elemento del DOM
            this.dom.multiFilePreviewTitle = document.getElementById('multiFilePreviewTitle'); // Obtiene referencia al elemento del DOM
            this.dom.multiFilePreviewBody = document.getElementById('multiFilePreviewBody'); // Obtiene referencia al elemento del DOM
            this.dom.btnCloseMultiPreview = document.getElementById('btnCloseMultiPreview'); // Obtiene referencia al elemento del DOM

            this.dom.btnSelectMultipleImages = document.getElementById('btnSelectMultipleImages'); // Obtiene referencia al elemento del DOM
            this.dom.btnLoadDemoGallery = document.getElementById('btnLoadDemoGallery'); // Obtiene referencia al elemento del DOM
            this.dom.inputMultipleGallery = document.getElementById('inputMultipleGallery'); // Obtiene referencia al elemento del DOM
            this.dom.galleryCountStatus = document.getElementById('galleryCountStatus'); // Obtiene referencia al elemento del DOM
            this.dom.galleryGridContainer = document.getElementById('galleryGridContainer'); // Obtiene referencia al elemento del DOM

            // Slide 5: Zona Drag & Drop
            this.dom.interactiveMainDropZone = document.getElementById('interactiveMainDropZone'); // Obtiene referencia al elemento del DOM
            this.dom.dropZoneResultBox = document.getElementById('dropZoneResultBox'); // Obtiene referencia al elemento del DOM

            // Slide 7: Progreso
            this.dom.btnStartProgressSim = document.getElementById('btnStartProgressSim'); // Obtiene referencia al elemento del DOM
            this.dom.btnAbortProgressSim = document.getElementById('btnAbortProgressSim'); // Obtiene referencia al elemento del DOM
            this.dom.fileProgressBarFill = document.getElementById('fileProgressBarFill'); // Obtiene referencia al elemento del DOM
            this.dom.progressPercentLabel = document.getElementById('progressPercentLabel'); // Obtiene referencia al elemento del DOM
            this.dom.progressBytesLoaded = document.getElementById('progressBytesLoaded'); // Obtiene referencia al elemento del DOM
            this.dom.progressBytesTotal = document.getElementById('progressBytesTotal'); // Obtiene referencia al elemento del DOM
            this.dom.progressEventLogBox = document.getElementById('progressEventLogBox'); // Obtiene referencia al elemento del DOM

            // Slide 8: Analogías
            this.dom.toolButtons = document.querySelectorAll('.tool-btn'); // Obtiene referencia al elemento del DOM
            this.dom.analogyAvatarLeft = document.getElementById('analogyAvatarLeft'); // Obtiene referencia al elemento del DOM
            this.dom.analogyTitleLeft = document.getElementById('analogyTitleLeft'); // Obtiene referencia al elemento del DOM
            this.dom.analogySubLeft = document.getElementById('analogySubLeft'); // Obtiene referencia al elemento del DOM
            this.dom.analogyItemsLeft = document.getElementById('analogyItemsLeft'); // Obtiene referencia al elemento del DOM
            this.dom.analogyStatusLeft = document.getElementById('analogyStatusLeft'); // Obtiene referencia al elemento del DOM

            this.dom.analogyAvatarRight = document.getElementById('analogyAvatarRight'); // Obtiene referencia al elemento del DOM
            this.dom.analogyTitleRight = document.getElementById('analogyTitleRight'); // Obtiene referencia al elemento del DOM
            this.dom.analogySubRight = document.getElementById('analogySubRight'); // Obtiene referencia al elemento del DOM
            this.dom.analogyItemsRight = document.getElementById('analogyItemsRight'); // Obtiene referencia al elemento del DOM
            this.dom.analogyStatusRight = document.getElementById('analogyStatusRight'); // Obtiene referencia al elemento del DOM

            this.dom.analogyArrowLabel = document.getElementById('analogyArrowLabel'); // Obtiene referencia al elemento del DOM
            this.dom.analogyBannerIcon = document.getElementById('analogyBannerIcon'); // Obtiene referencia al elemento del DOM
            this.dom.analogyBannerText = document.getElementById('analogyBannerText'); // Obtiene referencia al elemento del DOM

            // Slide 9: Playground
            this.dom.codePresetSelect = document.getElementById('codePresetSelect'); // Obtiene referencia al elemento del DOM
            this.dom.liveCodeEditor = document.getElementById('liveCodeEditor'); // Obtiene referencia al elemento del DOM
            this.dom.btnResetCode = document.getElementById('btnResetCode'); // Obtiene referencia al elemento del DOM
            this.dom.btnRunEditorCode = document.getElementById('btnRunEditorCode'); // Obtiene referencia al elemento del DOM
            this.dom.btnClearConsole = document.getElementById('btnClearConsole'); // Obtiene referencia al elemento del DOM
            this.dom.consoleLogsContainer = document.getElementById('consoleLogsContainer'); // Obtiene referencia al elemento del DOM

            // Slide 10: Retos & Cheat Sheet
            this.dom.accordionHeaders = document.querySelectorAll('.accordion-header'); // Obtiene referencia al elemento del DOM
            this.dom.btnLoadChallenges = document.querySelectorAll('[data-load-challenge]'); // Obtiene referencia al elemento del DOM
            this.dom.btnCopySummaryCheat = document.getElementById('btnCopySummaryCheat'); // Obtiene referencia al elemento del DOM

            // Modales & Toast
            this.dom.overviewModal = document.getElementById('overviewModal'); // Obtiene referencia al elemento del DOM
            this.dom.btnCloseOverview = document.getElementById('btnCloseOverview'); // Obtiene referencia al elemento del DOM
            this.dom.overviewGrid = document.getElementById('overviewGrid'); // Obtiene referencia al elemento del DOM
            this.dom.toastNotification = document.getElementById('toastNotification'); // Obtiene referencia al elemento del DOM
            this.dom.toastIcon = document.getElementById('toastIcon'); // Obtiene referencia al elemento del DOM
            this.dom.toastMsg = document.getElementById('toastMsg'); // Obtiene referencia al elemento del DOM

            // Copiar snippets
            this.dom.btnCopyCodes = document.querySelectorAll('.btn-copy-code'); // Obtiene referencia al elemento del DOM
        }

        bindEvents() {
            // Conserva los eventos de cada simulador; la navegación se monta desde slides.js.
            // Slide 2: Lector Texto
            if (this.dom.dropZoneText && this.dom.inputLocalText) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.dropZoneText para actualizar el estado y la vista ante la interacción.
                this.dom.dropZoneText.addEventListener('click', () => this.dom.inputLocalText.click());
                // Escucha el evento "change" en this.dom.inputLocalText para actualizar el estado y la vista ante la interacción.
                this.dom.inputLocalText.addEventListener('change', (e) => this.handleLocalTextInput(e));
                this.setupDropZone(this.dom.dropZoneText, (file) => this.readTextFile(file));
            }
            if (this.dom.btnLoadDemoText) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnLoadDemoText para actualizar el estado y la vista ante la interacción.
                this.dom.btnLoadDemoText.addEventListener('click', () => this.loadDemoText());
            }

            // Slide 3: Lector Imagen DataURL
            if (this.dom.dropZoneImage && this.dom.inputLocalImage) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.dropZoneImage para actualizar el estado y la vista ante la interacción.
                this.dom.dropZoneImage.addEventListener('click', () => this.dom.inputLocalImage.click());
                // Escucha el evento "change" en this.dom.inputLocalImage para actualizar el estado y la vista ante la interacción.
                this.dom.inputLocalImage.addEventListener('change', (e) => this.handleLocalImageInput(e));
                this.setupDropZone(this.dom.dropZoneImage, (file) => this.readImageFile(file));
            }
            if (this.dom.btnLoadDemoImage) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnLoadDemoImage para actualizar el estado y la vista ante la interacción.
                this.dom.btnLoadDemoImage.addEventListener('click', () => this.loadDemoImage());
            }

            // Slide 4: Carga de Múltiples Archivos & Galería
            if (this.dom.btnSelectMultipleFiles && this.dom.inputMultipleFiles) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnSelectMultipleFiles para actualizar el estado y la vista ante la interacción.
                this.dom.btnSelectMultipleFiles.addEventListener('click', () => this.dom.inputMultipleFiles.click());
                // Escucha el evento "change" en this.dom.inputMultipleFiles para actualizar el estado y la vista ante la interacción.
                this.dom.inputMultipleFiles.addEventListener('change', e => { this.handleMultipleFilesInput(e.target.files); e.target.value = ''; });
            }
            if (this.dom.btnLoadDemoMultiFiles) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnLoadDemoMultiFiles para actualizar el estado y la vista ante la interacción.
                this.dom.btnLoadDemoMultiFiles.addEventListener('click', () => this.loadDemoMultiFiles());
            }
            if (this.dom.btnClearMultiFiles) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnClearMultiFiles para actualizar el estado y la vista ante la interacción.
                this.dom.btnClearMultiFiles.addEventListener('click', () => this.clearMultiFiles());
            }
            if (this.dom.dropZoneMultiple) { // Evalúa condición lógica
                this.dom.dropZoneMultiple.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    if (this.dom.inputMultipleFiles) this.dom.inputMultipleFiles.click(); // Evalúa condición lógica
                });
                this.setupDropZone(this.dom.dropZoneMultiple, (singleFile, allFiles) => {
                    const files = allFiles && allFiles.length > 0 ? allFiles : [singleFile]; // Declara e inicializa variable local
                    this.handleMultipleFilesInput(files);
                });
            }
            if (this.dom.btnCloseMultiPreview) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnCloseMultiPreview para actualizar el estado y la vista ante la interacción.
                this.dom.btnCloseMultiPreview.addEventListener('click', () => this.closeMultiPreview(true));
            }
            if (this.dom.btnSelectMultipleImages && this.dom.inputMultipleGallery) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnSelectMultipleImages para actualizar el estado y la vista ante la interacción.
                this.dom.btnSelectMultipleImages.addEventListener('click', () => this.dom.inputMultipleGallery.click());
                // Escucha el evento "change" en this.dom.inputMultipleGallery para actualizar el estado y la vista ante la interacción.
                this.dom.inputMultipleGallery.addEventListener('change', (e) => this.handleMultipleGalleryInput(e));
            }
            if (this.dom.btnLoadDemoGallery) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnLoadDemoGallery para actualizar el estado y la vista ante la interacción.
                this.dom.btnLoadDemoGallery.addEventListener('click', () => this.loadDemoGallery());
            }

            // Slide 5: Zona Drag & Drop Interactiva
            if (this.dom.interactiveMainDropZone) { // Evalúa condición lógica
                this.setupDropZone(this.dom.interactiveMainDropZone, (file) => this.handleMainDropFile(file));
            }

            const mainInput = document.getElementById('inputMainDrop');
            mainInput?.addEventListener('change', e => { this.handleMainDropFile(e.target.files[0]); e.target.value = ''; });
            // Acciones equivalentes para las zonas que ya abren el selector mediante clic.
            for (const zone of [this.dom.dropZoneText,this.dom.dropZoneImage,this.dom.dropZoneMultiple]) {
                zone?.addEventListener('keydown', event => {
                    if (event.target === zone && ['Enter',' '].includes(event.key)) { event.preventDefault(); zone.click(); }
                });
            }

            // Slide 7: Progreso
            if (this.dom.btnStartProgressSim) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnStartProgressSim para actualizar el estado y la vista ante la interacción.
                this.dom.btnStartProgressSim.addEventListener('click', () => this.startProgressSimulation());
            }
            if (this.dom.btnAbortProgressSim) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnAbortProgressSim para actualizar el estado y la vista ante la interacción.
                this.dom.btnAbortProgressSim.addEventListener('click', () => this.abortProgressSimulation());
            }

            // Slide 8: Analogías
            this.dom.toolButtons.forEach(btn => {
                btn.addEventListener('click', (e) => { // Registra escuchador de evento en el DOM
                    // Limpia la selección visual previa antes de resaltar el elemento activo.
                    this.dom.toolButtons.forEach(b => b.classList.remove('active'));
                    // Marca visualmente este control como activo tras la selección.
                    e.currentTarget.classList.add('active');
                    AppState.activeAnalogy = e.currentTarget.getAttribute('data-analogy');
                    this.renderAnalogies();
                });
            });

            // Slide 9: Playground
            if (this.dom.codePresetSelect) { // Evalúa condición lógica
                // Escucha el evento "change" en this.dom.codePresetSelect para actualizar el estado y la vista ante la interacción.
                this.dom.codePresetSelect.addEventListener('change', (e) => this.loadCodePreset(e.target.value));
            }
            if (this.dom.btnResetCode) { // Evalúa condición lógica
                this.dom.btnResetCode.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    this.loadCodePreset(this.dom.codePresetSelect.value);
                    this.showToast('Código restaurado');
                });
            }
            if (this.dom.btnRunEditorCode) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnRunEditorCode para actualizar el estado y la vista ante la interacción.
                this.dom.btnRunEditorCode.addEventListener('click', () => this.runPlaygroundCode());
            }
            if (this.dom.btnClearConsole) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnClearConsole para actualizar el estado y la vista ante la interacción.
                this.dom.btnClearConsole.addEventListener('click', () => this.clearConsole());
            }

            // Slide 10: Retos
            this.dom.accordionHeaders.forEach(header => {
                header.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    const item = header.parentElement; // Declara e inicializa variable local
                    const isOpen = item.classList.contains('active'); // Declara e inicializa variable local
                    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active')); // Obtiene referencia al elemento del DOM
                    if (!isOpen) { // Evalúa condición lógica
                        // Marca visualmente este control como activo tras la selección.
                        item.classList.add('active');
                    }
                });
            });

            this.dom.btnLoadChallenges.forEach(btn => {
                btn.addEventListener('click', (e) => { // Registra escuchador de evento en el DOM
                    const challengeKey = e.currentTarget.getAttribute('data-load-challenge'); // Declara e inicializa variable local
                    this.goToSlide(9);
                    if (this.dom.codePresetSelect) { // Evalúa condición lógica
                        this.dom.codePresetSelect.value = challengeKey;
                    }
                    this.loadCodePreset(challengeKey);
                    this.showToast('Solución cargada en el Playground', '✔');
                });
            });

            if (this.dom.btnCopySummaryCheat) { // Evalúa condición lógica
                // Escucha el evento "click" en this.dom.btnCopySummaryCheat para actualizar el estado y la vista ante la interacción.
                this.dom.btnCopySummaryCheat.addEventListener('click', () => this.copyCheatSheet());
            }

            // Botones de copia de snippets
            this.dom.btnCopyCodes.forEach(btn => {
                btn.addEventListener('click', (e) => { // Registra escuchador de evento en el DOM
                    const targetId = e.currentTarget.getAttribute('data-target'); // Declara e inicializa variable local
                    const targetEl = document.getElementById(targetId); // Declara e inicializa variable local
                    if (targetEl) { // Evalúa condición lógica
                        navigator.clipboard.writeText(targetEl.innerText).then(() => {
                            btn.textContent = '¡Copiado!'; // Actualiza contenido en el DOM
                            setTimeout(() => { btn.textContent = 'Copiar'; }, 2000); // Actualiza contenido en el DOM
                            this.showToast('Snippet copiado al portapapeles');
                        });
                    }
                });
            });
        }

        /* --------------------------------------------------------------------------
           Navegación de Diapositivas
           -------------------------------------------------------------------------- */


        goToSlide(index) {
            window.AcademySlides.goToSlide(index); // Usa el controlador único de la academia.
        }

















        showToast(msg, icon = '✔') {
            if (!this.dom.toastNotification) return; // Evalúa condición lógica
            if (this.dom.toastIcon) this.dom.toastIcon.textContent = icon; // Evalúa condición lógica
            if (this.dom.toastMsg) this.dom.toastMsg.textContent = msg; // Evalúa condición lógica

            // Muestra la notificación emergente activando su estado visible.
            this.dom.toastNotification.classList.add('active');
            clearTimeout(this.toastTimer);
            this.toastTimer = setTimeout(() => {
                // Oculta la notificación emergente tras expirar su temporizador.
                this.dom.toastNotification.classList.remove('active');
            }, 2600);
        }

        setupDropZone(element, onFileDropCallback) {
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evt => {
                element.addEventListener(evt, (e) => e.preventDefault());
            });

            // Escucha el evento "dragenter" en element para actualizar el estado y la vista ante la interacción.
            element.addEventListener('dragenter', () => element.classList.add('dragover'));
            // Escucha el evento "dragover" en element para actualizar el estado y la vista ante la interacción.
            element.addEventListener('dragover', () => element.classList.add('dragover'));
            // Escucha el evento "dragleave" en element para actualizar el estado y la vista ante la interacción.
            element.addEventListener('dragleave', () => element.classList.remove('dragover'));

            element.addEventListener('drop', (e) => { // Registra escuchador de evento en el DOM
                // Ejecuta esta operación dentro del flujo interactivo (element.classList.remove('dragover');).
                element.classList.remove('dragover');
                const file = e.dataTransfer.files[0]; // Declara e inicializa variable local
                if (file && onFileDropCallback) { // Evalúa condición lógica
                    onFileDropCallback(file, e.dataTransfer.files);
                }
            });
        }

        /* --------------------------------------------------------------------------
           SLIDE 2: LECTURA DE TEXTO CON READASTEXT
           -------------------------------------------------------------------------- */
        // Reemplaza un grupo de lecturas: primero invalida callbacks, luego aborta.
        beginReadGroup(channel) {
            const old = this.readGroups.get(channel);
            const group = {channel, readers:new Set()};
            this.readGroups.set(channel, group);
            for (const reader of old?.readers || []) {
                if (reader.readyState === FileReader.LOADING) reader.abort();
            }
            return group;
        }

        withinLimit(files) {
            // Límite didáctico de memoria: lotes de hasta 20 archivos y 20 MiB en total.
            return files.length <= 20 && files.reduce((sum,file)=>sum+file.size,0) <= 20*1024*1024;
        }

        readLocal(group, file, method, onLoad, onError) {
            const reader = new FileReader();
            group.readers.add(reader);
            const current = () => this.readGroups.get(group.channel) === group;
            reader.addEventListener('load', () => { if (current()) onLoad(reader.result); });
            reader.addEventListener('error', () => { if (current()) onError(reader.error); });
            reader.addEventListener('loadend', () => group.readers.delete(reader));
            try {
                reader[method](file); // El llamador decide la estrategia; nunca se usa un método proporcionado por el archivo.
            } catch (error) {
                group.readers.delete(reader);
                if (current()) onError(error);
            }
        }

        initSlideText() {}

        handleLocalTextInput(e) {
            const file = e.target.files[0]; // Declara e inicializa variable local
            if (file) this.readTextFile(file);
            e.target.value = ''; // Permite repetir la selección.
        }

        readTextFile(file) {
            const group = this.beginReadGroup('text');
            const status = this.dom.textReadStatus;
            if (!this.withinLimit([file])) {
                if (status) status.textContent = 'Archivo demasiado grande (20 MiB máximo).';
                return;
            }
            if (status) status.textContent = 'Leyendo "' + file.name + '"…';
            this.readLocal(group, file, 'readAsText', value => {
                if (this.dom.textViewerResult) this.dom.textViewerResult.textContent = value;
                if (status) status.textContent = '✅ "' + file.name + '" leído como texto.';
                this.showToast('Archivo leído como texto');
            }, () => { if (status) status.textContent = '❌ Error al leer archivo'; });
        }

        loadDemoText() {
            this.beginReadGroup('text'); // El demo sustituye una lectura pendiente.
            if (this.dom.textViewerResult) { // Evalúa condición lógica
                this.dom.textViewerResult.textContent = AppState.demos.text; // Actualiza contenido en el DOM
            }
            if (this.dom.textReadStatus) { // Evalúa condición lógica
                this.dom.textReadStatus.textContent = '✅ Documento demo (config.json) cargado'; // Actualiza contenido en el DOM
            }
            this.showToast('Documento JSON demo cargado');
        }

        /* --------------------------------------------------------------------------
           SLIDE 3: PREVISUALIZACIÓN DE IMÁGENES CON READDATAURL
           -------------------------------------------------------------------------- */
        initSlideImage() {}

        handleLocalImageInput(e) {
            const file = e.target.files[0]; // Declara e inicializa variable local
            if (file) this.readImageFile(file);
            e.target.value = ''; // Permite repetir la selección.
        }

        readImageFile(file) {
            const group = this.beginReadGroup('image');
            const status = this.dom.imageReadStatus;
            if (!file.type.startsWith('image/') || !this.withinLimit([file])) {
                if (status) status.textContent = 'Elige una imagen de hasta 20 MiB.';
                return;
            }
            if (status) status.textContent = 'Procesando "' + file.name + '"…';
            this.readLocal(group, file, 'readAsDataURL', value => {
                const image = this.dom.imagePreviewElement;
                if (image) {
                    // La lectura de bytes no demuestra que el navegador pueda decodificar la imagen.
                    image.onerror = () => { if (this.readGroups.get('image') === group && status) status.textContent = 'No se pudo decodificar la imagen.'; };
                    image.src = value;
                    image.alt = file.name;
                    image.style.display = 'block';
                }
                if (this.dom.imagePreviewPlaceholder) this.dom.imagePreviewPlaceholder.style.display = 'none';
                if (status) status.textContent = '✅ Data URL generada para "' + file.name + '".';
            }, () => { if (status) status.textContent = '❌ Error al leer imagen'; });
        }

        loadDemoImage() {
            this.beginReadGroup('image');
            if (this.dom.imagePreviewPlaceholder) this.dom.imagePreviewPlaceholder.style.display = 'none'; // Evalúa condición lógica
            if (this.dom.imagePreviewElement) { // Evalúa condición lógica
                this.dom.imagePreviewElement.style.display = 'block';
                this.dom.imagePreviewElement.src = AppState.demos.imageSvg;
            }
            if (this.dom.imageReadStatus) { // Evalúa condición lógica
                this.dom.imageReadStatus.textContent = '✅ Imagen vectorial Demo (DataURL) cargada'; // Actualiza contenido en el DOM
            }
            this.showToast('Imagen vectorial demo cargada');
        }

        /* --------------------------------------------------------------------------
           SLIDE 4: CARGA DE MÚLTIPLES ARCHIVOS & GALERÍA MULTIARCHIVO
           -------------------------------------------------------------------------- */
        initSlideGallery() {}

        handleMultipleFilesInput(fileList) {
            const files = Array.from(fileList || []); // Declara e inicializa variable local
            if (!files.length) return; // Conserva el lote si se cancela la elección.
            const group = this.beginReadGroup('multi');
            this.closeMultiPreview();
            if (!this.withinLimit(files)) { this.showToast('Lote demasiado grande: hasta 20 archivos y 20 MiB.','⚠️'); return; }

            if (this.dom.multiFilesListContainer) { // Evalúa condición lógica
                this.dom.multiFilesListContainer.innerHTML = ''; // Actualiza contenido en el DOM
            }

            let totalBytes = 0; // Declara e inicializa variable local
            let loadedCount = 0; // Declara e inicializa variable local

            files.forEach(file => {
                totalBytes += file.size;

                // Detección inteligente de tipo para seleccionar el método FileReader óptimo
                const isImage = file.type.startsWith('image/'); // Declara e inicializa variable local
                // El MIME y la extensión orientan la elección de representación; no prueban el contenido.
                const isText = file.type.startsWith('text/') ||
                               file.type.includes('json') ||
                               file.type.includes('csv') ||
                               file.type.includes('xml') ||
                               /\.(txt|json|csv|md|js|ts|html|css|py|sql)$/i.test(file.name);

                let method = 'readAsArrayBuffer'; // Declara e inicializa variable local
                let methodClass = 'badge-method-buffer'; // Declara e inicializa variable local
                let icon = '📦'; // Declara e inicializa variable local

                if (isImage) { // Evalúa condición lógica
                    method = 'readAsDataURL';
                    methodClass = 'badge-method-dataurl';
                    icon = '🖼️';
                } else if (isText) {
                    method = 'readAsText';
                    methodClass = 'badge-method-text';
                    if (file.name.endsWith('.json')) icon = '📊'; // Evalúa condición lógica
                    else if (file.name.endsWith('.csv')) icon = '📈'; // Evalúa condición alternativa
                    else icon = '📄'; // Rama alternativa
                }

                // Cada archivo tiene un lector, pero el lote comparte una identidad vigente.
                this.readLocal(group, file, method, content => {
                    loadedCount++;
                    this.renderMultiFileCard({name:file.name,sizeStr:(file.size/1024).toFixed(1)+' KB',type:file.type || 'desconocido',icon,method,methodClass,content});
                    if (loadedCount === files.length) this.showToast('Lote de ' + files.length + ' archivos leído.');
                }, () => this.showToast('No se pudo leer ' + file.name, '⚠️'));
            });

            this.updateMultiFilesStats(files.length, totalBytes);
        }

        loadDemoMultiFiles() {
            this.beginReadGroup('multi');
            this.closeMultiPreview();
            if (this.dom.multiFilesListContainer) { // Evalúa condición lógica
                this.dom.multiFilesListContainer.innerHTML = ''; // Actualiza contenido en el DOM
            }

            let totalBytes = 0; // Declara e inicializa variable local
            AppState.demos.multiFiles.forEach(item => {
                totalBytes += item.size;
                const sizeStr = (item.size / 1024).toFixed(1) + ' KB'; // Declara e inicializa variable local
                const methodClass = item.method === 'readAsDataURL' ? 'badge-method-dataurl' : 'badge-method-text'; // Declara e inicializa variable local
                this.renderMultiFileCard({
                    name: item.name,
                    sizeStr: sizeStr,
                    type: item.type,
                    icon: item.icon,
                    method: item.method,
                    methodClass: methodClass,
                    content: item.content
                });
            });

            this.updateMultiFilesStats(AppState.demos.multiFiles.length, totalBytes);
            this.showToast(`Lote Demo de ${AppState.demos.multiFiles.length} archivos mixtos cargado`);
        }

        clearMultiFiles() {
            this.beginReadGroup('multi');
            this.beginReadGroup('gallery');
            if (this.dom.multiFilesListContainer) { // Evalúa condición lógica
                this.dom.multiFilesListContainer.innerHTML = `
                    <div class="academy-empty-state">
                        Pulsa <strong>"📁 Cargar Varios Archivos"</strong>, <strong>"⚡ Lote Demo Multiarchivo"</strong> o arrastra archivos arriba para procesarlos en paralelo...
                    </div>
                `;
            }
            if (this.dom.galleryGridContainer) { // Evalúa condición lógica
                this.dom.galleryGridContainer.innerHTML = ''; // Actualiza contenido en el DOM
                this.dom.galleryGridContainer.style.display = 'none'; // Restablece el estado inicial al limpiar.
            }
            if (this.dom.galleryCountStatus) this.dom.galleryCountStatus.textContent = 'Sin imágenes seleccionadas para la galería.';
            if (this.dom.inputMultipleFiles) this.dom.inputMultipleFiles.value = ''; // Permite volver a elegir el lote anterior.
            if (this.dom.inputMultipleGallery) this.dom.inputMultipleGallery.value = ''; // Evalúa condición lógica
            this.updateMultiFilesStats(0, 0);
            this.closeMultiPreview();
            this.showToast('Lista de archivos limpiada');
        }

        renderMultiFileCard(info) {
            if (!this.dom.multiFilesListContainer) return; // Evalúa condición lógica

            const card = document.createElement('div'); // Declara e inicializa variable local
            card.className = 'multifile-card-item';
            // Plantilla constante: nombre y MIME pueden contener caracteres de marcado.
            card.innerHTML = '<div class="multifile-item-left"><span class="multifile-item-icon"></span><div class="multifile-item-info"><div class="multifile-item-name"></div><div class="multifile-item-meta"></div></div></div><div class="multifile-item-right"><span class="badge-method"></span><button type="button" class="btn-inspect-file">👁️ Inspeccionar</button></div>';
            card.querySelector('.multifile-item-icon').textContent = info.icon;
            const name = card.querySelector('.multifile-item-name');
            name.title = info.name;
            name.textContent = info.name;
            card.querySelector('.multifile-item-meta').textContent = info.sizeStr + ' • ' + info.type;
            const badge = card.querySelector('.badge-method');
            if (['badge-method-dataurl','badge-method-text','badge-method-buffer'].includes(info.methodClass)) badge.classList.add(info.methodClass);
            badge.textContent = info.method + '()';

            const btnInspect = card.querySelector('.btn-inspect-file'); // Declara e inicializa variable local
            btnInspect.addEventListener('click', (e) => { // Registra escuchador de evento en el DOM
                e.stopPropagation();
                this.previewTrigger = e.currentTarget; // Control que abrió la vista, para devolver el foco.
                this.previewMultiFile(info.name, info.type, info.content, info.method);
            });

            this.dom.multiFilesListContainer.appendChild(card);
        }

        previewMultiFile(name, type, content, method) {
            if (!this.dom.multiFilePreviewBox || !this.dom.multiFilePreviewBody) return; // Evalúa condición lógica

            if (this.dom.multiFilePreviewTitle) { // Evalúa condición lógica
                this.dom.multiFilePreviewTitle.textContent = `👁️ Inspeccionando: ${name} (${method})`; // Actualiza contenido en el DOM
            }

            this.dom.multiFilePreviewBody.innerHTML = ''; // Actualiza contenido en el DOM

            if (method === 'readAsDataURL') { // Evalúa condición lógica
                const img = document.createElement('img'); // Declara e inicializa variable local
                img.src = content;
                img.alt = name;
                img.addEventListener('error', () => { if (img.isConnected) img.replaceWith(document.createTextNode('No se pudo decodificar la imagen.')); });
                this.dom.multiFilePreviewBody.appendChild(img);
            } else if (method === 'readAsText') {
                const pre = document.createElement('pre'); // Declara e inicializa variable local
                pre.style.margin = '0';
                pre.textContent = typeof content === 'string' ? content : JSON.stringify(content, null, 2); // Actualiza contenido en el DOM
                this.dom.multiFilePreviewBody.appendChild(pre);
            } else {
                this.dom.multiFilePreviewBody.textContent = `[Búfer binario en memoria: ${content ? (content.byteLength || content.length || 0) : 0} bytes crudos cargados]`; // Actualiza contenido en el DOM
            }

            // Marca visualmente este control como activo tras la selección.
            this.dom.multiFilePreviewBox.hidden = false; // La región se muestra y permite enfocar su control de cierre.
            this.dom.multiFilePreviewBox.classList.add('active');
            this.dom.multiFilePreviewBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            this.dom.btnCloseMultiPreview?.focus({preventScroll:true});
        }

        closeMultiPreview(restoreFocus = false) {
            if (this.dom.multiFilePreviewBox) { // Evalúa condición lógica
                // Limpia la selección visual previa antes de resaltar el elemento activo.
                this.dom.multiFilePreviewBox.classList.remove('active');
                this.dom.multiFilePreviewBox.hidden = true; // Retira también los controles ocultos del recorrido de teclado.
                this.dom.multiFilePreviewBody?.replaceChildren(); // Libera la vista anterior al cerrar o sustituir el lote.
                if (restoreFocus && this.previewTrigger?.isConnected) this.previewTrigger.focus();
                this.previewTrigger = null;
            }
        }

        updateMultiFilesStats(count, totalBytes) {
            if (this.dom.multiFilesCount) { // Evalúa condición lógica
                this.dom.multiFilesCount.textContent = count; // Actualiza contenido en el DOM
            }
            if (this.dom.multiFilesTotalSize) { // Evalúa condición lógica
                // Prepara formatted con el valor derivado de totalBytes >= 1048576.
                const formatted = totalBytes >= 1048576
                    ? (totalBytes / 1048576).toFixed(2) + ' MB'
                    : (totalBytes / 1024).toFixed(1) + ' KB';
                this.dom.multiFilesTotalSize.textContent = formatted; // Actualiza contenido en el DOM
            }
        }

        handleMultipleGalleryInput(e) {
            const selection = Array.from(e.target.files); // Conserva el lote antes de limpiar el input.
            e.target.value = ''; // Permite repetir la selección incluso si el tipo no es válido.
            const files = selection.filter(f => f.type.startsWith('image/'));
            if (!files.length) { if (selection.length) this.showToast('No se seleccionaron imágenes.','⚠️'); return; }
            const group = this.beginReadGroup('gallery');
            if (!this.withinLimit(files)) { this.showToast('Lote demasiado grande: hasta 20 archivos y 20 MiB.','⚠️'); return; }
            if (this.dom.galleryGridContainer) { this.dom.galleryGridContainer.replaceChildren(); this.dom.galleryGridContainer.style.display = 'none'; }
            let loaded = 0; // Cuenta únicamente lecturas logradas, no la decodificación.
            if (this.dom.galleryCountStatus) this.dom.galleryCountStatus.textContent = '0 de ' + files.length + ' leídas';
            files.forEach(file => {
                this.readLocal(group, file, 'readAsDataURL', value => {
                    this.renderGalleryCard(value,file.name,(file.size/1024).toFixed(1)+' KB');
                    loaded++;
                    if (this.dom.galleryCountStatus) this.dom.galleryCountStatus.textContent = loaded + ' de ' + files.length + ' leídas';
                }, () => this.showToast('No se pudo leer ' + file.name,'⚠️'));
            });
            e.target.value = '';
        }

        loadDemoGallery() {
            this.beginReadGroup('gallery');
            if (this.dom.galleryGridContainer) this.dom.galleryGridContainer.innerHTML = ''; // Evalúa condición lógica
            if (this.dom.galleryCountStatus) this.dom.galleryCountStatus.textContent = '4 imágenes demo'; // Evalúa condición lógica

            AppState.demos.gallery.forEach(item => {
                // Prepara svgCard con el valor derivado de `data:image/svg+xml;utf8,<svg xmlns="http://….
                const svgCard = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="%230f172a"/><circle cx="100" cy="75" r="40" fill="${encodeURIComponent(item.color)}"/><text x="100" y="85" text-anchor="middle" font-size="32">${item.icon}</text></svg>`;
                this.renderGalleryCard(svgCard, item.name, item.size);
            });

            this.showToast('Galería demo cargada con 4 miniaturas');
        }

        renderGalleryCard(dataUrl, name, sizeStr) {
            if (!this.dom.galleryGridContainer) return; // Evalúa condición lógica
            const fig = document.createElement('figure'); // Declara e inicializa variable local
            fig.className = 'tarjeta-miniatura';
            const image = document.createElement('img');
            image.alt = name;
            image.src = dataUrl; // La Data URL procede del FileReader o del demo local.
            image.addEventListener("error", () => { caption.textContent = name + ": no se pudo decodificar la imagen."; });
            const caption = document.createElement('figcaption');
            caption.title = name + ' (' + sizeStr + ')';
            caption.textContent = caption.title; // Un nombre de archivo no es marcado.
            fig.append(image, caption);
            this.dom.galleryGridContainer.appendChild(fig);
            this.dom.galleryGridContainer.style.display = 'grid'; // Muestra la galería al incorporar su primera miniatura.
        }

        /* --------------------------------------------------------------------------
           SLIDE 5: ZONA DRAG & DROP INTERACTIVA
           -------------------------------------------------------------------------- */
        initSlideDropZone() {}

        handleMainDropFile(file) {
            const out = this.dom.dropZoneResultBox;
            if (!out || !file) return;
            const group = this.beginReadGroup('drop'); // Una nueva selección invalida la previa.
            out.replaceChildren();
            if (!this.withinLimit([file])) { out.textContent = 'Archivo demasiado grande (límite de 20 MiB).'; return; }
            const isImg = file.type.startsWith('image/');
            const isText = file.type.startsWith('text/') || /\.(json|csv|md|txt|xml|log)$/i.test(file.name);
            if (!isImg && !isText) { out.textContent = 'Tipo de archivo no admitido en este ejemplo.'; return; }
            const meta = document.createElement('div');
            meta.textContent = 'Archivo: ' + file.name + ' · ' + (file.size / 1024).toFixed(2) + ' KB · ' + (file.type || 'desconocido');
            out.append(meta);
            const estado = document.createElement('p');
            estado.textContent = 'Leyendo archivo local…';
            out.append(estado);
            this.readLocal(group, file, isImg ? 'readAsDataURL' : 'readAsText', value => {
                estado.textContent = 'Lectura completada.';
                if (isImg) {
                    const img = document.createElement('img');
                    img.alt = file.name;
                    img.src = value;
                    img.style.maxHeight = '110px';
                    img.addEventListener('error', () => { if (this.readGroups.get('drop') === group) estado.textContent = 'No se pudo decodificar la imagen.'; });
                    out.append(img);
                } else {
                    const pre = document.createElement('pre');
                    pre.textContent = value.split('\n').slice(0,4).join('\n'); // Nunca se interpreta como HTML.
                    out.append(pre);
                }
            }, () => { estado.textContent = 'No se pudo leer el archivo.'; });
        }

        /* --------------------------------------------------------------------------
           SLIDE 7: SIMULADOR DE BARRA DE PROGRESO
           -------------------------------------------------------------------------- */
        initSlideProgress() {}

        startProgressSimulation() {
            const p = AppState.progressSim; // Declara e inicializa variable local
            if (p.isRunning) return; // Evalúa condición lógica

            p.isRunning = true;
            p.loaded = 0;

            if (this.dom.progressEventLogBox) { // Evalúa condición lógica
                this.dom.progressEventLogBox.innerHTML = `
                    <div style="color: var(--cyan); font-family: var(--font-mono); font-size: 0.85rem;">
                        🔔 [Evento loadstart] La lectura de 8,192 KB ha comenzado...
                    </div>
                `;
            }

            clearInterval(p.timer);
            const stepBytes = 384 * 1024; // ~384 KB por pulso

            p.timer = setInterval(() => {
                p.loaded += stepBytes;
                if (p.loaded >= p.total) { // Evalúa condición lógica
                    p.loaded = p.total;
                    clearInterval(p.timer);
                    p.isRunning = false;
                    this.updateProgressUI(100, p.loaded, p.total);

                    if (this.dom.progressEventLogBox) { // Evalúa condición lógica
                        this.dom.progressEventLogBox.innerHTML += `
                            <div style="color: var(--emerald); font-family: var(--font-mono); font-size: 0.85rem; margin-top: 0.35rem;">
                                ✅ [Evento load] ¡Lectura completada al 100%!
                            </div>
                            <div style="color: var(--text-muted); font-family: var(--font-mono); font-size: 0.85rem;">
                                🏁 [Evento loadend] Conclusión formal del ciclo de vida.
                            </div>
                        `;
                    }
                    this.showToast('Simulación de lectura completada con éxito');
                } else {
                    const pct = Math.round((p.loaded / p.total) * 100); // Declara e inicializa variable local
                    this.updateProgressUI(pct, p.loaded, p.total);
                }
            }, 120);
        }

        abortProgressSimulation() {
            const p = AppState.progressSim; // Declara e inicializa variable local
            if (!p.isRunning) return; // Evalúa condición lógica

            clearInterval(p.timer);
            p.isRunning = false;

            if (this.dom.progressEventLogBox) { // Evalúa condición lógica
                this.dom.progressEventLogBox.innerHTML += `
                    <div style="color: var(--rose); font-family: var(--font-mono); font-size: 0.85rem; margin-top: 0.35rem;">
                        🛑 [Evento abort] Operación cancelada por el usuario con reader.abort().
                    </div>
                    <div style="color: var(--text-muted); font-family: var(--font-mono); font-size: 0.85rem;">
                        🏁 [Evento loadend] Ciclo finalizado anticipadamente.
                    </div>
                `;
            }

            this.showToast('Lectura cancelada con abort()', '🛑');
        }

        updateProgressUI(pct, loaded, total) {
            if (this.dom.fileProgressBarFill) this.dom.fileProgressBarFill.style.width = `${pct}%`; // Evalúa condición lógica
            if (this.dom.progressPercentLabel) this.dom.progressPercentLabel.textContent = `${pct}%`; // Evalúa condición lógica
            if (this.dom.progressBytesLoaded) { // Evalúa condición lógica
                this.dom.progressBytesLoaded.textContent = `${(loaded / 1024).toFixed(0)} KB leídos`; // Actualiza contenido en el DOM
            }
        }

        /* --------------------------------------------------------------------------
           SLIDE 8: ANALOGÍAS VISUALES
           -------------------------------------------------------------------------- */
        initAnalogies() {
            this.renderAnalogies();
        }

        renderAnalogies() {
            const mode = AppState.activeAnalogy; // Declara e inicializa variable local
            if (mode === 'traductor') { // Evalúa condición lógica
                if (this.dom.analogyAvatarLeft) this.dom.analogyAvatarLeft.textContent = '🎙️'; // Evalúa condición lógica
                if (this.dom.analogyTitleLeft) this.dom.analogyTitleLeft.textContent = 'readAsText()'; // Evalúa condición lógica
                if (this.dom.analogySubLeft) this.dom.analogySubLeft.textContent = 'Traducción directa a lenguaje humano'; // Evalúa condición lógica
                if (this.dom.analogyItemsLeft) { // Evalúa condición lógica
                    this.dom.analogyItemsLeft.innerHTML = `
                        <div class="ws-item">El traductor lee una carta y te dicta las palabras en español</div>
                        <div class="ws-item">El resultado es una cadena de texto lista para ser leída y comprendida</div>
                    `;
                }
                if (this.dom.analogyStatusLeft) this.dom.analogyStatusLeft.textContent = 'Ideal para archivos de configuración, notas y código'; // Evalúa condición lógica

                if (this.dom.analogyAvatarRight) this.dom.analogyAvatarRight.textContent = '🖼️'; // Evalúa condición lógica
                if (this.dom.analogyTitleRight) this.dom.analogyTitleRight.textContent = 'readAsDataURL()'; // Evalúa condición lógica
                if (this.dom.analogySubRight) this.dom.analogySubRight.textContent = 'Telegrama en código Morse (Base64)'; // Evalúa condición lógica
                if (this.dom.analogyItemsRight) { // Evalúa condición lógica
                    this.dom.analogyItemsRight.innerHTML = `
                        <div class="ws-item highlight-item">Codifica cada pixel en una sola línea continua de caracteres</div>
                        <div class="ws-item highlight-item">No está hecho para personas, sino para que el navegador lo pinte</div>
                    `;
                }
                if (this.dom.analogyStatusRight) this.dom.analogyStatusRight.textContent = 'Ideal para atributos src en imágenes y miniaturas'; // Evalúa condición lógica

                if (this.dom.analogyArrowLabel) this.dom.analogyArrowLabel.textContent = 'Comparativa'; // Evalúa condición lógica
                if (this.dom.analogyBannerIcon) this.dom.analogyBannerIcon.textContent = '🎙️'; // Evalúa condición lógica
                if (this.dom.analogyBannerText) { // Evalúa condición lógica
                    this.dom.analogyBannerText.innerHTML = '<strong>readAsText vs readAsDataURL:</strong> Usa <code>readAsText()</code> cuando necesites procesar texto, editar líneas o parsear JSON; usa <code>readAsDataURL()</code> para renderizar recursos visuales sin tocar el backend.'; // Actualiza contenido en el DOM
                }
            } else {
                // Báscula de Granos
                if (this.dom.analogyAvatarLeft) this.dom.analogyAvatarLeft.textContent = '⚖️'; // Evalúa condición lógica
                if (this.dom.analogyTitleLeft) this.dom.analogyTitleLeft.textContent = 'Evento progress'; // Evalúa condición lógica
                if (this.dom.analogySubLeft) this.dom.analogySubLeft.textContent = 'La báscula de pesaje en tiempo real'; // Evalúa condición lógica
                if (this.dom.analogyItemsLeft) { // Evalúa condición lógica
                    this.dom.analogyItemsLeft.innerHTML = `
                        <div class="ws-item">Mide tonelada por tonelada mientras el grano cae al silo</div>
                        <div class="ws-item">Calcula con precisión milimétrica el porcentaje de avance</div>
                    `;
                }
                if (this.dom.analogyStatusLeft) this.dom.analogyStatusLeft.textContent = 'Permite actualizar barras de carga para feedback fluido'; // Evalúa condición lógica

                if (this.dom.analogyAvatarRight) this.dom.analogyAvatarRight.textContent = '🏁'; // Evalúa condición lógica
                if (this.dom.analogyTitleRight) this.dom.analogyTitleRight.textContent = 'Evento loadend'; // Evalúa condición lógica
                if (this.dom.analogySubRight) this.dom.analogySubRight.textContent = 'El pitido final de cierre de compuerta'; // Evalúa condición lógica
                if (this.dom.analogyItemsRight) { // Evalúa condición lógica
                    this.dom.analogyItemsRight.innerHTML = `
                        <div class="ws-item highlight-item">Se dispara siempre: con éxito, error o cancelación</div>
                        <div class="ws-item highlight-item">Garantiza que la tolva quede desocupada para el siguiente ciclo</div>
                    `;
                }
                if (this.dom.analogyStatusRight) this.dom.analogyStatusRight.textContent = 'Lugar obligatorio para ocultar spinners y habilitar botones'; // Evalúa condición lógica

                if (this.dom.analogyArrowLabel) this.dom.analogyArrowLabel.textContent = 'Ciclo de Vida'; // Evalúa condición lógica
                if (this.dom.analogyBannerIcon) this.dom.analogyBannerIcon.textContent = '🚚'; // Evalúa condición lógica
                if (this.dom.analogyBannerText) { // Evalúa condición lógica
                    this.dom.analogyBannerText.innerHTML = '<strong>progress & loadend:</strong> Mantén informados a tus usuarios en archivos pesados calculando <code>(loaded / total) * 100</code> y aprovecha <code>loadend</code> para cerrar modales pase lo que pase.'; // Actualiza contenido en el DOM
                }
            }
        }

        /* --------------------------------------------------------------------------
           SLIDE 9: PLAYGROUND INTERACTIVO
           -------------------------------------------------------------------------- */
        loadCodePreset(presetKey) {
            const code = Object.hasOwn(CodePresets, presetKey) ? CodePresets[presetKey] : null; // Declara e inicializa variable local
            if (code && this.dom.liveCodeEditor) { // Evalúa condición lógica
                this.dom.liveCodeEditor.value = code;
                this.clearConsole();
                this.printToConsole(`/* Preset cargado: [${presetKey}]. Haz clic en "Ejecutar Código" (Ctrl + Enter) */`, 'info');
            }
        }

        clearConsole() {
            // Eliminar el marco detiene los temporizadores de la práctica anterior.
            this.playgroundFrame?.remove();
            this.playgroundFrame = null;
            this.playgroundToken = null;
            document.getElementById("consoleLogsContainer")?.replaceChildren();
        }

        printToConsole(text, type = "info") {
            const logs = this.dom.consoleLogsContainer;
            if (!logs) return;
            const line = document.createElement("div");
            line.className = "log-line " + (["info", "warn", "error"].includes(type) ? type : "info") + "-line";
            // Los mensajes de práctica se muestran como texto, no HTML.
            line.textContent = "[" + new Date().toLocaleTimeString() + "] " + text;
            logs.append(line);
            while (logs.children.length > 100) logs.firstElementChild.remove();
            logs.scrollTop = logs.scrollHeight;
        }

        runPlaygroundCode() {
            const textarea = this.dom.liveCodeEditor;
            if (!textarea) return;
            this.clearConsole();
            const frame = document.createElement("iframe");
            frame.setAttribute("sandbox", "allow-scripts");
            frame.title = "Laboratorio aislado de FileReader";
            frame.hidden = true;
            this.playgroundFrame = frame;
            const token = this.playgroundToken = String(Date.now()) + "-" + Math.random();
            const serializar = valor => JSON.stringify(valor).replace(/</g, "\\u003c");
            // El navegador lee Blob de demostración en un origen opaco, sin tocar el documento de la academia.
            frame.srcdoc = `<!doctype html><html lang="es"><meta charset="utf-8">
                <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'">
                <script>
                const token = ${serializar(token)};
                const codigo = ${serializar(textarea.value)};
                const enviar = (clase,...args) => {
                    const texto = args.map(valor => {
                        try { return typeof valor === "object" ? JSON.stringify(valor) : String(valor); }
                        catch { return String(valor); }
                    }).join(" ");
                    parent.postMessage({tipo:"file-demo", token, clase, texto},"*");
                };
                for (const [metodo,clase] of Object.entries({log:"info",info:"info",warn:"warn",error:"error"}))
                    console[metodo] = (...args) => enviar(clase,...args);
                addEventListener("error", e=>enviar("error",e.message));
                addEventListener("unhandledrejection", e=>enviar("error",String(e.reason)));
                try { new Function("console",codigo)(console); }
                catch (error) { enviar("error",error.name + ": " + error.message); }
                enviar("info","Lectura de Blob de demostración: los callbacks pueden informar de forma asíncrona.");
                </script></html>`;
            document.body.append(frame);
        }

        /* --------------------------------------------------------------------------
           SLIDE 10: COPIAR CHULETA EN MARKDOWN
           -------------------------------------------------------------------------- */
        copyCheatSheet() {
            // Prepara markdown con el valor derivado de `# 📜 CHULETA RÁPIDA: FILEREADER API EN JAVA….
            const markdown = `# 📜 CHULETA RÁPIDA: FILEREADER API EN JAVASCRIPT

## 1. Métodos de Lectura Asíncrona
- \`reader.readAsText(blob[, encoding])\`: Lee archivos de texto plano (.txt, .json, .csv, .md) y devuelve una cadena UTF-8 en \`reader.result\`.
- \`reader.readAsDataURL(blob)\`: Convierte el archivo binario en una URI Base64 (\`data:[mediatype];base64,...\`), ideal para \`img.src\`.
- \`reader.readAsArrayBuffer(blob)\`: Devuelve un buffer de bajo nivel (\`ArrayBuffer\`) para operaciones con TypedArrays.
- \`reader.abort()\`: Interrumpe la operación de lectura en curso.

## 2. Ciclo de Vida de Eventos
1. \`loadstart\`: Comienza la lectura del archivo.
2. \`progress\`: Se dispara periódicamente. Permite calcular el porcentaje con \`(e.loaded / e.total) * 100\` cuando \`e.lengthComputable\` es true.
3. \`load\`: La lectura finalizó satisfactoriamente. Los datos están listos en \`reader.result\`.
4. \`error\`: Ocurrió un problema de lectura. El detalle reside en \`reader.error\`.
5. \`abort\`: La lectura fue cancelada programáticamente con \`reader.abort()\`.
6. \`loadend\`: Fin de operación tras éxito, error o aborto; no indica por sí mismo éxito.

## 3. Integración con Drag & Drop
- Extrae los archivos desde \`e.dataTransfer.files\`.
- **Obligatorio:** Invocar \`e.preventDefault()\` en los eventos \`dragover\` y \`drop\` para evitar que el navegador abra el archivo en una pestaña nueva.

## 4. Regla de Oro
- **Una instancia por archivo:** Jamás intentes reutilizar la misma instancia de \`FileReader\` simultáneamente para leer varios archivos; de lo contrario se producirá un error \`InvalidStateError\`.
`;

            navigator.clipboard.writeText(markdown).then(() => {
                this.showToast('¡Chuleta copiada al portapapeles!');
            }).catch(() => {
                this.showToast('No se pudo copiar automáticamente. Puedes seleccionar el texto de la pantalla.');
            });
        }
    }

    // Inicialización al cargar el DOM
    document.addEventListener('DOMContentLoaded', () => { // Registra escuchador de evento en el DOM
        window.appController = new AppController();
    });

})();

