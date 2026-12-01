/* ============================================================================
   Gestor de Progreso Versionado — CURSO_DESARROLLO_WEB
   Administra estados educativos (no_iniciado, estudiando, practicando,
   completado, dominado) y exportación/importación segura con validación.
   ============================================================================ */
(() => {
  "use strict";

  const PROGRESS_KEY = "curso_web_progress_v1";
  const VALID_STATES = Object.freeze(["no_iniciado", "visitado", "estudiando", "practicando", "completado", "dominado"]);
  const validId = id => typeof id === "string" && id.trim() && !Object.hasOwn(Object.prototype, id) && id !== "prototype";
  const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const validEntry = entry => isRecord(entry) && VALID_STATES.includes(entry.state);

  // Las bitácoras se guardan con sus claves y formato originales. Sus simuladores reproducen de nuevo cada acción al cargar.
  const gitStorageRules = [
    [/^curso_git_ficha_v1_(?:[1-9]\d?|fundamentos|intermedio|final)$/, value => value === "completado"],
    [/^curso_git_rescate_v1_(?:stash|reset|revert)$/, value => value === "completado"],
    [/^curso_git_leccion_v1_(?:[1-9]|1[0-3])$/, value => /^\d{1,2}$/.test(value)],
    [/^curso_git_ultimo_modulo$/, value => /^GIT y GITHUB\/(?:Fundamentos|Intermedio|Avanzado)\/\d{2}-[a-z0-9-]+\/index\.html$/.test(value)],
    [/^curso_git_rescue_center_v1$/, value => validJournal(value, 32, id => typeof id === "string" && /^[a-z-]{1,40}$/.test(id))],
    [/^curso_git_workflow_v1_(?:team|delivery)$/, value => validJournal(value, 100, item =>
      isRecord(item) && typeof item.role === "string" && typeof item.action === "string" &&
        (item.value === undefined || typeof item.value === "string"))],
    [/^curso_git_terminal_journal_v1$/, value => validJournal(value, 150, item =>
      typeof item === "string" ? item.length <= 512 :
        isRecord(item) && ["index.html", "app.js", "notas.txt"].includes(item.file) &&
          (item.value === null || (typeof item.value === "string" && item.value.length <= 4000)))],
  ];

  // Acota las listas antes de examinar las entradas. Los simuladores vuelven a validar transiciones al reconstruir la sesión.
  function validJournal(value, maxEntries, validItem) {
    try {
      const items = JSON.parse(value);
      return Array.isArray(items) && items.length <= maxEntries && items.every(validItem);
    } catch {
      return false;
    }
  }

  // Selecciona una regla antes de interpretar el dato. Una copia nunca restaura claves de sesión ajenas al piloto.
  function validGitValue(key, value) {
    const rule = gitStorageRules.find(([pattern]) => pattern.test(key));
    return Boolean(rule && typeof value === "string" && value.length <= 4_000_000 && rule[1](value));
  }

  // Solo incluye datos que existan y tengan un formato que los consumidores del curso pueden volver a leer.
  function readGitBackup() {
    const saved = {};
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        const ruleExists = gitStorageRules.some(([pattern]) => pattern.test(key));
        if (!ruleExists) continue;
        const value = localStorage.getItem(key);
        if (validGitValue(key, value)) saved[key] = value;
      }
    } catch {
      // Exportar el progreso académico sigue siendo posible aunque el acceso a una clave Git falle.
    }
    return saved;
  }

  function readStore() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { schemaVersion: 1, updatedAt: null, items: {} };
      const parsed = JSON.parse(raw);
      if (parsed?.schemaVersion === 1 && isRecord(parsed.items)) {
        parsed.items = Object.fromEntries(Object.entries(parsed.items).filter(([id, entry]) => validId(id) && validEntry(entry)));
        return parsed;
      }
    } catch {
      // Recupera estructura limpia si el JSON está corrupto
    }
    return { schemaVersion: 1, updatedAt: null, items: {} };
  }

  function writeStore(store) {
    try {
      store.updatedAt = new Date().toISOString();
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
      return true;
    } catch {
      return false;
    }
  }

  function getItemState(id) {
    const store = readStore();
    return Object.hasOwn(store.items, id) ? store.items[id].state : "no_iniciado";
  }

  function setItemState(id, state, extra = {}) {
    if (!validId(id) || !VALID_STATES.includes(state)) return false;
    const store = readStore();
    store.items[id] = {
      ...store.items[id],
      ...extra,
      state,
      updatedAt: new Date().toISOString()
    };
    return writeStore(store);
  }

  function resetItem(id) {
    const store = readStore();
    if (Object.hasOwn(store.items, id)) {
      delete store.items[id];
      writeStore(store);
    }
  }

  function exportProgress() {
    const store = readStore();
    // La extensión es opcional para que lectores y respaldos de la versión 1 sigan siendo compatibles.
    const gitLocal = readGitBackup();
    if (Object.keys(gitLocal).length) store.gitLocal = gitLocal;
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `progreso-curso-web-v1-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function validatePayload(data) {
    return isRecord(data) && data.schemaVersion === 1 && isRecord(data.items)
      && Object.entries(data.items).every(([id, entry]) => validId(id) && validEntry(entry))
      && (!Object.hasOwn(data, "gitLocal") || (isRecord(data.gitLocal) &&
        Object.entries(data.gitLocal).every(([key, value]) => validGitValue(key, value))));
  }

  // Los datos Git no tienen una marca de tiempo común. Importar solo claves ausentes evita sustituir una práctica en curso.
  function restoreGitBackup(values) {
    let restored = 0;
    let unavailable = 0;
    for (const [key, value] of Object.entries(values)) {
      try {
        if (localStorage.getItem(key) != null) continue;
        localStorage.setItem(key, value);
        restored += 1;
      } catch {
        // Las escrituras ya completadas permanecen y las claves faltantes se pueden reintentar con la misma copia.
        unavailable += 1;
      }
    }
    return { restored, unavailable };
  }

  async function importProgress(file) {
    if (!file) return { ok: false, message: "No se seleccionó archivo." };
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!validatePayload(parsed)) {
        return { ok: false, message: "Esquema JSON inválido o versión no compatible." };
      }
      const store = readStore();
      for (const [id, entry] of Object.entries(parsed.items)) {
        const local = store.items[id];
        if (!local || Date.parse(entry.updatedAt) > (Date.parse(local.updatedAt) || 0)) {
          store.items[id] = entry;
        }
      }
      if (!writeStore(store)) return { ok: false, message: "No se pudo guardar el progreso en este navegador." };
      const { restored, unavailable } = restoreGitBackup(parsed.gitLocal ?? {});
      if (unavailable) {
        return { ok: false, message: "El progreso general se guardó. " + restored +
          " registros Git se restauraron y " + unavailable + " quedaron pendientes." };
      }
      return { ok: true, count: Object.keys(parsed.items).length + restored };
    } catch {
      return { ok: false, message: "El archivo no contiene JSON válido." };
    }
  }

  window.CursoProgress = {
    VALID_STATES,
    readStore,
    getItemState,
    setItemState,
    resetItem,
    exportProgress,
    importProgress
  };
})();
