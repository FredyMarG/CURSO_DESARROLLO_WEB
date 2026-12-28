# Guía de construcción — 14. Notes Workspace

**Tecnología:** JavaScript vanilla · **Nivel:** Avanzado

## Objetivos y prerrequisitos

Crea, selecciona, edita, etiqueta, busca, marca y elimina notas; distingue una versión guardada de una edición pendiente. Comprende IndexedDB, transacciones, respaldo local separado y memoria de sesión, sin ejecutar contenido de nota como HTML. Exporta JSON local.

Repasa [arrays](../../../Fundamentos/05.%20Arrays/index.html), [DOM](../../../Fundamentos/13.%20Dom/index.html), [eventos](../../../Intermedio/06.%20Eventos/index.html), [promesas](../../../Intermedio/11.%20Promesas/index.html), [async/await](../../../Intermedio/12.%20Async%20y%20Await/index.html), [JSON](../../../Intermedio/13.%20Datos%20Estructurados%20%28JSON%29/index.html), [Local Storage](../../../Avanzado/16.%20Local%20Storage/index.html), [IndexedDB](../../../Avanzado/18.%20IndexedDB/index.html).

## Archivos y ejecución

- [index.html](../index.html): búsqueda, notas, editor, vista previa y estados.
- [app.js](../app.js): modelo, apertura y transacciones, almacenamiento alternativo y exportación.
- [rubrica.json](../rubrica.json): criterios objetivos.

Usa servidor local de la academia; no requiere red externa ni cuenta. Datos permanecen en el origen del navegador; el usuario puede descargar respaldo JSON. No se promete sincronización, cifrado ni persistencia si el navegador borra datos o deniega almacenamiento.

## Modelo mental y ejemplo reproducible

Un cuaderno (base) tiene fichas (almacén) identificadas por ID. Una transacción es el conjunto de operaciones que debe finalizar correctamente para decir que se guardó: éxito de una petición antes de completar transacción no basta.

```javascript
const original=[{id:'1',title:'Inicial',fav:false}];
const next=original.map(n=>n.id==='1'?{...n,title:'Editada'}:n);
console.log(original[0].title,next[0].title); // Inicial Editada
const remaining=next.filter(n=>n.id!=='1');
console.log(JSON.stringify(remaining)); // []
```

Flujo: abrir → elegir medio → recuperar notas válidas → seleccionar → editar → confirmar transacción o avisar sesión → render. Se mantiene nombre curso_notes_workspace_v1, versión 1, almacén notes e ID histórico. Se prioriza IndexedDB; cuando está vacío y existe respaldo previo, se abre el respaldo sin borrar la base. Si ambos contienen notas, el respaldo local queda separado y descargable; no mezcla versiones silenciosamente. Si una operación falla tras elegir medio, se trabaja en memoria y se anuncia. No se escribe automáticamente en otro medio ni se pierde la copia anterior. Una lista vacía existente permanece vacía: solo una creación real recibe muestra. Guardar toma instantánea de entrada para no borrar escritura posterior. El editor usa texto plano; los botones nativos permiten selección por teclado.

## Laboratorio guiado

1. Abre el proyecto; una creación nueva muestra la bienvenida. Crea nota, escribe título, etiqueta y contenido, guarda; observa medio activo.
2. Marca favorita, filtra por etiqueta, quita filtro, selecciona con teclado. Recarga y verifica versión guardada.
3. Edita y trata de cambiar de nota; se solicita guardar o descartar. Descarta explícitamente y confirma estado previo.
4. Crea otra nota y elimina una. Elimina todas en entorno desechable, recarga y verifica que no reaparece la bienvenida.
5. En un perfil de prueba, impide IndexedDB y usa respaldo local. Comprueba guardado y borrado; si falla acceso, mensaje solo sesión y exportación.
6. Introduce texto con etiquetas en la nota. La vista previa muestra literal. Exporta JSON y revisa el archivo local; las ediciones todavía sin guardar no se exportan.

| Caso | Resultado |
|---|---|
| IndexedDB transacción abortada | Cambios de sesión explícitos; no afirma guardar |
| Respaldo JSON null o filas inválidas | Preserva copia; recupera filas válidas |
| Guardar mientras sigue escribiendo | Versión enviada guardada, nueva edición pendiente |
| Favorito durante edición | No borra editor |
| Eliminar todas y recargar | Lista vacía existente |
| Seleccionar otra con cambios | Exige guardar o descartar |
| Texto HTML de usuario | Texto literal |

## Modalidades V1.0

**Guiada:** construye modelo y editor, selección y filtros, transacciones, persistencia alternativa y exportación. Contrasta tabla tras cada capa.

**Semiguiada:** en una carpeta temporal vacía, usa Git Bash y aplica requisitos antes de consultar solución.

```bash
mkdir -p "JAVASCRIPT/Proyectos/Notes Workspace/documentacion"
cd "JAVASCRIPT/Proyectos/Notes Workspace"
touch index.html app.js rubrica.json documentacion/01-guia-construccion.md
```

**Autónoma:** reconstruye con datos sintéticos y un doble de almacenamiento que rechace operaciones. Prueba selección, edición pendiente, favoritos, borrado persistido, recuperación y exportación, además de IndexedDB en navegador.

## Ayuda graduada y solución separada

1. Concepto: distingue estado de sesión y copia persistida.
2. Herramienta: indexedDB.open, transaction, oncomplete/onabort, JSON, textContent.
3. Procedimiento: conserva instantánea al guardar, usa identidad de nota y evita operar dos veces mientras un botón espera.
4. Solución razonada: compara [app.js](../app.js); normalize valida filas; transaction espera confirmación; persist distingue medios; selectNote y renderList actualizan controles; el editor no pierde modificaciones pendientes al seleccionarlas.

## Evaluación y referencia rápida

Explica diferencia entre éxito de petición y transacción, por qué no alternar medios silenciosamente, y cómo demostrar persistencia tras recarga. Verifica rúbrica, consola, foco, teclado y 320, 375, 390, 768, 1024, 1366 y 1920 px. La evidencia automática no acredita dominio.

Referencias: [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API), [IDBTransaction](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction), [Blob](https://developer.mozilla.org/en-US/docs/Web/API/Blob).
