/**
 * ============================================================================
 * LÓGICA DE CINESEARCH — BUSCADOR DE PELÍCULAS CON OMDb API, CACHÉ Y MODO OFFLINE
 * Incluye Debounce, AbortController, Skeleton Loading, Favoritas, Watchlist y
 * catálogo local SVG de respaldo para funcionar al 100% sin conexión.
 * ============================================================================
 */
"use strict";

// 1. CONFIGURACIÓN Y REFERENCIAS AL DOM
const apiKeyInput = document.getElementById("omdb-key");
// Obtiene la referencia DOM (buscadorInput) para leer o actualizar su estado en la interfaz.
const buscadorInput = document.getElementById("buscador");
// Obtiene la referencia DOM (contenedorSugerencias) para leer o actualizar su estado en la interfaz.
const contenedorSugerencias = document.getElementById("sugerencias-peliculas");
// Obtiene la referencia DOM (gridPeliculas) para leer o actualizar su estado en la interfaz.
const gridPeliculas = document.getElementById("grid-peliculas");
// Obtiene la referencia DOM (modal) para leer o actualizar su estado en la interfaz.
const modal = document.getElementById("modal-detalle");
// Obtiene la referencia DOM (modalContenido) para leer o actualizar su estado en la interfaz.
const modalContenido = document.getElementById("modal-contenido");
// Obtiene la referencia DOM (btnCerrarModal) para leer o actualizar su estado en la interfaz.
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
// Obtiene la referencia DOM (filtroTipo) para leer o actualizar su estado en la interfaz.
const filtroTipo = document.getElementById("filtro-tipo");
// Obtiene la referencia DOM (estadoBusqueda) para leer o actualizar su estado en la interfaz.
const estadoBusqueda = document.getElementById("estado-busqueda");
// Obtiene la referencia DOM (favCountEl) para leer o actualizar su estado en la interfaz.
const favCountEl = document.getElementById("favCount");
// Obtiene la referencia DOM (watchCountEl) para leer o actualizar su estado en la interfaz.
const watchCountEl = document.getElementById("watchCount");
// Obtiene la referencia DOM (tabButtons) para leer o actualizar su estado en la interfaz.
const tabButtons = document.querySelectorAll(".cine-tab");

// Claves de persistencia en localStorage
const LS_FAV = "cinesearch_favorites_v1";
// Declara la constante LS_WATCH con su valor inicial para utilizarla en este bloque lógico.
const LS_WATCH = "cinesearch_watchlist_v1";

// Caché en memoria para evitar llamadas repetidas a la API
const searchCache = new Map();
// Instancia Map en la constante detailCache para gestionar su ciclo de vida o datos.
const detailCache = new Map();

// Declara la variable debounceTimer con su valor inicial para utilizarla en este bloque lógico.
let debounceTimer = null;
// Declara la variable activeController con su valor inicial para utilizarla en este bloque lógico.
let activeController = null;
let currentView = "explore"; // "explore" | "favorites" | "watchlist"
// Declara la variable currentResults con su valor inicial para utilizarla en este bloque lógico.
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
  }
];

