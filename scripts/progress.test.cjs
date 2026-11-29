const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const test = require('node:test');

const source = readFileSync(join(__dirname, '../RESOURCES COURSE/academy/progress-manager.js'), 'utf8');
const key = 'curso_web_progress_v1';
const backup = items => ({ text: async () => JSON.stringify({ schemaVersion: 1, items }) });

function load(storage = new Map(), overrides = {}) {
  const window = {};
  runInNewContext(source, {
    window,
    localStorage: {
      getItem: name => storage.get(name),
      setItem: (name, value) => storage.set(name, value),
      ...overrides,
    },
  });
  return window.CursoProgress;
}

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
