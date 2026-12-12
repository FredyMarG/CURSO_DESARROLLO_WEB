/**
 * ==========================================================================
 * MOTOR DEL PORTAL PRINCIPAL (RESOURCES COURSE/portal/app.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Orquesta el catálogo completo de cursos, el menú lateral retráctil y
 *   escalable, el buscador en tiempo real, los filtros por categoría/área y
 *   la barra de progreso global del portal principal (index.html).
 *
 * Responsabilidades:
 *   1. Mantener el inventario maestro de módulos (`modules`) y la configuración
 *      centralizada del menú lateral (`PORTAL_NAV_ITEMS`).
 *   2. Renderizar tarjetas del catálogo con iconos tecnológicos locales,
 *      etiquetas de nivel y estado de avance leído de `localStorage`.
 *   3. Sincronizar el menú lateral (`280 px` expandido / `76 px` contraído /
 *      cajón móvil), la barra de filtros superior y el parámetro `?filter=...`.
 *   4. Persistir preferencias del usuario (`curso_web_sidebar_collapsed`,
 *      `curso_web_progress`, `curso_web_last_module`) y ámbito en `sessionStorage`.
 *
 * Dependencias y relación con otros archivos:
 *   - HTML: `index.html` (`#portalSidebar`, `#portalContent`, `#searchInput`,
 *     `#globalProgressBar`, `.filter-btn`, `#mobileMenuBtn`).
 *   - CSS: `RESOURCES COURSE/portal/style.css` y `course-layout.css`.
 *   - Iconos locales: `RESOURCES COURSE/assets/icons/*.svg`.
 * ==========================================================================
 */

// Activamos el modo estricto de JavaScript para evitar errores silenciosos y variables globales accidentales.
"use strict";

// Arreglo maestro que contiene todos los módulos, guías interactivas, ejercicios, proyectos y documentación del curso
const modules = window.ACADEMY_PORTAL_REGISTRY.resources; // Lee los recursos activos sin incrustar contenidos en el motor.

// Marcas vectoriales del portal. Node.js conserva su imagen remota y una alternativa local.
const UI_ICON_PATHS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', // Cuadrícula: "Todos"
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>', // Flecha: "Abrir recurso"
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>', // Flecha arriba: botón "Subir"
  play: '<path d="M7 4.5v15l12-7.5z"/>', // Triángulo de reproducción: "Continuar"
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', // Flecha circular: "Reiniciar"
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>', // Brújula: recursos disponibles
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>', // Círculo con check: "Repasar" (completado)
};

/**
 * Devuelve el HTML de un icono de interfaz listo para insertar dentro de un botón o enlace.
 * @param {string} name - Clave de UI_ICON_PATHS.
 * @param {boolean} [filled=false] - Si es true, aplica relleno sólido al SVG (por ejemplo, "play").
 * @returns {string} Marcado HTML del icono decorativo (aria-hidden="true").
 */
function uiIcon(name, filled = false) {
  const cls = filled ? ' class="is-filled"' : ""; // Clase opcional para relleno sólido
  return `<span class="btn-icon" aria-hidden="true"><svg viewBox="0 0 24 24"${cls}>${UI_ICON_PATHS[name]}</svg></span>`; // Inserta el trazado SVG local sin depender de iconos externos
}

/**
 * Devuelve un icono tecnológico local en tamaño compacto de botón.
 * @param {string} file - Nombre del archivo SVG dentro de RESOURCES COURSE/assets/icons.
 * @returns {string} Marcado HTML de la imagen decorativa.
 */
function techBtnIcon(file) {
  return `<span class="btn-icon" aria-hidden="true"><img src="RESOURCES%20COURSE/assets/icons/${file}" alt=""></span>`; // Imagen decorativa local con alt vacío
}

/**
 * Determina las marcas locales de la tarjeta a partir del registro.
 * @param {object} item - Entrada del arreglo `modules`.
 * @returns {string} HTML del icono o par de iconos correspondiente.
 */
function getCardTechIcon(item) {
  const icons = item.icons || courses.find(course => course.id === item.courseId)?.icons || []; // Hereda las marcas del curso si la tarjeta no declara las suyas.
  return icons.map(file => techBtnIcon(file).replace('class="btn-icon"', 'class="tech-icon tech-icon-sm"')).join(""); // Aplica el tamaño de tarjeta conservando la imagen decorativa.
}

// Tabla de correspondencia entre palabras clave y emoji temático para ejercicios/proyectos
const TOPIC_ICON_RULES = [
  ["cherry", "🍒"], ["bisect", "🍒"], ["container", "📦"], [":has", "📦"],
  ["arrays", "🧩"], ["delegación", "🎯"], ["fetch api", "🌐"],
  ["pricing", "💳"], ["e-commerce", "🛒"], ["carrito", "🛒"], ["quiz", "⏱️"],
  ["helado", "🍦"], ["fiesta", "🎉"], ["asistencia", "📋"], ["calculadora", "🧮"],
  ["celular", "📱"], ["materia", "📚"], ["inscripción", "📚"], ["recuperación", "📚"],
  ["nota", "🎓"], ["promedio", "🎓"], ["tareas", "✅"], ["computador", "💻"],
  ["datos web", "🌐"], ["llave", "🔑"], ["compañeros", "👥"], ["reloj", "⏰"],
  ["idioma", "🌍"], ["drag", "🖱️"], ["texturizador", "🖱️"], ["galería", "🖼️"],
  ["lazy", "🖼️"], ["indexeddb", "🗄️"], ["cookies", "🍪"], ["paint", "🎨"],
  ["finanzas", "💰"], ["películas", "🎬"], ["kanban", "🗂️"], ["accordion", "📂"],
  ["chatbox", "💬"], ["flipper", "🃏"], ["one view", "📄"], ["sidebar", "📑"],
  ["animations", "✨"], ["web page", "🖥️"], ["exhibición", "🧩"], ["proyectos html", "🧩"],
  ["terminal git", "💻"], ["conflicto", "⚔️"], ["stash", "⏪"], ["rescate", "⏪"],
  ["rebase", "🧬"], ["pull request", "🧬"], ["flujo github", "🚀"], ["git flow", "🏗️"],
  [".gitignore", "🛡️"], ["inspector", "🛡️"], ["tarjeta", "🪪"], ["modal", "🪟"],
  ["holy grail", "🏛️"], ["flexbox", "📐"], ["formulario", "📝"],
  ["semántico y accesibilidad", "🧱"], ["box model", "📦"], ["position", "📌"],
  ["variables css", "🎛️"], ["transiciones", "🎬"], ["responsive", "📱"]
];

