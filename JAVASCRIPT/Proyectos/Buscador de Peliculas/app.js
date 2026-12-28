/**
 * ============================================================================
 * CINESEARCH — CATÁLOGO LOCAL, BÚSQUEDA TVmaze/OMDb, CACHÉ Y LISTAS
 * Incluye Debounce, AbortController, Skeleton Loading, Favoritas, Watchlist y
 * catálogo y pósteres SVG de respaldo; búsqueda remota requiere conexión.
 * Depende de los controles de index.html y del CSS compartido; no de una clave obligatoria.
 * ============================================================================
 */
"use strict";

// 1. CONFIGURACIÓN Y REFERENCIAS AL DOM
const apiKeyInput = document.getElementById("omdb-key");
// Referencia el nodo "buscador" en buscadorInput para leer entradas o reflejar cambios en pantalla.
const buscadorInput = document.getElementById("buscador");
// Referencia el nodo "sugerencias-peliculas" en contenedorSugerencias para leer entradas o reflejar cambios en pantalla.
const contenedorSugerencias = document.getElementById("sugerencias-peliculas");
// Referencia el nodo "grid-peliculas" en gridPeliculas para leer entradas o reflejar cambios en pantalla.
const gridPeliculas = document.getElementById("grid-peliculas");
// Referencia el nodo "modal-detalle" en modal para leer entradas o reflejar cambios en pantalla.
const modal = document.getElementById("modal-detalle");
// Referencia el nodo "modal-contenido" en modalContenido para leer entradas o reflejar cambios en pantalla.
const modalContenido = document.getElementById("modal-contenido");
// Referencia el nodo "btn-cerrar-modal" en btnCerrarModal para leer entradas o reflejar cambios en pantalla.
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
// Referencia el nodo "filtro-tipo" en filtroTipo para leer entradas o reflejar cambios en pantalla.
const filtroTipo = document.getElementById("filtro-tipo");
// Referencia el nodo "estado-busqueda" en estadoBusqueda para leer entradas o reflejar cambios en pantalla.
const estadoBusqueda = document.getElementById("estado-busqueda");
// Separa el estado de las listas de los resultados de red.
const estadoListas = document.getElementById("estado-listas");
// Referencia el nodo "favCount" en favCountEl para leer entradas o reflejar cambios en pantalla.
const favCountEl = document.getElementById("favCount");
// Referencia el nodo "watchCount" en watchCountEl para leer entradas o reflejar cambios en pantalla.
const watchCountEl = document.getElementById("watchCount");
// Referencia el nodo ".cine-tab" en tabButtons para leer entradas o reflejar cambios en pantalla.
const tabButtons = document.querySelectorAll(".cine-tab");

// Claves de persistencia en localStorage
const LS_FAV = "cinesearch_favorites_v1";
// Prepara LS_WATCH con el valor derivado de "cinesearch_watchlist_v1".
const LS_WATCH = "cinesearch_watchlist_v1";

// Caché en memoria para evitar llamadas repetidas a la API
const searchCache = new Map();
// Prepara detailCache con el valor derivado de new Map().
const detailCache = new Map();

// Prepara debounceTimer con el valor derivado de null.
let debounceTimer = null;
// Prepara activeController con el valor derivado de null.
let activeController = null;
// La búsqueda y la ficha tienen ciclos de vida independientes.
let activeDetailController = null;
// Conserva las listas durante la sesión si el almacenamiento está bloqueado.
const sessionLists = new Map();
// Claves protegidas individualmente; no se sobrescribe una lista dañada ni bloqueada.
const protectedLists = new Set();
let currentView = "explore"; // "explore" | "favorites" | "watchlist"
// Variable currentResults: inicializa el arreglo de elementos ([]).
let currentResults = [];

