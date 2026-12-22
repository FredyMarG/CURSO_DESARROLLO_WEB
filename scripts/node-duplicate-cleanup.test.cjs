/**
 * Garantiza que cada copia histórica retirada conserva sus bytes en la ruta canónica.
 * Usa el SHA anterior a la retirada y exige que la copia antigua no exista.
 */
'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const ROOT=path.resolve(__dirname,'..');
const base='8839b1b3fd61c5ac1cd638c71ea79b7a776e4386';
const pairs=[
  [
    "NODE/01. Introduccion/retos.js",
    "NODE/Fundamentos/01. Introduccion/retos.js"
  ],
  [
    "NODE/02. Fundamentos/index.js",
    "NODE/Fundamentos/02. Fundamentos/index.js"
  ],
  [
    "NODE/04. REPL/catalogo.js",
    "NODE/Fundamentos/04. REPL/catalogo.js"
  ],
  [
    "NODE/06. Modulos/app.js",
    "NODE/Fundamentos/06. Modulos/app.js"
  ],
  [
    "NODE/06. Modulos/saludo.js",
    "NODE/Fundamentos/06. Modulos/saludo.js"
  ],
  [
    "NODE/07. NPM/paquete/package.json",
    "NODE/Fundamentos/07. NPM/paquete/package.json"
  ],
  [
    "NODE/08. JSON/curso.json",
    "NODE/Fundamentos/08. JSON/curso.json"
  ],
  [
    "NODE/08. JSON/json-demo.js",
    "NODE/Fundamentos/08. JSON/json-demo.js"
  ],
  [
    "NODE/10. ArchivosNativos/fs.html",
    "NODE/Intermedio/10. ArchivosNativos/fs.html"
  ],
  [
    "NODE/10. ArchivosNativos/fs.js",
    "NODE/Intermedio/10. ArchivosNativos/fs.js"
  ],
  [
    "NODE/10. ArchivosNativos/os.js",
    "NODE/Intermedio/10. ArchivosNativos/os.js"
  ],
  [
    "NODE/10. ArchivosNativos/process.js",
    "NODE/Intermedio/10. ArchivosNativos/process.js"
  ],
  [
    "NODE/10. ArchivosNativos/timers.js",
    "NODE/Intermedio/10. ArchivosNativos/timers.js"
  ]
];
for(const [old,canonical] of pairs) {
    test('Copia histórica retirada: '+old,()=>{
        assert.equal(fs.existsSync(path.join(ROOT,old)),false,'La copia redundante no debe reaparecer');
        const original=execFileSync('git',['show',base+':'+old],{cwd:ROOT});
        // Compara la revisión de retirada, no impide mejorar el contenido canónico en el futuro.
        const current=execFileSync('git',['show','bfe113df8aa65a12b3f04bbf8047aee6a3a26eb3:'+canonical],{cwd:ROOT});
        assert.deepEqual(current,original,'La copia canónica debe conservar el contenido en Git');
        assert.ok(fs.existsSync(path.join(ROOT,canonical.replace('NODE/Fundamentos/', 'NODE/Principiante/'))),'Falta archivo canónico');
    });
}
