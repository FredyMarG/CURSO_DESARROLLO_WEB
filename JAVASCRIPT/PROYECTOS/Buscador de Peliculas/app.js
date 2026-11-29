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
const buscadorInput = document.getElementById("buscador");
const contenedorSugerencias = document.getElementById("sugerencias-peliculas");
const gridPeliculas = document.getElementById("grid-peliculas");
const modal = document.getElementById("modal-detalle");
const modalContenido = document.getElementById("modal-contenido");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
const filtroTipo = document.getElementById("filtro-tipo");
const estadoBusqueda = document.getElementById("estado-busqueda");
const favCountEl = document.getElementById("favCount");
const watchCountEl = document.getElementById("watchCount");
const tabButtons = document.querySelectorAll(".cine-tab");

// Claves de persistencia en localStorage
const LS_FAV = "cinesearch_favorites_v1";
const LS_WATCH = "cinesearch_watchlist_v1";

// Caché en memoria para evitar llamadas repetidas a la API
const searchCache = new Map();
const detailCache = new Map();

let debounceTimer = null;
let activeController = null;
let currentView = "explore"; // "explore" | "favorites" | "watchlist"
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

function generarPosterSVG(titulo, anio, tipo) {
  const safeTitle = String(titulo).slice(0, 26).replace(/[<>&"]/g, "");
  const badge = tipo === "series" ? "SERIE" : "PELÍCULA";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
    <rect width="300" height="420" fill="url(#g)"/>
    <rect x="18" y="18" width="264" height="384" rx="14" fill="none" stroke="#facc15" stroke-opacity="0.4" stroke-width="2"/>
    <text x="34" y="54" fill="#facc15" font-family="system-ui,sans-serif" font-size="13" font-weight="700">${badge} · ${anio}</text>
    <text x="34" y="210" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="22" font-weight="800">${safeTitle}</text>
    <text x="34" y="376" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="12">CineSearch Offline Poster</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 2. PERSISTENCIA DE FAVORITAS Y WATCHLIST
function readList(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveList(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignora errores de almacenamiento en modo privado
  }
}

function syncCounters() {
  if (favCountEl) favCountEl.textContent = String(readList(LS_FAV).length);
  if (watchCountEl) watchCountEl.textContent = String(readList(LS_WATCH).length);
}

function toggleItemInList(key, movie) {
  const list = readList(key);
  const idx = list.findIndex((item) => item.imdbID === movie.imdbID);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(movie);
  saveList(key, list);
  syncCounters();
}

// 3. SKELETONS Y RENDERIZADO SEGURO
function renderSkeletons(count = 4) {
  gridPeliculas.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const sk = document.createElement("div");
    sk.className = "skeleton-card";
    sk.setAttribute("aria-hidden", "true");
    gridPeliculas.appendChild(sk);
  }
}

function getFilteredList(items) {
  const typeFilter = filtroTipo ? filtroTipo.value : "all";
  if (typeFilter === "all") return items;
  return items.filter((m) => (m.Type || "movie") === typeFilter);
}

function renderActiveView() {
  let source = currentResults;
  if (currentView === "favorites") source = readList(LS_FAV);
  else if (currentView === "watchlist") source = readList(LS_WATCH);

  const filtered = getFilteredList(source);
  renderizarPeliculas(filtered);
}

function renderizarPeliculas(peliculas) {
  gridPeliculas.innerHTML = "";
  if (!peliculas.length) {
    const msg = document.createElement("p");
    msg.className = "mensaje";
    msg.textContent = currentView === "explore"
      ? "No hay títulos que coincidan con tu filtro."
      : "Aún no tienes títulos guardados en esta lista.";
    gridPeliculas.appendChild(msg);
    return;
  }

  const favIds = new Set(readList(LS_FAV).map((m) => m.imdbID));
  const watchIds = new Set(readList(LS_WATCH).map((m) => m.imdbID));

  peliculas.forEach((pelicula) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card-pelicula";

    const fallbackSvg = generarPosterSVG(pelicula.Title, pelicula.Year, pelicula.Type);
    const urlPoster = pelicula.Poster && pelicula.Poster !== "N/A" ? pelicula.Poster : fallbackSvg;

    const img = document.createElement("img");
    img.src = urlPoster;
    img.alt = pelicula.Title;
    img.loading = "lazy";
    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackSvg;
    };

    const info = document.createElement("div");
    info.className = "info";

    const h3 = document.createElement("h3");
    h3.textContent = pelicula.Title;

    const year = document.createElement("p");
    year.textContent = `${pelicula.Year} · ${pelicula.Type === "series" ? "Serie" : "Película"}`;

    const btnDetail = document.createElement("button");
    btnDetail.type = "button";
    btnDetail.dataset.action = "detail";
    btnDetail.dataset.id = pelicula.imdbID;
    btnDetail.textContent = "Ver Detalle";

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const btnFav = document.createElement("button");
    btnFav.type = "button";
    btnFav.className = "btn-icon" + (favIds.has(pelicula.imdbID) ? " is-active" : "");
    btnFav.dataset.action = "fav";
    btnFav.dataset.id = pelicula.imdbID;
    btnFav.textContent = favIds.has(pelicula.imdbID) ? "⭐ Favorita" : "☆ Favorita";

    const btnWatch = document.createElement("button");
    btnWatch.type = "button";
    btnWatch.className = "btn-icon" + (watchIds.has(pelicula.imdbID) ? " is-active" : "");
    btnWatch.dataset.action = "watch";
    btnWatch.dataset.id = pelicula.imdbID;
    btnWatch.textContent = watchIds.has(pelicula.imdbID) ? "✓ Por Ver" : "+ Por Ver";

    actions.append(btnFav, btnWatch);
    info.append(h3, year, btnDetail, actions);
    tarjeta.append(img, info);
    gridPeliculas.appendChild(tarjeta);
  });
}

