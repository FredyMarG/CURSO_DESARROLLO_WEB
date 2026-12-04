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
