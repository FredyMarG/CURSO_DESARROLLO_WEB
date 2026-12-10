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
// Inicializa LS_WATCH con el valor "cinesearch_watchlist_v1" (referencia inmutable) en Buscador de Peliculas.
const LS_WATCH = "cinesearch_watchlist_v1";

// Caché en memoria para evitar llamadas repetidas a la API
const searchCache = new Map();
// Instancia Map en la constante detailCache para gestionar su ciclo de vida o datos.
const detailCache = new Map();

// Inicializa debounceTimer con el valor null (estado reasignable) en Buscador de Peliculas.
let debounceTimer = null;
// Inicializa activeController con el valor null (estado reasignable) en Buscador de Peliculas.
let activeController = null;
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
  }
];

// Función generarPosterSVG (recibiendo (titulo, anio, tipo)): encapsula esta lógica de Buscador de Peliculas.
function generarPosterSVG(titulo, anio, tipo) {
  // Asigna a safeTitle el resultado de String(titulo).slice(0, 26).replace(/[<>&"]/g, "… para su uso en Buscador de Peliculas.
  const safeTitle = String(titulo).slice(0, 26).replace(/[<>&"]/g, "");
  // Asigna a badge el resultado de tipo === "series" ? "SERIE" : "PELÍCULA" para su uso en Buscador de Peliculas.
  const badge = tipo === "series" ? "SERIE" : "PELÍCULA";
  // Inicializa svg con el valor `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420"> (referencia inmutable) en Buscador de Peliculas.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
    <rect width="300" height="420" fill="url(#g)"/>
    <rect x="18" y="18" width="264" height="384" rx="14" fill="none" stroke="#facc15" stroke-opacity="0.4" stroke-width="2"/>
    <text x="34" y="54" fill="#facc15" font-family="system-ui,sans-serif" font-size="13" font-weight="700">${badge} · ${anio}</text>
    <text x="34" y="210" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="22" font-weight="800">${safeTitle}</text>
    <text x="34" y="376" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="12">CineSearch Offline Poster</text>
  </svg>`;
  // Retorna `data:image/svg+xml;utf8,${encodeURIComponent(svg)}` como salida de la función actual.
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 2. PERSISTENCIA DE FAVORITAS Y WATCHLIST
function readList(key) {
  // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Buscador de Peliculas.
  try {
    // Recupera datos persistidos en localStorage para inicializar parsed.
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    // Retorna Array.isArray(parsed) ? parsed : [] como salida de la función actual.
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Retorna [] como salida de la función actual.
    return [];
  }
}

// Función saveList (recibiendo (key, items)): encapsula esta lógica de Buscador de Peliculas.
function saveList(key, items) {
  // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Buscador de Peliculas.
  try {
    // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignora errores de almacenamiento en modo privado
  }
}

// Función syncCounters (sin parámetros): encapsula esta lógica de Buscador de Peliculas.
function syncCounters() {
  // Evalúa la condición (favCountEl) favCountEl.textContent = String(readList…) para decidir la rama de ejecución.
  if (favCountEl) favCountEl.textContent = String(readList(LS_FAV).length);
  // Evalúa la condición (watchCountEl) watchCountEl.textContent = String(read…) para decidir la rama de ejecución.
  if (watchCountEl) watchCountEl.textContent = String(readList(LS_WATCH).length);
}

// Función toggleItemInList (recibiendo (key, movie)): encapsula esta lógica de Buscador de Peliculas.
function toggleItemInList(key, movie) {
  // Asigna a list el resultado de readList(key) para su uso en Buscador de Peliculas.
  const list = readList(key);
  // Constante idx: almacena la función flecha que procesa esta acción en Buscador de Peliculas.
  const idx = list.findIndex((item) => item.imdbID === movie.imdbID);
  // Evalúa la condición (idx >= 0) list.splice(idx, 1) para decidir la rama de ejecución.
  if (idx >= 0) list.splice(idx, 1);
  else list.push(movie);
  saveList(key, list);
  syncCounters();
}

// 3. SKELETONS Y RENDERIZADO SEGURO
function renderSkeletons(count = 4) {
  gridPeliculas.innerHTML = "";
  // Recorre la secuencia (let i = 0; i < count; i++) aplicando la lógica por iteración.
  for (let i = 0; i < count; i++) {
    // Crea dinámicamente un elemento DOM en sk para insertarlo sin inyectar HTML inseguro.
    const sk = document.createElement("div");
    sk.className = "skeleton-card";
    sk.setAttribute("aria-hidden", "true");
    gridPeliculas.appendChild(sk);
  }
}

// Función getFilteredList (recibiendo (items)): encapsula esta lógica de Buscador de Peliculas.
function getFilteredList(items) {
  // Asigna a typeFilter el resultado de filtroTipo ? filtroTipo.value : "all" para su uso en Buscador de Peliculas.
  const typeFilter = filtroTipo ? filtroTipo.value : "all";
  // Comprueba la igualdad estricta (typeFilter === "all") evitando coerciones implícitas.
  if (typeFilter === "all") return items;
  // Retorna items.filter((m) => (m.Type || "movie") === typeFilt… como salida de la función actual.
  return items.filter((m) => (m.Type || "movie") === typeFilter);
}

// Función renderActiveView (sin parámetros): encapsula esta lógica de Buscador de Peliculas.
function renderActiveView() {
  // Asigna a source el resultado de currentResults para su uso en Buscador de Peliculas.
  let source = currentResults;
  // Comprueba la igualdad estricta (currentView === "favorites") source = readList(L) evitando coerciones implícitas.
  if (currentView === "favorites") source = readList(LS_FAV);
  else if (currentView === "watchlist") source = readList(LS_WATCH);

  // Asigna a filtered el resultado de getFilteredList(source) para su uso en Buscador de Peliculas.
  const filtered = getFilteredList(source);
  renderizarPeliculas(filtered);
}

// Función renderizarPeliculas (recibiendo (peliculas)): encapsula esta lógica de Buscador de Peliculas.
function renderizarPeliculas(peliculas) {
  gridPeliculas.innerHTML = "";
  // Valida la ausencia o falsedad de peliculas.length para cortar el flujo de forma segura.
  if (!peliculas.length) {
    // Crea dinámicamente un elemento DOM en msg para insertarlo sin inyectar HTML inseguro.
    const msg = document.createElement("p");
    msg.className = "mensaje";
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    msg.textContent = currentView === "explore"
      ? "No hay títulos que coincidan con tu filtro."
      : "Aún no tienes títulos guardados en esta lista.";
    gridPeliculas.appendChild(msg);
    // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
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

    // Asigna a fallbackSvg el resultado de generarPosterSVG(pelicula.Title, pelicula.Year, … para su uso en Buscador de Peliculas.
    const fallbackSvg = generarPosterSVG(pelicula.Title, pelicula.Year, pelicula.Type);
    // Asigna a urlPoster el resultado de pelicula.Poster && pelicula.Poster !== "N/A" ? p… para su uso en Buscador de Peliculas.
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
  // Retorna url como salida de la función actual.
  return url;
}

// Función mostrarCatalogoLocal (recibiendo (key)): encapsula esta lógica de Buscador de Peliculas.
function mostrarCatalogoLocal(key) {
  // Constante locales: almacena la función flecha que procesa esta acción en Buscador de Peliculas.
  const locales = DEMO_CATALOG.filter(item => item.Title.toLowerCase().includes(key));
  currentResults = locales.length ? locales : DEMO_CATALOG;
  // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
  estadoBusqueda.textContent = locales.length
    ? `📦 Modo offline: mostrando ${locales.length} coincidencia(s) del catálogo local.`
    : "📦 Modo offline: mostrando catálogo demo destacado.";
  renderActiveView();
}

// Función asíncrona buscarPeliculas (recibiendo (consulta)): encapsula esta lógica de Buscador de Peliculas.
async function buscarPeliculas(consulta) {
  // Normaliza el texto en key mediante consulta.toLowerCase().
  const key = consulta.toLowerCase();
  // Normaliza el texto en apiKey mediante apiKeyInput.value.trim().
  const apiKey = apiKeyInput.value.trim();
  activeController?.abort();
  // Valida la ausencia o falsedad de apiKey para cortar el flujo de forma segura.
  if (!apiKey) {
    mostrarCatalogoLocal(key);
    // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
    return;
  }
  // Evalúa la condición (searchCache.has(key) para decidir la rama de ejecución.
  if (searchCache.has(key)) {
    currentResults = searchCache.get(key);
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    estadoBusqueda.textContent = `⚡ Resultados cargados desde caché (${currentResults.length}).`;
    renderActiveView();
    // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
    return;
  }

  activeController = new AbortController();

  renderSkeletons(4);
  // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
  estadoBusqueda.textContent = `Buscando "${consulta}"...`;

  // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Buscador de Peliculas.
  try {
    // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en respuesta.
    const respuesta = await fetch(
      omdbUrl({ s: consulta }, apiKey),
      { signal: activeController.signal }
    );
    // Asigna a datos el resultado de await respuesta.json() para su uso en Buscador de Peliculas.
    const datos = await respuesta.json();

    // Comprueba la igualdad estricta (respuesta.ok && datos.Response === "True" && Arr) evitando coerciones implícitas.
    if (respuesta.ok && datos.Response === "True" && Array.isArray(datos.Search)) {
      searchCache.set(key, datos.Search);
      currentResults = datos.Search;
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      estadoBusqueda.textContent = `✅ ${datos.Search.length} resultados en vivo desde OMDb.`;
      renderActiveView();
    } else {
      // Propaga el error (new Error(datos.Error || "Sin resultados en A) para que lo capture el bloque try/catch superior.
      throw new Error(datos.Error || "Sin resultados en API");
    }
  } catch (error) {
    // Comprueba la igualdad estricta (error.name === "AbortError") evitando coerciones implícitas.
    if (error.name === "AbortError") return;
    mostrarCatalogoLocal(key);
  }
}

// 5. DETALLES EN <dialog> CON CACHÉ Y RESPALDO LOCAL
async function verDetalles(imdbID) {
  // Calcula pelicula transformando o filtrando la colección mediante find().
  let pelicula = detailCache.get(imdbID) || DEMO_CATALOG.find((m) => m.imdbID === imdbID);
  // Normaliza el texto en apiKey mediante apiKeyInput.value.trim().
  const apiKey = apiKeyInput.value.trim();

  // Evalúa la condición (apiKey && (!pelicula || !pelicula.Plot) para decidir la rama de ejecución.
  if (apiKey && (!pelicula || !pelicula.Plot)) {
    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Buscador de Peliculas.
    try {
      // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
      const res = await fetch(omdbUrl({ i: imdbID, plot: "full" }, apiKey));
      // Asigna a data el resultado de await res.json() para su uso en Buscador de Peliculas.
      const data = await res.json();
      // Comprueba la igualdad estricta (res.ok && data.Response === "True") evitando coerciones implícitas.
      if (res.ok && data.Response === "True") {
        pelicula = data;
        detailCache.set(imdbID, data);
      }
    } catch {
      // Mantiene el respaldo local si está disponible
    }
  }

  // Valida la ausencia o falsedad de pelicula para cortar el flujo de forma segura.
  if (!pelicula) {
    modalContenido.innerHTML = "<h2>⚠️ Detalle no disponible</h2><p>Se necesita una clave de OMDb y conexión para consultar la ficha completa.</p>";
    modal.showModal();
    // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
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
  // Normaliza el texto en busqueda mediante evento.target.value.trim().
  const busqueda = evento.target.value.trim();

  // Evalúa la condición (busqueda.length < 3) para decidir la rama de ejecución.
  if (busqueda.length < 3) {
    currentResults = DEMO_CATALOG;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    estadoBusqueda.textContent = "Mostrando catálogo destacado (escribe 3+ letras para buscar).";
    renderActiveView();
    // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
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
  // Asigna a boton el resultado de evento.target.closest(".btn-sugerencia") para su uso en Buscador de Peliculas.
  const boton = evento.target.closest(".btn-sugerencia");
  // Valida la ausencia o falsedad de boton para cortar el flujo de forma segura.
  if (!boton) return;
  // Asigna a peliculaSugerida el resultado de boton.dataset.pelicula para su uso en Buscador de Peliculas.
  const peliculaSugerida = boton.dataset.pelicula;
  clearTimeout(debounceTimer);
  buscadorInput.value = peliculaSugerida;
  contenedorSugerencias.querySelectorAll(".btn-sugerencia").forEach((btn) => {
    // Aplica classList.toggle("activo", btn === boton) sobre btn para actualizar su estado visual en el DOM.
    btn.classList.toggle("activo", btn === boton);
  });
  currentView = "explore";
  updateTabUI();
  buscarPeliculas(peliculaSugerida);
});

// Registra el manejador del evento "click" sobre gridPeliculas para responder a la interacción sin bloquear el hilo.
gridPeliculas.addEventListener("click", (evento) => {
  // Asigna a btn el resultado de evento.target.closest("button[data-action]") para su uso en Buscador de Peliculas.
  const btn = evento.target.closest("button[data-action]");
  // Valida la ausencia o falsedad de btn para cortar el flujo de forma segura.
  if (!btn) return;
  // Asigna a id el resultado de btn.dataset.id para su uso en Buscador de Peliculas.
  const id = btn.dataset.id;
  const movie =
    currentResults.find((m) => m.imdbID === id) ||
    readList(LS_FAV).find((m) => m.imdbID === id) ||
    readList(LS_WATCH).find((m) => m.imdbID === id) ||
    DEMO_CATALOG.find((m) => m.imdbID === id);

  // Comprueba la igualdad estricta (btn.dataset.action === "detail") verDetalles(id) evitando coerciones implícitas.
  if (btn.dataset.action === "detail") verDetalles(id);
  else if (btn.dataset.action === "fav" && movie) {
    toggleItemInList(LS_FAV, movie);
    renderActiveView();
  } else if (btn.dataset.action === "watch" && movie) {
    toggleItemInList(LS_WATCH, movie);
    renderActiveView();
  }
});

// Función updateTabUI (sin parámetros): encapsula esta lógica de Buscador de Peliculas.
function updateTabUI() {
  tabButtons.forEach((tab) => {
    // Asigna a active el resultado de tab.dataset.view === currentView para su uso en Buscador de Peliculas.
    const active = tab.dataset.view === currentView;
    // Aplica classList.toggle("is-active", active) sobre tab para actualizar su estado visual en el DOM.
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

// Evalúa la condición (filtroTipo) para decidir la rama de ejecución.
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
