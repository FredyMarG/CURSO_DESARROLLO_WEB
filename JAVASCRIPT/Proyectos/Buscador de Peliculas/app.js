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
  // Prepara safeTitle con el valor derivado de String(titulo).slice(0, 26).replace(/[<>&"]/….
  const safeTitle = String(titulo).slice(0, 26).replace(/[<>&"]/g, "");
  // Prepara badge con el valor derivado de tipo === "series" ? "SERIE" : "PELÍCULA".
  const badge = tipo === "series" ? "SERIE" : "PELÍCULA";
  // Prepara svg con el valor derivado de `<svg xmlns="http://www.w3.org/2000/svg" vie….
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
    <rect width="300" height="420" fill="url(#g)"/>
    <rect x="18" y="18" width="264" height="384" rx="14" fill="none" stroke="#facc15" stroke-opacity="0.4" stroke-width="2"/>
    <text x="34" y="54" fill="#facc15" font-family="system-ui,sans-serif" font-size="13" font-weight="700">${badge} · ${anio}</text>
    <text x="34" y="210" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="22" font-weight="800">${safeTitle}</text>
    <text x="34" y="376" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="12">CineSearch Offline Poster</text>
  </svg>`;
  // Entrega `data:image/svg+xml;utf8,${encodeURIComponen al invocador.
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 2. PERSISTENCIA DE FAVORITAS Y WATCHLIST
function readList(key) {
  // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Buscador de Peliculas.
  try {
    // Recupera datos persistidos en localStorage para inicializar parsed.
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    // Entrega Array.isArray(parsed) ? parsed : [] al invocador.
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Entrega [] al invocador.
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
  // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
  if (favCountEl) favCountEl.textContent = String(readList(LS_FAV).length);
  // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
  if (watchCountEl) watchCountEl.textContent = String(readList(LS_WATCH).length);
}

// Función toggleItemInList (recibiendo (key, movie)): encapsula esta lógica de Buscador de Peliculas.
function toggleItemInList(key, movie) {
  // Prepara list con el valor derivado de readList(key).
  const list = readList(key);
  // Constante idx: almacena la función flecha que procesa esta acción en Buscador de Peliculas.
  const idx = list.findIndex((item) => item.imdbID === movie.imdbID);
  // Bifurca la lógica cuando se cumple (idx >= 0) list.splice(idx, 1).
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

// Función getFilteredList (recibiendo (items)): encapsula esta lógica de Buscador de Peliculas.
function getFilteredList(items) {
  // Captura el valor actual ingresado en el control para procesarlo en typeFilter.
  const typeFilter = filtroTipo ? filtroTipo.value : "all";
  // Compara valor y tipo sin coerción implícita (typeFilter === "all").
  if (typeFilter === "all") return items;
  // Entrega items.filter((m) => (m.Type || "movie") ===  al invocador.
  return items.filter((m) => (m.Type || "movie") === typeFilter);
}

// Función renderActiveView (sin parámetros): encapsula esta lógica de Buscador de Peliculas.
function renderActiveView() {
  // Prepara source con el valor derivado de currentResults.
  let source = currentResults;
  // Compara valor y tipo sin coerción implícita (currentView === "favorites") source = readLi).
  if (currentView === "favorites") source = readList(LS_FAV);
  else if (currentView === "watchlist") source = readList(LS_WATCH);

  // Prepara filtered con el valor derivado de getFilteredList(source).
  const filtered = getFilteredList(source);
  renderizarPeliculas(filtered);
}

// Función renderizarPeliculas (recibiendo (peliculas)): encapsula esta lógica de Buscador de Peliculas.
function renderizarPeliculas(peliculas) {
  gridPeliculas.innerHTML = "";
  // Corta la ejecución temprana si falta peliculas.length para evitar referencias nulas.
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

  // Prepara favIds con el valor derivado de new Set(readList(LS_FAV).map((m) => m.imdbID….
  const favIds = new Set(readList(LS_FAV).map((m) => m.imdbID));
  // Prepara watchIds con el valor derivado de new Set(readList(LS_WATCH).map((m) => m.imdb….
  const watchIds = new Set(readList(LS_WATCH).map((m) => m.imdbID));

  peliculas.forEach((pelicula) => {
    // Prepara tarjeta con el valor derivado de document.createElement("article").
    const tarjeta = document.createElement("article");
    tarjeta.className = "card-pelicula";

    // Prepara fallbackSvg con el valor derivado de generarPosterSVG(pelicula.Title, pelicula.Ye….
    const fallbackSvg = generarPosterSVG(pelicula.Title, pelicula.Year, pelicula.Type);
    // Prepara urlPoster con el valor derivado de pelicula.Poster && pelicula.Poster !== "N/A"….
    const urlPoster = pelicula.Poster && pelicula.Poster !== "N/A" ? pelicula.Poster : fallbackSvg;

    // Prepara img con el valor derivado de document.createElement("img").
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
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    btnFav.textContent = favIds.has(pelicula.imdbID) ? "⭐ Favorita" : "☆ Favorita";

    // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
    const btnWatch = document.createElement("button");
    btnWatch.type = "button";
    btnWatch.className = "btn-icon" + (watchIds.has(pelicula.imdbID) ? " is-active" : "");
    btnWatch.dataset.action = "watch";
    btnWatch.dataset.id = pelicula.imdbID;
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

// Función mostrarCatalogoLocal (recibiendo (key)): encapsula esta lógica de Buscador de Peliculas.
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
    ? "Catálogo demo listo. Puedes activar la búsqueda en OMDb con tu propia clave."
    : locales.length
      ? `📦 Catálogo local: ${locales.length} coincidencia(s) para "${query}".`
      : `Sin coincidencias para "${query}" en el catálogo local. Prueba otro título, género o activa tu clave OMDb.`;
  renderActiveView();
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

// Función asíncrona buscarPeliculas (recibiendo (consulta)): encapsula esta lógica de Buscador de Peliculas.
async function buscarPeliculas(consulta) {
  // Prepara key con el valor derivado de consulta.toLowerCase().
  const key = consulta.trim().toLowerCase();
  // Captura el valor actual ingresado en el control para procesarlo en apiKey.
  const apiKey = apiKeyInput.value.trim();
  cancelarBusquedaActiva();

  // Bifurca la lógica cuando se cumple (searchCache.has(key) con la misma fuente).
  const cacheKey = (apiKey ? "omdb:" : "online:") + key;
  if (searchCache.has(cacheKey)) {
    currentResults = searchCache.get(cacheKey);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    estadoBusqueda.textContent = `⚡ Resultados cargados desde caché (${currentResults.length}).`;
    renderActiveView();
    return;
  }

  // Cada solicitud conserva su propio controlador para comprobar su vigencia.
  const controller = new AbortController();
  // Solo esta solicitud puede publicar resultados.
  activeController = controller;
  renderSkeletons(4);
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
      const remotos = (Array.isArray(shows) ? shows : []).map(({ show }) => ({
        imdbID: `tvmaze-${show.id}`,
        Title: show.name || "Sin título",
        Year: (show.premiered || "").slice(0, 4) || "N/A",
        Type: "series",
        Poster: show.image?.medium || show.image?.original || "N/A",
        Genre: Array.isArray(show.genres) && show.genres.length ? show.genres.join(", ") : "Serie",
        Director: show.network?.name || show.webChannel?.name || "TVmaze",
        Plot: (show.summary || "").replace(/<[^>]+>/g, "").trim() || "Sin sinopsis disponible.",
        imdbRating: show.rating?.average ? String(show.rating.average) : "N/A"
      }));
      const combinados = [...locales];
      const vistos = new Set(locales.map((m) => m.Title.toLowerCase()));
      for (const item of remotos) {
        if (!vistos.has(item.Title.toLowerCase())) {
          combinados.push(item);
          vistos.add(item.Title.toLowerCase());
        }
      }
      searchCache.set(cacheKey, combinados);
      currentResults = combinados;
      estadoBusqueda.textContent = combinados.length
        ? `🌐 ${combinados.length} resultado(s) encontrados en línea para "${consulta}".`
        : `Sin coincidencias en línea para "${consulta}".`;
      renderActiveView();
    } catch (error) {
      // Ignora errores de solicitudes obsoletas.
      if (activeController !== controller || error.name === "AbortError") return;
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
    // Prepara datos con el valor derivado de await respuesta.json().
    const datos = await respuesta.json();
    // Comprueba la identidad antes de publicar o almacenar resultados.
    if (activeController !== controller) return;

    // Compara valor y tipo sin coerción implícita (respuesta.ok && datos.Response === "True" &&).
    if (respuesta.ok && datos.Response === "True" && Array.isArray(datos.Search)) {
      searchCache.set(cacheKey, datos.Search);
      currentResults = datos.Search;
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      estadoBusqueda.textContent = `✅ ${datos.Search.length} resultados en vivo desde OMDb.`;
      renderActiveView();
    } else {
      // Lanza una excepción controlada para interrumpir el flujo con un diagnóstico claro.
      throw new Error(datos.Error || "Sin resultados en API");
    }
  } catch (error) {
    // Solo un fallo vigente puede activar el respaldo local.
    if (activeController !== controller || error.name === "AbortError") return;
    mostrarCatalogoLocal(key);
  } finally {
    // Una solicitud obsoleta nunca limpia el controlador de otra.
    if (activeController === controller) activeController = null;
  }
}

// 5. DETALLES EN <dialog> CON CACHÉ Y RESPALDO LOCAL
async function verDetalles(imdbID) {
  // Prepara pelicula con el valor derivado de detailCache.get(imdbID) || DEMO_CATALOG.find….
  let pelicula =
    detailCache.get(imdbID) ||
    currentResults.find((m) => m.imdbID === imdbID) ||
    readList(LS_FAV).find((m) => m.imdbID === imdbID) ||
    readList(LS_WATCH).find((m) => m.imdbID === imdbID) ||
    DEMO_CATALOG.find((m) => m.imdbID === imdbID);
  // Captura el valor actual ingresado en el control para procesarlo en apiKey.
  const apiKey = apiKeyInput.value.trim();

  // Bifurca la lógica cuando se cumple (apiKey && (!pelicula || !pelicula.Plot).
  if (apiKey && (!pelicula || !pelicula.Plot)) {
    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Buscador de Peliculas.
    try {
      // Ejecuta la petición HTTP mediante Fetch y almacena la respuesta en res.
      const res = await fetch(omdbUrl({ i: imdbID, plot: "full" }, apiKey));
      // Prepara data con el valor derivado de await res.json().
      const data = await res.json();
      // Compara valor y tipo sin coerción implícita (res.ok && data.Response === "True").
      if (res.ok && data.Response === "True") {
        pelicula = data;
        detailCache.set(imdbID, data);
      }
    } catch {
      // Mantiene el respaldo local si está disponible
    }
  }

  // Corta la ejecución temprana si falta pelicula para evitar referencias nulas.
  if (!pelicula) {
    modalContenido.innerHTML = "<h2>⚠️ Detalle no disponible</h2><p>Se necesita una clave de OMDb y conexión para consultar la ficha completa.</p>";
    modal.showModal();
    // Sale de la función sin ejecutar acciones adicionales.
    return;
  }

  modalContenido.innerHTML = "";
  // Prepara title con el valor derivado de document.createElement("h2").
  const title = document.createElement("h2");
  // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
  title.textContent = `${pelicula.Title} (${pelicula.Year})`;
  // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
  const genre = document.createElement("p");
  genre.innerHTML = `<strong>Género:</strong> `;
  genre.append(pelicula.Genre || "No especificado");
  // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
  const dir = document.createElement("p");
  dir.innerHTML = `<strong>Director:</strong> `;
  dir.append(pelicula.Director || "No especificado");
  // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
  const plot = document.createElement("p");
  plot.innerHTML = `<strong>Sinopsis:</strong> `;
  plot.append(pelicula.Plot || "Sin sinopsis disponible.");
  // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
  const rating = document.createElement("p");
  rating.innerHTML = `<strong>Calificación IMDb:</strong> ⭐ `;
  rating.append(pelicula.imdbRating || "N/A");

  modalContenido.append(title, genre, dir, plot, rating);
  modal.showModal();
}

// 6. EVENTOS Y ARRANQUE INICIAL
buscadorInput.addEventListener("input", (evento) => {
  clearTimeout(debounceTimer);
  // Invalida inmediatamente, antes del debounce y de las salidas tempranas.
  cancelarBusquedaActiva();
  // Captura el valor actual ingresado en el control para procesarlo en busqueda.
  const busqueda = evento.target.value.trim();

  // Si el campo está vacío, restaura el catálogo destacado; si hay clave OMDb exige 3+ letras, y en modo local filtra desde 2 letras.
  const apiKey = apiKeyInput.value.trim();
  if (!busqueda) {
    contenedorSugerencias.querySelectorAll(".btn-sugerencia").forEach((btn) => btn.classList.remove("activo"));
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
    currentView = "explore";
    updateTabUI();
    buscarPeliculas(busqueda);
  }, 250);
});

// Escucha el evento "click" en contenedorSugerencias para actualizar el estado y la vista ante la interacción.
contenedorSugerencias.addEventListener("click", (evento) => {
  // Prepara boton con el valor derivado de evento.target.closest(".btn-sugerencia").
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
  });
  currentView = "explore";
  updateTabUI();
  buscarPeliculas(peliculaSugerida);
});

// Escucha el evento "click" en gridPeliculas para actualizar el estado y la vista ante la interacción.
gridPeliculas.addEventListener("click", (evento) => {
  // Prepara btn con el valor derivado de evento.target.closest("button[data-action]").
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

  // Compara valor y tipo sin coerción implícita (btn.dataset.action === "detail") verDetalles).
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
    // Lee el metadato HTML data-* asociado en active para decidir la variante a ejecutar.
    const active = tab.dataset.view === currentView;
    // Ejecuta esta operación dentro del flujo interactivo (tab.classList.toggle("is-active", active);).
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

tabButtons.forEach((tab) => {
  // Escucha el evento "click" en tab para actualizar el estado y la vista ante la interacción.
  tab.addEventListener("click", () => {
    currentView = tab.dataset.view;
    updateTabUI();
    renderActiveView();
  });
});

// Bifurca la lógica cuando se cumple (filtroTipo).
if (filtroTipo) {
  // Escucha el evento "change" en filtroTipo para actualizar el estado y la vista ante la interacción.
  filtroTipo.addEventListener("change", renderActiveView);
}

// Escucha el evento "click" en btnCerrarModal para actualizar el estado y la vista ante la interacción.
btnCerrarModal.addEventListener("click", () => modal.close());

// Carga inicial del catálogo destacado
syncCounters();
currentResults = DEMO_CATALOG;
// Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
estadoBusqueda.textContent = "Catálogo demo listo. Puedes activar la búsqueda en OMDb con tu propia clave.";
renderActiveView();