// Catálogo demo offline (respaldo automático si no hay conexión o al iniciar)
const DEMO_CATALOG = [
  {
    imdbID: "tt0468569",
    Title: "Batman: The Dark Knight",
    Year: "2008",
    Type: "movie",
    Genre: "Acción, Crimen, Drama",
    Director: "Christopher Nolan",
    Plot: "Batman enfrenta al Joker, un genio criminal que desata el caos en Gotham City poniendo a prueba sus principios.",
    imdbRating: "9.0"
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Type: "movie",
    Genre: "Acción, Ciencia Ficción",
    Director: "Lana & Lilly Wachowski",
    Plot: "Un programador descubre que la realidad que percibe es una simulación creada por máquinas y se une a la resistencia.",
    imdbRating: "8.7"
  },
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Type: "movie",
    Genre: "Acción, Ciencia Ficción, Suspenso",
    Director: "Christopher Nolan",
    Plot: "Un ladrón especializado en extraer secretos del subconsciente acepta el encargo imposible de implantar una idea.",
    imdbRating: "8.8"
  },
  {
    imdbID: "tt4633694",
    Title: "Spider-Man: Into the Spider-Verse",
    Year: "2018",
    Type: "movie",
    Genre: "Animación, Acción, Aventura",
    Director: "Bob Persichetti, Peter Ramsey",
    Plot: "Miles Morales descubre el multiverso arácnido y debe unir fuerzas con otros Spider-Heroes para salvar todas las realidades.",
    imdbRating: "8.4"
  },
  {
    imdbID: "tt0816692",
    Title: "Interstellar",
    Year: "2014",
    Type: "movie",
    Genre: "Aventura, Drama, Ciencia Ficción",
    Director: "Christopher Nolan",
    Plot: "Un equipo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.",
    imdbRating: "8.7"
  },
  {
    imdbID: "tt0903747",
    Title: "Breaking Bad",
    Year: "2008–2013",
    Type: "series",
    Genre: "Crimen, Drama, Suspenso",
    Director: "Vince Gilligan",
    Plot: "Un profesor de química diagnosticado con cáncer terminal recurre a fabricar metanfetamina para asegurar el futuro de su familia.",
    imdbRating: "9.5"
  },
  {
    imdbID: "tt1160419",
    Title: "Dune",
    Year: "2021",
    Type: "movie",
    Genre: "Aventura, Drama, Ciencia Ficción",
    Director: "Denis Villeneuve",
    Plot: "Paul Atreides viaja al planeta desértico Arrakis para proteger el recurso más valioso del universo.",
    imdbRating: "8.0"
  },
  {
    imdbID: "tt0499549",
    Title: "Avatar",
    Year: "2009",
    Type: "movie",
    Genre: "Acción, Aventura, Fantasía",
    Director: "James Cameron",
    Plot: "Un exmarine en Pandora queda dividido entre cumplir sus órdenes y proteger el mundo que siente como su hogar.",
    imdbRating: "7.9"
  },
  {
    imdbID: "tt4574334",
    Title: "Stranger Things",
    Year: "2016–2025",
    Type: "series",
    Genre: "Drama, Fantasía, Terror",
    Director: "Matt & Ross Duffer",
    Plot: "La desaparición de un niño en Hawkins destapa experimentos secretos y fuerzas sobrenaturales.",
    imdbRating: "8.7"
  },
  {
    imdbID: "tt3581920",
    Title: "The Last of Us",
    Year: "2023–",
    Type: "series",
    Genre: "Acción, Aventura, Drama",
    Director: "Craig Mazin, Neil Druckmann",
    Plot: "Joel y Ellie atraviesan un país devastado por una pandemia fúngica en busca de supervivencia.",
    imdbRating: "8.7"
  }
];