// Asigna un emoji temático representativo al título de cada ejercicio o proyecto
function getTopicIcon(item) {
  if (item.cat !== "ejercicios" && item.cat !== "proyectos") return ""; // Solo aplica en ejercicios y proyectos
  const t = item.title.toLowerCase(); // Normaliza el título para comparar palabras clave
  const hit = TOPIC_ICON_RULES.find(([kw]) => t.includes(kw)); // Busca coincidencia en la tabla
  return hit ? hit[1] : "⚡"; // Retorna el emoji encontrado o el icono por defecto
}

// Diccionario que asigna un título legible con su icono oficial a cada categoría del portal
const courses = window.ACADEMY_PORTAL_REGISTRY.navigation.filter(item => item.group === "courses"); // Conserva el orden de los cursos activos.

const titles = {
  ejercicios: "🧪 Ejercicios y evaluaciones", // Encabezado general de prácticas.
  proyectos: "Proyectos Integradores", // Encabezado general del portafolio.
};

// Contenedor principal donde se inyectan las secciones y tarjetas del catálogo
const portal = document.getElementById("portalContent");
// Campo de texto para búsqueda en tiempo real
const searchInput = document.getElementById("searchInput");
// Botones de filtro superior por categoría
let filterAnchor = document.querySelector('.filter-btn[data-filter="all"]'); // Inserta los cursos antes de las categorías generales.
courses.forEach(course => {
  const button = document.createElement("button"); // El elemento nativo conserva el soporte de teclado.
  button.type = "button"; // Evita el envío accidental de formularios.
  button.className = "filter-btn"; // Reutiliza el estilo de los filtros existentes.
  button.dataset.filter = course.id; // Enlaza el botón al identificador del registro.
  button.dataset.tech = course.theme || course.id; // El curso activa su paleta sin selectores dedicados.
  button.innerHTML = (course.icons || []).map(techBtnIcon).join(""); // Añade las marcas locales del curso.
  button.append(document.createTextNode(course.title)); // Añade el título como texto.
  filterAnchor.after(button); // Mantiene el orden del registro.
  filterAnchor = button; // El siguiente filtro se coloca detrás del actual.
});
const filterBtns = document.querySelectorAll(".filter-btn");
// El fondo toma los colores de los filtros activos en el registro.
const activeGlowColors = [...new Set(Array.from(filterBtns, button => {
  if (!button.dataset.tech) return ""; // Las categorías generales no representan una tecnología.
  const palette = getComputedStyle(button); // Lee los tokens del curso según la misma cascada del filtro.
  return (palette.getPropertyValue("--tech-portal-glow") || palette.getPropertyValue("--tech-accent")).trim(); // Admite un tono de iluminación propio.
}).filter(Boolean))]; // Mantiene el orden del registro y evita repetir colores.
if (activeGlowColors.length) {
  const glowLayers = activeGlowColors.map((color, index) => {
    const x = 12 + (76 * index / Math.max(1, activeGlowColors.length - 1)); // Reparte los halos horizontalmente.
    const y = index % 2 === 0 ? 12 : 88; // Alterna la altura entre tecnologías.
    const translucent = /^#[\da-f]{6}$/i.test(color) ? color + "4D" : `color-mix(in srgb, ${color} 30%, transparent)`; // Refuerza el halo al 30 % sin cambiar el tono tecnológico.
    return `radial-gradient(ellipse at ${x}% ${y}%, ${translucent} 0%, transparent 65%)`; // Extiende suavemente el difuminado sin introducir bordes visibles.
  });
  document.body.style.setProperty("--portal-technology-glows", glowLayers.join(", ")); // La hoja aplica la imagen de fondo.
}
// Parámetro ?filter= leído de la URL para permitir enlaces directos a un curso
const urlFilter = new URLSearchParams(window.location.search).get("filter");
// Filtro activo inicial: valida contra las categorías admitidas o usa "all" por defecto
let activeFilter = urlFilter && ["all", ...window.ACADEMY_PORTAL_REGISTRY.navigation.map(item => item.id)].includes(urlFilter) ? urlFilter : "all";
let projectSubFilter = "all"; // La sección Proyectos empieza mostrando todos los cursos.
let exerciseSubFilter = "all"; // La sección Ejercicios y evaluaciones empieza mostrando todos los cursos.

// Precalcula texto buscable e índice de laboratorios hijos una sola vez para acelerar filtrados repetidos.
const registry = window.ACADEMY_PORTAL_REGISTRY; // Usa la clasificación compartida de laboratorios.
const labChildTextsByCourse = new Map(); // Agrupa textos buscables de laboratorios hijos por curso.
// Normaliza las tildes y mayúsculas tanto en el índice como en las consultas.
const normalizePortalSearch = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const searchCoursesById = new Map(registry.navigation.map(course => [course.id, course])); // Indexa metadatos curriculares por identificador.
modules.forEach((item) => {
  const course = searchCoursesById.get(item.courseId); // Recupera nombre y área sin recorrer el catálogo.
  item._search = normalizePortalSearch([item.title, item.desc, item.tag, item.href, item.kind, item.courseId, course?.title, course?.area].filter(Boolean).join(" ")); // Indexa campos existentes y contexto curricular.
  if (registry.isLaboratoryChild(item)) {
    const list = labChildTextsByCourse.get(item.courseId) || []; // Lista acumulada del curso.
    list.push(item._search); // Añade el texto buscable del laboratorio hijo.
    labChildTextsByCourse.set(item.courseId, list); // Guarda la referencia indexada.
  }
});

/**
 * Filtra y renderiza dinámicamente las secciones y tarjetas del catálogo en #portalContent.
 * Lee el texto de búsqueda, el filtro activo y el progreso persistido en localStorage.
 */