// 4. BÚSQUEDA CON DEBOUNCE, CACHÉ, ABORTCONTROLLER Y RESPALDO OFFLINE
function omdbUrl(params, apiKey) {
  const url = new URL("https://www.omdbapi.com/");
  url.search = new URLSearchParams({ ...params, apikey: apiKey });
  return url;
}

function mostrarCatalogoLocal(key) {
  const locales = DEMO_CATALOG.filter(item => item.Title.toLowerCase().includes(key));
  currentResults = locales.length ? locales : DEMO_CATALOG;
  estadoBusqueda.textContent = locales.length
    ? `📦 Modo offline: mostrando ${locales.length} coincidencia(s) del catálogo local.`
    : "📦 Modo offline: mostrando catálogo demo destacado.";
  renderActiveView();
}

async function buscarPeliculas(consulta) {
  const key = consulta.toLowerCase();
  const apiKey = apiKeyInput.value.trim();
  activeController?.abort();
  if (!apiKey) {
    mostrarCatalogoLocal(key);
    return;
  }
  if (searchCache.has(key)) {
    currentResults = searchCache.get(key);
    estadoBusqueda.textContent = `⚡ Resultados cargados desde caché (${currentResults.length}).`;
    renderActiveView();
    return;
  }

  activeController = new AbortController();

  renderSkeletons(4);
  estadoBusqueda.textContent = `Buscando "${consulta}"...`;

  try {
    const respuesta = await fetch(
      omdbUrl({ s: consulta }, apiKey),
      { signal: activeController.signal }
    );
    const datos = await respuesta.json();

    if (respuesta.ok && datos.Response === "True" && Array.isArray(datos.Search)) {
      searchCache.set(key, datos.Search);
      currentResults = datos.Search;
      estadoBusqueda.textContent = `✅ ${datos.Search.length} resultados en vivo desde OMDb.`;
      renderActiveView();
    } else {
      throw new Error(datos.Error || "Sin resultados en API");
    }
  } catch (error) {
    if (error.name === "AbortError") return;
    mostrarCatalogoLocal(key);
  }
}