// Función generarPosterSVG (recibiendo (titulo, anio, tipo)): encapsula esta lógica de Buscador de Peliculas.
function generarPosterSVG(titulo, anio, tipo) {
  // Escapa delimitadores XML antes de interpolar en texto SVG; limita el título para la tarjeta.
  const escapeXml = value => String(value).replace(/[<>&"']/g, char =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[char]);
  const safeTitle = escapeXml(String(titulo).slice(0, 26));
  const safeYear = escapeXml(anio);
  // El rótulo diferencia los dos tipos de título mostrados.
  const badge = tipo === "series" ? "SERIE" : "PELÍCULA";
  // La ilustración se construye localmente y no depende de un servidor de imágenes.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
    <rect width="300" height="420" fill="url(#g)"/>
    <rect x="18" y="18" width="264" height="384" rx="14" fill="none" stroke="#facc15" stroke-opacity="0.4" stroke-width="2"/>
    <text x="34" y="54" fill="#facc15" font-family="system-ui,sans-serif" font-size="13" font-weight="700">${badge} · ${safeYear}</text>
    <text x="34" y="210" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="22" font-weight="800">${safeTitle}</text>
    <text x="34" y="376" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="12">CineSearch Offline Poster</text>
  </svg>`;
  // Codifica el SVG como recurso de imagen para evitar que los delimitadores rompan la URL.
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 2. PERSISTENCIA DE FAVORITAS Y WATCHLIST
// Una lista recuperada de JSON o de la red puede contener registros inválidos.
function normalizeMovies(items) {
  if (!Array.isArray(items)) return [];
  const seen = new Set();
  const valid = [];
  for (const item of items) {
    if (!item || typeof item.imdbID !== "string" || !item.imdbID.trim() ||
        typeof item.Title !== "string" || !item.Title.trim() || seen.has(item.imdbID)) continue;
    seen.add(item.imdbID);
    // Solo se conservan los campos usados por la interfaz y siempre como cadenas.
    const movie = { imdbID: item.imdbID, Title: item.Title };
    for (const field of ["Year", "Type", "Poster", "Genre", "Director", "Network", "Plot", "imdbRating"]) {
      if (typeof item[field] === "string") movie[field] = item[field];
    }
    movie.Year ||= "N/A";
    movie.Type ||= "movie";
    valid.push(movie);
  }
  return valid;
}

// Identifica la lista afectada sin confundirla con el estado de una consulta.
function protectList(key, reason) {
  protectedLists.add(key);
  const names = [...protectedLists].map(k => k === LS_FAV ? "Favoritas" : "Por ver");
  estadoListas.textContent = `${names.join(" y ")}: ${reason} Cambios solo en esta sesión para las listas protegidas.`;
}

// Para listas saludables, relee antes de cada operación y evita sobrescribir cambios de otra pestaña.
function readList(key) {
  if (protectedLists.has(key)) return (sessionLists.get(key) || []).slice();
  let items = [];
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw === null ? [] : JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new TypeError("Se esperaba una lista");
    items = normalizeMovies(parsed);
    if (items.length !== parsed.length) protectList(key, "Se recuperaron registros válidos; la copia original se conserva.");
  } catch {
    // Conserva también la última lista válida si la lectura deja de estar disponible.
    items = sessionLists.get(key) || [];
    protectList(key, "No se pudo leer la copia guardada.");
  }
  sessionLists.set(key, items);
  return items.slice();
}

function saveList(key, items) {
  const valid = normalizeMovies(items);
  sessionLists.set(key, valid);
  if (protectedLists.has(key)) return;
  try {
    localStorage.setItem(key, JSON.stringify(valid));
  } catch {
    // No promete persistencia cuando el navegador impide escribir.
    protectList(key, "No se pudo guardar la lista.");
  }
}

// Convierte una respuesta TVmaze a los campos de la vista sin confiar en tipos externos.
function normalizeTvmaze(items) {
  if (!Array.isArray(items)) throw new TypeError("Respuesta TVmaze no es una lista");
  const text = value => typeof value === "string" ? value : "";
  const movies = [];
  for (const entry of items) {
    const show = entry?.show;
    // El ID y el nombre distinguen un resultado válido de datos incompletos.
    if (!Number.isSafeInteger(show?.id) || show.id <= 0 || !text(show.name).trim()) continue;
    const rating = show.rating?.average;
    movies.push({
      imdbID: `tvmaze-${show.id}`,
      Title: show.name,
      Year: text(show.premiered).slice(0, 4) || "N/A",
      Type: "series",
      Poster: text(show.image?.medium) || text(show.image?.original) || "N/A",
      Genre: Array.isArray(show.genres) ? show.genres.filter(value => typeof value === "string").join(", ") || "Serie" : "Serie",
      // TVmaze expone cadena/plataforma; no es la dirección de la película.
      Network: text(show.network?.name) || text(show.webChannel?.name) || "TVmaze",
      // La API entrega resumen con etiquetas; se muestra texto, nunca HTML remoto.
      Plot: text(show.summary).replace(/<[^>]+>/g, "").trim() || "Sin sinopsis disponible.",
      imdbRating: typeof rating === "number" && Number.isFinite(rating) ? String(rating) : "N/A"
    });
  }
  if (items.length && !movies.length) throw new TypeError("Respuesta TVmaze sin registros válidos");
  return normalizeMovies(movies);
}

// Recalcula contadores a partir de las listas independientes, no de la búsqueda actual.
function syncCounters() {
  // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
  if (favCountEl) favCountEl.textContent = String(readList(LS_FAV).length);
  // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
  if (watchCountEl) watchCountEl.textContent = String(readList(LS_WATCH).length);
}

// Alterna pertenencia por identidad: no se duplica el mismo ID de una lista.
function toggleItemInList(key, movie) {
  // Lee el estado vigente antes de modificar la lista elegida.
  const list = readList(key);
  // findIndex devuelve -1 si la película no está guardada.
  const idx = list.findIndex((item) => item.imdbID === movie.imdbID);
  // Retira un registro existente o añade el nuevo, nunca ambos.
  if (idx >= 0) list.splice(idx, 1);
  else list.push(movie);
  saveList(key, list);
  syncCounters();
}

// 3. SKELETONS Y RENDERIZADO SEGURO
function renderSkeletons(count = 4) {
  gridPeliculas.innerHTML = "";
  // Itera paso a paso sobre la colección o rango hasta agotar la condición.
  for (let i = 0; i < count; i++) {
    // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
    const sk = document.createElement("div");
    sk.className = "skeleton-card";
    sk.setAttribute("aria-hidden", "true");
    gridPeliculas.appendChild(sk);
  }
}

// Filtra una lista sin mutarla: el filtro no elimina favoritas ni modifica la caché.
function getFilteredList(items) {
  // Lee el filtro de tipo; all representa ausencia de filtro.
  const typeFilter = filtroTipo ? filtroTipo.value : "all";
  // Sin filtro, devuelve la colección completa.
  if (typeFilter === "all") return items;
  // En otro caso muestra solo el tipo solicitado.
  return items.filter((m) => (m.Type || "movie") === typeFilter);
}

// Selecciona la colección correspondiente a la vista y aplica el filtro sin cambiar los datos.
function renderActiveView() {
  // Explorar usa los resultados de la última consulta válida.
  let source = currentResults;
  // Las listas guardadas son independientes de la consulta.
  if (currentView === "favorites") source = readList(LS_FAV);
  else if (currentView === "watchlist") source = readList(LS_WATCH);

  // Aplica el mismo filtro de tipo a la vista seleccionada.
  const filtered = getFilteredList(source);
  renderizarPeliculas(filtered);
}

// Dibuja tarjetas desde registros normalizados; no interpreta contenido remoto como marcado.
function renderizarPeliculas(peliculas) {
  gridPeliculas.innerHTML = "";
  // Una colección vacía necesita un estado explicativo, no una tarjeta ficticia.
  if (!peliculas.length) {
    // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
    const msg = document.createElement("p");
    msg.className = "mensaje";
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    msg.textContent = currentView === "explore"
      ? "No hay títulos que coincidan con tu filtro."
      : "Aún no tienes títulos guardados en esta lista.";
    gridPeliculas.appendChild(msg);
    // Sale de la función sin ejecutar acciones adicionales.
    return;
  }

  // Set permite comprobar pertenencia por ID sin recorrer la lista para cada tarjeta.
  const favIds = new Set(readList(LS_FAV).map((m) => m.imdbID));
  // Mantiene un conjunto independiente para la lista por ver.
  const watchIds = new Set(readList(LS_WATCH).map((m) => m.imdbID));

  peliculas.forEach((pelicula) => {
    // Agrupa contenido y controles del título en un artículo independiente.
    const tarjeta = document.createElement("article");
    tarjeta.className = "card-pelicula";

    // Genera ilustración local antes de intentar la URL remota.
    const fallbackSvg = generarPosterSVG(pelicula.Title, pelicula.Year, pelicula.Type);
    // No usa protocolos arbitrarios extraídos de red o almacenamiento.
    // Solo se permiten imágenes remotas HTTPS; el respaldo SVG lo genera esta aplicación.
    const urlPoster = typeof pelicula.Poster === "string" && /^https:\/\//i.test(pelicula.Poster)
      ? pelicula.Poster : fallbackSvg;

    // Carga diferida de imágenes; onerror instala un respaldo una sola vez.
    const img = document.createElement("img");
    img.src = urlPoster;
    img.alt = pelicula.Title;
    img.loading = "lazy";
    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackSvg;
    };

    // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
    const info = document.createElement("div");
    info.className = "info";

    // Prepara h3 con el valor derivado de document.createElement("h3").
    const h3 = document.createElement("h3");
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    h3.textContent = pelicula.Title;

    // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
    const year = document.createElement("p");
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    year.textContent = `${pelicula.Year} · ${pelicula.Type === "series" ? "Serie" : "Película"}`;

    // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
    const btnDetail = document.createElement("button");
    btnDetail.type = "button";
    btnDetail.dataset.action = "detail";
    btnDetail.dataset.id = pelicula.imdbID;
    btnDetail.setAttribute("aria-label", "Ver detalle: " + pelicula.Title);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    btnDetail.textContent = "Ver Detalle";

    // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
    const actions = document.createElement("div");
    actions.className = "card-actions";

    // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
    const btnFav = document.createElement("button");
    btnFav.type = "button";
    btnFav.className = "btn-icon" + (favIds.has(pelicula.imdbID) ? " is-active" : "");
    btnFav.dataset.action = "fav";
    btnFav.dataset.id = pelicula.imdbID;
    btnFav.setAttribute("aria-pressed", String(favIds.has(pelicula.imdbID)));
    btnFav.setAttribute("aria-label", "Favorita: " + pelicula.Title);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    btnFav.textContent = favIds.has(pelicula.imdbID) ? "⭐ Favorita" : "☆ Favorita";

    // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
    const btnWatch = document.createElement("button");
    btnWatch.type = "button";
    btnWatch.className = "btn-icon" + (watchIds.has(pelicula.imdbID) ? " is-active" : "");
    btnWatch.dataset.action = "watch";
    btnWatch.dataset.id = pelicula.imdbID;
    btnWatch.setAttribute("aria-pressed", String(watchIds.has(pelicula.imdbID)));
    btnWatch.setAttribute("aria-label", "Por ver: " + pelicula.Title);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    btnWatch.textContent = watchIds.has(pelicula.imdbID) ? "✓ Por Ver" : "+ Por Ver";

    actions.append(btnFav, btnWatch);
    info.append(h3, year, btnDetail, actions);
    tarjeta.append(img, info);
    gridPeliculas.appendChild(tarjeta);
  });
}

// 4. BÚSQUEDA CON DEBOUNCE, CACHÉ, ABORTCONTROLLER Y RESPALDO OFFLINE
function omdbUrl(params, apiKey) {
  // Prepara url con el valor derivado de new URL("https://www.omdbapi.com/").
  const url = new URL("https://www.omdbapi.com/");
  url.search = new URLSearchParams({ ...params, apikey: apiKey });
  // Entrega url al invocador.
  return url;
}

// Busca entre los datos incluidos y anuncia que no son resultados en vivo.
function mostrarCatalogoLocal(key) {
  // Busca coincidencias por título, género, director o año dentro del catálogo local.
  const query = String(key || "").trim().toLowerCase();
  const locales = query
    ? DEMO_CATALOG.filter((item) =>
        [item.Title, item.Genre, item.Director, item.Year]
          .some((field) => String(field || "").toLowerCase().includes(query))
      )
    : DEMO_CATALOG;
  currentResults = locales;
  // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
  estadoBusqueda.textContent = !query
    ? "Catálogo demo listo. Busca series en TVmaze sin clave o consulta OMDb con tu propia clave."
    : locales.length
      ? `📦 Catálogo local: ${locales.length} coincidencia(s) para "${query}".`
      : `Sin coincidencias para "${query}" en el catálogo local. Prueba otro título, género o activa tu clave OMDb.`;
  if (currentView === "explore") renderActiveView();
}

// Invalida la identidad antes de cancelar, incluso si fetch ignora la señal.
function cancelarBusquedaActiva() {
  // Conserva la referencia de la solicitud anterior.
  const anterior = activeController;
  // Impide que una respuesta anterior publique resultados o modifique la caché.
  activeController = null;
  // Libera los recursos de la petición anterior.
  anterior?.abort();
}

// Busca por término y proveedor, con una identidad de solicitud independiente de la caché.
async function buscarPeliculas(consulta) {
  // Normaliza para evitar diferencias de mayúsculas en la caché.
  const key = consulta.trim().toLowerCase();
  // Captura el valor actual ingresado en el control para procesarlo en apiKey.
  const apiKey = apiKeyInput.value.trim();
  cancelarBusquedaActiva();

  // Una coincidencia en la caché evita otra petición para ese proveedor.
  const cacheKey = (apiKey ? "omdb:" : "online:") + key;
  if (searchCache.has(cacheKey)) {
    currentResults = searchCache.get(cacheKey);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    estadoBusqueda.textContent = `⚡ Resultados cargados desde caché (${currentResults.length}).`;
    if (currentView === "explore") renderActiveView();
    return;
  }

  // Cada solicitud conserva su propio controlador para comprobar su vigencia.
  const controller = new AbortController();
  // Solo esta solicitud puede publicar resultados.
  activeController = controller;
  if (currentView === "explore") renderSkeletons(4);
  estadoBusqueda.textContent = `Buscando "${consulta}" en línea...`;

  // Si no hay clave OMDb, consulta en vivo la API pública TVmaze (sin clave y con CORS *) combinada con coincidencias locales.
  if (!apiKey) {
    try {
      const locales = DEMO_CATALOG.filter((item) =>
        [item.Title, item.Genre, item.Director, item.Year]
          .some((field) => String(field || "").toLowerCase().includes(key))
      );
      const respuesta = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(consulta)}`,
        { signal: controller.signal }
      );
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
      const shows = await respuesta.json();
      // La edición puede invalidar la solicitud durante la lectura del JSON.
      if (activeController !== controller) return;
      const remotos = normalizeTvmaze(shows);
      const combinados = [...locales];
      // Combina coincidencias locales/remotas de misma obra, sin confundir títulos homónimos de diferente año/tipo.
      const signature = item => `${item.Title.toLowerCase()}|${item.Year.slice(0, 4)}|${item.Type}`;
      const vistos = new Set(locales.map(signature));
      for (const item of remotos) {
        const key = signature(item);
        if (!vistos.has(key)) {
          combinados.push(item);
          vistos.add(key);
        }
      }
      searchCache.set(cacheKey, combinados);
      currentResults = combinados;
      estadoBusqueda.textContent = combinados.length
        ? `🌐 ${combinados.length} resultado(s) encontrados en línea para "${consulta}".`
        : `Sin coincidencias en línea para "${consulta}".`;
      if (currentView === "explore") renderActiveView();
    } catch (error) {
      // Ignora errores de solicitudes obsoletas.
      if (activeController !== controller || error?.name === "AbortError") return;
      mostrarCatalogoLocal(key);
    } finally {
      // Solo limpia su propia referencia.
      if (activeController === controller) activeController = null;
    }
    return;
  }

  // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Buscador de Peliculas.
  try {
    // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en respuesta.
    const respuesta = await fetch(
      omdbUrl({ s: consulta }, apiKey),
      { signal: controller.signal }
    );
    // Leer y analizar JSON es asíncrono; comprueba vigencia después.
    const datos = await respuesta.json();
    // Comprueba la identidad antes de publicar o almacenar resultados.
    if (activeController !== controller) return;

    // Compara valor y tipo sin coerción implícita (respuesta.ok && datos?.Response === "True" &&).
    if (respuesta.ok && datos?.Response === "True" && Array.isArray(datos.Search)) {
      const valid = normalizeMovies(datos.Search);
      if (datos.Search.length && !valid.length) throw new TypeError("Respuesta OMDb sin títulos válidos");
      currentResults = valid;
      searchCache.set(cacheKey, valid);
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      estadoBusqueda.textContent = `✅ ${currentResults.length} resultados en vivo desde OMDb.`;
      if (currentView === "explore") renderActiveView();
    } else {
      // Lanza una excepción controlada para interrumpir el flujo con un diagnóstico claro.
      throw new Error(datos?.Error || "Sin resultados en API");
    }
  } catch (error) {
    // Solo un fallo vigente puede activar el respaldo local.
    if (activeController !== controller || error?.name === "AbortError") return;
    mostrarCatalogoLocal(key);
  } finally {
    // Una solicitud obsoleta nunca limpia el controlador de otra.
    if (activeController === controller) activeController = null;
  }
}