function render() {
  // Obtenemos el texto buscado sin espacios sobrantes y en minúsculas para comparación insensible a mayúsculas
  const q = normalizePortalSearch(searchInput.value).trim(); // Normaliza la consulta con las mismas reglas del índice.
  const searchTerms = q.split(/\s+/).filter(Boolean); // Permite buscar varias palabras en cualquier orden.
  const matchesTerms = text => searchTerms.every(term => text.includes(term)); // Exige coincidencia de todos los términos.
  // Limpiamos el contenido previo del portal antes de volver a dibujar
  portal.innerHTML = ""; // Vacía el contenedor antes de insertar el nuevo fragmento

  // Mapa de avance por ruta leído una sola vez desde localStorage antes de recorrer categorías
  let progressMap = {};
  try {
    const stored = JSON.parse(localStorage.getItem("curso_web_progress") || "{}");
    if (stored && typeof stored === "object" && !Array.isArray(stored)) progressMap = stored;
  } catch (_) {}
  renderGlobalProgress(progressMap);
  const overview = document.getElementById('academyCourseOverview'); // Localiza la nueva zona de acceso directo.
  if (overview && !overview.childElementCount) { // Monta una sola vez sin alterar filtros ni progreso.
    const overviewAreas = new Map(); // Reutiliza cada área curricular sin duplicar encabezados.
    for (const course of courses) { // Reutiliza el registro de tecnologías en su orden oficial.
      const entry = modules.find(item => item.courseId === course.id && item.tag === 'Índice'); // Localiza la portada real registrada.
      if (!entry) continue; // Evita enlaces inventados.
      const link = document.createElement('a'); // Mantiene navegación nativa.
      link.className = 'academy-overview-card'; // Usa la plantilla visual compartida.
      link.dataset.tech = course.theme || course.id; // Activa el acento de destino.
      link.href = encodeURI(entry.href); // Conserva la ruta original de la portada.
      const name = document.createElement('strong'); // Identifica el curso.
      name.textContent = course.title; // Conserva la denominación oficial.
      for (const icon of course.icons || []) { // Reutiliza las marcas existentes.
        const mark = document.createElement('img'); // Crea un recurso local decorativo.
        mark.src = 'RESOURCES%20COURSE/assets/icons/' + icon; // Resuelve la marca desde el portal.
        mark.alt = ''; // El nombre visible aporta la etiqueta accesible.
        mark.width = mark.height = 32; // Mantiene una geometría uniforme.
        link.appendChild(mark); // Sitúa la marca antes del título.
      }
      const description = document.createElement('span'); // Aporta el contexto de la portada.
      description.textContent = entry.desc; // Reutiliza la descripción registrada sin modificarla.
      link.append(name, description); // Agrupa la información ya existente.
      const area = course.area || window.ACADEMY_PORTAL_REGISTRY.navigation.find(item => item.id === course.id)?.area || "Herramientas y fundamentos"; // Obtiene la clasificación central.
      if (!overviewAreas.has(area)) {
        const group = document.createElement("section"); // Agrupa semánticamente los cursos del área.
        group.className = "academy-overview-area"; // Identifica el grupo para la plantilla compartida.
        const heading = document.createElement("h3"); // Mantiene la jerarquía bajo el título del catálogo.
        heading.textContent = area; // Usa la denominación curricular existente.
        const grid = document.createElement("div"); // Contiene las tarjetas de esta área.
        grid.className = "academy-overview-area-grid"; // Permite distribuir las tarjetas de forma adaptable.
        group.append(heading, grid); // Sitúa el encabezado antes de los destinos.
        overview.appendChild(group); // Conserva el orden de primera aparición.
        overviewAreas.set(area, grid); // Registra el contenedor para los siguientes cursos.
      }
      overviewAreas.get(area).appendChild(link); // Conserva el acceso directo dentro de su área.
    }
  }
  // Fragmento principal para insertar todas las secciones en una sola operación DOM
  const portalFrag = document.createDocumentFragment(); // Crea DocumentFragment para minimizar reflows
  const selectedCourse = courses.find(course => course.id === activeFilter); // Identifica el ámbito del filtro.
  const projectScope = selectedCourse?.id || (activeFilter === "proyectos" ? projectSubFilter : "all"); // Comparte el ámbito con la navegación de proyectos.
  try { sessionStorage.setItem("cursoProjectScope", projectScope); } catch (_) {} // El filtro sigue operativo si se bloquea el almacenamiento.
  const order = window.ACADEMY_PORTAL_REGISTRY.navigation.map(item => item.id); // Recorre las secciones en el orden del registro.
  // Guarda el último grupo insertado para evitar repetir encabezados contiguos.
  let previousArea = null;
  order.forEach((cat) => {
    const sectionCourse = courses.find(course => course.id === cat); // Obtiene el encabezado configurable del curso.
    const isPractice = cat === "ejercicios" || cat === "proyectos"; // Las secciones de práctica pueden agrupar varios cursos.
    if (activeFilter !== "all" && activeFilter !== cat && !(selectedCourse && isPractice)) return;
    const matchesSearch = item => matchesTerms(item._search); // Compara directamente contra la cadena precalculada.
    const items = modules.filter(
      (m) =>
        !registry.isLaboratoryChild(m) && // Las prácticas individuales solo aparecen dentro de su centro.
        (m.cat === cat || (sectionCourse && m.courseId === sectionCourse.id && m.kind === "exhibition")) && // Muestra el acceso al exhibidor también al final de su tecnología.
        (!selectedCourse || m.courseId === selectedCourse.id) &&
        (cat !== "proyectos" || projectSubFilter === "all" || m.courseId === projectSubFilter) &&
        (cat !== "ejercicios" || exerciseSubFilter === "all" || m.courseId === exerciseSubFilter) &&
        (matchesSearch(m) || (registry.isLaboratoryCenter(m) && (labChildTextsByCourse.get(m.courseId) || []).some(txt => matchesTerms(txt)))), // Usa el índice por curso en lugar de recorrer todo el arreglo.
    );
    // Si ningún módulo coincide en esta categoría, no creamos sección vacía
    if (items.length === 0) return;

    // Deja los exhibidores primero y usa el orden de estudio explícito cuando una ficha mantiene su número histórico.
    if (cat === "ejercicios" || cat === "proyectos") {
      items.sort((a, b) => {
        if (cat === 'proyectos') { // Agrupa primero por tecnología para conservar un orden transitivo.
          const courseOrder = courses.findIndex(course => course.id === a.courseId) - courses.findIndex(course => course.id === b.courseId);
          return courseOrder || window.ACADEMY_PORTAL_REGISTRY.curricularCompare(a,b); // Orden pedagógico compartido dentro de cada curso.
        }
        return window.ACADEMY_PORTAL_REGISTRY.activityCompare(a,b); // Coincide con el itinerario y sus evaluaciones.
      });
    }

    // Contenedor semántico para agrupar el encabezado y la cuadrícula de esta categoría
    const sec = document.createElement("section");
    // Asignamos la clase CSS de sección de curso
    sec.className = "course-section";
    const catDone = items.filter((it) => progressMap[it.progressKey || it.href]?.completed).length; // Cuenta módulos completados en la categoría
    const catDoneTag = catDone > 0 ? ` <span class="tag">${catDone}/${items.length} ✓</span>` : ""; // Insignia de progreso cuando hay avances
    const sectionTitle = sectionCourse
      ? (selectedCourse ? "Documentación y módulos de " + sectionCourse.title : (sectionCourse.icons || []).map(techBtnIcon).join("") + " " + sectionCourse.heading)
      : selectedCourse ? (cat === "proyectos" ? "Proyectos" : titles[cat]) + " de " + selectedCourse.title : titles[cat]; // Muestra el ámbito de las actividades.
    sec.innerHTML = `<h3 class="course-title">${sectionTitle} <span class="tag">${items.length}</span>${catDoneTag}</h3>`; // Título de sección con conteo total y completados

    // Barra de subfiltros compartida para Ejercicios y Proyectos (Todos, Git y GitHub, HTML5, CSS3, JavaScript, Node.js)
    if ((cat === "proyectos" || cat === "ejercicios") && !selectedCourse) {
      const activeSubFilter = cat === "proyectos" ? projectSubFilter : exerciseSubFilter; // Lee el subfiltro de la sección actual.
      const subBar = document.createElement("div"); // Agrupa píldoras de subfiltro por tecnología
      subBar.className = "filters proj-subfilters" + (cat === "ejercicios" ? " exercise-subfilters" : "");
      subBar.style.marginBottom = "16px";
      const subOpts = [{ id: "all", title: "Todos" }, ...courses]; // Ofrece los cursos del registro como subfiltros.
      subOpts.forEach((opt) => {
        const btn = document.createElement("button"); // Botón de subfiltro dentro de Ejercicios o Proyectos
        btn.type = "button";
        btn.className = "filter-btn" + (activeSubFilter === opt.id ? " active" : "");
        btn.dataset.accent = opt.id; // Conserva el identificador del subfiltro.
        if (opt.group === "courses") btn.dataset.tech = opt.theme || opt.id; // Hereda la paleta registrada para el curso.
        btn.innerHTML = (opt.icons || []).map(techBtnIcon).join(""); // Usa las marcas locales declaradas para el curso.
        const label = document.createElement("span"); // Texto visible del botón
        label.textContent = opt.title; // Presenta el título como texto plano.
        btn.appendChild(label); // Coloca el texto después del icono
        btn.addEventListener("click", () => { // Actualiza el subfiltro correspondiente y vuelve a filtrar
          if (cat === "proyectos") projectSubFilter = opt.id;
          else exerciseSubFilter = opt.id;
          render();
        });
        subBar.appendChild(btn);
      });
      sec.appendChild(subBar);
    }

    // Barra de subfiltros para las secciones de JavaScript (Todos, Junior, Mid, Master)

    // Tabla de correspondencia entre etiqueta tecnológica y clase CSS de color
    const TAG_CLASS_RULES = [
      ["Git", "tag-git"],
      ["HTML", "tag-html"],
      ["CSS", "tag-css"],
      ["JS", "tag-js"],
      ["Junior", "tag-js"],
      ["Mid", "tag-js"],
      ["Master", "tag-js"],
      ["Node", "tag-node"],
      ["MD", "tag-doc"],
    ];

    // Devuelve la clase visual de la píldora según la tecnología del recurso
    const getTagClass = (tag) => {
      const match = TAG_CLASS_RULES.find(([key]) => tag.includes(key)); // Busca coincidencia en tabla
      return match ? match[1] : (tag === "Proyecto" ? "tag-doc" : ""); // Clase encontrada o respaldo
    };

    // Helper reutilizable para construir una rejilla de tarjetas a partir de un arreglo de ítems
    const buildGrid = (list) => {
      const grid = document.createElement("div"); // Contenedor en cuadrícula
      grid.className = "grid"; // Clase responsiva del portal
      const gridFrag = document.createDocumentFragment(); // Fragmento para minimizar reflujos del DOM

      list.forEach((item) => {
        const a = document.createElement("a"); // Tarjeta navegable completa
        a.className = "card" + (progressMap[item.progressKey || item.href]?.completed ? " card-done" : ""); // Marca completado si aplica
        a.href = encodeURI(item.href); // Codifica espacios y acentos en la URL
        const tagClass = getTagClass(item.tag); // Clase cromática de la píldora
        // Las categorías pedagógicas y los accesos principales de Git (Índice, módulos, Guías MD y Laboratorios) comparten la misma cápsula tipográfica uniforme.
        const isCourseLevel = ["Fundamentos", "Intermedio", "Avanzado"].includes(item.tag);
        const levelAttr = isCourseLevel
          ? ` data-level="${item.tag.toLowerCase()}"`
          : (sectionCourse && item.tag === "Índice" ? ` data-level="fundamentos"` : "");
        const levelClass = (isCourseLevel || sectionCourse)
          ? ` class="course-level"${levelAttr}`
          : ` class="tag ${tagClass}"`;
        const doneMark = progressMap[item.progressKey || item.href]?.completed ? ' <span title="Completado">✅</span>' : ''; // Indicador de completado
        const techIcon = getCardTechIcon(item); // Inserta las marcas compactas de la ficha.
        const isDone = Boolean(progressMap[item.progressKey || item.href]?.completed); // Indica si el recurso ya se completó
        const cta = isDone ? `${uiIcon("check")} Repasar` : `Abrir recurso ${uiIcon("arrowRight")}`; // Llamada a la acción del pie de tarjeta
        a.innerHTML = `
                <div class="card-top">
                    <span class="card-title">${techIcon} ${item.title}${doneMark}</span>
                    <span${levelClass}>${sectionCourse && item.tag === "Índice" ? "Guía del curso" : item.tag}</span>
                </div>
                <p class="card-desc">${item.desc}</p>
                <span class="card-cta" aria-hidden="true">${cta}</span>
            `;
        gridFrag.appendChild(a); // Agrega tarjeta al fragmento
      });

      grid.appendChild(gridFrag); // Monta todas las tarjetas juntas
      return grid; // Retorna rejilla lista
    };

    if (isPractice) {
      courses.forEach(course => {
        const group = items.filter(item => item.courseId === course.id); // Selecciona actividades mediante el identificador declarado.
        if (!group.length) return; // Evita divisores sin tarjetas.
        const divider = document.createElement("div"); // Crea la separación visual entre cursos.
        divider.className = "projects-divider"; // Reutiliza el divisor aprobado.
        const label = document.createElement("span"); // Contiene el texto y el total del grupo.
        label.textContent = "🔀 " + (cat === "proyectos" ? "Proyectos " : "Ejercicios ") + course.title + " (" + group.length + ")";
        divider.appendChild(label); // Vincula el rótulo con el divisor.
        sec.append(divider, buildGrid(group)); // Añade el divisor y su cuadrícula.
      });
    } else {
      // Orden único del portal: guía, teoría por nivel, documentación y prácticas de cierre.
      const courseStage = item => { // Clasifica por función, no por posición histórica en el registro.
        if (item.tag === "Índice") return 0; // La guía abre siempre el recorrido.
        if (item.kind === "module") return 1; // Presenta la teoría de menos a más.
        if (item.kind === "exhibition") return 5; // La exhibición cierra el recorrido.
        if (registry.isLaboratoryCenter(item)) return 3; // Un único acceso al centro de prácticas.
        return 2; // Documentación y otros recursos complementarios.
      };
      const compare = window.ACADEMY_PORTAL_REGISTRY.curricularCompare; // Reutiliza el orden curricular.
      const learning = [...items].sort((a, b) => courseStage(a) - courseStage(b) || compare(a, b)); // Mantiene los módulos y el acceso al centro en secuencia.
      sec.appendChild(buildGrid(learning)); // Monta una única cuadrícula compartida.
    }
    // Añadimos la sección al fragmento principal
    // Solo se llega aquí cuando la categoría contiene resultados visibles.
    const area = sectionCourse?.area || "Práctica y portafolio";
    // Cada área recibe un encabezado al aparecer su primera categoría.
    if (area !== previousArea) {
      // Crea un título semántico de segundo nivel, subordinado al h1 del portal.
      const areaHeading = document.createElement("h2");
      // Aplica la presentación común sin modificar los estilos de las tarjetas.
      areaHeading.className = "portal-area-title";
      // Identifica el área para seleccionar su acento visual desde CSS.
      areaHeading.dataset.area = area;
      // Inserta el título como texto, no como código HTML.
      areaHeading.textContent = area;
      // Coloca el encabezado antes de las categorías que agrupa.
      portalFrag.appendChild(areaHeading);
      // Evita repetir el mismo título en las categorías siguientes.
      previousArea = area;
    }
    // Conserva el orden original de las tarjetas y sus claves de progreso.
    portalFrag.appendChild(sec);
  });
  // Si ningún módulo coincide con la búsqueda o filtro, mostramos un estado vacío amigable
  if (portalFrag.children.length === 0) {
    const empty = document.createElement("div"); // Tarjeta de estado vacío
    empty.className = "portal-empty";
    empty.innerHTML = `<p>No se encontraron recursos para tu búsqueda actual.</p><button type="button" class="filter-btn active" data-accent="all" id="btnResetPortalFilters">${uiIcon("reset")}<span>Ver todos los recursos</span></button>`;
    portalFrag.appendChild(empty);
  }
  // Insertamos todas las secciones en el portal en una sola operación DOM
  portal.appendChild(portalFrag); // Inserta fragmento completo en el DOM
  document.getElementById("btnResetPortalFilters")?.addEventListener("click", () => {
    searchInput.value = "";
    activeFilter = "all";
    projectSubFilter = "all";
    exerciseSubFilter = "all";
    filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    render();
  });
}


