/**
 * Cliente de perfiles públicos: validación, identidad de petición, caché de sesión,
 * render seguro y respaldo didáctico. Depende de los controles de index.html;
 * las búsquedas reales necesitan red, la muestra local no necesita credenciales.
 */
(() => {
  "use strict";
  // Caché por nombre normalizado, sin guardar datos externos en almacenamiento persistente.
  const cache = new Map();
  // El controlador también es la identidad del trabajo autorizado a publicar.
  let controller = null;
  // Datos ficticios constantes: no son el estado actual de la cuenta.
  const OFFLINE_FIXTURE = {
    profile: { login: "octocat (Demo Offline)", name: "The Octocat", bio: "Perfil demo local para practicar sin conexión.", public_repos: 8, followers: 12000 },
    repos: [
      { name: "Hello-World", language: "HTML", stargazers_count: 2400, description: "Mi primer repositorio de práctica." },
      { name: "Spoon-Knife", language: "CSS", stargazers_count: 11800, description: "Repositorio de pruebas para Fork y Pull Request." }
    ]
  };
  // Referencias de entrada, estado anunciado y panel de resultados.
  const input = document.getElementById("ghUser");
  const statusEl = document.getElementById("ghStatus");
  const profileEl = document.getElementById("ghProfile");
  // Mantiene únicamente texto esperado; los números, arrays u objetos no son descripciones.
  const string = value => typeof value === "string" ? value : "";
  // Los contadores de una respuesta externa deben ser enteros no negativos.
  const count = value => Number.isSafeInteger(value) && value >= 0 ? value : null;
  // La cuenta y la dirección de búsqueda se comparan sin distinguir mayúsculas.
  function normalizeProfile(raw, key) {
    const login = string(raw?.login);
    // Una respuesta sin identidad válida o de otra cuenta no puede entrar en caché.
    if (!login || login.toLowerCase() !== key) throw new TypeError("Perfil no válido");
    return { login, name: string(raw.name), bio: string(raw.bio), public_repos: count(raw.public_repos), followers: count(raw.followers) };
  }
  // Un fallo parcial no se presenta como lista vacía confirmada.
  function normalizeRepos(raw) {
    // GitHub devuelve una lista; una respuesta de error puede ser un objeto.
    if (!Array.isArray(raw)) throw new TypeError("Repositorios no válidos");
    const repos = [];
    // Deduplica por nombre dentro de la cuenta; conserva las primeras seis filas válidas.
    const seen = new Set();
    for (const item of raw) {
      const name = string(item?.name);
      if (!name || seen.has(name)) continue;
      seen.add(name);
      repos.push({ name, language: string(item.language), stargazers_count: count(item.stargazers_count), description: string(item.description) });
      if (repos.length === 6) break;
    }
    if (raw.length && !repos.length) throw new TypeError("No hay filas de repositorio válidas");
    return repos;
  }
  // Construye nodos de texto; no interpreta nombres ni biografías remotas como HTML.
  function renderProfile(profile, repos, partial = false) {
    const h2 = document.createElement("h2");
    h2.textContent = `${profile.name || profile.login} (@${profile.login})`;
    const bio = document.createElement("p");
    bio.className = "gh-bio";
    bio.textContent = `${profile.bio || "Sin biografía."} · Repos públicos: ${profile.public_repos ?? "N/D"} · Seguidores: ${profile.followers ?? "N/D"}`;
    const grid = document.createElement("div");
    grid.className = "repo-grid";
    // Cada artículo agrupa nombre, descripción, lenguaje y estrellas.
    for (const repo of repos) {
      const card = document.createElement("article");
      card.className = "repo";
      const title = document.createElement("strong");
      title.className = "gh-repo-name";
      title.textContent = repo.name;
      const desc = document.createElement("p");
      desc.className = "gh-repo-desc";
      desc.textContent = repo.description || "Sin descripción";
      const meta = document.createElement("small");
      meta.className = "gh-repo-meta";
      meta.textContent = `${repo.language || "No especificado"} · ⭐ ${repo.stargazers_count ?? "N/D"}`;
      card.append(title, desc, meta);
      grid.appendChild(card);
    }
    // Diferencia fallo de repositorios de una consulta exitosa sin repos.
    if (!repos.length) {
      const empty = document.createElement("p");
      empty.textContent = partial ? "No se pudieron consultar los repositorios." : "No se encontraron repositorios públicos.";
      grid.appendChild(empty);
    }
    profileEl.replaceChildren(h2, bio, grid);
  }
  // Invalida primero la identidad incluso si el proveedor entrega datos después de abort().
  function cancel() {
    const previous = controller;
    controller = null;
    previous?.abort();
  }
  // Valida también el modelo: evita requerir una petición para una entrada inválida.
  const validUser = value => /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(value) && !value.includes("--");
  async function searchUser(user) {
    cancel(); // Una consulta nueva (incluso desde caché) sustituye la anterior.
    const key = user.trim().toLowerCase();
    if (!validUser(key)) {
      statusEl.textContent = "Escribe un usuario válido (1–39 letras/números, guiones simples internos).";
      return;
    }
    if (cache.has(key)) {
      const data = cache.get(key);
      statusEl.textContent = `Caché de esta sesión para @${key}; no es una consulta actualizada.`;
      renderProfile(data.profile, data.repos);
      return;
    }
    const current = new AbortController();
    controller = current;
    statusEl.textContent = `Consultando GitHub API para @${key}…`;
    profileEl.replaceChildren();
    // Ambas consultas son independientes; si fallan los repos se puede conservar el perfil.
    const endpoint = `https://api.github.com/users/${encodeURIComponent(key)}`;
    try {
      // Convierte el fallo de la segunda petición en dato explícito para no descartar un perfil válido.
      const reposRequest = fetch(endpoint + "/repos?sort=updated&per_page=6", {signal: current.signal})
        .then(async response => response.ok ? normalizeRepos(await response.json()) : null)
        .catch(() => null);
      const response = await fetch(endpoint, {signal: current.signal});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const profile = normalizeProfile(await response.json(), key);
      const repos = await reposRequest;
      // Volver de await no implica que esta petición siga siendo la activa.
      if (controller !== current) return;
      if (repos === null) {
        statusEl.textContent = `Perfil de @${key} disponible; repositorios no disponibles. Reintenta para obtenerlos.`;
        renderProfile(profile, [], true);
      } else {
        cache.set(key, {profile, repos});
        statusEl.textContent = `Datos en vivo desde GitHub API para @${key}.`;
        renderProfile(profile, repos);
      }
    } catch (error) {
      if (controller !== current || error?.name === "AbortError") return;
      statusEl.textContent = `No se pudo consultar @${key}${/^HTTP \d+$/.test(error?.message || "") ? " (" + error.message + ")" : ""}. Se muestra una DEMO local, no esa cuenta.`;
      renderProfile(OFFLINE_FIXTURE.profile, OFFLINE_FIXTURE.repos);
    } finally {
      // Un trabajo antiguo nunca debe limpiar el controlador de uno nuevo.
      if (controller === current) {
        controller = null;
        current.abort();
      }
    }
  }
  // Editar invalida una operación aún pendiente sin iniciar tráfico por cada tecla.
  input.addEventListener("input", () => {
    cancel();
    statusEl.textContent = "Entrada editada. Pulsa Buscar perfil para consultar.";
    profileEl.replaceChildren();
  });
  // El formulario conserva activación con teclado; no mueve el foco durante una respuesta.
  document.getElementById("ghForm").addEventListener("submit", event => {
    event.preventDefault();
    searchUser(input.value);
  });
  // Se puede aprender en modo offline desde la primera visita; no se simula petición real.
  renderProfile(OFFLINE_FIXTURE.profile, OFFLINE_FIXTURE.repos);
  statusEl.textContent = "Listo: muestra local ficticia cargada. Busca un usuario para consultar datos en vivo.";
})();