// 5. DETALLES EN <dialog> CON CACHÉ Y RESPALDO LOCAL
async function verDetalles(imdbID) {
  // Prefiere una ficha ya completa; después consulta las colecciones disponibles.
  let pelicula =
    detailCache.get(imdbID) ||
    currentResults.find((m) => m.imdbID === imdbID) ||
    readList(LS_FAV).find((m) => m.imdbID === imdbID) ||
    readList(LS_WATCH).find((m) => m.imdbID === imdbID) ||
    DEMO_CATALOG.find((m) => m.imdbID === imdbID);
  // Captura el valor actual ingresado en el control para procesarlo en apiKey.
  const apiKey = apiKeyInput.value.trim();

  // Bifurca la lógica cuando se cumple (apiKey && (!pelicula || !pelicula.Plot || pelicula.Plot === "N/A").
  // Una nueva selección invalida la ficha anterior aunque fetch no respete AbortSignal.
  activeDetailController?.abort();
  const controller = new AbortController();
  activeDetailController = controller;
  const loading = document.createElement("h2");
  loading.id = "cine-detail-title";
  loading.textContent = "Cargando ficha…";
  modalContenido.replaceChildren(loading);
  if (!modal.open) modal.showModal();

  if (apiKey && (!pelicula || !pelicula.Plot || pelicula.Plot === "N/A") && !imdbID.startsWith("tvmaze-")) {
    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Buscador de Peliculas.
    try {
      // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
      const res = await fetch(omdbUrl({ i: imdbID, plot: "full" }, apiKey), { signal: controller.signal });
      // Procesa el cuerpo antes de verificar nuevamente identidad y apertura.
      const data = await res.json();
      // Compara valor y tipo sin coerción implícita (res.ok && data?.Response === "True").
      if (activeDetailController !== controller || !modal.open) return;
      const [normalized] = normalizeMovies([data]);
      if (res.ok && data?.Response === "True" && normalized?.imdbID === imdbID) {
        pelicula = normalized;
        detailCache.set(imdbID, normalized);
      }
    } catch {
      // Mantiene el respaldo local si está disponible
    }
  }

  // Cerrar la ficha también invalida la entrega tardía, incluidas respuestas con error.
  if (activeDetailController !== controller || !modal.open) return;
  activeDetailController = null;
  if (!pelicula) {
    modalContenido.innerHTML = `<h2 id="cine-detail-title">⚠️ Detalle no disponible</h2><p>Se necesita una clave de OMDb y conexión para consultar la ficha completa.</p>`;
    // Sale de la función sin ejecutar acciones adicionales.
    return;
  }

  modalContenido.innerHTML = "";
  // Prepara title con el valor derivado de document.createElement("h2").
  const title = document.createElement("h2");
  title.id = "cine-detail-title";
  // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
  title.textContent = `${pelicula.Title} (${pelicula.Year})`;
  // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
  const genre = document.createElement("p");
  genre.innerHTML = `<strong>Género:</strong> `;
  genre.append(pelicula.Genre || "No especificado");
  // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
  const dir = document.createElement("p");
  // Las fichas TVmaze históricas podían guardar la cadena como Director; no se presenta como tal.
  const isTvmaze = pelicula.imdbID.startsWith("tvmaze-");
  dir.innerHTML = isTvmaze ? "<strong>Cadena/plataforma:</strong> " : "<strong>Director:</strong> ";
  dir.append(isTvmaze ? pelicula.Network || pelicula.Director || "No especificada" : pelicula.Director || "No especificado");
  // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
  const plot = document.createElement("p");
  plot.innerHTML = `<strong>Sinopsis:</strong> `;
  plot.append(pelicula.Plot || "Sin sinopsis disponible.");
  // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
  const rating = document.createElement("p");
  rating.innerHTML = pelicula.imdbID.startsWith("tvmaze-") ? "<strong>Calificación TVmaze:</strong> ⭐ " : "<strong>Calificación IMDb:</strong> ⭐ ";
  rating.append(pelicula.imdbRating || "N/A");

  modalContenido.append(title, genre, dir, plot, rating);
}