// Renderiza la barra superior de progreso global y el botón de continuar/reiniciar
function renderGlobalProgress(progressMap) {
  const bar = document.getElementById("globalProgressBar"); // Barra de progreso global
  if (!bar) return; // Sale si no existe la barra en el DOM
  const total = modules.length; // Total de recursos registrados
  const completed = modules.filter((m) => progressMap[m.progressKey || m.href]?.completed).length; // Conteo de recursos completados
  const pct = total ? Math.round((completed / total) * 100) : 0; // Porcentaje redondeado
  let lastMod = null; // Último recurso abierto en sesiones previas
  try {
    const saved = JSON.parse(localStorage.getItem("curso_web_last_module") || "null");
    lastMod = modules.find(module => module.href === saved?.href);
  } catch (_) {}
  const continueHtml = lastMod
    ? `<a class="continue-btn">${uiIcon("play", true)}<span class="continue-label"></span></a>`
    : `<span class="continue-btn is-static">${uiIcon("compass")}<span>${total} recursos disponibles</span></span>`;
  const resetHtml = (completed > 0 || lastMod)
    ? `<button type="button" class="reset-progress-btn" id="resetProgressBtn" title="Reiniciar progreso guardado">${uiIcon("reset")}<span>Reiniciar</span></button>`
    : "";
  bar.innerHTML = `
    <div class="global-progress-info">
      <div class="global-progress-label">Progreso global del curso: ${completed} / ${total} módulos (${pct}%)</div>
      <div class="global-progress-track"><div class="global-progress-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="progress-actions">${continueHtml}${resetHtml}</div>
  `;
  if (lastMod) {
    const link = bar.querySelector("a.continue-btn");
    link.href = encodeURI(lastMod.href);
    link.querySelector(".continue-label").textContent = `Continuar: ${lastMod.title}`; // Texto seguro: el título se inserta como texto plano
  }
  document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
    if (!confirm("¿Reiniciar tu progreso guardado en este navegador?")) return;
    try {
      localStorage.removeItem("curso_web_progress");
      localStorage.removeItem("curso_web_last_module");
    } catch (_) {}
    render();
  });
}

