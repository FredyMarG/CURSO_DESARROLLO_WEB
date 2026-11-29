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
      && Object.entries(data.items).every(([id, entry]) => validId(id) && validEntry(entry));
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
      return { ok: true, count: Object.keys(parsed.items).length };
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
