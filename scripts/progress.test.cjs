const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const test = require('node:test');

const source = readFileSync(join(__dirname, '../RESOURCES COURSE/academy/progress-manager.js'), 'utf8');
const key = 'curso_web_progress_v1';
const backup = items => ({ text: async () => JSON.stringify({ schemaVersion: 1, items }) });

function load(storage = new Map(), overrides = {}, browser = {}) {
  const window = {};
  runInNewContext(source, {
    window,
    localStorage: {
      getItem: name => storage.get(name),
      setItem: (name, value) => storage.set(name, value),
      get length() { return storage.size; },
      key: index => Array.from(storage.keys())[index] ?? null,
      ...overrides,
    },
    ...browser,
  });
  return window.CursoProgress;
}

test('el respaldo exporta progreso y bitácoras Git y solo restaura claves ausentes', async () => {
  const lesson = 'curso_git_leccion_v1_2';
  const approval = 'curso_git_ficha_v1_fundamentos';
  const journal = 'curso_git_terminal_journal_v1';
  const workflow = 'curso_git_workflow_v1_team';
  const delivery = 'curso_git_workflow_v1_delivery';
  const resume = 'curso_git_ultimo_modulo';
  const rescue = 'curso_git_rescate_v1_stash';
  const rescueCenter = 'curso_git_rescue_center_v1';
  const history = JSON.stringify(['git init', { file: 'notas.txt', value: 'Borrador' }]);
  const actions = JSON.stringify([{ role: 'leader', action: 'init', value: '' }]);
  const gitLocal = {
    [lesson]: '2', [approval]: 'completado', [journal]: history,
    [workflow]: actions, [delivery]: actions,
    [resume]: 'GIT y GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html',
    [rescue]: 'completado', [rescueCenter]: '["branch","stash"]',
  };
  const sourceStorage = new Map([...Object.entries(gitLocal), ['curso_web_theme', 'dark']]);
  let exportFile;
  const progress = load(sourceStorage, {}, {
    Blob,
    URL: {
      createObjectURL(blob) { exportFile = blob; return 'blob:curso'; },
      revokeObjectURL() {},
    },
    document: { createElement: () => ({ click() {} }) },
  });
  progress.setItemState('ficha', 'practicando');
  progress.exportProgress();
  const exported = JSON.parse(await exportFile.text());
  assert.deepEqual(exported.gitLocal, gitLocal);
  const destination = new Map([[lesson, '3']]);
  const target = load(destination);
  assert.equal((await target.importProgress(exportFile)).ok, true);
  assert.equal(destination.get(lesson), '3');
  for (const [key, value] of Object.entries(gitLocal)) {
    if (key !== lesson) assert.equal(destination.get(key), value);
  }
  assert.equal(target.getItemState('ficha'), 'practicando');
  assert.equal((await target.importProgress(exportFile)).count, 1);
});

test('la importación rechaza claves o datos Git ajenos y permite reintentar una escritura parcial', async () => {
  const approval = 'curso_git_ficha_v1_final';
  const lesson = 'curso_git_leccion_v1_1';
  const storage = new Map();
  let blocked = true;
  const progress = load(storage, { setItem: (name, value) => {
    if (name === lesson && blocked) throw new Error('Espacio insuficiente');
    storage.set(name, value);
  } });
  const withGit = gitLocal => ({ text: async () => JSON.stringify({
    schemaVersion: 1, items: { recurso: { state: 'visitado' } }, gitLocal,
  }) });
  assert.equal((await progress.importProgress(withGit({ curso_web_theme: 'dark' }))).ok, false);
  assert.equal((await progress.importProgress(withGit({ [approval]: 'dato inválido' }))).ok, false);
  assert.equal(storage.size, 0);
  const file = withGit({ [approval]: 'completado', [lesson]: '2' });
  const partial = await progress.importProgress(file);
  assert.equal(partial.ok, false);
  assert.match(partial.message, /1 quedaron pendientes/);
  assert.equal(storage.get(approval), 'completado');
  assert.equal(progress.getItemState('recurso'), 'visitado');
  blocked = false;
  assert.equal((await progress.importProgress(file)).ok, true);
  assert.equal(storage.get(lesson), '2');
});

test('recarga estados válidos y conserva metadatos anteriores', () => {
  const id = '/curso/ejercicio.html';
  const storage = new Map([[key, JSON.stringify({
    schemaVersion: 1, items: { [id]: { state: 'practicando', note: 'borrador' } },
  })]]);
  const progress = load(storage);
  assert.equal(progress.getItemState(id), 'practicando');
  assert.equal(progress.setItemState(id, 'completado', { state: 'desconocido' }), true);
  assert.equal(progress.setItemState('visto', 'visitado'), true);
  assert.equal(progress.setItemState('visto', 'inventado'), false);
  assert.equal(progress.setItemState('__proto__', 'dominado'), false);
  const reloaded = load(storage);
  assert.equal(reloaded.getItemState(id), 'completado');
  assert.equal(reloaded.readStore().items[id].note, 'borrador');
  assert.equal(reloaded.getItemState('visto'), 'visitado');
  assert.equal(reloaded.getItemState('nuevo'), 'no_iniciado');
});

test('la importación conserva registros locales y combina respaldos', async () => {
  const progress = load();
  progress.setItemState('actual', 'completado');
  const result = await progress.importProgress(backup({
    actual: { state: 'estudiando', updatedAt: '2020-01-01' },
    retirado: { state: 'practicando' },
  }));
  assert.equal(result.ok, true);
  assert.equal(progress.getItemState('actual'), 'completado');
  assert.equal(progress.getItemState('retirado'), 'practicando');
  assert.equal((await progress.importProgress(backup({ falso: { state: 'inválido' } }))).ok, false);
  assert.equal((await progress.importProgress(backup([]))).ok, false);
});

test('recupera JSON corrupto y comunica fallos de cuota o permisos', async () => {
  const progress = load(new Map([[key, '{']]));
  assert.equal(progress.getItemState('actual'), 'no_iniciado');
  assert.equal(progress.setItemState('actual', 'estudiando'), true);
  const unavailable = load(new Map(), {
    getItem() { throw new Error('SecurityError'); },
    setItem() { throw new Error('QuotaExceededError'); },
  });
  assert.equal(unavailable.getItemState('actual'), 'no_iniciado');
  assert.equal(unavailable.setItemState('actual', 'estudiando'), false);
  assert.equal((await unavailable.importProgress(backup({ nuevo: { state: 'visitado' } }))).ok, false);
});