// Atajos de teclado globales: "/" o Ctrl+K enfocan el buscador; Escape limpia el filtro
document.addEventListener("keydown", (e) => {
  if ((e.key === "/" || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  } else if (e.key === "Escape" && document.activeElement === searchInput && searchInput.value) {
    searchInput.value = "";
    render();
  }
});

// Guarda el último módulo visitado para ofrecer acceso rápido desde "Continuar"
portal.addEventListener("click", (e) => {
  const card = e.target.closest("a.card");
  if (!card) return;
  const titleEl = card.querySelector(".card-title");
  const href = card.getAttribute("href");
  if (href) {
    try {
      localStorage.setItem("curso_web_last_module", JSON.stringify({
        title: (titleEl?.textContent || "Último módulo").trim().slice(0, 48),
        href: decodeURI(href)
      }));
    } catch (_) {}
  }
});

// Configuración centralizada y escalable de la ruta lateral y accesos generales del portal.
// Para incorporar futuros cursos (TypeScript, React, Next.js, Docker, etc.) basta añadir un objeto aquí.
const PORTAL_NAV_ITEMS = window.ACADEMY_PORTAL_REGISTRY.navigation; // Lee la navegación del registro compartido.

// Referencias a los controles del menú lateral retráctil y su cajón móvil
const portalSidebar = document.getElementById("portalSidebar"); // Contenedor lateral izquierdo
const sidebarToggleBtn = document.getElementById("sidebarToggleBtn"); // Botón para expandir o contraer
const mobileMenuBtn = document.getElementById("mobileMenuBtn"); // Botón móvil para abrir el cajón
const sidebarBackdrop = document.getElementById("sidebarBackdrop"); // Fondo oscuro del cajón móvil
const sidebarCoursesList = document.getElementById("sidebarCoursesList"); // Lista de cursos progresivos
const sidebarGeneralList = document.getElementById("sidebarGeneralList"); // Lista de accesos generales
const SIDEBAR_STORAGE_KEY = "curso_web_sidebar_collapsed"; // Clave persistente de preferencia en localStorage

// Crea un único tooltip flotante accesible para mostrar nombres completos cuando el menú está contraído
const sidebarTooltip = document.createElement("div"); // Elemento flotante reutilizable
sidebarTooltip.className = "sidebar-tooltip"; // Clase de estilo oscuro coherente con el portal
sidebarTooltip.setAttribute("role", "tooltip"); // Rol semántico para tecnologías de asistencia
sidebarTooltip.setAttribute("aria-hidden", "true"); // Oculto por defecto hasta que reciba hover o foco
document.body.appendChild(sidebarTooltip); // Se monta en body para no recortarse con el scroll interno

// Usa la misma consulta de medios que la plantilla para evitar divergencias al cambiar el viewport.
const mobileDrawerMedia = window.matchMedia("(max-width: 768px)"); // Comparte el punto de quiebre del CSS.
function isMobileDrawerViewport() {
  return mobileDrawerMedia.matches; // Lee el estado real de la consulta de medios.
}

// Oculta el tooltip flotante del menú lateral
function hideSidebarTooltip() {
  sidebarTooltip.classList.remove("is-visible"); // Retira la visibilidad visual
  sidebarTooltip.setAttribute("aria-hidden", "true"); // Marca como oculto
}

// Posiciona y muestra el tooltip a la derecha de una mini tarjeta cuando el menú está contraído
function showSidebarTooltip(cardBtn) {
  if (isMobileDrawerViewport()) return; // En móvil el cajón abierto ya muestra las tarjetas completas
  if (document.documentElement.dataset.sidebarCollapsed !== "true") return; // Solo aplica en modo contraído
  const stepText = cardBtn.dataset.step || ""; // Etiqueta del paso (Paso 0, Práctica, etc.)
  const titleText = cardBtn.dataset.title || ""; // Nombre completo del curso o sección
  const descText = cardBtn.dataset.desc || ""; // Descripción breve del objetivo
  sidebarTooltip.textContent = ""; // Limpia contenido anterior de forma segura
  const strong = document.createElement("strong"); // Título del tooltip
  strong.textContent = stepText ? `${stepText} — ${titleText}` : titleText; // Combina paso y nombre
  const detail = document.createElement("span"); // Subtítulo descriptivo
  detail.textContent = descText; // Muestra el resumen del curso
  sidebarTooltip.append(strong, detail); // Inserta ambos nodos
  const rect = cardBtn.getBoundingClientRect(); // Obtiene coordenadas reales respecto al viewport
  sidebarTooltip.style.left = `${Math.round(rect.right + 12)}px`; // Coloca el tooltip 12 px a la derecha
  sidebarTooltip.style.top = `${Math.round(rect.top + rect.height / 2)}px`; // Centra verticalmente con la caja
  sidebarTooltip.style.transform = "translateY(-50%)"; // Ajusta el centro exacto
  sidebarTooltip.classList.add("is-visible"); // Activa la opacidad visible
  sidebarTooltip.setAttribute("aria-hidden", "false"); // Expone el tooltip visible
}

// Sincroniza el estado visual y accesible del botón de alternancia (expandido vs contraído)
function syncSidebarToggleUI() {
  if (!sidebarToggleBtn) return; // Evita errores si no existe el control
  const mobile = isMobileDrawerViewport(); // Evalúa la misma condición que los estilos.
  const open = mobile && Boolean(portalSidebar?.classList.contains("is-mobile-open")); // No conserva estado de cajón en escritorio.
  if (portalSidebar) portalSidebar.inert = mobile && !open; // Excluye los controles del cajón cerrado de la navegación por teclado.
  if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", String(open)); // Restablece el disparador también al volver a escritorio.
  if (mobile) {
    sidebarToggleBtn.setAttribute("aria-expanded", String(open)); // Refleja estado del cajón
    sidebarToggleBtn.setAttribute("aria-label", "Cerrar menú de cursos"); // Acción clara en móvil
    sidebarToggleBtn.title = "Cerrar menú de cursos"; // Ayuda contextual al pasar el cursor
    return;
  }
  const collapsed = document.documentElement.dataset.sidebarCollapsed === "true"; // Lee estado actual
  const label = collapsed ? "Expandir menú lateral" : "Contraer menú lateral"; // Etiqueta según estado
  sidebarToggleBtn.setAttribute("aria-expanded", String(!collapsed)); // Indica estado accesible real
  sidebarToggleBtn.setAttribute("aria-label", label); // Nombre accesible actualizado
  sidebarToggleBtn.title = label; // Texto informativo al pasar el puntero
}

// Abre o cierra el cajón lateral en dispositivos móviles y gestiona el foco
function setMobileDrawerOpen(open) {
  if (!portalSidebar || !sidebarBackdrop || !mobileMenuBtn) return; // Comprueba nodos requeridos
  portalSidebar.classList.toggle("is-mobile-open", open); // Desliza el cajón hacia adentro o afuera
  sidebarBackdrop.hidden = !open; // Muestra u oculta el fondo oscuro discreto
  mobileMenuBtn.setAttribute("aria-expanded", String(open)); // Actualiza estado accesible del disparador
  syncSidebarToggleUI(); // Sincroniza botón interior
  if (open) {
    hideSidebarTooltip(); // Garantiza que no quede tooltip flotante abierto
    const activeCard = portalSidebar.querySelector(".path-step.is-active") || portalSidebar.querySelector(".path-step"); // Primer destino enfocable
    activeCard?.focus(); // Traslada el foco al menú recién abierto
  } else {
    mobileMenuBtn.focus(); // Devuelve el foco al botón de apertura al cerrar
  }
}

// Construye una tarjeta lateral conservando la estética original (.path-step) y soporte contraído
function createSidebarCard(item) {
  const btn = document.createElement("button"); // Control nativo accesible por teclado
  btn.type = "button"; // Evita envíos accidentales
  btn.className = "path-step" + (item.miniBadge ? " has-mini-badge" : ""); // Mantiene clase y diseño original
  btn.dataset.jump = item.id; // Identifica el filtro que activa la tarjeta.
  if (item.group === "courses") btn.dataset.tech = item.theme || item.id; // Comparte el acento tecnológico con el filtro superior.
  btn.dataset.step = item.step; // Almacena paso para el tooltip contraído
  btn.dataset.title = item.title; // Almacena título para el tooltip contraído
  btn.dataset.desc = item.desc; // Almacena descripción para el tooltip contraído
  btn.setAttribute("aria-label", `${item.step}: ${item.title}. ${item.desc}`); // Nombre accesible completo incluso contraído
  btn.setAttribute("aria-pressed", "false"); // Estado de selección sincronizado con el filtro activo

  const stepBadge = document.createElement("span"); // Píldora superior de paso
  stepBadge.className = "step-num"; // Estilo técnico existente
  stepBadge.textContent = item.step; // Texto del paso (Paso 0..5, Práctica, Portafolio)

  const heading = document.createElement("strong"); // Contenedor de iconos y título
  const iconsWrap = document.createElement("span"); // Agrupa iconos SVG locales
  iconsWrap.className = "sidebar-card-icons" + (item.icons && item.icons.length > 1 ? " has-pair" : ""); // Marca pares de iconos
  iconsWrap.setAttribute("aria-hidden", "true"); // Decorativo: aria-label ya describe la tarjeta

  if (item.icons) {
    item.icons.forEach((file) => {
      const iconSpan = document.createElement("span"); // Envoltorio de icono tecnológico
      iconSpan.className = "tech-icon tech-icon-sm"; // Tamaño compacto original
      const img = document.createElement("img"); // Imagen SVG local sin conexión
      img.src = `RESOURCES%20COURSE/assets/icons/${file}`; // Ruta local autorizada
      img.alt = ""; // Decorativo
      iconSpan.appendChild(img); // Inserta imagen
      iconsWrap.appendChild(iconSpan); // Agrega al grupo de iconos
    });
  } else if (item.uiSvg) {
    const svgWrap = document.createElement("span"); // Envoltorio de icono lineal de interfaz
    svgWrap.className = "btn-icon"; // Reutiliza tamaño y trazos del sistema
    svgWrap.innerHTML = item.uiSvg; // SVG estático interno del portal
    iconsWrap.appendChild(svgWrap); // Inserta icono
  }

  heading.appendChild(iconsWrap); // Coloca los iconos al inicio

  if (item.miniBadge) {
    const mini = document.createElement("span"); // Indicador JR / MID / MASTER para estado contraído
    mini.className = "sidebar-mini-badge"; // Visible solo cuando el menú está contraído
    mini.setAttribute("aria-hidden", "true"); // El título completo ya figura en aria-label
    mini.textContent = item.miniBadge; // Etiqueta corta del nivel JS
    heading.appendChild(mini); // Ubica debajo del icono en modo contraído
  }

  const titleSpan = document.createElement("span"); // Texto del nombre del curso
  titleSpan.className = "sidebar-card-title-text"; // Se oculta en modo contraído
  titleSpan.textContent = item.title; // Nombre legible del curso
  heading.appendChild(titleSpan); // Agrega al encabezado

  const descEl = document.createElement("small"); // Descripción corta inferior
  descEl.textContent = item.desc; // Texto descriptivo

  btn.append(stepBadge, heading, descEl); // Ensambla la tarjeta completa
  btn.addEventListener("mouseenter", () => showSidebarTooltip(btn)); // Tooltip al pasar el puntero en modo contraído
  btn.addEventListener("mouseleave", hideSidebarTooltip); // Oculta tooltip al salir
  btn.addEventListener("focus", () => showSidebarTooltip(btn)); // Tooltip accesible al navegar con Tab
  btn.addEventListener("blur", hideSidebarTooltip); // Oculta tooltip al perder el foco
  btn.addEventListener("click", () => {
    applyPortalFilter(item.id, { scrollToPortal: true }); // Reutiliza exactamente la lógica de filtrado existente
    if (isMobileDrawerViewport()) setMobileDrawerOpen(false); // Cierra el cajón tras seleccionar en móvil
  });
  return btn; // Devuelve la tarjeta lista para montar
}

// Renderiza las tarjetas laterales en sus dos zonas (Ruta de aprendizaje y Accesos generales)
function renderSidebarNavigation() {
  if (!sidebarCoursesList || !sidebarGeneralList) return; // Verifica contenedores
  sidebarCoursesList.textContent = ""; // Limpia antes de poblar
  sidebarGeneralList.textContent = ""; // Limpia antes de poblar
  const areas = new Map(); // Agrupa por área incluso cuando el registro no contiene cursos consecutivos.
  PORTAL_NAV_ITEMS.forEach((item) => {
    const card = createSidebarCard(item); // Conserva los controles y filtros existentes.
    if (item.group === "general") {
      sidebarGeneralList.appendChild(card); // Mantiene los accesos transversales separados.
      return;
    }
    const area = item.area || "Herramientas y fundamentos"; // Lee la clasificación curricular central.
    if (!areas.has(area)) {
      const group = document.createElement("details"); // Proporciona expansión nativa con teclado.
      group.className = "academy-sidebar-area"; // Identifica el grupo para la plantilla global.
      group.open = true; // Conserva inicialmente visibles todos los cursos existentes.
      const heading = document.createElement("summary"); // Control nativo de apertura del grupo.
      heading.className = "sidebar-group-title"; // Reutiliza la identidad visual existente.
      heading.textContent = area; // Inserta la etiqueta como texto seguro.
      group.appendChild(heading); // Sitúa el control antes de los cursos.
      sidebarCoursesList.appendChild(group); // Respeta el orden de primera aparición del área.
      areas.set(area, group); // Permite reutilizar el grupo para futuros cursos.
    }
    areas.get(area).appendChild(card); // Añade cada curso al grupo correspondiente.
  });
}

// Mantiene sincronizados los botones superiores de filtro y las tarjetas del menú lateral
function syncPortalNavigationState() {
  filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === activeFilter)); // Barra superior de filtros
  document.querySelectorAll(".portal-sidebar .path-step").forEach((stepBtn) => {
    const isActive = stepBtn.dataset.jump === activeFilter; // Coincide con el filtro activo
    stepBtn.classList.toggle("is-active", isActive); // Resalta tarjeta lateral activa
    if (isActive) { // Mantiene visible el curso seleccionado desde cualquier filtro.
      const area = stepBtn.closest("details.academy-sidebar-area"); // Localiza su grupo curricular.
      if (area) area.open = true; // Expande el grupo que contiene el destino activo.
    }
    stepBtn.setAttribute("aria-pressed", String(isActive)); // Comunica estado activo a lectores de pantalla
  });
}

