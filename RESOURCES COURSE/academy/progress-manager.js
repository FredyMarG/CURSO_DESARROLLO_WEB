/* ============================================================================
   Gestor de Progreso Versionado — CURSO_DESARROLLO_WEB
   Administra estados educativos (no_iniciado, estudiando, practicando,
   completado, dominado) y exportación/importación segura con validación.
   ============================================================================ */
(() => {
  "use strict";

  const PROGRESS_KEY = "curso_web_progress_v1";
  const VALID_STATES = ["no_iniciado", "estudiando", "practicando", "completado", "dominado"];

  function readStore() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { schemaVersion: 1, updatedAt: null, items: {} };
      const parsed = JSON.parse(raw);
      if (parsed && parsed.schemaVersion === 1 && parsed.items && typeof parsed.items === "object") {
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
    return store.items[id]?.state || "no_iniciado";
  }

  function setItemState(id, state, extra = {}) {
    if (!id || !VALID_STATES.includes(state)) return false;
    const store = readStore();
    store.items[id] = {
      state,
      updatedAt: new Date().toISOString(),
      ...extra
    };
    return writeStore(store);
  }

  function resetItem(id) {
    const store = readStore();
    if (store.items[id]) {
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
    if (!data || typeof data !== "object") return false;
    if (data.schemaVersion !== 1) return false;
    if (!data.items || typeof data.items !== "object" || Array.isArray(data.items)) return false;
    for (const entry of Object.values(data.items)) {
      if (!entry || typeof entry !== "object" || !VALID_STATES.includes(entry.state)) return false;
    }
    return true;
  }

  async function importProgress(file) {
    if (!file) return { ok: false, message: "No se seleccionó archivo." };
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!validatePayload(parsed)) {
        return { ok: false, message: "Esquema JSON inválido o versión no compatible." };
      }
      writeStore(parsed);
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