// 6. EVENTOS Y ARRANQUE INICIAL
buscadorInput.addEventListener("input", (evento) => {
  clearTimeout(debounceTimer);
  // Invalida inmediatamente, antes del debounce y de las salidas tempranas.
  cancelarBusquedaActiva();
  // Captura el valor actual ingresado en el control para procesarlo en busqueda.
  const busqueda = evento.target.value.trim();
  // Una edición libre deja de representar una sugerencia seleccionada.
  contenedorSugerencias.querySelectorAll(".btn-sugerencia").forEach(btn => { btn.classList.remove("activo"); btn.setAttribute("aria-pressed", "false"); });

  // Buscar es una acción de Explorar; un cambio posterior de vista no será revertido por el temporizador.
  currentView = "explore";
  updateTabUI();
  // OMDb exige tres caracteres; TVmaze recibe una consulta no vacía.
  const apiKey = apiKeyInput.value.trim();
  if (!busqueda) {
    currentResults = DEMO_CATALOG;
    estadoBusqueda.textContent = "Mostrando catálogo destacado (escribe para buscar).";
    renderActiveView();
    return;
  }
  if (apiKey && busqueda.length < 3) {
    // Retira los esqueletos cancelados sin cambiar la vista actual.
    renderActiveView();
    estadoBusqueda.textContent = "Escribe al menos 3 letras para consultar OMDb.";
    return;
  }

  debounceTimer = setTimeout(() => {
    if (currentView === "explore") buscarPeliculas(busqueda);
  }, 250);
});