// Aplica un filtro de categoría mediante la lógica existente del portal y sincroniza la navegación
function applyPortalFilter(targetCat, { scrollToPortal = false } = {}) {
  activeFilter = targetCat; // Actualiza categoría activa
  syncPortalNavigationState(); // Sincroniza barra de filtros y menú lateral
  render(); // Ejecuta el renderizado existente del catálogo
  if (scrollToPortal) portal.scrollIntoView({ behavior: "smooth", block: "start" }); // Desplaza suavemente al catálogo
}

// Alterna el estado expandido/contraído en escritorio y tablet o cierra el cajón en móvil
sidebarToggleBtn?.addEventListener("click", () => {
  if (isMobileDrawerViewport()) { // Distingue el cajón móvil del menú fijo de escritorio.
    setMobileDrawerOpen(false); // En móvil el botón interior cierra el cajón
    return; // Evita modificar la preferencia de escritorio al cerrar el cajón móvil.
  }
  const nextCollapsed = document.documentElement.dataset.sidebarCollapsed !== "true"; // Invierte estado actual
  if (nextCollapsed) document.documentElement.dataset.sidebarCollapsed = "true"; // Aplica clase de estado contraído
  else delete document.documentElement.dataset.sidebarCollapsed; // Restaura estado expandido
  try { // Protege la navegación si el navegador restringe el almacenamiento local.
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(nextCollapsed)); // Persiste preferencia para próximas recargas
  } catch (_) {} // Continúa sin persistencia si el almacenamiento no está disponible.
  hideSidebarTooltip(); // Limpia cualquier tooltip previo
  syncSidebarToggleUI(); // Actualiza icono, aria-expanded y etiqueta accesible
});

