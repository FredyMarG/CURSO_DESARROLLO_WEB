/**
 * Pruebas del control de regresiones de la plantilla, sin modificar archivos educativos.
 */
'use strict';
const assert=require('node:assert/strict'); // Compara resultados exactos.
const test=require('node:test'); // Ejecuta casos reproducibles.
const {signature,violations}=require('./check-template-contract.cjs'); // Prueba el detector real.
const file='HTML/index.html'; // Ruta de referencia con dependencias relativas.
const html='<html><head><link rel="stylesheet" href="../RESOURCES%20COURSE/css/academy.css"><script src="../RESOURCES%20COURSE/js/academy.js"></script></head><body></body></html>'; // Vista mínima válida.
const base=signature(file,html); // Firma aprobada.
test('una vista común cumple el contrato',()=>assert.deepEqual(violations(base,null),[]));
test('detecta una segunda hoja y un estilo inline',()=>{
    const bad=signature(file,html.replace('</head>','<link rel="stylesheet" href="local.css"><style>body{width:1px}</style></head>'));
    assert.equal(violations(bad,base).length,2); // Ambos mecanismos quedan bloqueados.
});
test('detecta la pérdida del controlador compartido',()=>{
    assert.equal(violations(signature(file,html.replace(/<script[^>]*><\/script>/,'')),base).length,1);
});
test('no confunde estilos de código literal con interfaz',()=>{
    const demo=html.replace('</body>','<textarea><style>body{color:red}</style></textarea><pre>&lt;div style="color:red"&gt;</pre></body>');
    assert.deepEqual(violations(signature(file,demo),base),[]); // El código para estudiar no altera la interfaz.
});
test('permite reducir deuda, pero no sustituirla por otra regla',()=>{
    const old=signature(file,html.replace('<body>','<body style="color:red">'));
    assert.deepEqual(violations(base,old),[]); // Retirada legítima.
    const changed=signature(file,html.replace('<body>','<body style="color:blue">'));
    assert.equal(violations(changed,old).length,1); // El conteo idéntico no oculta una regla nueva.
});

// Las vistas especializadas requieren su propio motor único.
test('el portal y los lectores exigen sus controladores compartidos correspondientes',()=>{
    const portal = '<html><head><link rel="stylesheet" href="RESOURCES%20COURSE/css/academy.css"><script src="RESOURCES%20COURSE/js/portal.js"></script></head></html>';
    const docs = '<html><head><link rel="stylesheet" href="../../RESOURCES%20COURSE/css/academy.css"><script src="../../RESOURCES%20COURSE/js/documentation.js"></script></head></html>';
    for (const [route,source] of [['index.html',portal],['CSS/Documentacion/index.html',docs]]) {
        const valid=signature(route,source); // Comprueba el motor real de la familia.
        assert.equal(valid.motor,1);
        assert.deepEqual(violations(valid,null),[]);
        const missing=signature(route,source.replace(/<script[^>]*><\/script>/,'')); // Un motor ausente sigue siendo un defecto.
        assert.equal(violations(missing,valid).length,1);
        const duplicated=signature(route,source.replace('</head>',source.match(/<script[^>]*><\/script>/)[0]+'</head>')); // Impide cargar dos veces el controlador.
        assert.equal(violations(duplicated,valid).length,1);
    }
});

test('la interfaz compartida y las vistas activas carecen de efectos sonoros de UI', () => {
    const fs = require('node:fs');
    const path = require('node:path');
    const root = path.resolve(__dirname, '..');
    const banned = /AudioContext|webkitAudioContext|createOscillator|btnToggleSound|soundIcon|SoundFX|SoundEngine|SoundEffects|academy_slide_sound_enabled/;
    const targets = [
        'RESOURCES COURSE/js/slides.js',
        'RESOURCES COURSE/js/academy.js',
        'RESOURCES COURSE/js/portal.js',
        'CSS/Fundamentos/index.html',
        'CSS/Intermedio/index.html',
        'CSS/Avanzado/index.html'
    ];
    for (const rel of targets) {
        const content = fs.readFileSync(path.join(root, rel), 'utf8');
        assert.equal(banned.test(content), false, `Sonido de UI prohibido en ${rel}`);
    }
});