// Cambiar la clave no deja que una búsqueda anterior publique datos de otra configuración.
apiKeyInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  cancelarBusquedaActiva();
  for (const key of searchCache.keys()) if (key.startsWith("omdb:")) searchCache.delete(key);
  estadoBusqueda.textContent = "Configuración actualizada. Escribe o elige una sugerencia para buscar.";
  renderActiveView();
});

// Escucha el evento "click" en contenedorSugerencias para actualizar el estado y la vista ante la interacción.
contenedorSugerencias.addEventListener("click", (evento) => {
  // El clic puede originarse en un icono o texto del botón de sugerencia.
  const boton = evento.target.closest(".btn-sugerencia");
  // Corta la ejecución temprana si falta boton para evitar referencias nulas.
  if (!boton) return;
  // Lee el metadato HTML data-* asociado en peliculaSugerida para decidir la variante a ejecutar.
  const peliculaSugerida = boton.dataset.pelicula;
  clearTimeout(debounceTimer);
  buscadorInput.value = peliculaSugerida;
  contenedorSugerencias.querySelectorAll(".btn-sugerencia").forEach((btn) => {
    // Ejecuta esta operación dentro del flujo interactivo (btn.classList.toggle("activo", btn === boton).
    btn.classList.toggle("activo", btn === boton);
    btn.setAttribute("aria-pressed", String(btn === boton));
  });
  currentView = "explore";
  updateTabUI();
  buscarPeliculas(peliculaSugerida);
});

