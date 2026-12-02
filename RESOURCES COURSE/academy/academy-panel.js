/* ============================================================================
   Motor Compartido del Panel de Academia — CURSO_DESARROLLO_WEB
   Proporciona Modo Demostración / Modo Aprendizaje, metadatos pedagógicos,
   pistas progresivas, rúbrica interactiva (100 pts) y notas de arquitectura
   sin duplicar código en los 55+ proyectos y ejercicios.
   ============================================================================ */
(() => {
  "use strict";

  // Evita doble inicialización si el script se incluye más de una vez
  if (window.__ACADEMY_PANEL_INIT__) return;
  window.__ACADEMY_PANEL_INIT__ = true;
  const panelSource = document.currentScript?.src;

  // Catálogo pedagógico enriquecido por ruta normalizada
  const CATALOG = [
    {
      match: "PROYECTOS/ACCORDION MENU/SUMMARY-DETAILS",
      level: "CSS",
      difficulty: "Básico",
      time: "25 min",
      goal: "Construir un acordeón semántico y accesible usando únicamente <details> y <summary>.",
      steps: [
        "Estructurar cada pregunta con <details> y <summary> nativos.",
        "Personalizar el indicador de apertura con ::marker o SVG rotatorio.",
        "Estilizar estados :hover, :focus-visible y [open] con transiciones suaves."
      ],
      hints: [
        "El atributo name en múltiples <details> permite comportamiento exclusivo nativo.",
        "Usa summary::-webkit-details-marker { display: none; } si dibujas un icono propio.",
        "Respeta prefers-reduced-motion para usuarios sensibles a transiciones."
      ],
      solution: "La etiqueta <details> aporta semántica, estado abierto/cerrado y navegación por teclado (Enter/Espacio) sin necesidad de JavaScript."
    },
    {
      match: "PROYECTOS/ACCORDION MENU/DIVS",
      level: "CSS",
      difficulty: "Intermedio",
      time: "30 min",
      goal: "Implementar un acordeón con CSS puro mediante inputs ocultos y la pseudoclase :checked.",
      steps: [
        "Asociar cada <label> con su <input type=\"checkbox\" | \"radio\"> mediante for/id.",
        "Controlar el despliegue usando el combinador de hermanos (~).",
        "Documentar las limitaciones de accesibilidad frente a <details>."
      ],
      hints: [
        "No uses display: none en el input si deseas mantener navegación por Tab.",
        "Un input visually-hidden mantiene el foco accesible para lectores de pantalla.",
        "Para animar altura sin JS, combina grid-template-rows: 0fr -> 1fr."
      ],
      solution: "El patrón checkbox-hack demuestra el poder de :checked y selectores de hermanos, aunque carece de semántica ARIA dinámica sin JS."
    },
    {
      match: "PROYECTOS/CHATBOX",
      level: "CSS",
      difficulty: "Intermedio",
      time: "45 min",
      goal: "Maquetar una interfaz de mensajería profesional con lista de contactos y burbujas adaptables.",
      steps: [
        "Separar la barra lateral de contactos y el hilo de conversación con Flexbox/Grid.",
        "Diferenciar mensajes enviados y recibidos con alineación e indicadores de lectura.",
        "Hacer el área de mensajes desplazable de forma independiente y adaptable a móvil."
      ],
      hints: [
        "Usa min-height: 0 en contenedores flex hijos para que overflow-y: auto funcione.",
        "Aplica overflow-wrap: anywhere para evitar desbordes con URLs o textos largos.",
        "Usa position: relative + indicador absoluto para estados en línea/ausente."
      ],
      solution: "Una maquetación de chat robusta depende de una altura acotada (100dvh), min-height: 0 en los paneles internos y wrap seguro en burbujas."
    },
    {
      match: "PROYECTOS/FLIPPER CARD",
      level: "CSS",
      difficulty: "Intermedio",
      time: "30 min",
      goal: "Dominar transformaciones 3D con perspective, transform-style: preserve-3d y backface-visibility.",
      steps: [
        "Aplicar perspective en el contenedor padre para dar profundidad real.",
        "Posicionar cara frontal y trasera con backface-visibility: hidden.",
        "Añadir soporte táctil (:focus-within) y prefers-reduced-motion."
      ],
      hints: [
        "La cara trasera debe iniciar rotada 180deg en el eje Y.",
        "Sin transform-style: preserve-3d en la tarjeta interna, el efecto 3D se aplana.",
        "En dispositivos táctiles, :focus-within permite voltear al tocar la tarjeta."
      ],
      solution: "Combinar perspective en el escenario, preserve-3d en el cuerpo y backface-visibility: hidden en ambas caras garantiza un giro limpio sin parpadeos."
    },
    {
      match: "PROYECTOS/PRICING CARDS",
      level: "CSS",
      difficulty: "Intermedio",
      time: "35 min",
      goal: "Alinear tarjetas de precios con CSS Grid, variables CSS y destaque visual del plan recomendado.",
      steps: [
        "Organizar las tarjetas en Grid responsive con auto-fit / minmax.",
        "Alinear encabezados, listas de beneficios y botones al pie con Flexbox vertical.",
        "Resaltar el plan recomendado con escala controlada y alto contraste."
      ],
      hints: [
        "Usa flex: 1 en la lista de características para empujar todos los botones CTA al fondo.",
        "Centraliza colores y radios en :root mediante custom properties.",
        "Evita que el badge recomendado corte el borde usando overflow: visible."
      ],
      solution: "CSS Grid distribuye las columnas de manera uniforme y Flexbox interno alinea los botones sin importar cuántas líneas tenga cada plan."
    },
    {
      match: "PROYECTOS/SIDEBAR MENU",
      level: "CSS",
      difficulty: "Intermedio",
      time: "35 min",
      goal: "Crear una barra lateral semántica con versión expandida/compacta y navegación por teclado.",
      steps: [
        "Usar <aside>, <nav> y listas semánticas con estados activos claros.",
        "Controlar el estado colapsado con CSS y tooltips accesibles.",
        "Garantizar foco visible (:focus-visible) sin líneas negras indeseadas en hover."
      ],
      hints: [
        "Usa outline solo en :focus-visible, nunca en :hover.",
        "Alinea iconos con ancho fijo (flex-shrink: 0) para evitar saltos al colapsar.",
        "En móvil convierte la barra lateral en barra inferior o menú compacto."
      ],
      solution: "Separar el ancho del icono del texto con overflow: hidden y white-space: nowrap logra transiciones fluidas al contraer el sidebar."
    },
    {
      match: "Ventana Modal",
      level: "CSS",
      difficulty: "Intermedio",
      time: "25 min",
      goal: "Construir variantes de modal (confirmación, información y advertencia) con CSS puro.",
      steps: [
        "Implementar apertura por :target o :checked con fondo backdrop.",
        "Diferenciar semántica visual por variante (info, advertencia, confirmación).",
        "Explicar por qué el trap de foco real y Escape requieren JavaScript o <dialog>."
      ],
      hints: [
        "El elemento nativo <dialog> resuelve accesibilidad y tecla Escape con showModal().",
        "En CSS puro, usa max-height: 90dvh y overflow-y: auto para pantallas pequeñas.",
        "No simules atributos ARIA que no cambian dinámicamente sin JS."
      ],
      solution: "Las modales solo-CSS enseñan capas y transiciones, pero en producción conviene usar <dialog> nativo para foco atrapado y cierre con Escape."
    },
    {
      match: "Holi Grail",
      level: "CSS",
      difficulty: "Intermedio",
      time: "30 min",
      goal: "Comparar el patrón Holy Grail implementado con Flexbox frente a CSS Grid.",
      steps: [
        "Distribuir header, nav, main, aside y footer en desktop y móvil.",
        "Comparar legibilidad de grid-template-areas vs flex-wrap + order.",
        "Documentar cómo cambia el orden visual sin romper el orden del DOM."
      ],
      hints: [
        "En Flexbox necesitas flex: 1 en el área central para ocupar el alto restante.",
        "Con CSS Grid puedes reordenar áreas enteras en una media query en 3 líneas.",
        "Mantén <main> primero en el DOM cuando sea posible para lectores de pantalla."
      ],
      solution: "CSS Grid resulta superior para layouts bidimensionales tipo Holy Grail, mientras Flexbox brilla en alineación unidimensional de componentes internos."
    },
    {
      match: "Finanzas APP",
      level: "JavaScript Mid",
      difficulty: "Avanzado",
      time: "60 min",
      goal: "Gestionar ingresos, gastos, presupuestos, gráficos en Canvas y exportación CSV con persistencia.",
      steps: [
        "Validar montos, categorías y fechas antes de mutar el estado.",
        "Calcular balance, totales filtrados y porcentajes de presupuesto.",
        "Renderizar el gráfico en Canvas y sincronizar con localStorage."
      ],
      hints: [
        "Normaliza todos los montos a Number y evita NaN con Number.isFinite().",
        "Escapa comillas dobles al generar filas CSV para evitar columnas rotas.",
        "Recalcula el gráfico después de cada alta, edición o eliminación."
      ],
      solution: "Separar el estado de transacciones en funciones puras de cálculo facilita filtrar por mes/categoría, exportar CSV y redibujar el Canvas."
    },
    {
      match: "Mini Ecommerce",
      level: "JavaScript Mid",
      difficulty: "Avanzado",
      time: "60 min",
      goal: "Simular un catálogo interactivo con filtros, carrito persistente, control de stock y cupones.",
      steps: [
        "Renderizar tarjetas desde un arreglo de productos con stock disponible.",
        "Gestionar agregar/quitar unidades en el carrito respetando el límite de stock.",
        "Aplicar cupones de descuento (ej. DEV10) y calcular subtotal, descuento y total."
      ],
      hints: [
        "Usa delegación de eventos en el grid de productos y en el cajón del carrito.",
        "Guarda solo ID y cantidad en localStorage y cruza contra el catálogo actual.",
        "Evita innerHTML sin sanitizar en entradas del usuario usando textContent."
      ],
      solution: "Un carrito confiable deriva subtotales y descuentos desde una única fuente de verdad y valida el stock antes de confirmar la compra."
    },
    {
      match: "Buscador de Peliculas",
      level: "JavaScript Mid",
      difficulty: "Intermedio",
      time: "50 min",
      goal: "Consumir APIs asíncronas con manejo de estados (carga, vacío, error), caché y favoritos.",
      steps: [
        "Aplicar debounce en la búsqueda y cancelar peticiones obsoletas con AbortController.",
        "Mostrar esqueletos de carga y respaldo offline si no hay conexión.",
        "Permitir guardar favoritos y lista por ver en localStorage."
      ],
      hints: [
        "Usa AbortController para evitar race conditions al escribir rápido.",
        "Un Map en memoria o localStorage sirve de caché rápida por término de búsqueda.",
        "Siempre ofrece un catálogo demo local cuando fetch falle sin red."
      ],
      solution: "Manejar explicitamente loading/error/empty/offline convierte un simple fetch en una experiencia de aplicación real."
    },
    {
      match: "Quiz Tecnico",
      level: "JavaScript Mid",
      difficulty: "Intermedio",
      time: "45 min",
      goal: "Construir un evaluador técnico con temporizador, racha, explicaciones y Top 5 persistente.",
      steps: [
        "Modelar preguntas con categoría, dificultad, opciones, índice correcto y explicación.",
        "Controlar el temporizador por pregunta y bloquear doble respuesta.",
        "Registrar puntajes máximos en localStorage y mostrar retroalimentación."
      ],
      hints: [
        "Baraja opciones o preguntas usando Fisher-Yates para no sesgar el orden.",
        "Limpia siempre el setInterval anterior antes de iniciar una nueva pregunta.",
        "Separa la lógica de puntuación del renderizado del DOM."
      ],
      solution: "Desacoplar el banco de preguntas del motor del quiz permite añadir modos (estudio, examen, refuerzo) sin reescribir la UI."
    },
    {
      match: "Tablero Kanban",
      level: "JavaScript Master",
      difficulty: "Avanzado",
      time: "60 min",
      goal: "Implementar un tablero Drag & Drop accesible con prioridades, filtros y persistencia.",
      steps: [
        "Permitir arrastrar tarjetas entre columnas con Drag & Drop nativo y botones de teclado.",
        "Soportar etiquetas de prioridad, búsqueda y persistencia local.",
        "Actualizar contadores por columna en cada movimiento."
      ],
      hints: [
        "En dragover llama e.preventDefault() o el evento drop nunca se disparará.",
        "Añade botones rápidos de mover columna para usuarios que navegan con teclado.",
        "Guarda el orden exacto de IDs por columna."
      ],
      solution: "Combinar Drag & Drop HTML5 con controles accesibles por teclado y persistencia estructurada hace usable el tablero en cualquier dispositivo."
    },
    {
      match: "Web Paint",
      level: "JavaScript Master",
      difficulty: "Avanzado",
      time: "55 min",
      goal: "Crear un estudio de dibujo en Canvas 2D con pincel, borrador, relleno, deshacer/rehacer y exportación.",
      steps: [
        "Capturar coordenadas escaladas al tamaño real del canvas (Pointer Events).",
        "Mantener un historial de ImageData para Undo (Ctrl+Z) y Redo (Ctrl+Y).",
        "Exportar la obra como PNG usando canvas.toDataURL()."
      ],
      hints: [
        "Escala las coordenadas con getBoundingClientRect() respecto a canvas.width/height.",
        "Limita la pila de historial (ej. 25 pasos) para no saturar la memoria.",
        "Usa Pointer Events para unificar ratón, lápiz y pantalla táctil."
      ],
      solution: "Convertir coordenadas CSS a píxeles reales del canvas y guardar snapshots acotados de ImageData son la clave de un editor fluido."
    },
    {
      match: "IndexedDB",
      level: "JavaScript Master",
      difficulty: "Avanzado",
      time: "45 min",
      goal: "Realizar operaciones CRUD completas offline sobre IndexedDB con búsqueda y manejo de transacciones.",
      steps: [
        "Abrir la base de datos y definir el objectStore e índices en onupgradeneeded.",
        "Ejecutar altas, lecturas, ediciones y borrados mediante transacciones.",
        "Implementar búsqueda instantánea y exportación segura."
      ],
      hints: [
        "Escucha oncomplete en la transacción para confirmar que el guardado terminó.",
        "Usa cursores o getAll() según el volumen de registros.",
        "Valida campos antes de abrir una transacción readwrite."
      ],
      solution: "IndexedDB es asíncrona y transaccional; encapsular sus peticiones en Promesas simplifica enormemente el flujo CRUD."
    }
  ];

  // Criterios base de rúbrica (100 pts) compartidos
  const DEFAULT_RUBRIC = [
    { id: "semantica", label: "Estructura semántica / organización modular del código", pts: 25 },
    { id: "estilos", label: "Diseño visual, jerarquía y adaptación responsive", pts: 25 },
    { id: "logica", label: "Comportamiento, validaciones y manejo de estados/APIs", pts: 30 },
    { id: "calidad", label: "Accesibilidad (foco/teclado), comentarios y modo offline", pts: 20 }
  ];

  function normalizePath() {
    const path = window.location.pathname || "";
    try { return decodeURIComponent(path).replace(/\\/g, "/"); }
    catch { return path; }
  }

  function inferMeta() {
    if (window.ACADEMY_META && typeof window.ACADEMY_META === "object") {
      return window.ACADEMY_META;
    }

    const path = normalizePath();
    const matched = CATALOG.find((item) => path.includes(item.match));

    let inferredLevel = "Desarrollo Web";
    if (path.includes("HTML/")) inferredLevel = "HTML";
    else if (path.includes("CSS/")) inferredLevel = "CSS";
    else if (path.includes("HTML y CSS")) inferredLevel = "HTML y CSS";
    else if (path.includes("JUNIOR LEVEL")) inferredLevel = "JavaScript Junior";
    else if (path.includes("MID LEVEL")) inferredLevel = "JavaScript Mid";
    else if (path.includes("MASTER LEVEL")) inferredLevel = "JavaScript Master";
    else if (path.includes("JAVASCRIPT/PROYECTOS")) inferredLevel = "Proyecto JavaScript";

    const h1 = document.querySelector("h1");
    const metaDesc = document.querySelector('meta[name="description"]');
    const title = (h1 && h1.textContent.trim()) || document.title.split("|")[0].trim() || "Práctica Guiada";

    if (matched) {
      return {
        title,
        level: matched.level,
        difficulty: matched.difficulty,
        time: matched.time,
        goal: matched.goal,
        steps: matched.steps,
        hints: matched.hints,
        solution: matched.solution,
        rubric: DEFAULT_RUBRIC
      };
    }

    return {
      title,
      level: inferredLevel,
      difficulty: path.includes("MASTER") || path.includes("PROYECTOS") ? "Intermedio / Avanzado" : "Básico / Intermedio",
      time: "25–40 min",
      goal: (metaDesc && metaDesc.getAttribute("content")) || "Comprender la lógica del módulo y validar todos los casos límite.",
      steps: [
        "Analiza la estructura HTML y los selectores o puntos de entrada del script.",
        "Identifica entradas válidas, errores posibles y estados visuales esperados.",
        "Prueba el flujo completo con teclado, diferentes anchos de pantalla y sin conexión."
      ],
      hints: [
        "Revisa primero los comentarios técnicos dentro del archivo CSS o JS.",
        "Verifica en DevTools (Consola y Elementos) cómo reacciona el DOM ante cada acción.",
        "Comprueba que no existan errores en consola ni dependencias externas rotas."
      ],
      solution: "Una implementación sólida separa estructura, presentación y comportamiento, maneja casos límite sin romper la UI y documenta el porqué de cada decisión.",
      rubric: DEFAULT_RUBRIC
    };
  }

  function storageKey(suffix) {
    return "acad_v1_" + normalizePath() + "_" + suffix;
  }

  function loadState(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignora errores de almacenamiento en modos restringidos
    }
  }

  function init() {
    if (!document.body) return;
    const meta = inferMeta();

    let mode = loadState(storageKey("mode"), "demo"); // "demo" | "learn"
    const storedHints = loadState(storageKey("hints"), 0);
    let revealedHints = Number.isInteger(storedHints) && storedHints >= 0 ? storedHints : 0;
    const storedChecks = loadState(storageKey("checks"), {});
    let checks = storedChecks && typeof storedChecks === "object" && !Array.isArray(storedChecks) ? storedChecks : {};

    // Botón lanzador flotante
    const launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "acad-launcher";
    launcher.setAttribute("aria-haspopup", "dialog");
    launcher.setAttribute("aria-expanded", "false");
    launcher.innerHTML = `
      <span class="acad-launcher-dot" aria-hidden="true"></span>
      <span>Academia</span>
      <span class="acad-launcher-badge" data-acad-badge>Demo</span>
    `;

    // Backdrop + Drawer lateral
    const backdrop = document.createElement("div");
    backdrop.className = "acad-backdrop";

    const drawer = document.createElement("aside");
    drawer.className = "acad-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-label", "Guía de Academia y Rúbrica");

    drawer.innerHTML = `
      <div class="acad-header">
        <div>
          <p class="acad-eyebrow">${escapeHtml(meta.level)}</p>
          <h2 class="acad-title">${escapeHtml(meta.title)}</h2>
        </div>
        <button type="button" class="acad-close" aria-label="Cerrar panel de academia">&times;</button>
      </div>
      <div class="acad-body">
        <div class="acad-meta-row">
          <span class="acad-pill acad-pill--accent">Dificultad: ${escapeHtml(meta.difficulty)}</span>
          <span class="acad-pill">Tiempo est.: ${escapeHtml(meta.time)}</span>
          <span class="acad-pill">100% Offline</span>
        </div>

        <div class="acad-mode-switch" role="group" aria-label="Modo de visualización">
          <button type="button" class="acad-mode-btn" data-mode="demo">Demostración</button>
          <button type="button" class="acad-mode-btn" data-mode="learn">Aprendizaje</button>
          <button type="button" class="acad-mode-btn" data-mode="challenge">Desafío</button>
        </div>

        <section class="acad-card">
          <h3>Mi Progreso en esta Práctica</h3>
          <select class="acad-status-select" data-progress-state aria-label="Estado de progreso">
            <option value="no_iniciado">⚪ No iniciado</option>
            <option value="visitado">Visitado</option>
            <option value="estudiando">📘 Estudiando</option>
            <option value="practicando">🛠️ Practicando</option>
            <option value="completado">✅ Completado</option>
            <option value="dominado">🏆 Dominado</option>
          </select>
          <div class="acad-actions-row">
            <button type="button" class="acad-btn acad-btn--ghost" data-reset-practice>↺ Reiniciar práctica</button>
            <button type="button" class="acad-btn acad-btn--ghost" data-export-progress>⬇️ Exportar</button>
            <label class="acad-btn acad-btn--ghost" style="text-align:center;cursor:pointer;">
              ⬆️ Importar
              <input type="file" accept="application/json,.json" data-import-progress hidden />
            </label>
          </div>
          <p data-import-feedback style="margin:6px 0 0;font-size:12px;color:var(--acad-muted);"></p>
        </section>

        <section class="acad-card">
          <h3>Objetivo del Reto</h3>
          <p>${escapeHtml(meta.goal)}</p>
        </section>

        <section class="acad-card">
          <h3>Fases Recomendadas</h3>
          <ol class="acad-list">
            ${meta.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ol>
        </section>

        <section class="acad-card">
          <h3>Pistas Progresivas <span data-hint-counter></span></h3>
          <ul class="acad-hint-list" data-hint-list></ul>
          <button type="button" class="acad-btn" data-next-hint>Mostrar siguiente pista</button>
        </section>

        <section class="acad-card">
          <h3>Rúbrica de Evaluación <span data-score-label>0 / 100 pts</span></h3>
          <div class="acad-progress-bar"><div class="acad-progress-fill" data-score-fill></div></div>
          <div class="acad-rubric-list" data-rubric-list></div>
        </section>

        <section class="acad-card">
          <h3>Notas de Arquitectura</h3>
          <button type="button" class="acad-btn acad-btn--ghost" data-toggle-solution>
            Revelar notas de arquitectura
          </button>
          <div class="acad-solution-box" data-solution-box hidden>
            ${escapeHtml(meta.solution)}
          </div>
        </section>
      </div>
    `;

    document.body.append(launcher, backdrop, drawer);

    const badgeEl = launcher.querySelector("[data-acad-badge]");
    const closeBtn = drawer.querySelector(".acad-close");
    const modeBtns = drawer.querySelectorAll("[data-mode]");
    const hintList = drawer.querySelector("[data-hint-list]");
    const hintCounter = drawer.querySelector("[data-hint-counter]");
    const nextHintBtn = drawer.querySelector("[data-next-hint]");
    const rubricList = drawer.querySelector("[data-rubric-list]");
    const scoreLabel = drawer.querySelector("[data-score-label]");
    const scoreFill = drawer.querySelector("[data-score-fill]");
    const toggleSolBtn = drawer.querySelector("[data-toggle-solution]");
    const solutionBox = drawer.querySelector("[data-solution-box]");
    const progressSelect = drawer.querySelector("[data-progress-state]");
    const resetPracticeBtn = drawer.querySelector("[data-reset-practice]");
    const exportProgressBtn = drawer.querySelector("[data-export-progress]");
    const importProgressInput = drawer.querySelector("[data-import-progress]");
    const importFeedback = drawer.querySelector("[data-import-feedback]");

    const itemId = normalizePath();

    const progress = window.CursoProgress;
    if (progressSelect) {
      progressSelect.disabled = !progress;
      if (progress) {
        progressSelect.value = progress.getItemState(itemId);
        progressSelect.addEventListener("change", () => {
          const state = progressSelect.value;
          const rubricPassed = meta.rubric.every(item => checks[item.id] === true);
          if (state === "dominado" && !rubricPassed) {
            importFeedback.textContent = "Completa la rúbrica antes de marcar Dominado.";
            progressSelect.value = progress.getItemState(itemId);
            return;
          }
          const evidence = state === "dominado" ? { evidence: "rubrica-completa" } : {};
          if (!progress.setItemState(itemId, state, evidence)) {
            importFeedback.textContent = "No se pudo guardar el progreso.";
            progressSelect.value = progress.getItemState(itemId);
          } else {
            importFeedback.textContent = "";
          }
        });
      }
    }

    if (resetPracticeBtn) {
      resetPracticeBtn.addEventListener("click", () => {
        revealedHints = 0;
        checks = {};
        saveState(storageKey("hints"), 0);
        saveState(storageKey("checks"), {});
        renderHints();
        renderRubric();
        if (importFeedback) importFeedback.textContent = "↺ Pistas y rúbrica de esta práctica reiniciadas.";
      });
    }

    if (exportProgressBtn) {
      exportProgressBtn.disabled = !progress;
      exportProgressBtn.addEventListener("click", () => progress?.exportProgress());
    }

    if (importProgressInput) {
      importProgressInput.disabled = !progress;
      importProgressInput.addEventListener("change", async () => {
        const file = importProgressInput.files?.[0];
        if (!file || !progress) return;
        const result = await progress.importProgress(file);
        if (progressSelect) progressSelect.value = progress.getItemState(itemId);
        if (importFeedback) importFeedback.textContent = result.ok
          ? `Progreso importado (${result.count} registros en el archivo).`
          : result.message;
        importProgressInput.value = "";
      });
    }

    function renderMode() {
      badgeEl.textContent = mode === "learn" ? "Aprendizaje" : mode === "challenge" ? "Desafío" : "Demo";
      modeBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.mode === mode);
      });
      document.documentElement.dataset.academyMode = mode;

      const isChallenge = mode === "challenge";
      if (nextHintBtn) nextHintBtn.disabled = isChallenge || revealedHints >= meta.hints.length;
      if (toggleSolBtn) {
        toggleSolBtn.disabled = isChallenge;
        toggleSolBtn.textContent = isChallenge
          ? "🔒 Bloqueado en Modo Desafío"
          : (solutionBox.hasAttribute("hidden") ? "Revelar notas de arquitectura" : "Ocultar notas de arquitectura");
      }
      if (isChallenge && solutionBox) solutionBox.setAttribute("hidden", "");
    }

    function renderHints() {
      const total = meta.hints.length;
      const visible = Math.min(revealedHints, total);
      hintCounter.textContent = `${visible}/${total}`;
      hintList.innerHTML = "";

      for (let i = 0; i < visible; i++) {
        const li = document.createElement("li");
        li.className = "acad-hint-item";
        li.textContent = `Pista ${i + 1}: ${meta.hints[i]}`;
        hintList.appendChild(li);
      }

      if (visible === 0) {
        const li = document.createElement("li");
        li.className = "acad-hint-item";
        li.style.borderLeftColor = "var(--acad-border)";
        li.textContent = "Intenta resolverlo primero; usa una pista solo si te bloqueas.";
        hintList.appendChild(li);
      }

      nextHintBtn.disabled = visible >= total;
      nextHintBtn.textContent = visible >= total
        ? "Todas las pistas mostradas"
        : `Mostrar siguiente pista (${visible + 1}/${total})`;
    }

    function renderRubric() {
      rubricList.innerHTML = "";
      let totalPts = 0;

      meta.rubric.forEach((item) => {
        const isChecked = Boolean(checks[item.id]);
        if (isChecked) totalPts += item.pts;

        const row = document.createElement("label");
        row.className = "acad-check-row";

        const input = document.createElement("input");
        input.type = "checkbox";
        input.checked = isChecked;
        input.addEventListener("change", () => {
          checks[item.id] = input.checked;
          saveState(storageKey("checks"), checks);
          renderRubric();
        });

        const text = document.createElement("span");
        text.textContent = item.label;

        const pts = document.createElement("span");
        pts.className = "acad-pts";
        pts.textContent = `${item.pts} pts`;

        row.append(input, text, pts);
        rubricList.appendChild(row);
      });

      scoreLabel.textContent = `${totalPts} / 100 pts`;
      scoreFill.style.width = `${totalPts}%`;
    }

    function openDrawer() {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
      launcher.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }

    function closeDrawer() {
      backdrop.classList.remove("is-open");
      drawer.classList.remove("is-open");
      launcher.setAttribute("aria-expanded", "false");
      launcher.focus();
    }

    launcher.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.mode;
        saveState(storageKey("mode"), mode);
        renderMode();
      });
    });

    nextHintBtn.addEventListener("click", () => {
      if (revealedHints < meta.hints.length) {
        revealedHints += 1;
        saveState(storageKey("hints"), revealedHints);
        renderHints();
      }
    });

    toggleSolBtn.addEventListener("click", () => {
      const willShow = solutionBox.hasAttribute("hidden");
      if (willShow) {
        solutionBox.removeAttribute("hidden");
        toggleSolBtn.textContent = "Ocultar notas de arquitectura";
      } else {
        solutionBox.setAttribute("hidden", "");
        toggleSolBtn.textContent = "Revelar notas de arquitectura";
      }
    });

    renderMode();
    renderHints();
    renderRubric();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function start() {
    if (window.CursoProgress || !panelSource) {
      init();
      return;
    }
    const script = document.createElement("script");
    script.src = new URL("progress-manager.js", panelSource).href;
    script.addEventListener("load", init, { once: true });
    script.addEventListener("error", init, { once: true });
    document.head.appendChild(script);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