// Abre el cajón lateral en móvil desde el botón superior
mobileMenuBtn?.addEventListener("click", () => {
  const isOpen = portalSidebar?.classList.contains("is-mobile-open"); // Comprueba estado actual
  setMobileDrawerOpen(!isOpen); // Alterna apertura del cajón móvil
});

// Cierra el cajón móvil al hacer clic fuera del menú (sobre el fondo discreto)
sidebarBackdrop?.addEventListener("click", () => setMobileDrawerOpen(false));

// Cierra el cajón móvil o el tooltip flotante con la tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return; // Solo responde a Escape
  hideSidebarTooltip(); // Oculta tooltip si estaba visible
  if (portalSidebar?.classList.contains("is-mobile-open")) { // Comprueba si el cajón está abierto antes de cerrarlo.
    setMobileDrawerOpen(false); // Cierra el cajón y devuelve foco al botón móvil
  }
});

// Ajusta el estado en tablet/escritorio al redimensionar la ventana sin pisar preferencia manual
function syncSidebarViewport() { // Comparte el ajuste de tamaño y el cambio de consulta de medios.
  hideSidebarTooltip(); // Evita tooltips desalineados al cambiar tamaño
  if (!isMobileDrawerViewport() && portalSidebar?.classList.contains("is-mobile-open")) { // Detecta el cambio de móvil a una vista con menú fijo.
    portalSidebar.classList.remove("is-mobile-open"); // Limpia estado de cajón al pasar a tablet/escritorio
    if (sidebarBackdrop) sidebarBackdrop.hidden = true; // Oculta fondo móvil
  }
  try { // Protege la navegación si el navegador restringe el almacenamiento local.
    const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY); // Consulta preferencia guardada
    if (saved === null) { // Aplica el valor responsive únicamente si no existe preferencia guardada.
      const isTablet = window.innerWidth <= 1024 && window.innerWidth > 768; // Tablet contraída por defecto
      if (isTablet) document.documentElement.dataset.sidebarCollapsed = "true"; // Activa el menú compacto para liberar espacio en tablet.
      else delete document.documentElement.dataset.sidebarCollapsed; // Recupera el menú expandido fuera del rango de tablet.
    }
  } catch (_) {} // Continúa sin persistencia si el almacenamiento no está disponible.
  syncSidebarToggleUI(); // Actualiza atributos accesibles y disponibilidad de los controles.
}
window.addEventListener("resize", syncSidebarViewport); // Mantiene el ajuste responsive entre tamaños.
mobileDrawerMedia.addEventListener("change", syncSidebarViewport); // Sincroniza el cajón al cruzar exactamente el breakpoint CSS.