// Escucha el evento "click" en gridPeliculas para actualizar el estado y la vista ante la interacción.
gridPeliculas.addEventListener("click", (evento) => {
  // Delegación en el contenedor estable: las tarjetas se regeneran.
  const btn = evento.target.closest("button[data-action]");
  // Corta la ejecución temprana si falta btn para evitar referencias nulas.
  if (!btn) return;
  // Lee el metadato HTML data-* asociado en id para decidir la variante a ejecutar.
  const id = btn.dataset.id;
  const movie =
    currentResults.find((m) => m.imdbID === id) ||
    readList(LS_FAV).find((m) => m.imdbID === id) ||
    readList(LS_WATCH).find((m) => m.imdbID === id) ||
    DEMO_CATALOG.find((m) => m.imdbID === id);

  // Conserva el foco solo cuando se reconstruye el control que tenía el foco.
  const hadFocus = document.activeElement === btn;
  if (btn.dataset.action === "detail") verDetalles(id);
  else if (btn.dataset.action === "fav" && movie) {
    toggleItemInList(LS_FAV, movie);
    renderActiveView();
  } else if (btn.dataset.action === "watch" && movie) {
    toggleItemInList(LS_WATCH, movie);
    renderActiveView();
  }
  if (hadFocus && btn.dataset.action !== "detail") {
    // Mantener el foco incluso si la acción elimina el título de la lista actual.
    const replacement = [...gridPeliculas.querySelectorAll("button[data-action]")].find(candidate =>
      candidate.dataset.id === id && candidate.dataset.action === btn.dataset.action);
    (replacement || [...tabButtons].find(tab => tab.dataset.view === currentView))?.focus();
  }
});