// Función generarPosterSVG(titulo, anio, tipo): ejecuta esta operación dentro de app.js.
function generarPosterSVG(titulo, anio, tipo) {
  // Declara la constante safeTitle con su valor inicial para utilizarla en este bloque lógico.
  const safeTitle = String(titulo).slice(0, 26).replace(/[<>&"]/g, "");
  // Declara la constante badge con su valor inicial para utilizarla en este bloque lógico.
  const badge = tipo === "series" ? "SERIE" : "PELÍCULA";
  // Declara la constante svg con su valor inicial para utilizarla en este bloque lógico.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
    <rect width="300" height="420" fill="url(#g)"/>
    <rect x="18" y="18" width="264" height="384" rx="14" fill="none" stroke="#facc15" stroke-opacity="0.4" stroke-width="2"/>
    <text x="34" y="54" fill="#facc15" font-family="system-ui,sans-serif" font-size="13" font-weight="700">${badge} · ${anio}</text>
    <text x="34" y="210" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="22" font-weight="800">${safeTitle}</text>
    <text x="34" y="376" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="12">CineSearch Offline Poster</text>
  </svg>`;
  // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 2. PERSISTENCIA DE FAVORITAS Y WATCHLIST
function readList(key) {
  // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
  try {
    // Recupera datos persistidos en localStorage para inicializar parsed.
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return [];
  }
}

// Función saveList(key, items): ejecuta esta operación dentro de app.js.
function saveList(key, items) {
  // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
  try {
    // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignora errores de almacenamiento en modo privado
  }
}

// Función syncCounters(sin parámetros): ejecuta esta operación dentro de app.js.
function syncCounters() {
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (favCountEl) favCountEl.textContent = String(readList(LS_FAV).length);
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (watchCountEl) watchCountEl.textContent = String(readList(LS_WATCH).length);
}

// Función toggleItemInList(key, movie): ejecuta esta operación dentro de app.js.
function toggleItemInList(key, movie) {
  // Declara la constante list con su valor inicial para utilizarla en este bloque lógico.
  const list = readList(key);
  // Declara la constante idx con su valor inicial para utilizarla en este bloque lógico.
  const idx = list.findIndex((item) => item.imdbID === movie.imdbID);
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (idx >= 0) list.splice(idx, 1);
  else list.push(movie);
  saveList(key, list);
  syncCounters();
}

// 3. SKELETONS Y RENDERIZADO SEGURO
function renderSkeletons(count = 4) {
  gridPeliculas.innerHTML = "";
  // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
  for (let i = 0; i < count; i++) {
    // Crea dinámicamente un elemento DOM en sk para insertarlo sin inyectar HTML inseguro.
    const sk = document.createElement("div");
    sk.className = "skeleton-card";
    sk.setAttribute("aria-hidden", "true");
    gridPeliculas.appendChild(sk);
  }
}

// Función getFilteredList(items): ejecuta esta operación dentro de app.js.
function getFilteredList(items) {
  // Declara la constante typeFilter con su valor inicial para utilizarla en este bloque lógico.
  const typeFilter = filtroTipo ? filtroTipo.value : "all";
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (typeFilter === "all") return items;
  // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
  return items.filter((m) => (m.Type || "movie") === typeFilter);
}

// Función renderActiveView(sin parámetros): ejecuta esta operación dentro de app.js.
function renderActiveView() {
  // Declara la variable source con su valor inicial para utilizarla en este bloque lógico.
  let source = currentResults;
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (currentView === "favorites") source = readList(LS_FAV);
  else if (currentView === "watchlist") source = readList(LS_WATCH);

  // Declara la constante filtered con su valor inicial para utilizarla en este bloque lógico.
  const filtered = getFilteredList(source);
  renderizarPeliculas(filtered);
}

// Función renderizarPeliculas(peliculas): ejecuta esta operación dentro de app.js.
function renderizarPeliculas(peliculas) {
  gridPeliculas.innerHTML = "";
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (!peliculas.length) {
    // Crea dinámicamente un elemento DOM en msg para insertarlo sin inyectar HTML inseguro.
    const msg = document.createElement("p");
    msg.className = "mensaje";
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    msg.textContent = currentView === "explore"
      ? "No hay títulos que coincidan con tu filtro."
      : "Aún no tienes títulos guardados en esta lista.";
    gridPeliculas.appendChild(msg);
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return;
  }

  // Instancia Set en la constante favIds para gestionar su ciclo de vida o datos.
  const favIds = new Set(readList(LS_FAV).map((m) => m.imdbID));
  // Instancia Set en la constante watchIds para gestionar su ciclo de vida o datos.
  const watchIds = new Set(readList(LS_WATCH).map((m) => m.imdbID));

  peliculas.forEach((pelicula) => {
    // Crea dinámicamente un elemento DOM en tarjeta para insertarlo sin inyectar HTML inseguro.
    const tarjeta = document.createElement("article");
    tarjeta.className = "card-pelicula";

    // Declara la constante fallbackSvg con su valor inicial para utilizarla en este bloque lógico.
    const fallbackSvg = generarPosterSVG(pelicula.Title, pelicula.Year, pelicula.Type);
    // Declara la constante urlPoster con su valor inicial para utilizarla en este bloque lógico.
    const urlPoster = pelicula.Poster && pelicula.Poster !== "N/A" ? pelicula.Poster : fallbackSvg;

    // Crea dinámicamente un elemento DOM en img para insertarlo sin inyectar HTML inseguro.
    const img = document.createElement("img");
    img.src = urlPoster;
    img.alt = pelicula.Title;
    img.loading = "lazy";
    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackSvg;
    };

    // Crea dinámicamente un elemento DOM en info para insertarlo sin inyectar HTML inseguro.
    const info = document.createElement("div");
    info.className = "info";

    // Crea dinámicamente un elemento DOM en h3 para insertarlo sin inyectar HTML inseguro.
    const h3 = document.createElement("h3");
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    h3.textContent = pelicula.Title;

    // Crea dinámicamente un elemento DOM en year para insertarlo sin inyectar HTML inseguro.
    const year = document.createElement("p");
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    year.textContent = `${pelicula.Year} · ${pelicula.Type === "series" ? "Serie" : "Película"}`;

    // Crea dinámicamente un elemento DOM en btnDetail para insertarlo sin inyectar HTML inseguro.
    const btnDetail = document.createElement("button");
    btnDetail.type = "button";
    btnDetail.dataset.action = "detail";
    btnDetail.dataset.id = pelicula.imdbID;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    btnDetail.textContent = "Ver Detalle";

    // Crea dinámicamente un elemento DOM en actions para insertarlo sin inyectar HTML inseguro.
    const actions = document.createElement("div");
    actions.className = "card-actions";

    // Crea dinámicamente un elemento DOM en btnFav para insertarlo sin inyectar HTML inseguro.
    const btnFav = document.createElement("button");
    btnFav.type = "button";
    btnFav.className = "btn-icon" + (favIds.has(pelicula.imdbID) ? " is-active" : "");
    btnFav.dataset.action = "fav";
    btnFav.dataset.id = pelicula.imdbID;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    btnFav.textContent = favIds.has(pelicula.imdbID) ? "⭐ Favorita" : "☆ Favorita";

    // Crea dinámicamente un elemento DOM en btnWatch para insertarlo sin inyectar HTML inseguro.
    const btnWatch = document.createElement("button");
    btnWatch.type = "button";
    btnWatch.className = "btn-icon" + (watchIds.has(pelicula.imdbID) ? " is-active" : "");
    btnWatch.dataset.action = "watch";
    btnWatch.dataset.id = pelicula.imdbID;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    btnWatch.textContent = watchIds.has(pelicula.imdbID) ? "✓ Por Ver" : "+ Por Ver";

    actions.append(btnFav, btnWatch);
    info.append(h3, year, btnDetail, actions);
    tarjeta.append(img, info);
    gridPeliculas.appendChild(tarjeta);
  });
}

// 4. BÚSQUEDA CON DEBOUNCE, CACHÉ, ABORTCONTROLLER Y RESPALDO OFFLINE
function omdbUrl(params, apiKey) {
  // Instancia URL en la constante url para gestionar su ciclo de vida o datos.
  const url = new URL("https://www.omdbapi.com/");
  url.search = new URLSearchParams({ ...params, apikey: apiKey });
  // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
  return url;
}

// Función mostrarCatalogoLocal(key): ejecuta esta operación dentro de app.js.
function mostrarCatalogoLocal(key) {
  // Declara la constante locales con su valor inicial para utilizarla en este bloque lógico.
  const locales = DEMO_CATALOG.filter(item => item.Title.toLowerCase().includes(key));
  currentResults = locales.length ? locales : DEMO_CATALOG;
  // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
  estadoBusqueda.textContent = locales.length
    ? `📦 Modo offline: mostrando ${locales.length} coincidencia(s) del catálogo local.`
    : "📦 Modo offline: mostrando catálogo demo destacado.";
  renderActiveView();
}

// Función asíncrona buscarPeliculas(consulta): ejecuta esta operación dentro de app.js.
async function buscarPeliculas(consulta) {
  // Declara la constante key con su valor inicial para utilizarla en este bloque lógico.
  const key = consulta.toLowerCase();
  // Declara la constante apiKey con su valor inicial para utilizarla en este bloque lógico.
  const apiKey = apiKeyInput.value.trim();
  activeController?.abort();
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (!apiKey) {
    mostrarCatalogoLocal(key);
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return;
  }
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (searchCache.has(key)) {
    currentResults = searchCache.get(key);
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    estadoBusqueda.textContent = `⚡ Resultados cargados desde caché (${currentResults.length}).`;
    renderActiveView();
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return;
  }

  activeController = new AbortController();

  renderSkeletons(4);
  // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
  estadoBusqueda.textContent = `Buscando "${consulta}"...`;

  // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
  try {
    // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en respuesta.
    const respuesta = await fetch(
      omdbUrl({ s: consulta }, apiKey),
      { signal: activeController.signal }
    );
    // Declara la constante datos con su valor inicial para utilizarla en este bloque lógico.
    const datos = await respuesta.json();

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (respuesta.ok && datos.Response === "True" && Array.isArray(datos.Search)) {
      searchCache.set(key, datos.Search);
      currentResults = datos.Search;
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoBusqueda.textContent = `✅ ${datos.Search.length} resultados en vivo desde OMDb.`;
      renderActiveView();
    } else {
      // Lanza un error explícito para señalar una condición inválida al bloque llamador.
      throw new Error(datos.Error || "Sin resultados en API");
    }
  } catch (error) {
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (error.name === "AbortError") return;
    mostrarCatalogoLocal(key);
  }
}

// 5. DETALLES EN <dialog> CON CACHÉ Y RESPALDO LOCAL
async function verDetalles(imdbID) {
  // Declara la variable pelicula con su valor inicial para utilizarla en este bloque lógico.
  let pelicula = detailCache.get(imdbID) || DEMO_CATALOG.find((m) => m.imdbID === imdbID);
  // Declara la constante apiKey con su valor inicial para utilizarla en este bloque lógico.
  const apiKey = apiKeyInput.value.trim();

  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (apiKey && (!pelicula || !pelicula.Plot)) {
    // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
    try {
      // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
      const res = await fetch(omdbUrl({ i: imdbID, plot: "full" }, apiKey));
      // Declara la constante data con su valor inicial para utilizarla en este bloque lógico.
      const data = await res.json();
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (res.ok && data.Response === "True") {
        pelicula = data;
        detailCache.set(imdbID, data);
      }
    } catch {
      // Mantiene el respaldo local si está disponible
    }
  }

  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (!pelicula) {
    modalContenido.innerHTML = "<h2>⚠️ Detalle no disponible</h2><p>Se necesita una clave de OMDb y conexión para consultar la ficha completa.</p>";
    modal.showModal();
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return;
  }

  modalContenido.innerHTML = "";
  // Crea dinámicamente un elemento DOM en title para insertarlo sin inyectar HTML inseguro.
  const title = document.createElement("h2");
  // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
  title.textContent = `${pelicula.Title} (${pelicula.Year})`;
  // Crea dinámicamente un elemento DOM en genre para insertarlo sin inyectar HTML inseguro.
  const genre = document.createElement("p");
  genre.innerHTML = `<strong>Género:</strong> `;
  genre.append(pelicula.Genre || "No especificado");
  // Crea dinámicamente un elemento DOM en dir para insertarlo sin inyectar HTML inseguro.
  const dir = document.createElement("p");
  dir.innerHTML = `<strong>Director:</strong> `;
  dir.append(pelicula.Director || "No especificado");
  // Crea dinámicamente un elemento DOM en plot para insertarlo sin inyectar HTML inseguro.
  const plot = document.createElement("p");
  plot.innerHTML = `<strong>Sinopsis:</strong> `;
  plot.append(pelicula.Plot || "Sin sinopsis disponible.");
  // Crea dinámicamente un elemento DOM en rating para insertarlo sin inyectar HTML inseguro.
  const rating = document.createElement("p");
  rating.innerHTML = `<strong>Calificación IMDb:</strong> ⭐ `;
  rating.append(pelicula.imdbRating || "N/A");

  modalContenido.append(title, genre, dir, plot, rating);
  modal.showModal();
}

// 6. EVENTOS Y ARRANQUE INICIAL
buscadorInput.addEventListener("input", (evento) => {
  clearTimeout(debounceTimer);
  // Declara la constante busqueda con su valor inicial para utilizarla en este bloque lógico.
  const busqueda = evento.target.value.trim();

  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (busqueda.length < 3) {
    currentResults = DEMO_CATALOG;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    estadoBusqueda.textContent = "Mostrando catálogo destacado (escribe 3+ letras para buscar).";
    renderActiveView();
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return;
  }

  debounceTimer = setTimeout(() => {
    currentView = "explore";
    updateTabUI();
    buscarPeliculas(busqueda);
  }, 450);
});

// Registra el manejador del evento "click" sobre contenedorSugerencias para responder a la interacción sin bloquear el hilo.
contenedorSugerencias.addEventListener("click", (evento) => {
  // Declara la constante boton con su valor inicial para utilizarla en este bloque lógico.
  const boton = evento.target.closest(".btn-sugerencia");
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (!boton) return;
  // Declara la constante peliculaSugerida con su valor inicial para utilizarla en este bloque lógico.
  const peliculaSugerida = boton.dataset.pelicula;
  clearTimeout(debounceTimer);
  buscadorInput.value = peliculaSugerida;
  contenedorSugerencias.querySelectorAll(".btn-sugerencia").forEach((btn) => {
    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
    btn.classList.toggle("activo", btn === boton);
  });
  currentView = "explore";
  updateTabUI();
  buscarPeliculas(peliculaSugerida);
});

// Registra el manejador del evento "click" sobre gridPeliculas para responder a la interacción sin bloquear el hilo.
gridPeliculas.addEventListener("click", (evento) => {
  // Declara la constante btn con su valor inicial para utilizarla en este bloque lógico.
  const btn = evento.target.closest("button[data-action]");
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (!btn) return;
  // Declara la constante id con su valor inicial para utilizarla en este bloque lógico.
  const id = btn.dataset.id;
  const movie =
    currentResults.find((m) => m.imdbID === id) ||
    readList(LS_FAV).find((m) => m.imdbID === id) ||
    readList(LS_WATCH).find((m) => m.imdbID === id) ||
    DEMO_CATALOG.find((m) => m.imdbID === id);

  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (btn.dataset.action === "detail") verDetalles(id);
  else if (btn.dataset.action === "fav" && movie) {
    toggleItemInList(LS_FAV, movie);
    renderActiveView();
  } else if (btn.dataset.action === "watch" && movie) {
    toggleItemInList(LS_WATCH, movie);
    renderActiveView();
  }
});

// Función updateTabUI(sin parámetros): ejecuta esta operación dentro de app.js.
function updateTabUI() {
  tabButtons.forEach((tab) => {
    // Declara la constante active con su valor inicial para utilizarla en este bloque lógico.
    const active = tab.dataset.view === currentView;
    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

tabButtons.forEach((tab) => {
  // Registra el manejador del evento "click" sobre tab para responder a la interacción sin bloquear el hilo.
  tab.addEventListener("click", () => {
    currentView = tab.dataset.view;
    updateTabUI();
    renderActiveView();
  });
});

// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (filtroTipo) {
  // Registra el manejador del evento "change" sobre filtroTipo para responder a la interacción sin bloquear el hilo.
  filtroTipo.addEventListener("change", renderActiveView);
}

// Registra el manejador del evento "click" sobre btnCerrarModal para responder a la interacción sin bloquear el hilo.
btnCerrarModal.addEventListener("click", () => modal.close());

// Carga inicial del catálogo destacado
syncCounters();
currentResults = DEMO_CATALOG;
// Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
estadoBusqueda.textContent = "Catálogo demo listo. Puedes activar la búsqueda en OMDb con tu propia clave.";
renderActiveView();