// Registramos el evento clic en cada botón de filtro para cambiar la categoría activa
filterBtns.forEach((btn) => { // Recorre los controles de filtro existentes.
  btn.addEventListener("click", () => { // Registra la selección de categoría de cada botón.
    applyPortalFilter(btn.dataset.filter); // Sincroniza barra de filtros y menú lateral
  });
});

// Búsqueda en vivo con debounce de 80ms para evitar repintados excesivos al escribir rápido
let searchTimer; // Conserva el identificador del temporizador pendiente de búsqueda.
searchInput.addEventListener("input", () => { // Detecta cambios en el texto de búsqueda.
  clearTimeout(searchTimer); // Cancela el renderizado pendiente cuando llega otra pulsación.
  searchTimer = setTimeout(render, 80); // Programa el filtrado tras 80 ms sin nuevas pulsaciones.
});

// Botón flotante para volver arriba suavemente al explorar el portal largo
const topBtn = document.createElement("button"); // Botón flotante superior
topBtn.type = "button"; // Evita que el botón actúe como control de envío de formularios.
topBtn.className = "portal-top-btn"; // Vincula el botón con sus estilos de posición, apariencia y visibilidad.
topBtn.setAttribute("aria-label", "Volver arriba"); // Proporciona un nombre accesible que describe la acción.
topBtn.innerHTML = `${uiIcon("arrowUp")}<span>Subir</span>`; // Icono decorativo + texto visible
mountAcademyScrollTop(topBtn, 420); // Comparte el desplazamiento y conserva el umbral del portal.

// Construye el menú lateral, sincroniza filtro inicial (?filter=...) y renderiza el catálogo
renderSidebarNavigation(); // Construye las tarjetas del menú desde la configuración central.
syncSidebarToggleUI(); // Inicializa el icono y los atributos accesibles del control lateral.
syncPortalNavigationState(); // Refleja el filtro inicial en los controles de navegación.
render(); // Presenta el catálogo inicial con el filtro y la búsqueda vigentes.