// Sincroniza el botón de vista activo con su estado accesible.
function updateTabUI() {
  tabButtons.forEach((tab) => {
    // Compara el identificador de vista de cada botón con el estado actual.
    const active = tab.dataset.view === currentView;
    // El estilo visual y aria-pressed coinciden con la selección.
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
}

tabButtons.forEach((tab) => {
  // Escucha el evento "click" en tab para actualizar el estado y la vista ante la interacción.
  tab.addEventListener("click", () => {
    currentView = tab.dataset.view;
    // Una nueva selección de vista tiene prioridad sobre una búsqueda aún en debounce.
    if (currentView !== "explore") clearTimeout(debounceTimer);
    syncCounters();
    updateTabUI();
    renderActiveView();
  });
});

// El filtro es opcional para reusar el render en una práctica reducida.
if (filtroTipo) {
  // Escucha el evento "change" en filtroTipo para actualizar el estado y la vista ante la interacción.
  filtroTipo.addEventListener("change", renderActiveView);
}

// Escucha el evento "click" en btnCerrarModal para actualizar el estado y la vista ante la interacción.
function cancelDetail() {
  const previous = activeDetailController;
  activeDetailController = null;
  previous?.abort();
}

btnCerrarModal.addEventListener("click", () => {
  cancelDetail();
  modal.close();
});
modal.addEventListener("cancel", cancelDetail);
modal.addEventListener("close", () => {
  // El evento close puede llegar después de una nueva apertura.
  if (!modal.open) cancelDetail();
});

// Carga inicial del catálogo destacado
syncCounters();
currentResults = DEMO_CATALOG;
// Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
estadoBusqueda.textContent = "Catálogo demo listo. Busca series en TVmaze sin clave o consulta OMDb con tu propia clave.";
renderActiveView();