// 5. DETALLES EN <dialog> CON CACHÉ Y RESPALDO LOCAL
async function verDetalles(imdbID) {
  let pelicula = detailCache.get(imdbID) || DEMO_CATALOG.find((m) => m.imdbID === imdbID);
  const apiKey = apiKeyInput.value.trim();

  if (apiKey && (!pelicula || !pelicula.Plot)) {
    try {
      const res = await fetch(omdbUrl({ i: imdbID, plot: "full" }, apiKey));
      const data = await res.json();
      if (res.ok && data.Response === "True") {
        pelicula = data;
        detailCache.set(imdbID, data);
      }
    } catch {
      // Mantiene el respaldo local si está disponible
    }
  }

  if (!pelicula) {
    modalContenido.innerHTML = "<h2>⚠️ Detalle no disponible</h2><p>Se necesita una clave de OMDb y conexión para consultar la ficha completa.</p>";
    modal.showModal();
    return;
  }

  modalContenido.innerHTML = "";
  const title = document.createElement("h2");
  title.textContent = `${pelicula.Title} (${pelicula.Year})`;
  const genre = document.createElement("p");
  genre.innerHTML = `<strong>Género:</strong> `;
  genre.append(pelicula.Genre || "No especificado");
  const dir = document.createElement("p");
  dir.innerHTML = `<strong>Director:</strong> `;
  dir.append(pelicula.Director || "No especificado");
  const plot = document.createElement("p");
  plot.innerHTML = `<strong>Sinopsis:</strong> `;
  plot.append(pelicula.Plot || "Sin sinopsis disponible.");
  const rating = document.createElement("p");
  rating.innerHTML = `<strong>Calificación IMDb:</strong> ⭐ `;
  rating.append(pelicula.imdbRating || "N/A");

  modalContenido.append(title, genre, dir, plot, rating);
  modal.showModal();
}

// 6. EVENTOS Y ARRANQUE INICIAL
buscadorInput.addEventListener("input", (evento) => {
  clearTimeout(debounceTimer);
  const busqueda = evento.target.value.trim();

  if (busqueda.length < 3) {
    currentResults = DEMO_CATALOG;
    estadoBusqueda.textContent = "Mostrando catálogo destacado (escribe 3+ letras para buscar).";
    renderActiveView();
    return;
  }

  debounceTimer = setTimeout(() => {
    currentView = "explore";
    updateTabUI();
    buscarPeliculas(busqueda);
  }, 450);
});

contenedorSugerencias.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".btn-sugerencia");
  if (!boton) return;
  const peliculaSugerida = boton.dataset.pelicula;
  clearTimeout(debounceTimer);
  buscadorInput.value = peliculaSugerida;
  contenedorSugerencias.querySelectorAll(".btn-sugerencia").forEach((btn) => {
    btn.classList.toggle("activo", btn === boton);
  });
  currentView = "explore";
  updateTabUI();
  buscarPeliculas(peliculaSugerida);
});

gridPeliculas.addEventListener("click", (evento) => {
  const btn = evento.target.closest("button[data-action]");
  if (!btn) return;
  const id = btn.dataset.id;
  const movie =
    currentResults.find((m) => m.imdbID === id) ||
    readList(LS_FAV).find((m) => m.imdbID === id) ||
    readList(LS_WATCH).find((m) => m.imdbID === id) ||
    DEMO_CATALOG.find((m) => m.imdbID === id);

  if (btn.dataset.action === "detail") verDetalles(id);
  else if (btn.dataset.action === "fav" && movie) {
    toggleItemInList(LS_FAV, movie);
    renderActiveView();
  } else if (btn.dataset.action === "watch" && movie) {
    toggleItemInList(LS_WATCH, movie);
    renderActiveView();
  }
});

function updateTabUI() {
  tabButtons.forEach((tab) => {
    const active = tab.dataset.view === currentView;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

tabButtons.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentView = tab.dataset.view;
    updateTabUI();
    renderActiveView();
  });
});

if (filtroTipo) {
  filtroTipo.addEventListener("change", renderActiveView);
}

btnCerrarModal.addEventListener("click", () => modal.close());

// Carga inicial del catálogo destacado
syncCounters();
currentResults = DEMO_CATALOG;
estadoBusqueda.textContent = "Catálogo demo listo. Puedes activar la búsqueda en OMDb con tu propia clave.";
renderActiveView();
