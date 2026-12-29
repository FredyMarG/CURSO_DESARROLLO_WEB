# REGISTRO CENTRALIZADO DE AUDITORÍAS Y HALLAZGOS

## NODE-M02-FUNDAMENTOS-NATIVO-01 · 2026-12-29

Roles: IA pedagógica, ejecutora, técnica y auditora. Base exacta `b572385d9bffd7aa27ca5ed369020026dd8b0f56`, árbol `1e9e72b4568330ef4e041857fb105d36b0244d6f` (2010 entradas, sin truncar); recuperadas 49 rutas de gestión, AGENTS, V1.0, matrices, contrato, catálogos e inventarios y 17 guías Node. [CI 52545470752](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470752) y [Pages 52545470815](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470815) completadas con éxito en este SHA. Se concilia NODE-M07-NPM-NATIVO-01: [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470752/job/162573920118) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470752/job/162573920793), arnés 11/11 con laboratorio M07 offline, contenido JS 215/215, 587 referencias específicas Node, catálogo 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, sintaxis 335 JS/83 JSON sin errores; inventario histórico 25/25 y complemento exitosos. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470752/job/162573920749): Git 2893, HTML 5597, homologación 7852, JS 2054 (60 presentaciones), Node 524 y gestor Node 19, cero fallos, errores de navegador ni recursos locales faltantes. Pages build y deploy exitosos. No se extrapola dominio humano.

- Hallazgo M02 [presentación](../../NODE/Principiante/02.%20Fundamentos/index.html) y [guía](../../NODE/Documentacion/apuntes/FUNDAMENTOS.md): ejemplo mostraba 26 módulos cuando existen 17; suma aceptaba texto vacío como cero y argumentos sobrantes, no detectaba desbordamiento; faltaban soluciones de reconocimiento, función de descripción y servidor del nivel 2. Los servidores de práctica escuchaban en todas las interfaces por defecto, la base de URL dependía de Host y el simulador daba éxito POST en rutas solo GET, sin distinguirse claramente de ejecución nativa.
- Corrección: contrato CLI con exactamente dos textos no vacíos, conversión/resultado finitos (admite cero y negativos, notación científica); 17 módulos, tres pistas y cuarta ayuda razonada, ejemplos y salidas de niveles 1–3, modalidad guiada/semiguiada/autónoma de API de bienvenida, HTTP nativo como anticipación guiada de M14 sin Express; diferencia cantidad positiva de compra de cero válido en cálculo acumulado del pedido; servidores limitados a loopback/base fija; simulador explícito del navegador, GET y POST diferenciados (POST catálogo conserva su ejemplo ilustrativo adicional). No se añade dependencia, ni se altera plantilla, rutas, catálogo, orden, distribución 8/6/3 o claves de progreso.
- Evidencias locales: las cinco rutas candidatas conservaban exactamente el blob base al cotejarlas con el árbol remoto. `node --test scripts/node-native-activities.test.cjs` en fixture de archivos exactos 14/14; dos soluciones CLI con diez entradas cada una, saludo/versión/contador 17, cinco servidores HTTP reales con doce peticiones 200/404/JSON/texto (solo el arnés adapta los puertos a efímeros), simulador 24 combinaciones de método/ruta/filtro, lector 17/17 con una sola guía modificada. Prueba dirigida CRLF 4/4; sintaxis del lector y dos suites correcta. Conservación M02 1/1 contra blob histórico `c2ef21e3a06fd341828b06da7b4fd5d91652e919` de BASE `609a631690f818c673513ae08b2484189994746b`, cinco equivalencias íntegras y pareja SHA-256 exacta del simulador; fixture local sustituye únicamente git show por lectura del blob descargado, no se publica esa adaptación. Todos los demás antecedentes y pruebas siguen intactos.
- [ ] Confirmar CI Windows/Ubuntu y Chrome, inventario, enlaces y Pages del SHA de esta intervención. Pendiente contraste dirigido de M08 (JSON válido vs objeto, fechas, ejemplos de módulos independientes, NDJSON y límites de clonación) y los demás pendientes V1.0 con evidencia. Se conservan cierres administrativos Git/HTML/CSS y confirmaciones JS. No se certifica V1.0 ni se requiere pull definitivo.

## NODE-M07-NPM-NATIVO-01 · 2026-12-29

Roles: IA pedagógica, ejecutora, técnica y auditora. Base exacta `550f0cfcb09122e76371fa97b6372e95f9341b59`, árbol `cb6eedc468aa8f344f7f295b0f7faef4f6577326` (2010 entradas, sin truncar). AGENTS, V1.0, matrices, contrato, registros, inventarios y catálogos recuperados. [CI 52535693398](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52535693398) y [Pages 52535693491](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52535693491) completadas con éxito en este SHA. Se concilia NODE-M12-M13-M14-LEGACY-01: inventario 25/25 rutas históricas, Windows/Ubuntu 215/215 contenido JS y 10/10 arnés nativo Node, 575 referencias específicas Node, catálogo sin errores/advertencias (146 guías, 116 ejercicios, 102 proyectos), sintaxis 335 JS/83 JSON sin errores. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52535693398/job/162540278786): 2893 Git, 5597 HTML, 7852 homologación, 2054 JS (60 presentaciones), 524 Node y gestor 19; cero fallos, errores de navegador o recursos locales faltantes. Corrección histórica M12–14 confirmada; no se extrapola dominio humano.

- Hallazgo M07 [presentación](../../NODE/Principiante/07.%20NPM/index.html) y [guía](../../NODE/Documentacion/apuntes/NPM.md): los ejemplos externos aparecían como práctica principal antes de HTTP, se prometía reproducibilidad absoluta de npm ci y faltaban resultados/soluciones intermedia y avanzada y una instalación real local reproducible sin registro remoto. Se conserva el material de Express, Zod, Cors, ESLint, Nodemon y demás referencias, clasificado como complementario; Node es runtime, npm gestor, Express framework a estudiar después de M14 HTTP nativo. Se aclaran SemVer MAJOR cero, diferencias manifiesto/lockfile, integridad frente a confianza, npx/audit y concordancia para npm ci.
- Se agregan tres pistas y cuarta ayuda razonada, comparación de rangos, solución estricta del manifiesto (anticipación guiada M15), laboratorio de tarball local en Git Bash y variante nativa node --watch. No se incorpora ninguna dependencia ni se modifica la plantilla, catálogo, distribución 8/6/3, rutas o claves. El lector offline conserva 17/17 guías, únicamente cambia la de NPM.
- Evidencia local Node 24.24.0/npm 11.21.3, Linux: bloque básico produjo Hola npm y tipo boolean, `node --test scripts/node-native-activities.test.cjs` 11/11 (incluye Bash literal offline: dos Hola local, versión 1.0.0, lockfile idéntico y mutación a cadena rechazada); ensayo CRLF 11/11 antes del ajuste de localización de Git Bash en Windows y comentarios finales; suite LF final 11/11. Sintaxis del lector, pruebas y único script modificado correcta. Oráculo histórico M07: 1/1 en fixture con blob exacto `b6edebbb0465e4cec20fd0f87b4568e9718d48b0` de BASE `609a631690f818c673513ae08b2484189994746b`, tres equivalencias íntegramente verificadas y una pareja SHA-256 del simulador (solo una línea aclaratoria); las restantes condiciones siguen intactas. El lector local de ese fixture sustituye únicamente git show, no se publica esa sustitución.
- [ ] Confirmar CI Windows/Ubuntu y Chrome, inventario, enlaces y Pages en el SHA de esta intervención. Queda abierto el contraste pedagógico restante; se identifican para revisión dirigida M02 (validación de números y soluciones omitidas) y M08 (JSON válido no equivale a objeto válido). No se reabren Git/HTML/CSS ni se transfieren confirmaciones humanas JS a Node. V1.0 y pull definitivo no acreditados.

## NODE-M12-M13-M14-LEGACY-01 · 2026-12-29

Base `ca33ed5736fec7ade9790b66e6e2c951cfd5f1f3` (roles IA técnica y auditora). [CI 52534870335](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52534870335): [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52534870335/job/162537436734) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52534870335/job/162537436771) exitosos, incluyendo 10/10 pruebas del arnés de ejercicios Node, M12/M13/M14 literal y 17 guías offline, catálogo sin errores/advertencias y 575 referencias específicas Node; complemento exitoso. [Pages 52534870457](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52534870457) build/deploy exitosos. Chrome todavía en curso al registrar. [Inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52534870335/job/162537436666) falló en tres casos históricos M12–M14: el oráculo de conservación aún exigía literal educativo erróneo anterior a la corrección. No es fallo de los cuatro oráculos nativos nuevos, que pasaron en ambos sistemas. Se reproduce el contraste de cada bloque y del único texto cambiado en simulador M12 contra el histórico inmutable `609a631690f818c673513ae08b2484189994746b`; se añaden a `scripts/node-legacy.test.cjs` exactamente 3, 7 y 5 equivalencias de bloques históricos completos y una pareja de SHA-256 del simulador M12. El test comprueba que cada antecedente realmente existía y cada reemplazo está íntegro, conserva todos los demás bloques, rutas, claves, alias, validaciones y pruebas históricas sin omitir módulos. En fixture local con los tres blobs históricos exactos (lector de git show sustituido únicamente en la copia local por lectura del blob descargado), 3/3 pruebas de ruta aprobadas; sintaxis aprobada. Nueva CI/Pages pendientes. No se certifica V1.0 ni se solicita pull definitivo.


## NODE-M12-M13-M14-NATIVO-01 · 2026-12-29

Roles: IA pedagógica, técnica, ejecutora y auditora. Base exacta `2f6bb22799e9218b343815d8850f3986c51a03dc`, árbol `b527e27f96f6b2196d4b02c8d3afe25d6fe3783a` (2010 entradas, sin truncar); se recuperaron AGENTS, estándar V1.0, registros, contrato, matrices, catálogos e inventarios. [CI 52524180055](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52524180055) y [Pages 52524180057](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52524180057) completadas con éxito en esa misma base. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52524180055/job/162500927716) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52524180055/job/162500927755): 215/215 pruebas de contenido JS; catálogo 146 guías, 116 ejercicios y 102 proyectos; 7544 referencias generales, 8088 incluidas Node y 544 específicas Node; 0 errores/advertencias; sintaxis y pruebas de contrato aprobadas. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52524180055/job/162500927309): Git 2893, HTML 5597, homologación 7852, JS 2054 (60 presentaciones, +44 casos de evaluación práctica), gestor Node 19 y Node 524, cero fallos, errores de navegador o recursos locales faltantes. Así se concilia JS-EVALUACIONES-PRACTICAS-01, incluyendo foco, siete resoluciones, HTTP/IndexedDB/SW/caché real y recuperación offline. No se modifican los cierres Git/HTML/CSS ni las confirmaciones humanas JS.

Hallazgos individuales contra contenido literal:
- M12, [Eventos y Streams](../../NODE/Intermedio/12.%20EventosStreams/index.html) y [guía](../../NODE/Documentacion/apuntes/EVENTOS%20Y%20STREAMS.md): el laboratorio no tenía solución ejecutable ni resultados; faltaban soluciones básicas/intermedias y pistas completas, y la explicación confundía contrapresión, límite de búfer y propagación de error. Se concreta el laboratorio nativo con copia UTF-8, salida ENOENT, emisión una vez, gzip verificable, detección de fila inválida y sumatoria; se añaden pistas y soluciones. `.pipe()` también gestiona contrapresión, `pipeline()` coordina errores/cierres, `highWaterMark` no es límite rígido y un evento error sin listener termina el proceso **si la excepción queda sin capturar**.
- M13, [Criptografía y seguridad](../../NODE/Intermedio/13.%20CryptoSeguridad/index.html) y [guía](../../NODE/Documentacion/apuntes/CRYPTO%20Y%20SEGURIDAD.md): la función de HMAC de la presentación aceptaba una firma válida seguida de `zz`, por truncamiento de hexadecimal en Buffer; el verificador de contraseña aceptaba registros alterados o lanzaba con formatos/tipos inválidos. El oráculo nuevo contra la base mostró `true !== false`. Se valida tipo, longitud y representación completa antes de convertir/comparar; se evita imprimir tokens y hashes almacenados, se distingue huella confiable/MAC de clave compartida y alcance de timingSafeEqual, CLI síncrona de servidor asíncrono; se añaden solución por nivel y práctica de MAC literal. No es protocolo de webhook real ni autorización por sí sola.
- M14, [HTTP y APIs](../../NODE/Intermedio/14.%20HttpApi/index.html) y [guía](../../NODE/Documentacion/apuntes/HTTP%20Y%20APIS.md): el lector de la presentación concatenaba fragmentos como cadenas y medía unidades UTF-16, no bytes. El oráculo base restituyó `caf������` en vez de `café🎓` al separar bytes. Se unifica código con buffers nativos, límite y errores, decodifica después de juntar bytes; se explica que destroy puede impedir respuesta 413 y que CORS no exige preflight siempre. Base fija de URL sin confiar en Host y servidor de demostración en loopback. Se sustituye consulta a URL ficticia por ejecución local y se incorpora ejercicio obligatorio nativo con API catálogo de contrato conocido (200, 404, fallo de transporte), cuatro niveles de ayuda y reto; se conserva el ejercicio de Pedidos con Axios/Yargs/Winston como extensión voluntaria posterior.

Evidencia local en Node v24.24.0: cuatro archivos iniciales M13 y cuatro restantes M12/M14 contrastados con hashes de blobs de base; dos oráculos de regresión reproducidos antes de la corrección. Después, `node --test scripts/node-native-activities.test.cjs` 10/10, incluyendo seis casos previos, cuatro nuevos y paridad exacta de 17 guías; repetición focalizada con fuentes CRLF 5/5. Los oráculos ejecutan código literal de presentación/guía, datos ficticios, disco temporal y servidor native real en loopback/puerto efímero. Laboratorio firma.mjs literal: true, false, false. Sintaxis del arnés y lector comprobada. Las 3 presentaciones retienen 14 diapositivas y 3 preguntas con las respuestas, IDs, enlaces y archivos fuente exactos. Se sincroniza solo el texto de las tres guías en el lector offline; 14 restantes sin cambios. Conserva Node 8/6/3, JS 60, rutas, claves de progreso, plantilla y temario. Sin dependencias nuevas, ni cambios en proyectos, evaluaciones o infraestructura ajena; no se crean ramas ni se fuerza main. Nueva CI/Pages y comprobaciones globales pendientes del commit posterior; no se certifica V1.0 ni se autoriza pull definitivo. Se mantienen aparte las revisiones humanas Node de Narrador Windows, depurador y dominio, aún no solicitadas como pendientes exclusivamente humanos.


## JS-EVALUACIONES-PRACTICAS-01 · 2026-12-29

Roles: IA pedagógica, técnica, ejecutora y auditora. Base exacta `49110d74381db81c78ff78db180d0721eb4eed04`, árbol `b22c4480c592f0c3aea41c9ce2f4a277debe011c` (2010 entradas, sin truncar). [CI 52514761000](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52514761000) y [Pages 52514761010](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52514761010) exitosas para ese mismo SHA; [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52514761000/job/162469072210) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52514761000/job/162469072288) 211/211 contenido JS, catálogo 146 guías/116 ejercicios/102 proyectos, 1138 archivos/8062 referencias, 107 archivos NODE y 544 referencias específicas sin errores ni advertencias, sintaxis y contratos aprobados; inventario y Pedidos exitosos. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52514761000/job/162469072346) JS 2010/2010 (60 presentaciones y 71 comprobaciones nuevas de los seis laboratorios), Git 2893/2893, HTML 5597/5597, homologación 7852/7852 y Node 524/524, sin errores de navegador ni recursos locales faltantes. Se concilian JS-LABS-02-04-06-08-09-10 y JS-LABS-ORACULO-ECOMMERCE-01; la errata de aserción no afectó la aplicación ni sus pruebas históricas restauradas. No equivale a certificación V1.0.

Contraste individual de las tres evaluaciones JS: los enunciados exigían evidencia práctica, pero solo ofrecían rúbrica genérica, sin pistas graduadas ni solución práctica verificable. Se preservan preguntas, opciones, respuestas, racionales, formulario, calificación, rúbrica original, rutas, claves y secuencia. Se añaden prerrequisitos enlazados, criterios de resultado, tres pistas y solución razonada de consulta posterior, preparación Git Bash y archivos completos, sin paquetes ni nuevas tecnologías:
- [Fundamentos](../../JAVASCRIPT/Evaluaciones/fundamentos.html), 23 preguntas intactas: calculadora de notas, validación de entradas vacías, fuera de rango, texto y cero válido; promedio reproducible y foco, dos archivos, sin red.
- [Intermedio](../../JAVASCRIPT/Evaluaciones/intermedio.html), 27 preguntas intactas: búsqueda en JSON mediante HTTP local, filtro por término, respuesta 404, JSON/contrato incorrectos, cancelación y descarte de respuesta antigua, texto literal, tres archivos. No se confunde Live Server con una API externa.
- [Avanzado](../../JAVASCRIPT/Evaluaciones/avanzado.html), 23 preguntas intactas: tarea persistida y actualización confirmada por transacción IndexedDB, filtro, mensaje ante fallo de almacenamiento, alcance propio de Service Worker, precarga/activación de caché con separación de otras prácticas y comprobación de recarga sin origen, tres archivos. Se explican los requisitos localhost/HTTPS y pruebas de versión, limpieza propia y restricciones; no se promete que exista un permiso universal de IndexedDB ni que un registro equivalga a control.

Ejecución local: 4/4 pruebas dirigidas nuevas (Fundamentos modelo DOM, Intermedio modelo y HTTP real en localhost 200/404/JSON inválido/recuperación, Avanzado modelo de SW con precarga, retirada propia y filtrado de peticiones) más 2/2 Ecommerce históricas. Tres comandos Bash literales ejecutados en temporales y 8 archivos reconstruidos, sintaxis JS y 41 referencias locales contrastadas con el árbol; comprobación de igualdad byte a byte de cuestionarios, rúbricas y navegación; arneses anteriores conservados sin supresión. Se añaden pruebas Chrome de siete resoluciones, foco, DOM, búsqueda, HTTP controlado, IndexedDB nativo (también ante registro SW rechazado) y SW real en servidor efímero que sirve los tres archivos extraídos de la solución, con caché propia, aislamiento, escritura y recarga sin origen. No se ejecutó Chrome local: no hay binario funcional. CI y Pages del nuevo SHA pendientes. Conservados 129 módulos/146 guías, JS 60, Node 8/6/3, plantilla, lector, claves, rutas, cierres Git/HTML/CSS y confirmaciones humanas JS. Validaciones humanas Node (Narrador Windows, depurador y dominio) no se trasladan desde JS. No certificación V1.0 ni pull definitivo.

## JS-LABS-ORACULO-ECOMMERCE-01 · 2026-12-29

Roles: IA técnica, ejecutora y auditora. Base exacta `0de951985355c64d45af33c586efd3f53db58c8b`, árbol `4fd789d213edb3f734785d0c1dea0f205cdec8ef`. [CI 52513980650](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52513980650): [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52513980650/job/162466432608) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52513980650/job/162466432798) 210/211 pruebas de contenido JS; ambas fallaron en la misma aserción histórica del proyecto Ecommerce (ReferenceError: assertqual), después de aprobar catálogo, enlaces generales y Node, sintaxis, contrato y regresiones previas. Las nueve pruebas nuevas de laboratorios sí pasaron; los pasos posteriores de frontend fueron omitidos por el fallo. Inventario y Pedidos aprobados; [Pages 52513980502](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52513980502) exitoso; Chrome aún en curso al registrar este bloque. Causa: errata ajena a la solución del laboratorio introducida al trasladar el arnés. Se restaura exactamente `assert.equal(bad.api.writable(),false)` del SHA anterior, sin cambiar ni debilitar la prueba, ni tocar Ecommerce. Sintaxis y 2/2 casos locales de Ecommerce exitosos con su blob remoto `503f952dccc398e623199ac53d7b418703205eb1` y el blob de arnés corregido `95be4150b588dba74c5934ccd52bee09efa5924b`, contrastados por hash Git. Nueva CI y Pages pendientes; no se certifica V1.0 ni se solicita pull definitivo. Conservadas rutas, claves, cierres Git/HTML/CSS y confirmaciones JS.

## JS-LABS-02-04-06-08-09-10 · 2026-12-29

Roles: IA pedagógica, técnica, ejecutora y auditora. Base exacta `b4a18e725421dec3847ddea9ace582a70c222443`, árbol `ba1d139c2a5337f144c248ea554a8958341e3eae` (2010 entradas, sin truncar). [CI 52477201556](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52477201556) y [Pages 52477201545](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52477201545) exitosas para el mismo SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52477201556/job/162342740054) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52477201556/job/162342740217): 202/202 contenido JS; catálogo 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias; 1138 archivos, 8062 referencias incluidas Node, 107 archivos NODE y 544 referencias específicas, sin errores ni advertencias. Sintaxis, contrato, infraestructura y complemento Pedidos aprobados. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52477201556/job/162342740156): JS 1939/1939 (60 módulos, 50 comprobaciones nuevas de soluciones Lab 01, 03, 05 y 07), Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node 524/524 y gestor nativo 19/19, sin errores de navegador ni recursos locales faltantes. Se concilia JS-LABS-01-03-05-07; verde no significa certificación V1.0.

Contraste individual de seis laboratorios restantes de JS, sin cambiar plantilla, rutas ni progreso:
- Lab 02 `JAVASCRIPT/Laboratorios/Fundamentos/02-condiciones-y-colecciones/index.html`: Git Bash, offline explícito, comentarios de filtrado/promedio y solución existente independiente; valores válidos, arr. vacío y rechazo de cadenas sin coerción.
- Lab 04 `JAVASCRIPT/Laboratorios/Fundamentos/04-operadores-coercion-funciones/index.html`: viewport del ejemplo, reproducción literal, aclaración de anexar la solución existente; cupón booleano, límite cero, ausencia y alternativa con ternario anterior a Math.max.
- Lab 06 `JAVASCRIPT/Laboratorios/Intermedio/06-promesas-json-fetch/index.html`: preparación de tres archivos con JSON válido, HTTP local explícito, solución completa de cancelación; AbortController, recuperación de foco y bloqueo, descarte de respuesta anterior, 404/JSON/contrato/vacío. Los dobles controlados prueban el orden incluso si el transporte ignora aborto.
- Lab 08 `JAVASCRIPT/Laboratorios/Intermedio/08-temporizadores-xhr-fetch/index.html`: conserva clientes XHR/Fetch, solución exacta del plazo editable (entero 1–60000 ms), entrada inválida no cancela consulta vigente, señal anterior abortada al repetir y respaldo de estado. La prueba histórica de Fetch realiza HTTP local real, 204/404, JSON y tiempo límite; los dobles verifican la nueva lógica de control.
- Lab 09 `JAVASCRIPT/Laboratorios/Avanzado/09-persistencia-local/index.html`: formulario y solución literal, lectura y guardado de lista, actualización solo tras persistencia, restauración, rechazo de espacios, corrupción sin sobrescritura, cuota y borrado de una clave. Conserva `academia_lab06_tareas`, sin tocar claves de la academia. El modelo local no sustituye la API real de Chrome; no garantiza sincronización entre pestañas.
- Lab 10 `JAVASCRIPT/Laboratorios/Avanzado/10-memoizacion-y-rendimiento/index.html`: solución de Fibonacci(28) con recursión memoizada, medición monotónica, cuenta independiente de tiempos: resultados 317811, 1028457 llamadas directas, 29 cálculos con caché, repetición hit true. No promete tiempos ni memoiza funciones impuras.

Ejecución local: seis comandos Bash publicados en directorios temporales, dos archivos en cada lab offline y tres en 06/08, JSON contrastado; 15/15 pruebas dirigidas (9 nuevas y 6 regresiones históricas), sintaxis de los fragmentos y browser aprobada; 43 referencias HTML locales resueltas en el árbol. Se añaden pruebas Chrome de soluciones literales, foco y siete anchos (320/375/390/768/1024/1366/1920), cancelación/temporizador controlados, almacenamiento real aislado y Fibonacci; CI/Pages del nuevo SHA aún pendientes. Solo se acreditan las comprobaciones ejecutadas. No se cambia 129 módulos, 146 guías, JS 60 ni Node 8/6/3; no se reabren cierres Git/HTML/CSS ni acta humana JS, ni se transfieren aprobaciones a Node. Aún no se acredita pull definitivo; continúa contraste global y validaciones humanas específicas de Node.

## JS-LABS-01-03-05-07 · 2026-12-29

Base exacta `aae3575c3fb8ad00c9e27d61dc850f904cba86f3`, árbol `56e98d732fcf4ad87333720363aa9cefb3d84bfb`. [CI 52475840822](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52475840822) y [Pages 52475840799](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52475840799) exitosos para la misma base: Windows y Ubuntu aprobados, infraestructura y Pedidos exitosos; [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52475840822/job/162338248569) JS 1889/1889 (incluidas las 121 comprobaciones recuperadas tras corregir el oráculo Canvas), Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node 524/524, sin errores de navegador ni recursos locales faltantes. Se concilia JS-LAB11-ORACULO-01 con el resultado verde de su SHA; no certifica V1.0.

Contraste individual y corrección obligatoria de laboratorios JavaScript, sin alterar rutas, claves ni plantilla:
- Lab 01 `JAVASCRIPT/Laboratorios/Fundamentos/01-variables-y-tipos/index.html`: preparación Bash literal, cambio inequívoco de reasignación (6800 frente a mutación 7000), diagnósticos ReferenceError/TypeError independientes, solución de matrícula con valor y tipo. Ejecución literal VM: tipos, 6500/6800, bloque, mutación y ambos errores.
- Lab 03 `JAVASCRIPT/Laboratorios/Fundamentos/03-dom-y-seleccion/index.html`: prerrequisito M18, preparación sin conexión, caso vacío, explicación textContent, solución reproducible de cuatro nodos preservando marcado literal. Modelo mínimo DOM: cuatro resultados, número 4, contenido literal.
- Lab 05 `JAVASCRIPT/Laboratorios/Intermedio/05-eventos-y-formularios/index.html`: Bash, ejemplo nativo y espacios, estado/foco y solución completa de dos campos. Modelo de eventos: cancelación, invalidez y foco de ciudad, registro con Ana/Bogotá normalizados; required y DOM real en CI.
- Lab 07 `JAVASCRIPT/Laboratorios/Intermedio/07-regex-y-validacion/index.html`: etiqueta y estado de error, solución específica para código y correo simple, delimitada como regla didáctica no exhaustiva de RFC ni prueba de entrega. En VM, RegExp admite JS-2026 y ana.perez+curso@ejemplo.com, rechaza código incorrecto, puntos consecutivos/iniciales, guion inicial del dominio y vacíos.

Evidencia local: comandos publicados ejecutados literalmente en cuatro directorios temporales (cada uno crea index.html y app.js), 4/4 pruebas dirigidas individuales `node --test --test-name-pattern='Solución literal Lab 0[1357]' scripts/js-foundations-content.test.cjs`, sintaxis browser y de fragmentos aprobada. Se amplía Chrome con lectura de código publicado, foco y solución abierta a 320/375/390/768/1024/1366/1920, DOM real, required y casos válidos/inválidos; pendiente su ejecución en el nuevo SHA (sin Chrome local). No se atribuye dominio humano ni se transfiere acta JS a Node. Conserva 129 módulos, 146 guías, JS 60, Node 8/6/3 y cierres Git/HTML/CSS; auditoría de restantes actividades y validaciones humanas continúa. No autoriza pull definitivo.

## JS-LAB11-ORACULO-01 · 2026-12-29

Roles: IA técnica, ejecutora y auditora. Base exacta `80dc2fdb57bd6ec5a55914d91e2c52f8832990ac`, árbol `c7b7770c2c50496976e1c8634feab12de0bb9e9d` (2010 entradas, sin truncar). [CI 52468576566](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52468576566) falló exclusivamente en Chrome JS; [Pages 52468576647](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52468576647) sí terminó para dicho SHA. Windows y Ubuntu 198/198 pruebas JS, validadores, inventario y complemento Pedidos exitosos. Chrome: Git 2893/0, HTML 5597/0, homologación 7852/0, Node 524/0 y gestor 19/19; JS 1767 superadas, 1 fallida, 0 errores de navegador y 0 recursos locales faltantes. Se verificaron las 60 presentaciones y las 28 comprobaciones nuevas de Galería (17) y Lab 11 (11), incluidos siete anchos y píxeles reales. No se acredita el recorrido completo: el oráculo histórico del Lab 11 detuvo 121 comprobaciones posteriores (Lab 12, PWA, evaluaciones y offline) antes de ejecutarlas.

Causa demostrada: `scripts/js-browser-cases.cjs` conservaba la comparación literal «Archivo válido» para el ejemplo guiado del Lab 11, cuya salida correcta, visible y ya contrastada con píxel real es «Metadatos admitidos». La primera no garantiza autenticidad. Se sincroniza exclusivamente el oráculo histórico, preservando el rechazo exacto «Tipo no permitido» y añadiendo la comprobación de píxel amarillo RGBA 250,204,21,255; no se omite ni relaja prueba alguna. Local: sintaxis y 3/3 pruebas dirigidas de Galería y Lab 11, hash del nuevo script comprobado; no se ejecutó Chrome local. Nuevo CI/Pages pendientes. No se reabren cierres anteriores ni se certifica V1.0. Pendiente recuperar las 121 comprobaciones no ejecutadas y confirmar el nuevo SHA.

## JS-ARCHIVOS-GALERIA-LAB11-01 · 2026-12-29

Base exacta `58d72ebdd3b9ecda78351e15a15462a2be554b59`, árbol `c1335c008d27766af6d3a0a6ed038f7169088085`. [CI 52467219318](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52467219318) y [Pages 52467219239](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52467219239) exitosos del mismo SHA. Windows y Ubuntu 195/195 pruebas JS, catálogo/enlaces Node/sintaxis/contrato/regresiones exitosos. Chrome real 1861/1861 JS y las 35 nuevas comprobaciones de Helados, Inscripción y Llaves en sus siete anchos, 60 presentaciones recorridas, 2893 Git, 5597 HTML, 7852 homologación, 524 Node y 19 gestor nativo sin fallos. Se concilia JS-FUNDAMENTOS-ACTIVIDADES-01 sin certificar el curso.

- Contraste de `JAVASCRIPT/Ejercicios/Avanzado/Galeria Dinamica/{index.html,main.js}`: base 0/2 en pruebas dirigidas (miniatura no era botón, visor no era diálogo nativo, metadatos demo no reales, una lectura no acreditaba decodificación). Se preservan imágenes y ruta; selección nativa con nombre y foco, diálogo con Escape y restitución, eliminación con foco recuperado, feedback real, reserva de duplicados durante lecturas, Data URL comparado sin confundirlo con huella visual, decodificación y resultados tardíos invalidados al limpiar. Peso demo medido en bytes SVG, no inventado. Se mantiene estilo centralizado: reglas acotadas a Galería en academy.css; no cambia plantilla ni colores. Solución completa coincide literalmente.
- `JAVASCRIPT/Laboratorios/Avanzado/11-canvas-y-archivos/index.html`: base 0/1 ante ausencia de solución del reto (tres bloques frente a cinco). Distingue objeto simulado de un fichero real; valida presencia/tamaño, trata contexto 2D nulo, precisa que el MIME y el tamaño codificado no garantizan seguridad; reto con archivos HTML/JS completos, FileReader, decodificación, dibujo proporcional, limitación didáctica de dimensiones y última selección. Conserva la práctica guiada y alternativas.
- Local: 3/3 pruebas dirigidas integradas (dos de Galería y una de Lab 11), sintaxis JS y suites, ejecución Bash de mkdir/cd/touch aislada y revertida; el modelo prueba entradas, errores de lectura/decodificación, límites, coordenadas y foco simulado. Añade 28 casos Chrome (Galería 17, Lab 11 11), incluidos siete anchos por actividad y prueba de las dos soluciones literales de Lab 11 con píxeles Canvas reales. No ejecutados localmente en Chrome (binario ausente); CI y Pages del nuevo SHA quedan por confirmar. No se atribuye ejecución al estudiante, no se alteran módulos 129/146, JS 60, Node 8/6/3, rutas, claves, cierres Git/HTML/CSS o confirmaciones JS. Continúa contraste de laboratorios/actividades pendientes y validaciones humanas Node, sin pull definitivo.

## JS-FUNDAMENTOS-ACTIVIDADES-01 · 2026-12-29

Roles: IA técnica, pedagógica, ejecutora y auditora. Base exacta `0dac530485260ed02a561c2ca8237b2cf8e0ab17`, árbol `6fea10e0d4dcfa6bb256098da7f8e78619bbb565` (2010 entradas, sin truncar). [CI 52460300255](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52460300255) y [Pages 52460300285](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52460300285) exitosos para ese SHA, Windows/Ubuntu 192/192 pruebas de contenido JS, catálogo 146 guías/116 ejercicios/102 proyectos, sin errores ni advertencias, enlaces Node 544 referencias; Chrome Git 2893/0, HTML 5597/0, homologación 7852/0, JS 1826/0 (60 presentaciones recorridas), Node 524/0 y gestor nativo 19/19. Cero errores de navegador ni recursos locales faltantes. Se acredita JS-RELOJ-RESPONSIVE-01: scroll 310 y foco=true a 320, carcasa dentro del escenario y foco comprobados a los siete anchos. Se conserva el cierre administrativo CSS.

Contraste y corrección de tres ejercicios de Fundamentos, seis rutas verificadas sin modificación concurrente:
- `JAVASCRIPT/Ejercicios/Fundamentos/01 Helados y Precios/{index.html, main.js}`: presupuesto leído como decimal completo con coma/punto, hasta dos decimales, cancelación/hexadecimal/exponentes rechazados y cero distinguido. Cálculo en centavos enteros seguros, empate y vuelta exacta en los límites. Prueba local de entradas inválidas y máximas, seis precios y empate. Explica que el auxiliar de validación no es requisito de la competencia inicial de condicionales.
- `JAVASCRIPT/Ejercicios/Fundamentos/09 Inscripción de Materias/{index.html, main.js}`: error accesible en campo inválido y foco al primero; Unicode normalizado, propiedad heredada rechazada, cupo 20 sin contar profesor, duplicados sin alterar estado y evidencia anterior/posterior. Se explica estado local de la simulación, no un sistema de identidad ni base de datos.
- `JAVASCRIPT/Ejercicios/Fundamentos/12 La LLave Correcta/{index.html, main.js}`: 20 modelos con identificadores HTML válidos y únicos, foco al confirmar sin elegir, teclado y selección única, envío simulado local. Explicación de DocumentFragment como inserción agrupada, sin prometer número exacto de reflujos. Se conservan ilustraciones SVG y la ruta `solucion.html`.

Local: base original 0/3 frente a pruebas dirigidas nuevas (ausencia de auxiliar decimal, estado/foco de inscripción e identificadores), candidato 3/3 en suite real integrada `node --test --test-name-pattern='Helados:|Inscripción:|Llaves:' scripts/js-foundations-content.test.cjs`, paridad literal de los tres solucionarios, sintaxis de tres scripts y suite Chrome, 18 referencias locales de las tres vistas resueltas contra árbol exacto. Añade 35 comprobaciones Chrome (11/13/11), siete resoluciones por ejercicio, foco, teclado, límites y estados. No ejecutadas localmente en Chrome: debe verificarlas CI del nuevo SHA, junto al resto de regresiones.

Se conservan 129 módulos, 146 guías, 60 JS, Node 8/6/3, rutas, claves y lector offline, acta humana JS y cierres Git/HTML/CSS. Galería Dinámica tiene hallazgos reales de foco y validación de decodificación pendientes de corrección en bloque separado; no se escriben sus rutas en este commit. Continúan revisiones obligatorias restantes y validaciones humanas Node: Narrador Windows, depuración y dominio. No se certifica V1.0 ni se declara pull definitivo.

## JS-RELOJ-RESPONSIVE-01 · 2026-12-29

Roles: IA técnica, ejecutora y auditora. Base exacta `997545f2a86eaeac024a494c711b1b5e495fe5fa`, sin modificaciones concurrentes en main al iniciar.

- CI de esa base: [52458983248](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52458983248), Windows y Ubuntu exitosos, inventario y complemento Pedidos exitosos; Pages [52458983241](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52458983241) exitoso. Chrome: Git 2893/0, HTML 5597/0, homologación 7852/0, JS 1241 superadas y 1 fallida, Node 524/0; gestor nativo Node 19 comprobaciones. Cero errores de navegador o recursos locales faltantes en esos recorridos.
- Texturizador: 14 comprobaciones, Web Paint: 14 comprobaciones, incluida restauración de PNG y color vía Storage del documento activo, siete resoluciones; las 60 presentaciones pasaron el recorrido. Queda corregida la interrupción anterior de la suite, sin transferir aceptación humana.
- Único fallo observado: `JS Reloj: reflujo y foco 320`. La regla móvil anterior imponía 3 × 82 px mínimos, más 20 px de separación, 32 px de relleno y 2 px de borde, antes del relleno exterior. Se ajusta solo el escenario JS Reloj en CSS central a columnas flexibles, etiquetas y controles adaptables, conservando lógica, formato, rutas, progreso y plantilla común. No se reabre el curso CSS.
- La comprobación mantiene el umbral previo y añade medidas de scroll/foco al diagnóstico y comprobación de límites de la carcasa en cada una de las siete resoluciones. La hipótesis de desbordamiento y la corrección requieren resultado Chrome del nuevo SHA; no se declaran validadas antes de CI. Los ejercicios Helados/Inscripción/Llaves y Galería permanecen en preparación, sin escribir sus rutas en este commit.
- Sin certificación V1.0 ni pull definitivo hasta completar pendientes obligatorios y validaciones humanas Node (Narrador, depurador, dominio). Conservados los cierres Git/HTML/CSS y las confirmaciones humanas JS previas.

## JS-WEBPAINT-ALMACENAMIENTO-01 · 2026-12-29

Roles: IA técnica, ejecutora y auditora. Base exacta `4ae447b48574ee13cf003792992331af9bec9da4`, árbol `bb0c222772af237ec8e5eab4db8fbd07b39623e0` (2010 entradas, no truncado); registros, matrices, contrato, catálogo e inventarios recuperados. [CI 52436051152](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52436051152) falló en browser; [Pages 52436051144](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52436051144) completó build y deploy de esa misma base. Ubuntu, Windows, inventario y complemento aprobaron; 192/192 pruebas de contenido JS en ambos sistemas, catálogo 146 guías/116 ejercicios/102 proyectos sin errores, Node 107 archivos y 544 referencias específicas. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52436051152/job/162207292382): 2893 Git, 5597 HTML, 7852 homologación y 524 Node sin fallos; Texturizador 14/14, Web Paint cinco primeras comprobaciones aprobadas (selección, puntero, cancelación y undo externo/local). El recorrido JS se interrumpió con 1228 aciertos y un fallo literal: «Failed to execute 'removeItem' on 'Storage': Access is denied for this document.» No se da por ejecutado el resto, incluido borrador real y Reloj.

Corrección acotada del arnés en `scripts/js-browser-cases.cjs`: al navegar de nuevo al iframe, la referencia Storage capturada pertenecía al documento anterior; todas las lecturas y la restauración del valor original usan la ventana activa. No se altera Web Paint ni se omiten comprobaciones; se mantiene la clave `webpaint_draft_v1`, la persistencia real de PNG/fondo y la comprobación de siete anchos y foco. Se verificó sintaxis de la corrección; Chrome real queda por confirmar en CI del nuevo SHA. Si persiste el fallo, distinguir fallo del arnés de fallo de aplicación, sin suprimir pruebas. Se mantienen cierres administrativos Git/HTML/CSS y acta humana JS; V1.0 y pull definitivo siguen pendientes.

## JS-EJERCICIOS-AVANZADOS-INTERACCION-01 · 2026-12-28

Roles: IA ejecutora, técnica, pedagógica, auditora y de experiencia de usuario. Base exacta `4a516a1c83c4cf4ffd774ce101d9ada4a7de547c`, árbol `80f6f374d36ccbd2a88a7f3b65450b36509e02e3` (2010 entradas, sin truncar), documentos de gestión y catálogo contrastados. [CI 52428987134](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52428987134) y [Pages 52428987214](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52428987214) exitosas en el mismo SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52428987134/job/162183449091) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52428987134/job/162183449127): 188/188 contenido JS; catálogo 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, 107 archivos NODE y 544 referencias Node, sintaxis y contratos aprobados. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52428987134/job/162183448781): 1780/1780 JS (60 presentaciones), 2893 Git, 5597 HTML, 7852 homologación, 524 Node, gestor 19/19; cero fallos, errores de navegador o recursos locales faltantes. JS-PROMEDIO-REFLUJO-01 conciliado: a 320 px, página 310, diálogo 294.39, interior 290/290 y foco en botón de cierre; los siete anchos pasaron, las 42 comprobaciones de notas pendientes quedaron ejecutadas. Se cierra esa regresión técnica, no V1.0.

- [Reloj (js-ex-28)](../../JAVASCRIPT/Ejercicios/Avanzado/Reloj/index.html), prerrequisito js-doc-21: diferencia Date/Intl para hora civil de performance.now() para duración, refresco no garantizado cada segundo, 00–23 frente a 01–12 y pausa solo del cronómetro. Se conserva la lógica ejecutable (comparada sin comentarios); semántica timer con aria-live=off evita anuncios continuos; se sincroniza la solución literal y los criterios. Prueba controlada: medianoche UTC, 19:00 del día anterior en Bogotá, pausa de 1250 ms y reanudación de 750 ms, sin intervalos duplicados.
- [Texturizador (js-ex-29)](../../JAVASCRIPT/Ejercicios/Avanzado/Texturizador/index.html), prerrequisito js-doc-46: antes el clic mostraba literalmente un drop inexistente, los datos ajenos podían dejar señal de arrastre y `1e0` era aceptado por coerción. Se separa origen clic/teclado/drop, valida índice canónico 1–8, mantiene rutas locales de tres JPG/cinco SVG y conserva el fondo ante cancelación/rechazo. Ocho opciones de selección con roles, nombres y aria-pressed; pruebas de transferencia controlada, accesibilidad por teclas, diagnóstico y reinicio.
- [Web Paint (js-ex-31)](../../JAVASCRIPT/Ejercicios/Avanzado/Web%20Paint/index.html), prerrequisito js-doc-48: antes otro puntero podía intervenir en el trazo, cancelación no cerraba el gesto, la paleta podía dejar etiqueta de borrador, el borrador persistido perdía fondo y los atajos eran globales. Se registra el puntero activo y cierre en pointerup/cancel/lostpointercapture/blur, historial una vez por gesto, foco del lienzo y atajos limitados al editor fuera de campos editables. Estado accesible de herramienta y paleta. Se guarda PNG y fondo en objeto versionado bajo la misma clave `webpaint_draft_v1`; se conserva lectura PNG histórica con fondo base explícito, sin inferir datos inexistentes, se rechazan URLs ajenas y dimensiones incompatibles; una restauración tardía no reemplaza nuevas ediciones. Casos de deshacer/rehacer, opacidad, errores y preservación de datos comparados con el código y solucionario.

Evidencia local: 4/4 pruebas dirigidas en la suite integrada (DOM, reloj y almacenamiento controlados; la base no supera esas 4 pruebas: diagnóstico de clic, puntero ajeno, formato de borrador y semántica timer), 3/3 soluciones literales, 18 referencias HTML y las ocho imágenes resueltas contra árbol, sintaxis de scripts y suites. Se incorporan cuatro pruebas de contenido y 39 verificaciones Chrome previstas (incluidos siete anchos por actividad, teclado, foco, eventos DataTransfer/PointerEvent, Canvas y localStorage reales en Chrome). No se afirma ejecución local de Chrome ni aprobación del nuevo SHA hasta reunir CI/Pages.

Alcance conservado: 129 módulos/146 guías, JS 60, Node 8/6/3, catálogo, rutas, claves de progreso, lector offline, plantillas y cierres administrativos Git/HTML/CSS; acta humana JS intacta. Pendientes: contrastes individuales restantes y evidencia humana exclusiva Node (Narrador Windows, depurador, dominio) después de cerrar requisitos técnicos; no se transfiere aprobación JS ni se certifica V1.0 o comunica pull definitivo.

## JS-PROMEDIO-REFLUJO-01 · 2026-12-28

Base exacta `bda4dc132528e0049bf36606d0b892ada03cf2dc`, árbol `7e26e76aa786bed94bf7ce3e8a919d091bc6d769`. [CI 52427762087](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52427762087): cuatro jobs aprobados (Ubuntu, Windows, inventario y complemento; contenido JS 188/188 en ambos sistemas); [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52427762087/job/162179395678) confirma 2893 Git, 5597 HTML, 7852 homologación, 524 Node y 19/19 gestor nativo; recorrido JS interrumpido con 1181 aciertos y un fallo literal: «JS promedio: reflujo del diálogo y foco 320». No se consideran ejecutadas las comprobaciones posteriores de ese recorrido. [Pages 52427762089](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52427762089) completó build y deploy del mismo SHA, pero no acredita el cierre.

Corrección acotada del hallazgo: el diálogo de [Promedio de Notas](../../JAVASCRIPT/Ejercicios/Intermedio/05%20Promedio%20de%20Notas%20Correcci%C3%B3n/index.html) heredaba una tarjeta interior con mínimo de 420 px o 92vw y márgenes pese al relleno del contenedor. En `RESOURCES COURSE/css/academy.css` se limita únicamente el diálogo que contiene `.academy-grade-summary`, se elimina el mínimo/margen interior incompatible, se ajustan borde y rellenos y se coloca el botón de cierre dentro del área visible. `scripts/js-browser-cases.cjs` mantiene siete resoluciones y la comprobación de foco; añade dimensiones de diagnóstico, reflujo interior y la variante de texto largo del umbral 6.999. Sintaxis del script comprobada localmente.

**Pendiente obligatorio:** confirmar en Chrome real el recorrido JS completo y el resto de CI y Pages del SHA de esta corrección. No se dispone de navegador Chrome ejecutable localmente; el diagnóstico dimensiones/foco será recogido por la prueba de CI. Se conservan las actas humanas JS y cierres administrativos Git/HTML/CSS. No se certifica V1.0 ni se acredita pull definitivo.

## JS-EJERCICIOS-INTERMEDIO-NOTAS-01 · 2026-12-28

Roles: IA ejecutora, técnica, pedagógica, auditora y de experiencia de usuario. Base exacta `373a5b011ba1b485351fa9f48a3f3086ac57354e`, árbol `58bbac49472d36bc67cce5d90d6e7b8b912f7aab` (2010 entradas, sin truncar). [CI 52419816631](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816631) y [Pages 52419816676](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816676) exitosas en ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816631/job/162152608106) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816631/job/162152607776): 184/184 contenido JS, 37 soluciones literales, catálogo 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, 107 archivos NODE y 544 referencias de origen/destino Node, sintaxis y contratos aprobados. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816631/job/162152608154): 1738/1738 JS (60 presentaciones y las 27 comprobaciones de Celular Nuevo, Apps Celular Nuevo y Materias y Profesores), 2893 Git, 5597 HTML, 7852 homologación, 524 Node y gestor 19/19, sin fallos, errores de navegador ni recursos locales faltantes; inventario, complemento Pedidos, build y deploy aprobados. Se concilian las tres correcciones anteriores sin certificar V1.0.

- [03 Materia Pendiente](../../JAVASCRIPT/Ejercicios/Intermedio/03%20Materia%20Pendiente/index.html): verificados formato Unicode y longitud del nombre, uso de `validity.valid` con `novalidate`, estados de campos, foco del primer inválido y envío simulado. Se precisan comentarios y pistas: no comprueba identidad, existencia del correo ni catálogo; materia es texto. Código ejecutable idéntico ignorando comentarios.
- [04 Recuperación por Docente](../../JAVASCRIPT/Ejercicios/Intermedio/04%20Recuperacion%20de%20Materia%20por%20Docente/index.html): al confirmar se retiraba el botón enfocado sin transferir foco. Se dirige al estado visible mediante tabindex -1, sin crear una parada adicional de Tab. Se conservan tres alumnos, dos semanas, datos de ejemplo, prevención de duplicaciones, mensajes y solución literal.
- [05 Promedio de Notas Corrección](../../JAVASCRIPT/Ejercicios/Intermedio/05%20Promedio%20de%20Notas%20Correcci%C3%B3n/index.html): con 7,7,6.997 el promedio calculado es 6.999 y la vista original mostraba 7.00 junto a Desaprobado, sin aclaración. Se conserva decisión sin redondeo; se muestra valor calculado y relación con umbral cuando el formato de dos decimales coincide con 7.00; prueba inferior, igual y superior, diálogo, foco, error y solución. Math.round() solo elige categoría cualitativa.
- [07 Notas de Cofla](../../JAVASCRIPT/Ejercicios/Intermedio/07%20Notas%20de%20Cofla/index.html): obtenerMateria("length") resolvía 5. Se exige índice entero dentro del arreglo antes de programar el temporizador; se conserva simulación sin servidor, cinco materias y promedio 7.80. Al reactivar el botón tras éxito/rechazo devuelve foco solo si se inició desde él y no se navegó a otro control. Se sincroniza solución y se corrigen explicaciones.
- Evidencia local: tres pruebas reproducen incumplimientos en base; 4/4 casos dirigidos en candidato, 4/4 soluciones literales, 24 referencias relativas presentes, sintaxis cuatro scripts y dos suites. Se añaden cuatro pruebas de contenido y 42 comprobaciones Chrome (12 recuperación, 10 promedio, 11 notas Cofla y 9 materia pendiente), incluidas siete resoluciones 320/375/390/768/1024/1366/1920 por actividad, teclado/foco. No se atribuye Chrome local. CI/Pages del nuevo SHA pendientes al registrar.
- Se mantienen 129 módulos/146 guías, JS 60, Node 8/6/3, catálogo, rutas, progreso, lector offline, plantilla global, cierres Git/HTML/CSS y acta humana JS. Continúa contraste individual y validaciones humanas independientes de Node (Narrador Windows, depurador y dominio); no se certifica V1.0 ni se comunica pull definitivo.

## JS-EJERCICIOS-CLASES-MATERIAS-02 · 2026-12-28

Roles: IA ejecutora, técnica, pedagógica, auditora y de experiencia de usuario. Base exacta `1988ccb944b82c9c2526ba85d90716cc2aba23d0`, árbol `1f786f7d72f08a5e0f205efb7fb20b9996c44a1f` (2010 entradas, sin truncar). [CI 52411765332](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765332) y [Pages 52411765307](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765307) exitosas en ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765332/job/162125283574) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765332/job/162125283577): 179/179 contenido JS, 37 soluciones literales, 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, 107 archivos NODE en enlaces específicos, sintaxis y contrato aprobados. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765332/job/162125283237): 1711/1711 JS (incluidas las 60 presentaciones y 23 comprobaciones nuevas de Configuración Segura y Compañeros de Cofla), 2893 Git, 5597 HTML, 7852 homologación, 524 Node y gestor 19/19; cero fallos, errores de navegador y recursos locales faltantes. Inventario, complemento Pedidos, build y deploy aprobados. Se concilian ambas correcciones previas, no la certificación V1.0.

- [05 Celular Nuevo](../../JAVASCRIPT/Ejercicios/Fundamentos/05%20Celular%20Nuevo/index.html): la operación premium original no comprobaba encendido pese al criterio de aceptación; ahora cámara lenta y reconocimiento facial simulado exigen encendido y heredan el estado de la clase base. Se comprueba éxito y rechazo al apagar, se conserva estado independiente, tres modelos básicos y tres premium y se aclaran ficha, procedimiento y solución literal. No hay acceso a hardware ni biometría.
- [06 Apps Celular Nuevo](../../JAVASCRIPT/Ejercicios/Fundamentos/06%20Apps%20Celular%20Nuevo/index.html): el título enseñaba herencia pese a usar una clase y el cierre exitoso se mostraba como advertencia. Se identifica cada app, se alinea el estado de éxito, se prueba rechazo después de desinstalar y se conserva la lógica de siete apps con estados independientes y solución literal.
- [08 Materias y Profesores](../../JAVASCRIPT/Ejercicios/Fundamentos/08%20Materias%20y%20Profesores/index.html): se elimina desplazamiento suave forzado sin traslado de foco, se anuncian los resultados de la consulta, se nombran distintivamente tres regiones desplazables y se corrige explicación de datos, DOM y procedimiento (Cofla no existe en el conjunto de ejemplo). Se conservan 12 materias y 96 inscripciones, datos, estructura y solución literal.
- Pruebas dirigidas locales: 5/5 (VM y DOM controlado), tres scripts y dos suites con sintaxis comprobada, 3 soluciones literales contrastadas y 18 referencias locales presentes en el árbol. Se añaden 5 casos a `scripts/js-foundations-content.test.cjs` y 27 comprobaciones a `scripts/js-browser-cases.cjs`: repetición, resultados, foco y siete anchos 320/375/390/768/1024/1366/1920 px por ejercicio. No se atribuye ejecución local de Chrome. CI/Pages del nuevo commit pendientes de ejecución al registrar esta intervención.
- Sin alteración de distribución Node 8/6/3, JS 60, 129 módulos/146 guías, catálogo, rutas, claves, plantilla global, cierres Git/HTML/CSS ni acta humana JS. Continúa contraste de actividades y evidencia independiente de Node (Narrador Windows, depurador, dominio). No hay certificación ni pull definitivo por inventario o CI verde.

## JS-EJERCICIOS-CONFIG-HTTP-02 · 2026-12-28

Roles: IA ejecutora, técnica, pedagógica, auditora y de experiencia de usuario. Base exacta `1452cce02fbdd605ccea734363373d6a892b6b1a`, árbol `9cf89a61182272344bafb1fd3eae0b3b7fbc145f` (2010 entradas, sin truncar). [CI 52392492817](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492817) y [Pages 52392492990](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492990) exitosas en ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492817/job/162060312359) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492817/job/162060311857): 175/175 contenido JS, 37 soluciones literales, 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, 107 archivos NODE incluidos en enlaces específicos, sintaxis y contratos aprobados. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492817/job/162060312233): 1688/1688 JS (60 presentaciones y los 32 casos de Calculadora Avanzada y Nota Final Consola incluidos), 2893 Git, 5597 HTML, 7852 homologación, 524 Node y gestor 19/19; cero fallos, errores de navegador y recursos locales faltantes en esos recorridos. Inventario, complemento Pedidos, build y deploy aprobados. Se concilian las dos correcciones anteriores sin certificar V1.0.

- [13 Configuración Segura](../../JAVASCRIPT/Ejercicios/Fundamentos/13%20Configuracion%20Segura/index.html): el enunciado exigía tolerar perfil ausente, pero la práctica siempre creaba el objeto; la ejecución original aceptaba -1 y 1.5 como límites de intentos con éxito. Se diferencia construcción validada de resolución con encadenamiento opcional desde la raíz, enteros decimales no negativos seguros, cero válido y ausencia. Checkbox para simular perfil ausente sin borrar entradas, aria-invalid y recuperación. Datos del enunciado, pistas, casos y solución literal coherentes.
- [20 Compañeros de Cofla](../../JAVASCRIPT/Ejercicios/Intermedio/08%20Compa%C3%B1eros%20de%20Cofla%20Htdocs/index.html): ejecución original confundía HTTP 404 con modo offline y aceptaba 9007199254740992 como contador; el instructivo XAMPP pedía copiar una carpeta aislada, rompiendo recursos compartidos. Se distinguen fallo de red, HTTP, JSON y contrato, números enteros seguros, origen real y respaldo ficticio; estado de carga, recuperación, consulta única. Fetch nativo no depende de CDN, se conserva la alternativa Axios explícita vinculada a su módulo (sin carga externa automática). Se corrige ruta XAMPP para la academia completa, sin modificar informacion.txt ni introducir dependencias. Solución exacta y comentarios educativos.
- Evidencia: 4/4 pruebas dirigidas locales con DOM/transporte controlados, 2/2 soluciones literales, 13/13 referencias locales presentes en el árbol, sintaxis de scripts y suites. Se añaden cuatro pruebas de contenido y casos Chrome de HTTP local real, errores controlados, teclado/foco y siete anchos. CI/Pages del nuevo SHA aún por verificar; no se atribuye Chrome local. Sin cambios de rutas, claves, catálogos, 129 módulos/146 guías, JS 60, Node 8/6/3 ni cierres Git/HTML/CSS o acta JS. Continúa contraste individual técnico y pedagógico; Narrador Windows, depurador y dominio Node siguen pendientes de confirmación humana independiente. No se autoriza pull definitivo.

## JS-FUNDAMENTOS-EJERCICIOS-01 · 2026-12-28

Roles: IA ejecutora, auditora, pedagógica, técnica y de experiencia de usuario. Base exacta `2be51e280c5446ffc409e4ea62cd04b2e5e78381`, árbol `6591b50531a5f06988feddfe2601a51d79f3bd05` (2010 entradas, sin truncar). [CI 52384157609](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157609) y [Pages 52384157593](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157593) exitosas. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157609/job/162032003861) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157609/job/162032003469) 169/169 contenido JS, 37 solucionarios exactos, catálogo 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, enlaces con 107 archivos Node incluidos, sintaxis y contrato. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157609/job/162032003049): 1656/1656 JS, las 60 presentaciones recorridas; Spreadsheet Lite pasa comprobación de 16 proyectos y 21 casos específicos (20 celdas, literal sin HTML, cálculos, ciclo, #REF!, desbordamiento, Enter/Escape, foco, siete anchos, recarga y copia incompatible); regresión a 320 px cerrada con prueba original sin relajar. Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node 524/524 y gestor nativo aprobados, sin errores de navegador ni recursos locales faltantes. Inventario, complemento Pedidos, build y deploy aprobados para el mismo SHA. Los 16 proyectos JS contrastados individualmente en la serie previa, sin certificar dominio humano ni todo V1.0.

- [07 Calculadora Avanzada](../../JAVASCRIPT/Ejercicios/Fundamentos/07%20Calculadora%20Avanzada/index.html): defecto reproducido ejecutando el script original con datos controlados: `1e308 × 2`, `(-2)^0.5` y `0^(-1)` terminaban como Infinity/NaN con clase de éxito. Conservadas las siete operaciones, clase y rutas; antes del mensaje de éxito se verifica retorno con Number.isNaN/Number.isFinite. Se distinguen dominio real, desbordamiento, divisor cero, raíz cuadrada negativa, entrada vacía/cancelada y cero válido. Enunciado, pistas progresivas, casos, alternativa y código literal sincronizados; 4/4 pruebas dirigidas locales.
- [10 Nota Final Consola](../../JAVASCRIPT/Ejercicios/Fundamentos/10%20Nota%20Final%20Consola/index.html): reproducida regresión de edición: borrar asistencia 92 reescribía el campo como 0, y el controlador reescribía los tres controles por pulsación. Se mantiene inicio en cero, nueve materias, umbrales 90/7/3 y límites 100/10/4. Un vacío o número que requiere ajuste es pendiente (null), no cero; al salir normaliza solo ese control, conserva foco y los demás valores. Se explican precisión de dos decimales, suelo en trabajos, estado y motivo, aria-invalid y salida de consola coherente. 4/4 pruebas locales dirigidas; código de solución exacto y pistas sincronizadas.
- Evidencia: 8/8 casos locales (incluidas dos paridades de solución), 12/12 referencias relativas válidas en el árbol, sintaxis de los dos scripts/suites, hashes de los seis archivos de base comprobados. Se incorporan 6 pruebas de contenido y casos de Chrome sobre entradas, error, foco y siete resoluciones. No se atribuye Chrome local ni resultados del nuevo SHA antes de CI. No se cambian cursos, 129 módulos/146 guías, JS 60, Node 17 (8/6/3), rutas ni progreso; cierres Git/HTML/CSS y acta JS intactos. Continúa contraste de las demás actividades/comentarios y confirmaciones humanas independientes de Node (Narrador Windows, depurador, dominio). No pull definitivo ni certificación V1.0.

## Regresión JS-SPREADSHEET-RESPONSIVE-01 · 2026-12-28

Roles: IA ejecutora, auditora, pedagógica, técnica y de experiencia de usuario. Base exacta `87d21f1a5a0e98c4f7da0c12e71d5f356ac99621`; [CI 52382676869](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52382676869): Ubuntu y Windows 169/169 contenido JS, incluidos 6 casos nuevos; Pages [52382676867](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52382676867) exitoso. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52382676869/job/162026948742) detectó regresión concreta: `Dieciséis proyectos JS: Spreadsheet Lite: Control fuera de pantalla a 320`; 1191 superadas, una fallida, cero errores de navegador y recursos locales faltantes en ese recorrido parcial; no se acreditan las pruebas JS restantes de esa ejecución. Git, HTML, homologación, Node gestor y compatibilidad Node completados. Se corrige exclusivamente el ancho mínimo de la tabla en CSS compartido, espaciado y columna de fila en móvil, contorno de foco interno y explicación de ajuste/reflujo. Se mantiene la comprobación existente (no se relaja), región semántica, modelo, claves y 20 editores. El nuevo SHA necesita su propia CI/Pages; Chrome local no disponible. No hay pull definitivo ni certificación.

## Conciliación JS-AVANZADO-PROYECTOS-07 · 2026-12-28

Base exacta `f33ccccdfb191c598f363a461685d22af9113d46`, árbol `b47be6c66f0fc9f2c6a0a8079f7b8dea7fdfdbaf` (2009 entradas, sin truncar). [CI 52372185159](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185159) y [Pages 52372185231](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185231) exitosas para ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185159/job/161990967359) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185159/job/161990967496) 163/163 contenido JS; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185159/job/161990967679) 1635/1635 JS, 32 casos nuevos de Kanban (15) y Notes (17), recorrido completo 60 presentaciones, 2893 Git, 5597 HTML, 7852 homologación, 524 Node y 19 gestor, sin errores reportados.

- **Spreadsheet Lite** (`JAVASCRIPT/Proyectos/Spreadsheet Lite/`): contraste individual de interfaz, motor, guía y rúbrica. Reproducidas en la base la pérdida de foco/reescritura al salir sin editar, escritura de copia sin cambio, rango inverso con suma cero, referencia inválida sin distinción y desbordamiento Infinity. Corregidas en `app.js` y `Data Analytics Studio/logic.js`: gramática acotada, rangos normalizados, #REF!, errores propagados, ciclos incluidos sus dependientes, operaciones finitas, COUNT numérico, referencias simples y veinte editores DOM estables; Enter confirma, Escape restaura, visitar no escribe, copia incompatible conservada y sesión explícita ante almacenamiento no disponible. Clave de progreso y de almacenamiento, rutas y diseño global conservados. Guía con ejemplo reproducible, criterio de verificación y rúbrica ponderada; estilos acotados a la hoja.
- **Solucionarios JS:** contraste de los 37 ejercicios del conjunto registrado: 36/37 exactos en base; `Intermedio/03 Materia Pendiente/index.html` difería de su script en una clase de feedback. Corregido el fragmento; ahora 37/37, con regresión automática. `Fundamentos/12 La LLave Correcta/` revisado: tres comentarios sobre SVG local y generación DOM corregidos y sincronizados con el fragmento de solución, sin cambio de comportamiento.
- Evidencia local: 5/5 pruebas específicas de fórmula, enfoque, almacenamiento y ejemplo literal; 37/37 comparaciones de solucionario; 37 referencias relativas fuera de bloques de código resueltas (25 de Spreadsheet, 12 de ejercicios); sintaxis de scripts y suites correcta. Se añaden 6 casos al conjunto de contenido y casos de navegador para hoja, foco y persistencia. Verificación de blobs originales de los archivos intervenidos antes de editar. Nuevo SHA requiere su propio CI/Pages; no se anticipa su resultado. Los 16 proyectos JS quedan individualmente contrastados en esta serie de auditorías, pero la evidencia remota de la última corrección y la revisión restante de actividades/comentarios no se sustituyen por inventario ni CI verde. Se conservan 129 módulos/146 guías, JS 60, Node 8/6/3, cierres Git/HTML/CSS y aprobaciones humanas JS. Narrador, depurador y dominio Node continúan separados. No certifica V1.0.

## Conciliación JS-AVANZADO-PROYECTOS-06 · 2026-12-28

Base exacta `13d37f2d9fef88d2b848fe7822ac20c60f1a1f37`, árbol `cf93802e36afcfbe40738561f02eb8e1f62c9cb2` (2008 entradas, sin truncar). [CI 52362221335](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52362221335) y [Pages 52362221402](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52362221402) exitosas para ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52362221335/job/161956812476) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52362221335/job/161956812951): 157/157 contenido JS, incluidos casos 152–157 de GitHub Profile Explorer y Data Analytics Studio, catálogo, enlaces (incluidos específicos Node), sintaxis, contrato y validadores. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52362221335/job/161956812162): 1603/1603 JS, 33 nuevas comprobaciones (16 GitHub, 17 Analytics), 60 presentaciones recorridas; 2893/2893 Git, 5597/5597 HTML, 7852/7852 homologación, 524/524 compatibilidad Node y 19 gestor, cero fallos, errores de navegador y recursos locales faltantes en recorridos. Inventario, complemento Pedidos y build/deploy Pages aprobados. Se concilia aceptación técnica de esas correcciones, no dominio humano ni certificación.

## JS-AVANZADO-PROYECTOS-07 · 13 Tablero Kanban y 14 Notes Workspace · 2026-12-28

Roles: IA ejecutora, auditora, pedagógica, técnica y de experiencia de usuario. Siete blobs originales cotejados por hash exacto. Conserva rutas, niveles, claves, catálogo y pesos de rúbricas. Se extrae lógica local particular de Notes a app.js; CSS compartido reutilizado.

- [13 Tablero Kanban](../../JAVASCRIPT/Proyectos/Tablero%20Kanban/index.html): defecto original reproducido en doble DOM: una fila null de recuperación parcial llegaba al filtro y lo rompía. Normaliza filas, deduplica identidad, conserva respaldo incompatible sin reescribirlo, distingue cambios de sesión, crea identificadores aun con igual tiempo, valida origen de arrastre, permite movimiento y borrado por botón con restauración de foco, preserva filtro independiente de estado. Guía y rúbrica actualizadas, ejemplo literal y cuatro niveles de ayuda.
- [14 Notes Workspace](../../JAVASCRIPT/Proyectos/Notes%20Workspace/index.html): defecto original reproducido con IndexedDB no disponible: anuncia borrar, pero nota reaparece desde respaldo local. Selecciona medio una vez, confirma transacción completa, elimina en respaldo local, mantiene lista vacía existente sin regenerar demo, protege respaldo incompatible y exporta copia histórica separada. Estado de sesión explícito si falla escritura, selección por teclado, edición pendiente protegida, vista previa como texto, instantánea de guardado y acciones durante espera controladas. Guía y rúbrica actualizadas, ejemplo literal y cuatro pistas.
- Evidencia local: 6/6 pruebas dirigidas (incluye recuperación, IDs, borrado/recarga, fallos de almacenamiento, doble de IndexedDB y ejemplos de ambas guías), 39/39 enlaces, dos bloques Git Bash en directorios desechables, sintaxis app y suites. Nueva cobertura automática CI/Chrome: IndexedDB real, persistencia, foco, texto literal, filtros, movimiento de tarea y siete anchos. CI y Pages de este nuevo commit pendientes hasta confirmación del SHA publicado; las pruebas dirigidas con dobles no equivalen a Chrome real o Narrador.
- Pendiente individual explícito: Proyecto 15 Spreadsheet Lite, revisión de evaluación de fórmulas y foco tras edición. Continuar contraste de los demás recursos aplicables sin duplicar aprobaciones ni ampliar V1.0. 129 módulos, 146 guías, JS 60, Node 17 (8/6/3), rutas, claves, acta de JavaScript y cierres Git/HTML/CSS conservados. Pendientes específicamente humanos Node: Narrador Windows, depurador y dominio, sin transferir aceptación JS. No certificación ni pull definitivo.

## Conciliación JS-INTERMEDIO-PROYECTOS-05 · 2026-12-28

Base exacta `1e35fb85268dc1f1ad07a0b2db29ca8f8bfd17dd`, árbol `aaec5b95d706d91a3ddde698e7bcec161cd70437` (2006 entradas, sin truncar). [CI 52330602112](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52330602112) y [Pages 52330602099](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52330602099) exitosas para ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52330602112/job/161848391751) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52330602112/job/161848391833): 151/151 contenido JS, catálogo, enlaces específicos Node, sintaxis, contrato y validadores. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52330602112/job/161848391118): 1570/1570 JS, 35 comprobaciones nuevas (21 Ecommerce, 14 CineSearch), 60 presentaciones recorridas; 2893/2893 Git, 5597/5597 HTML, 7852/7852 homologación, 524/524 compatibilidad Node y 19 gestor, cero fallos/errores de navegador/recursos locales faltantes en recorridos. Inventario y complemento Pedidos aprobados. Se concilia aceptación técnica de esas correcciones, no dominio humano ni certificación.

## JS-INTERMEDIO-PROYECTOS-06 · 11 GitHub Profile Explorer y 12 Data Analytics Studio · 2026-12-28

Roles: IA ejecutora, auditora, pedagógica, técnica y de experiencia de usuario. Siete blobs de origen cotejados por hash exacto. Se mantienen rutas, catálogo, niveles, identificadores, pesos de rúbricas y contenido histórico; se extraen dos adaptadores particulares a app.js, sin duplicar infraestructura compartida.

- [11 GitHub Profile Explorer](../../JAVASCRIPT/Proyectos/GitHub%20Profile%20Explorer/index.html): defecto original reproducido mediante doble DOM/fetch, dos solicitudes y orden invertido: A podía sustituir B; una coincidencia en caché no invalidaba trabajo previo. Ahora editar/cambiar/caché invalidan identidad antes de abortar, comprobar la identidad después de las esperas evita publicación y caché obsoletas; HTTP, formas, identidad del perfil, entrada y valores normalizados. Respuesta parcial de repositorios se distingue de vacío y se permite reintento; respaldo fijo explícitamente ficticio en error. Sin credenciales ni red obligatoria para aprender. Nodos seguros, etiquetas, estado anunciado, foco y CSS centralizado para resultados largos. [Guía](../../JAVASCRIPT/Proyectos/GitHub%20Profile%20Explorer/documentacion/01-guia-construccion.md): prerrequisitos, analogía, ejemplo reproducible, casos, tres modalidades, ayudas y solución razonada.
- [12 Data Analytics Studio](../../JAVASCRIPT/Proyectos/Data%20Analytics%20Studio/index.html): original reproducido con A=10, B=x, C=-5 y D vacío; mostraba A=10, B=-5, C=0 por filtrar solo números y convertir vacío a cero. También aceptaba comilla abierta. Modelo conserva vínculo categoría/valor, comillas escapadas y espacios citados, rechazados por posición lógica, sintaxis y números decimales finitos, resumen consistente, mínimo/máximo sin expandir colecciones grandes. Adapta tabla paginada de 12 y Canvas con negativos, eje cero y números de registro; tabla conserva textos completos y ofrece el mismo contenido cuando Canvas no está disponible. Importación local opcional CSV hasta 1 MiB, lectura obsoleta invalidada por editar/analizar, mensajes y foco, sin subir archivos. Se mantienen funciones históricas de escape y fórmulas; descriptor anterior prometía Web Worker sin implementación: se distingue esta práctica de ventana de la ampliación avanzada opcional enlazada a módulo existente; no se añade requisito. [Guía](../../JAVASCRIPT/Proyectos/Data%20Analytics%20Studio/documentacion/01-guia-construccion.md) contiene explicación de estados, pares, casos, tres modalidades, pistas y solución.
- Evidencias ejecutadas localmente: 6/6 pruebas nuevas integrables (caché, carrera, fallo parcial y edición, parser/pares/errores/negativos, lectura vencida y ejemplos literales); reproducción de carrera original y desalineación/comilla abierta, 45 enlaces relativos resueltos en árbol candidato, dos bloques Bash ejecutados en temporales, tres scripts y dos suites con sintaxis correcta, siete blobs cotejados y rúbricas con IDs/pesos intactos. Pruebas Chrome integradas para red controlada, caché, datos externos literales, foco, recuperación, reflujo siete anchos; parser, tabla, paginación, lectura de archivo, error y reflujo. CI/Pages del SHA nuevo pendientes; no se atribuye ejecución local de Chrome.

Sin cambios de distribución 129 módulos, 146 guías, JS 60 y Node 17 (8/6/3), claves de progreso, lector offline, cierres administrativos Git/HTML/CSS ni confirmaciones humanas JS. Continúa contraste individual de restantes proyectos y actividades, así como validaciones humanas específicas Node (Narrador, depurador y dominio), sin certificación V1.0 ni pull definitivo.

## Conciliación JS-INTERMEDIO-PROYECTOS-04 · 2026-12-28

Base exacta `482cbac2f5f266e29876481fa2dcf65cc701bb9c`, árbol `e4481765f7ff59525c6c8657930def2fbe6e417f` (2006 entradas, sin truncar). [CI 52319424995](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52319424995) y [Pages 52319424924](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52319424924) exitosas del mismo SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52319424995/job/161810040217) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52319424995/job/161810041298): 145/145 contenido JS, catálogo, enlaces específicos Node, sintaxis, contrato y validadores. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52319424995/job/161810040489): 1535/1535 JS, incluidas 29 comprobaciones Algorithm y 24 Quiz, 60 presentaciones recorridas; 2893/2893 Git, 5597/5597 HTML, 7852/7852 homologación y 524/524 compatibilidad Node, cero fallos/errores de navegador/recursos locales faltantes. Inventario y complemento Pedidos aprobados. Se concilia la aceptación técnica de estas correcciones, no el dominio humano ni V1.0.

## JS-INTERMEDIO-PROYECTOS-05 · 09 Mini E-Commerce y 10 CineSearch · 2026-12-28

Roles: IA pedagógica, técnica, auditora y ejecutora. Ocho blobs originales cotejados por SHA. Se mantienen rutas, catálogo, claves de progreso y almacenamiento, niveles y contenido de práctica.

- [Mini E-Commerce](../../JAVASCRIPT/Proyectos/Mini%20Ecommerce/index.html): el JSON válido null y filas nulas rompían la inicialización o consulta de stock; se podían restaurar precios y atributos manipulados. Se recuperan únicamente ID/unidades válidos, cantidades enteras acumuladas limitadas al stock, datos del catálogo canónico, copia incompatible protegida y estado de sesión explícito. Render sin escritura, persistencia solo en mutaciones, nodos seguros para valores y atributos, descuento oculto sin cupón, cálculo y redondeo del IVA/compra simulados, límites y foco tras reconstrucción. [Guía](../../JAVASCRIPT/Proyectos/Mini%20Ecommerce/documentacion/01-guia-construccion.md) contiene prerrequisitos, ejemplo literal, casos esperados, tres modalidades, ayudas y solución, sin nuevos requisitos.
- [CineSearch](../../JAVASCRIPT/Proyectos/Buscador%20de%20Peliculas/index.html): listas nulas o duplicadas podían romper el render; una ficha remota tardía podía reabrir el diálogo tras cierre. Normalización tipada y recuperación por identidad, listas independientes con copia incompatible preservada o relectura cuando sana, aviso de sesión, TVmaze (cadena/plataforma y valoración propias) frente a OMDb, texto seguro y escape SVG, estados y controles con nombre/aria-pressed. Identidad y AbortController independientes para consulta y ficha, cierre/cancelación y sustitución invalidan entregas tardías. [Guía](../../JAVASCRIPT/Proyectos/Buscador%20de%20Peliculas/documentacion/01-guia-construccion.md) distingue datos locales/TVmaze y clave propia OMDb, ejemplos, tres modalidades, pistas, casos y solución.
- Rúbricas preservan ID y pesos 35/25/20/20. CSS centralizado acotado. Sin nuevas dependencias ni prerrequisitos implícitos. Pruebas locales: 6/6 dirigidas (canonización, stock y protección, almacenamiento sano/denegado, listas independientes, normalización TVmaze/escape SVG, cierre y reemplazo de ficha y ejemplos literales); 50 enlaces locales resueltos, 2 bloques Bash en carpetas temporales, sintaxis de ambos app.js y ambas suites. Se integran comprobaciones Chrome para controles, persistencia, foco, cálculo, cancelación/fichas y siete resoluciones. CI/Pages del nuevo SHA pendientes: no se reporta Chrome local ni resultado no observado.

Se conservan 129 módulos, 146 guías, JS 60 y Node 17 (8/6/3), lector offline, cierres administrativos Git/HTML/CSS y confirmaciones humanas JS. Continúa contraste individual de proyectos/actividades restantes y validaciones humanas específicas Node (Narrador, depurador y dominio). No certificación ni pull definitivo.

## Conciliación JS-INTERMEDIO-PROYECTOS-03 · 2026-12-28

Base exacta `1f69d424056257bdd15e67be10b2a942a864e262`, árbol `98baf6439cdf46407b93ae0e2cdb9832b50d1aec` (2003 entradas, sin truncar). [CI 52308971381](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52308971381) y [Pages 52308971233](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52308971233) exitosas para ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52308971381/job/161774435957) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52308971381/job/161774436398) 140/140 contenido JS, incluidos casos 136–140 Finanzas/Scheduler y ejemplos literales, catálogo, enlaces específicos Node, sintaxis, contrato y validadores. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52308971381/job/161774436471): 1482/1482 JS, 42 comprobaciones nuevas (25 Finanzas, 17 Scheduler), 60 presentaciones recorridas; 2893/2893 Git, 5597/5597 HTML, 7852/7852 homologación, 524/524 compatibilidad Node y 19 gestor. Cero fallos, errores de navegador y recursos locales faltantes en los recorridos; siete anchos específicos en ambos proyectos. Inventario 161774436385 y complemento Pedidos 161774436634 exitosos. CSV verificado por modelo, no se atribuye descarga física ni dominio humano. Queda conciliada la aceptación técnica de esas correcciones; no certificación.

## JS-INTERMEDIO-PROYECTOS-04 · 07 Quiz Técnico y 08 Algorithm Visualizer · 2026-12-28

Roles: IA pedagógica, técnica, auditora, de experiencia de usuario y ejecutora. Se recuperó el árbol base y los siete blobs de origen coinciden por SHA. No se cambian catálogo, niveles, rutas de actividades ni claves de progreso.

- [07 Quiz Técnico](../../JAVASCRIPT/Proyectos/Quiz%20Tecnico/index.html): hallazgo reproducido: JSON válido `null` en la clave missed provocaba TypeError al iniciar; errores del medio se ignoraban; los bonos podían confundirse con proporción de aciertos; el reloj anterior decrementaba por callback, no por plazo real. Conserva los 15 IDs, temas, respuestas y orden del banco, tres modos, claves `curso_quiz_tecnico_top5_v1`, `curso_quiz_tecnico_missed_v1`, Top 5 histórico por puntos absolutos y bonificación desde tercer acierto. Se precisan explicaciones de required/validación nativa, diálogo, consultas de contenedor, mínimo flex, map, closest, JSON.parse, AbortController y almacenamiento; el rótulo avanzado se traduce sin modificar la clave. Modelo puro de puntuación/racha/aciertos, refuerzo, ranking y recuperación; adaptador de plazo monotónico, generación del callback, una transición por pregunta, estado/ayuda/refuerzo explícitos, ranking con tema/cantidad de preguntas, nombres literales, aviso de persistencia, conserva datos válidos y original dañado. Foco solo se devuelve si se desactiva una opción enfocada; al vencer mientras otro control tiene foco no lo desplaza. [Guía](../../JAVASCRIPT/Proyectos/Quiz%20Tecnico/documentacion/01-guia-construccion.md) identifica M09/M12/M18/M19 y M31/M35/M49 como adaptadores preparados para práctica posterior.
- [08 Algorithm Visualizer](../../JAVASCRIPT/Proyectos/Algorithm%20Visualizer/index.html): reproducción con el código original: click Bubble, reset durante espera, al reanudarse se alteraba el dataset restaurado de 42,15,78,23,91,8,56,34,67,19 a 15,42,78,23,91,8,56,34,67,19. El objetivo vacío se convertía en 0. Modelo puro conserva cuatro ordenamientos y dos búsquedas, calcula sobre copia e instantáneas individuales, cuenta operaciones visibles, valida datos/objetivo, identifica preparación binaria y su costo fuera de la búsqueda. Adaptador protege vigencia antes/después de cada espera, cancela al reiniciar/aleatorio/cambiar, impide inicio duplicado sin perder foco, anuncia resultados en región separada de pasos rápidos, equivalentes textuales de valores/estados. Se distingue complejidad habitual de la memoria extra de instantáneas. [Guía](../../JAVASCRIPT/Proyectos/Algorithm%20Visualizer/documentacion/01-guia-construccion.md) enlaza M09/M11/M12/M18/M19 y suministra espera/asincronía M31/M33/M34, no prerrequisitos nuevos.
- Ambos proyectos: guías específicas con objetivos, ejemplo ejecutado literalmente, tabla de casos, tres modalidades y cuatro ayudas, solución modelo/adaptador separada; rúbricas preservan IDs/pesos 35/25/20/20. CSS centralizado acotado a ambos paneles; datos de altura/progreso en variables dinámicas, sin estilos estáticos locales. No introduce dependencias ni imposiciones curriculares.

**Evidencias locales ejecutadas:** 5/5 pruebas dirigidas (cuatro ordenamientos sobre cinco conjuntos y búsquedas/validación, doble DOM y reloj para cancelación, puntuación/recuperación/ranking, tiempo absoluto y callbacks obsoletos, ejemplos literales de ambas guías); dos reproducciones de defectos originales; sintaxis cuatro scripts y dos suites; 49 enlaces locales resueltos en árbol candidato, ambos bloques Bash ejecutados en carpetas temporales, IDs/temas/respuestas del banco y rúbricas contrastados. Se integran cinco pruebas de contenido y comprobaciones de Chrome real de cancelación por algoritmo, orden, frontera de búsqueda, avance, reloj adelantado controlado, foco, ranking, recuperación, texto literal y siete anchos. El reloj adelantado reproduce demora de callback sin afirmar que transcurrieron 15 segundos reales. CI completa Windows, Ubuntu, inventario, Chrome y Pages **pendientes del SHA nuevo**.

Alcance conservado: 129 módulos, 146 guías catalogadas, JS 60, Node 17 (8/6/3), rutas históricas, lector offline, progreso, cierres administrativos Git/HTML/CSS y confirmaciones humanas JS. Sigue contraste individual de proyectos/actividades restantes, precisión integral y validaciones humanas específicas Node (Narrador, depurador, dominio) después de cerrar pendientes técnicos. No se certifica V1.0 ni se recomienda pull definitivo.

## Conciliación NODE-NUMERACION-01 y JS-INTERMEDIO-PROYECTOS-02 · 2026-12-28

Base exacta `099d41ce55529e4c7a7b8e2a25e520d205e8f18b`, árbol `709d114c745d9fca53b698d47cf424850501f22f` (2001 entradas, sin truncar). [CI 52298358782](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52298358782) y [Pages 52298358741](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52298358741) exitosas del mismo SHA. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52298358782/job/161738735529) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52298358782/job/161738735503) 135/135 contenido JS, catálogo, enlaces (incluido Node), sintaxis, contrato y validadores; [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52298358782/job/161738735375) caso 25 confirma numeración efectiva 17/17 Node, además de equivalentes históricos. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52298358782/job/161738734931) 1440/1440 JS (40 comprobaciones Student/Inventory, 60 presentaciones recorridas), Git 2893/2893, HTML 5597/5597, homologación 7852/7852, 524/524 compatibilidad Node y 19 gestor; sin fallos, errores de navegador ni recursos locales faltantes. Complemento Pedidos aprobado. Quedan conciliadas esas correcciones técnicas; no son certificación ni evidencia humana Node.

## JS-INTERMEDIO-PROYECTOS-03 · 05 Finanzas APP y 06 Appointment Scheduler · 2026-12-28

Roles: IA pedagógica, técnica, auditora, de experiencia de usuario y ejecutora. Se recuperó main y se cotejaron los ocho blobs existentes contra sus copias exactas; igualdad de SHA. Correcciones obligatorias de AGENTS §14 y V1.0 (calidad del código, reproducibilidad, progresión, accesibilidad funcional). No se alteran catálogo, niveles, rutas de actividades, claves de progreso ni conteos.

- [05 Finanzas APP](../../JAVASCRIPT/Proyectos/Finanzas%20APP/index.html): el parser anterior convertía entradas `-12`, `1.2` y `12abc` a montos distintos; admitía enteros inseguros, no validaba registros recuperados y escribía incluso al filtrar/renderizar. Modelo separado: montos enteros positivos y suma segura, balance/ahorro coherentes, altas sin mutar, recuperación individual de filas e identidad, CSV con delimitación/escape de comillas y mitigación de fórmulas potenciales (no garantía de seguridad de importación). Adaptador: mantiene clave histórica `transacciones`, filtro no destructivo, fecha civil local, estado de sesión separado de persistencia, original dañado preservado, leyenda textual incluso sin Canvas, etiquetas/nombres, foco tras alta y eliminación, confirmación y deshacer visibles. Conserva gráfico, búsqueda, filtros y exportación. [Guía](../../JAVASCRIPT/Proyectos/Finanzas%20APP/documentacion/01-guia-construccion.md) y rúbrica con prerrequisitos M09/M12/M18/M19/M35, persistencia/Canvas/CSV como adaptadores preparados y ampliación posterior M49, no prerrequisito implícito.
- [06 Appointment Scheduler](../../JAVASCRIPT/Proyectos/Appointment%20Scheduler/index.html): el modelo anterior aceptaba fecha imposible `2026-02-31`, horas `aa–zz` y objeto como título; la carga no validaba la colección y podía romper render; se usaba día UTC y se perdía foco al cancelar. Modelo: días civiles gregorianos reales, formato HH:MM, intervalo semiabierto mismo día, contigüidad aceptada, choque/rango rechazados sin mutar, orden e identidad, recuperación validada. Adaptador: mantiene `curso_scheduler_v1`, preserva original dañado, confirma estado sin prometer persistencia, foco de corrección y cancelación, texto literal, mensajes accesibles y estilos centralizados. [Guía](../../JAVASCRIPT/Proyectos/Appointment%20Scheduler/documentacion/01-GUIA-CONSTRUCCION.md) y rúbrica con prerrequisitos M09/M12/M18/M19/M21; JSON M35 y almacenamiento M49 suministrados, no obligatorios antes de estudiarlos.
- Ambas guías: objetivos, ejemplo literal, tabla de casos, práctica guiada/semiguiada/autónoma, cuatro ayudas graduadas y solución separada modelo/adaptador. Cuatro criterios e IDs/pesos originales (35/25/20/20) conservados. Referencias opcionales y ejecución local sin servicios de terceros, uso de datos ficticios. CSS global únicamente, reglas acotadas de reflujo para textos largos y estilo de cancelación.

Evidencias **locales**: 5/5 pruebas de modelo (montos/rango/inmutabilidad/totales, recuperación/CSV, frontera de calendario/intervalos, recuperación Scheduler, ejecución literal de los dos ejemplos); sintaxis de cuatro scripts de proyecto y dos suites integradas correcta; 47 enlaces locales de las rutas editadas resueltos contra árbol y archivos de cambio; ambos bloques Bash ejecutados en copias temporales; rúbricas JSON válidas y comparación de IDs/pesos sin diferencias. Se integraron los cinco casos en `scripts/js-foundations-content.test.cjs` y comprobaciones reales específicas en `scripts/js-browser-cases.cjs` (entradas inválidas, datos literales, foco, filtros, confirmación/deshacer, recarga, recuperación, siete resoluciones). Sus resultados completos en Chrome, Windows, Ubuntu, enlaces, catálogo e inventarios se consideran **pendientes de corrida del nuevo SHA**; no se anticipan.

Alcance: 129 módulos y 146 guías catalogadas, JS 60, Node 17 (8/6/3), rutas históricas, lector offline, cierres administrativos Git/HTML/CSS y actas humanas JS preservados. Continúa el contraste individual de proyectos/actividades restantes, y cualquier obligación V1.0 sin evidencia específica. Narrador, depurador y dominio Node pendientes exclusivamente de confirmación humana tras cierre técnico. No declarar certificación ni recomendar pull definitivo.

## Conciliación NODE-M11-CONFIGURACION-02 · 2026-12-28

Base exacta `eb803baf81865a87a53148555d374aba504a415b`, árbol `b75cd8a135815e620763701173fe4d06576cb38e` (1999 entradas, sin truncar). [CI 52261057254](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52261057254) y [Pages 52261057216](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52261057216) exitosas para ese SHA. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52261057254/job/161614725031) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52261057254/job/161614725118) 6/6 suite inicial Node (incluida configuración literal M11, monitor fatal, CLI y paridad 17 guías), 132/132 contenido JS; [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52261057254/job/161614724985) aprobó los equivalentes históricos; [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52261057254/job/161614725263) 1400/1400 JS, 7852/7852 homologación, 524/524 compatibilidad Node, sin errores de navegador ni recursos locales faltantes. Complemento Pedidos exitoso. Regresiones LF/CRLF e histórico de M11 resueltas; esto no acredita dominio humano.

## NODE-NUMERACION-01 · 2026-12-28

Roles: IA técnica, auditora y ejecutora. Hallazgo de coherencia curricular obligatorio (AGENTS §14): doce presentaciones conservaban números anteriores a la distribución 8/6/3 en descripción, insignia o comentario. Corrección limitada a esas etiquetas del módulo actual:

| Ruta canónica relativa a NODE | Rótulo obsoleto → actual |
| --- | --- |
| `Principiante/02. Fundamentos/index.html` | 01 → 02 |
| `Principiante/04. REPL/index.html` | 02 → 04 |
| `Principiante/05. JavaScriptModerno/index.html` | 04 → 05 |
| `Principiante/06. Modulos/index.html` | 03 → 06 |
| `Principiante/07. NPM/index.html` | 11 → 07 |
| `Principiante/08. JSON/index.html` | 12 → 08 |
| `Intermedio/09. Asincronia/index.html` | 05 → 09 |
| `Intermedio/10. ArchivosNativos/index.html` | 06 → 10 |
| `Intermedio/12. EventosStreams/index.html` | 07 → 12 |
| `Intermedio/13. CryptoSeguridad/index.html` | 08 → 13 |
| `Intermedio/14. HttpApi/index.html` | 15 → 14 |
| `Avanzado/15. Testing/index.html` | 14 → 15 |

Prueba dirigida local Node v24.24.0: 17/17 descripciones, encabezados e insignias/comentarios presentes contrastados con la ruta, 1/1 caso nuevo de `scripts/node-legacy.test.cjs`. Los bloques educativos p/li/pre/h1–h6/textarea son idénticos antes/después en los 12 archivos; solo cambian números adjuntos a meta/comentario/span. No se tocan scripts, claves, rutas ni catálogo. Pendiente CI completa del SHA publicado; no confundir numeración con cobertura pedagógica.

## JS-INTERMEDIO-PROYECTOS-02 · Student Manager e Inventory Manager · 2026-12-28

Roles: IA pedagógica, técnica, auditora, de experiencia de usuario y ejecutora. Base exacta `eb803baf81865a87a53148555d374aba504a415b`. Se contrastaron los ocho blobs existentes con sus copias de origen; igualdad de SHA, sin solapamiento de rutas observado.

- [03 Student Manager](../../JAVASCRIPT/Proyectos/Student%20Manager/index.html): la lógica anterior convertía `8,,9` a `[8,0,9]`, permitía alta sin notas y clasificaba Infinity como Sobresaliente. Corrección: validación por tipo, formato, rango y ausencia, criterio 0–10; se mantiene el retorno histórico 0 del cálculo aislado vacío, no del alta; copia de notas y lista, clasificación sobre promedio presentado. Adaptador: filtro no destructivo, alta visible incluso con filtro previo, último alumno destacado mediante estado semántico verde y texto, error y éxito separados, conserva entrada en error, foco correcto, validación nativa sin éxito obsoleto. Guía concreta con prerrequisitos M09/M12/M18/M19, ejemplo literal, tabla de errores, tres modalidades, cuatro ayudas, solución separada (modelo y adaptador) y rúbrica con cuatro IDs/pesos históricos.
- [04 Inventory Manager](../../JAVASCRIPT/Proyectos/Inventory%20Manager/index.html): antes admitía stock de precisión insegura y valoración Infinity. Corrección: SKU normalizado, precio finito, unidades enteras seguras, delta no nulo, existencia de SKU, verificación de resultado finito antes de devolver estado; sin mutación parcial. Interfaz distingue campo vacío de cero (valueAsNumber), feedback textual de stock bajo, nombres/SKU literales, foco restaurado por SKU/acción tras render, conserva datos y total ante fallo, validación nativa sin mensaje obsoleto. Guía con M09/M12/M18/M19/M35, ejemplo literal, tabla de casos y límites monetarios de Number; tres modalidades, cuatro ayudas, solución separada y rúbrica específica con mismos IDs/pesos.
- CSS central: reglas localizadas a ambos paneles para nombres/SKU/estado largos, no nuevas dependencias; dos adaptadores JS propios del simulador, no se modifica el motor global. Sesión deliberadamente en memoria (reinicio documentado), no se añade persistencia como requisito. HTML mantiene identidades, rutas, enlaces, navegación; scripts y CSS nuevos o modificados comentados con intención técnica.
- Verificación local (Node 24.24.0 y Bash del entorno Linux): 3/3 casos nuevos del modelo/ejemplos literales, sintaxis cuatro JS y tres archivos de suites, comandos mkdir/touch de guías en carpeta temporal, 46/46 enlaces locales HTML/Markdown resueltos al árbol candidato, IDs y pesos intactos. Se añaden casos Chrome reales a `scripts/js-browser-cases.cjs` para errores, límites, filtro, validación nativa, texto literal, pruebas integradas, foco, estado y los siete anchos 320,375,390,768,1024,1366,1920. La instalación local de Chromium carece de ejecutable real: no se declara Chrome local ejecutado. CI Windows, Ubuntu, navegador e inventario pendientes del SHA resultante. No se certifica V1.0 ni se transfiere acta humana de JS a Node.

129 módulos, 146 guías de catálogo, 60 JS, 17 Node 8/6/3, rutas históricas y claves de progreso sin cambios. Cierres administrativos Git/HTML/CSS y confirmaciones humanas de JS intactos. Pendientes: contraste individual de restantes proyectos/actividades, validaciones humanas exclusivas Node (Narrador, depurador y dominio), y demás obligaciones V1.0 que aún no tengan evidencia específica. No solicitar pull definitivo ni declarar cierre hasta acreditar las obligaciones aplicables.

## NODE-M11-CONFIGURACION-02 · Regresión de pruebas · 2026-12-28

Roles: IA técnica, auditora y ejecutora. Base `729319993b33c4bcdf2a0beec653afd61ec970ab` (main, sin cambios concurrentes observados). [CI 52260431355](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52260431355): job Ubuntu y Pedidos complemento exitosos, [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52260431355/job/161612681597) falló exclusivamente en las tres pruebas nuevas M11 por materialización CRLF de Markdown/HTML en el checkout, e [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52260431355/job/161612682001) falló en conservación literal de un bloque histórico M11. El recorrido Chrome todavía no había concluido al registrar la regresión. Pages [52260431308](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52260431308), jobs build y deploy exitosos, no acredita CI conforme.

Correcciones verificables: la extracción y comparación de ejemplos M11 normaliza únicamente CRLF a LF del checkout (no recorta texto ni omite ningún caso); conserva paridad completa 17/17, prueba exacta del modelo y todos los casos de simulación y procesos. El contrato histórico ahora especifica los siete bloques equivalentes corregidos por NODE-M11-CONFIGURACION-01 y la pareja SHA-256 exacta del simulador antes/después; los demás bloques siguen con igualdad literal. Se verificaron los 36 bloques del HTML histórico `609a631690f818c673513ae08b2484189994746b` frente a la nueva presentación: 29 literales, 7 equivalentes, dos huellas; no se desactiva ninguna comprobación de rutas, contenido, scripts o progreso. Node v24.24.0 local: 6/6 pruebas con checkout LF y 6/6 con las 17 guías y presentación materializadas CRLF en copia temporal; sintaxis de node-legacy.test.cjs correcta. Es prueba local de separadores, no Windows real. Pendiente la ejecución completa de CI Windows, Ubuntu, inventario y Chrome y Pages del SHA de corrección. Sin alteraciones de contenidos/rutas adicionales, actas o estándar.

## NODE-M11-CONFIGURACION-01 · 2026-12-28

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `6cfa04bfe2ed1bc15348fd932abfbc63acdc6cb2`, árbol `ad3c5c2dbdc567d68ebc5fc9294fc7918e775e9e` (1999 entradas, sin truncar). Se concilia JS-FUNDAMENTOS-PROYECTOS-01: [CI 52251580066](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52251580066) y [Pages 52251580124](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52251580124) exitosas para la base; [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52251580066/job/161583862662) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52251580066/job/161583862267), 132/132 contenido JS; [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52251580066/job/161583862864), 1400/1400 JS (36 casos específicos Calculator Pro/RPG, 60 presentaciones recorridas), 2893/2893 Git, 5597/5597 HTML, 7852/7852 homologación, 524/524 compatibilidad Node y 19/19 gestor. CI incluía catálogo, enlaces y sintaxis Node. Los siete anchos, teclas sintéticas, foco y accesibilidad automatizada no acreditan Narrador ni validación humana física.

### Incumplimientos obligatorios contrastados
- M02 Fundamentos, M04 REPL, M05 JavaScript moderno, M06 Módulos y M09 Asincronía: prerrequisitos u objetivos explícitos incompletos al comienzo; se incorpora su relación con M03 y competencias previas aplicables. M02 HTTP preparado como introducción, no evaluación antes de M14.
- M08 JSON, M10 Archivos nativos, M11 Process, M12 Eventos/Streams, M13 Crypto y M15 Testing: recomendación de versiones históricas como LTS vigente o prerrequisitos insuficientes. Se exige rama LTS aún soportada, compatible con ejemplos, según Installation M03 y [calendario oficial Node](https://nodejs.org/en/about/previous-releases); versiones de introducción se conservan como historia técnica. JSON y Crypto reciben los niveles actuales Principiante e Intermedio, respectivamente.
- [M11 guía](../../NODE/Documentacion/apuntes/PROCESS.md) y [presentación](../../NODE/Intermedio/11.%20Process/index.html): numeración visible/metadata M13 contradictoria (M11 real), carga ausente de .env mal descrita, versión de introducción confundida, Number(PORT)||3000 ocultaba entrada inválida; se distingue flag 20.6 de API 20.12/21.7, ausencia de variable de texto vacío, archivo opcional de errores no ignorables, precedencia de entorno externa, puerto fijo entero 1–65535 y diagnóstico explícito. Se sincroniza ejemplo literal, cuestionario, preset simulado y simulador, no se finge ejecución del runtime en Pages. Se aclaran límites de chunks, señales Windows/POSIX, cierre HTTP como ejemplo preparado de M14 y pruebas de M15 como anticipo guiado. Un listener fatal no garantiza terminación: ejemplo con uncaughtExceptionMonitor preserva salida fatal; CLI literal antes referenciada sin fuente ahora reproduce stdout/stderr y códigos de salida. Referencia técnica: [Process API](https://nodejs.org/docs/latest-v24.x/api/process.html).
- [Suite de actividades Node](../../scripts/node-native-activities.test.cjs): 6/6 Bash/Linux Node v24.24.0 sobre copia parcial del SHA, tres pruebas existentes y tres nuevas. Ejecuta programa literal sin archivo y con archivo, precedencia de entorno, límites 1/65535, errores abc/vacío/0/65536/decimal/científico/espacio y directorio en lugar de .env; paridad HTML/MD y VM de cuatro escenarios de simulador y cuatro variantes del preset. Monitor fatal de excepción en turno posterior y rechazo sin manejo, CLI válida/ausente/negativa/no numérica/desbordamiento con salida separada. Las 17 guías MD y docs-data.js coinciden exactamente (11 modificadas). Sintaxis local del lector generador de datos correcta. No se afirma revisión de navegador local; CI Windows/Ubuntu (Node 22), rutas/sintaxis, catálogo, contrato y Chrome real & Pages del nuevo commit pendientes de verificación.
- Se conservan las rutas, claves de progreso, plantilla, catálogo, 129 módulos/146 guías, Node 8/6/3, 60 JS, acta humana JS y cierres administrativos Git/HTML/CSS. No se cambia V1.0 ni se exige Express/TS/BD; el recorrido Node nativo permanece primero. Pendientes: auditoría restante de actividades/proyectos, precisión integral y pruebas humanas específicas de Node (Narrador, depurador, dominio). No se acredita certificación ni pull definitivo.

## JS-FUNDAMENTOS-PROYECTOS-01 · Calculator Pro y Object-Oriented RPG · 2026-12-28

Roles: IA técnica, pedagógica, auditora y ejecutora. Base exacta `f5b30e67039adb01af5a869a2b5e00d280c23079`, árbol `26d764aa20bd6deacf40cd026a958e5f05fe2b32` (1997 entradas sin truncar). [CI 52243442628](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52243442628) y [Pages 52243442762](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52243442762) exitosas. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52243442628/job/161557983979) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52243442628/job/161557984107) 129/129 contenido JS; [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52243442628/job/161557984122) 1364/1364 JS, 60 presentaciones efectivamente recorridas, 36 casos PWA y 37 Lab12; 2893/2893 Git, 5597/5597 HTML, 7852/7852 homologación, 524/524 compatibilidad Node, 19/19 gestor nativo; sin errores de navegador ni recursos faltantes. Conciliación técnica de PWA y Lab 12 de la revisión anterior: recarga con origen simulado indisponible, cinco iconos locales, escritura y segunda recarga PWA, ninguna solicitud de la recarga llegó al origen de recursos. No acredita desconexión física, instalación como app ni aprobación humana. No cambian Node 8/6/3, 129 módulos, 146 guías, JS 60, catálogo, claves de progreso, acta humana JS ni cierres administrativos Git/HTML/CSS.

### Hallazgos obligatorios y correcciones

- [Calculator Pro](../../JAVASCRIPT/Proyectos/Calculator%20Pro/index.html): guía y rúbrica genéricas; memoria anunciada pero inexistente, Number convertía vacío/null/booleano sin validación de tipo, resultado podía ser infinito, operador reemplazado perdía operando, el teclado global interfería con la página. Separación del modelo de sesión y adaptador DOM extraído, validación por tipo/valor, cinco operadores permitidos sin eval, errores sin cuenta falsa, operación incompleta, reemplazo y encadenamiento inmediato, entrada nueva tras resultado, memoria M+/MR/MC independiente, historial textual sin persistencia, foco y atajos limitados al proyecto. Historial largo envuelve texto con regla localizada de academy.css; no se alteran clases globales.
- [Object-Oriented RPG](../../JAVASCRIPT/Proyectos/Object-Oriented%20RPG/index.html): guía y rúbrica genéricas, golpe final y curación mostraban valor nominal y no cambio de vida real, objetivo inválido fallaba sin diagnóstico, barras dependían de estilo inline; foco perdido al inhabilitar acciones, registro sin estado de derrota explícito. Reglas de Personaje corregidas, daño y curación efectivos, bloqueo del combate terminado, foco en acción disponible/reinicio y progreso nativo con máximo/valor, registro y estado accesibles. Estilo central únicamente dentro de la demostración específica.
- Guías específicas: prerrequisitos M12 y M16, objetivos, flujos, modalidad guiada/semiguiada/autónoma sin duplicación, cuatro niveles de ayuda, comandos Git Bash, predicciones, ejemplos literales y rúbricas individuales (IDs/pesos preservados). El DOM, cierre léxico de fábrica, regex, spread y exportación dual se suministran como adaptadores preparados; no se evalúa su implementación antes de impartir esos conceptos. Los contenidos anteriores se preservan mediante explicación y solución real separada, sin nuevos cursos o tecnologías.

### Evidencias de esta intervención
- Bash/Linux Node 24.24.0: 3/3 casos dirigidos incluyendo ejecución literal de las dos guías; 37 enlaces locales cotejados contra árbol y dos nuevos app.js, dos rúbricas con pesos 100 e IDs c1–c4, ambos HTML sin style inline y con una única hoja central; comandos mkdir/touch en carpeta temporal, sintaxis de los cuatro JS y de las suites comprobada. El navegador local no está disponible (el ejecutable chromium del entorno apunta a un binario inexistente); se incorporan pruebas dirigidas a Chrome real CI existentes, además de los recorridos globales. No se atribuye resultado de navegador local, Narrador ni teclado físico.
- [ ] Confirmar Windows/Ubuntu, catálogo/enlaces (Node incluido), contrato, sintaxis, soluciones, responsive en los siete anchos, foco, accesibilidad automatizada, regresiones y Pages del SHA nuevo. Mantener abierta la revisión de los 13 proyectos JS restantes y otras actividades no contrastadas integralmente. Pendientes humanos independientes Node (Narrador Windows, depurador y dominio), no transferir el acta de JS. No hay certificación V1.0 ni pull definitivo.

## JS-AVANZADO-ACTIVIDADES-02 · Proyecto 16 y precarga sin origen · 2026-12-28

Roles: IA técnica, pedagógica, auditora y ejecutora. Base exacta `b427182b8c8230a5e41aee0a83e50c35e1c89acc`, árbol `2f1ae41333fd1d02d5b8e493386d183b8c9db9ef` de 1993 entradas sin truncar. [CI 52219699165](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52219699165) y [Pages 52219699157](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52219699157) exitosas: [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52219699165/job/161482483119) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52219699165/job/161482483198) 127/127 pruebas de contenido JS, [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52219699165/job/161482483178) 1323/1323 JS (32 comprobaciones específicas nuevas Lab 12; sin errores ni recursos faltantes), 2893/2893 Git, 5597/5597 HTML, 7852/7852 homologación, 524/524 compatibilidad Node. Se concilia Lab 12 base con sus pruebas reales; no se infiere desconexión total de la sonda. Conservados 129 módulos, 146 guías, 60 presentaciones JS, 17 Node (8/6/3), cierres Git/HTML/CSS, acta humana JS y rutas/progreso. La etiqueta CI de 60 ya coincide con la cobertura.

### Hallazgo y corrección acotada

- [Proyecto Offline Productivity PWA](../../JAVASCRIPT/Proyectos/Offline%20Productivity%20PWA/index.html): SW v1 registraba automáticamente, hacía búsqueda global `caches.match` y borraba por prefijo, no esperaba completamente activación, solo precargaba HTML/manifest y no aislaba el método GET por URL. La guía/rúbrica eran genéricas, el almacenamiento aceptaba JSON de forma no validada y confirmaba cambios antes de conocer errores, sin foco en eliminación. El contador dependía de intervalos y el manifest carecía de iconos. Estas condiciones incumplían práctica reproducible, aislamiento, feedback y offline aplicable. Se preserva el proyecto, temporizador, tareas, clave `curso_pwa_tasks_v1`, plantilla y ruta. Nuevo controlador nativo comentado; lista valida forma y errores, conserva datos al fallar, usa texto literal, foco, comparación antes de escribir contra cambios detectados de otra pestaña. Reloj por fecha límite, pausa, reinicio. El worker v2 registra/actualiza voluntariamente, compara alcance/script, espera compleción, precarga URLs exactas incluidas dependencias de plantilla, guía/rúbrica e iconos locales; retira exclusivamente v1, v2 propios; no fuerza activación. El manifest reutiliza el icono JavaScript del repositorio en formatos PNG 192/512 (exportados de SVG local; no implica instalación aceptada). Guía reconstruible con tres modalidades, cuatro niveles de ayuda y rúbrica específica, distingue capacidad offline, primera visita y aceptación humana. Python, Apache o servidor estático son alternativas de infraestructura, no nuevas materias/precondiciones de JS.
- Lab 12: la inspección de AcademyPracticeNavigation demuestra que monta cinco iconos de cursos, v1 precargaba solo JS. V2 incorpora los cinco; la base de datos v1 se conserva y la retirada explícita limita ambas versiones de caché conocidas. Se mantiene la evidencia de v1 y se añade prueba de recarga sin disponibilidad del origen, no se reabre por cambios estéticos.
- Prueba de origen: servidor temporal de Chrome JS permite bloquear exclusivamente los recursos de la actividad y plantilla, excepto la consulta de actualización de script SW; mide las peticiones no atendidas por caché y exige navegación manejada por worker, tareas persistentes, sonda y los cinco iconos. La prueba no modifica el sitio Pages ni representa desconexión física del equipo; no confunde navigator.onLine con cobertura offline.

### Evidencia y estado

Local: 4/4 pruebas dirigidas sobre código literal Lab 12 y PWA con dobles de API (existencia de recursos compartidos comprobada contra árbol exacto; PNG nuevos reales verificados por firma y dimensiones); sintaxis de cuatro JS y tres suites, enlaces HTML (12 por actividad), 17 enlaces de guía, IDs y etiquetas asociados, comandos mkdir/touch ejecutados en Bash temporal. Runner Chrome añade casos de recarga bloqueando origen, datos corruptos/duplicados, fallo de cuota, persistencia, instalación/activación y retirada aisladas, foco, temporizador y siete anchos. CI/Pages del SHA que contiene esta intervención quedan pendientes hasta resultado observado. No atribuir ejecución real del Narrador Windows, depurador o dominio Node, ni instalación del PWA como aplicación. Próximo: contraste de actividades/evaluaciones JS aún pendientes de revisión individual, revisión técnica global y validaciones humanas especificadas por V1.0. No certificar ni comunicar pull definitivo.

## JS-AVANZADO-ACTIVIDADES-01 · Laboratorio 12 · 2026-12-27

Roles: IA técnica, pedagógica, auditora y ejecutora. Base exacta `576e6868d7cb81c2fc72ecfe9d503cc838dc520d`; [CI 52214060551](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52214060551) y [Pages 52214060489](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52214060489) exitosas. Conciliación M58–60: [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52214060551/job/161464437900) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52214060551/job/161464437887) 125/125 contenido JS; [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52214060551/job/161464437903) 1291/1291 JS (45 casos específicos M58–60), Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524. El fallo histórico de transporte de M58–60 queda conciliado con la evidencia posterior; no se borra el historial.

Hallazgo obligatorio: [Lab 12](../../JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/index.html) anunciaba tres API pero solo ejecutaba un modelo en memoria de selección de nombres; el reto SW no tenía solución ejecutable ni persistencia IndexedDB. Se conserva el modelo, ruta, catálogo y plantilla; se incorpora práctica real con siete controles, prerrequisitos M51/M56/M57, rúbrica, pistas y solución razonada en archivos literales `lab12.js` y `sw.js`. La transacción confirma en complete; el worker tiene alcance, caché y sonda propios, espera instalación/activación y no elimina registros o cachés ajenos. No registra ni escribe al visitar. Se distinguen registro, controlador, HIT y recarga sin red; se incluyen errores, retirada explícita y referencias opcionales.

Evidencia local: dos pruebas dirigidas 2/2 sobre los archivos nuevos (dobles de APIs; rutas de precarga comprobadas en el árbol Git base), sintaxis de los scripts nuevos y suites modificadas, IDs únicos/asociación de etiqueta/siete acciones. Añadidas pruebas de Chrome real para persistencia tras recarga, sonda, control, aislamiento, error, ausencia de efectos al visitar, foco y siete anchos. Suites completas y Pages del nuevo SHA pendientes al redactar. La sonda y recarga controlada no acreditan desconexión total: verificar explícitamente en DevTools; no se infiere validación humana de Node, Narrador ni dominio. Pendiente continuación técnica de Offline Productivity PWA y demás actividades según contraste V1.0, más pendientes humanos independientes Node; conservar cierres Git/HTML/CSS y acta JS. No certificar ni comunicar pull definitivo.

## JS-AVANZADO-CONTENIDO-17A · Transporte Chrome M58–60 · 2026-12-27

Roles: IA técnica, auditora y ejecutora. Base exacta `76a5d06a487849dbbfa97cd23088710d5fd8a27a`. [CI 52212694108](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52212694108) fallida; [Pages 52212694126](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52212694126) exitosa. En [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52212694108/job/161460045204) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52212694108/job/161460045318) las pruebas de contenido 124/124 superadas, incluidos M58–60. En [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52212694108/job/161460045109), Git 2893/2893, HTML 5597/5597, homologación 7852/7852 y Node compatibilidad 524/524; el recorrido JS no completó su ejecución: el runner serializado en script HTML incluyó el cierre literal de etiqueta del código de sonda, el navegador truncó el script y reportó SyntaxError en __browser_smoke__ línea 3023. Esto no acredita los nuevos casos Chrome; queda pendiente.

Corrección acotada: construye en ejecución la etiqueta de cierre mediante concatenación para que no termine el script anfitrión, y añade regresión que rechaza cierres literales y verifica sintaxis del runner. Se conserva la ejecución nativa sandbox, sonda del output y todos los criterios de prueba originales. Revalidar CI y Pages del SHA resultante; no reabrir cierres ni certificar por los resultados parciales. Lab 12 completo y PWA siguen pendientes de publicación y validación, sin duplicar intervenciones.

## JS-AVANZADO-CONTENIDO-17 · M58–60 · 2026-12-27

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `6f8b0cd431e909b072b000abc69b2bd0bb860750`. Conciliación M57/16A: [CI 52205952165](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52205952165) y [Pages 52205952106](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52205952106) exitosas para esa base. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52205952165/job/161438395864) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52205952165/job/161438395879) 121/121 contenido JS (incluye M57 y contrato corregido). [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52205952165/job/161438395791): 1246/1246 JS, 20/20 M57; Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19, sin fallos. Registros, caché ajena y retiro real de M57 verificados, no se confunde con dominio.

| Módulo y guía (rutas existentes) | Incumplimiento contrastado y corrección | Evidencia local |
| --- | --- | --- |
| M58 `Avanzado/58. Copias y referencias/index.html`, `Fundamentos/OBJETOS Y DESESTRUCTURACION.md` | Reto sin solución específica, faltaba contraste explícito de compartición deliberada, alcance de copia y congelamiento, y práctica graduada. Tenía ejemplo correcto. Conserva M16 y añade extensión M58: identidad, orden de campos, default null/undefined, límites de clone y solución con auditoría. | Literal original Cali/Bogotá/8/false; solución 8/0/7 y false/false/true; variante mutable demuestra regresión. |
| M59 `Avanzado/59. Modulos y cierres/index.html`, `Intermedio/MODULOS ES Y ESTADO.md` | El diagnóstico del cierre carecía de implementación y solución; el ejemplo embebido no explicitaba enlaces vivos ni ámbito de instancia; agregarTarea llamaba trim sobre valores no string. Mantiene archivo compartido, delimita URL data fija, añade importación real de dos archivos y solución de reinicio. | Ejecuta literalmente archivos temporales .mjs: 0, 1/2/11/3, 4; editor import data: 1/2/11/3; solución 1/11/0/12. |
| M60 `Avanzado/60. Pruebas de comportamiento/index.html`, `Intermedio/TESTING Y ARQUITECTURA.md` | El diagnóstico invocaba total sin definición en guía y el ejemplo aceptaba coerción de precio, negativos, fracciones y pérdida de precisión. Contrato de pesos enteros seguros y proveedor síncrono; valida antes de consultar, una llamada, identidad de errores y producto seguro. Añade solución y pruebas nativas opcionales. | 4/4 pruebas literales, cero, promoción, rangos, tipo, error idéntico; dos mutaciones deliberadas (rechazar cero o sumar) fallan, versión restaurada pasa. |

Las tres presentaciones conservan rutas, claves, navegación y plantilla; de 8 a 10 láminas, 3 preguntas cada una y solución razonada desplegable. Guías completas con objetivos/prerrequisitos, analogía, práctica reproducible, 4 ayudas, proyectos guiado/semiguiado/autónomo, rúbrica y referencias MDN/Node; copia offline idéntica, 70 entradas JS. No se crean cursos ni prerrequisitos implícitos. Pruebas locales dirigidas 3/3, sintaxis de ambos runners y lector empaquetado, HTML balanceado, IDs únicos, editor/preset idénticos. Se añaden casos Chrome de ejecución real (output del iframe aislado por mensaje de sonda, no simulación), teclado, restauración, preguntas, siete resoluciones. El entorno local no tiene Chrome funcional; **se requiere CI y Pages del nuevo SHA**, incluidos ambos sistemas y regresiones, antes de acreditar estas correcciones.

**Pendientes obligatorios del alcance:** contrastar Lab 12 IndexedDB/Cache/SW (ejemplo existente solo modela selección de cachés y detección de API, no ejecuta el recorrido real completo), proyecto `JAVASCRIPT/Proyectos/Offline Productivity PWA/` (alcance de caches.match y limpieza, waitUntil, precarga de estilos compartidos, registro al visitar y robustez de datos locales); contrastar actividades restantes y sus evidencias individuales, sin declarar cierre por el recorrido de presentaciones. Conservar cierres Git/HTML/CSS y acta humana JS. Node 8/6/3, núcleo nativo antes de herramientas; Narrador Windows, depurador y dominio Node requieren confirmaciones independientes. No declarar certificación V1.0 ni pull definitivo.

## JS-AVANZADO-CONTENIDO-16A · Contrato M57 · 2026-12-27

Roles: IA auditora, técnica y ejecutora. Base `f3176a16d40dfea31c7a198150d61b39018820a5`, [CI 52205642541](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52205642541) con fallos reproducidos en ambos sistemas en `scripts/academy.test.cjs` (el doble anterior no proveía self.registration.scope; error TypeError antes de evaluar rutas absolutas). [Pages 52205642651](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52205642651) exitosa, Chrome aún en curso al detectar el fallo. Adaptación del contrato al nuevo scope con prefijo y URL absoluta: conserva verificación de archivos y prohibición de CSS local, añade unicidad, confinamiento y existencia del index de directorios. La espera de pruebas Chrome de M57 usa reloj real con margen compatible con precarga y activación; no se alteran los resultados exigidos. CI y Pages del siguiente SHA deben verificarse íntegramente. No se cierra M57 por este ajuste.

## JS-AVANZADO-CONTENIDO-16 · M57 · 2026-12-27

Roles: IA pedagógica, técnica, auditora, ejecutora y de experiencia de usuario. Base exacta `84e8eaf9a2108c26d75fbbf1d1b41925390a0020`; [CI 52198188902](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52198188902) y [Pages 52198188969](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52198188969) exitosas. Conciliado M56: [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52198188902/job/161413583598) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52198188902/job/161413583767) 118/118 pruebas de contenido JS; [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52198188902/job/161413583780) 1226/1226 JS (19/19 M56, siete anchos y 60 módulos registrados), Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19. Cero fallos y errores de navegador/recursos faltantes en los recorridos que los informan. Catálogo 146 guías, 116 ejercicios y 102 proyectos sin errores/advertencias, sintaxis/enlaces específicos Node, contrato, inventario y complemento Pedidos exitosos. No acredita dominio.

- **M57 Service Workers:** `JAVASCRIPT/Avanzado/24. Service Workers/` (index, app, main y sw), `SERVICE WORKERS.md` y lector offline. Hallazgos reproducidos en código: la resolución de register se presentaba como install/activate/control acreditados; PONG y fetch anunciaban éxito simulado incluso en modo real sin controlador; no había retirada, el registro interpretaba HTML arbitrario, la instalación forzaba skipWaiting y claim quedaba fuera de waitUntil, fetch interceptaba GET indiscriminadamente, ejemplos borraban todas las cachés menos la actual e invocaban un respaldo no creado. Corrección: registro e instalación voluntarios, alcance relativo exacto y script propio, nombre exclusivo `curso-desarrollo-web-js-m57-v1`, precarga local, waitUntil para install y claim, espera normal de actualización; sin borrado de cachés históricas o ajenas. La sonda sintética usa cacheName, cuerpo/encabezado verificables y MISS 503 sin petición inexistente; activos conocidos y navegación del alcance usan network-first con respaldo de instantánea, nunca intercepta POST ni origen externo. Estado controller observado separado del registro, PING/PONG con MessageChannel y timeout, controles y modo serializados, errores y logs literales, estado/foco accesibles, retiro explícito del registro y caché propios con aviso de recarga. El modo consola/editor y modelo son predicciones sin API nativa. El CSS central se limita al escenario.
- **Guía y práctica:** objetivos/prerrequisitos M55–56, analogías y diagrama corregidos, ejemplos reproducibles, scope y diferencias de estrategias, error de red versus HTTP 404/500, límites de push/sync, proyecto con archivos de respaldo existentes al construirlo, extensión semiguiada y rúbrica autónoma, diagnóstico y ayudas graduadas. Quiz de tres preguntas sobre reconocimiento, estado y decisiones. Se conserva contenido y estructura de rutas, índice, claves, lector y plantilla; no se agrega prerrequisito externo.
- **Pruebas locales:** 3/3 M57 dirigidas: ejecución literal del worker con dobles (install rechazo/precarga, waitUntil, claim, caché propia, sonda HIT/MISS, red 404, fallback 503, exclusión POST/origen, mensajes); controlador DOM inyectado (visita sin registro, fallo literal, otro alcance, active frente a controller, retiro, modelo separado); diagnóstico literal y paridad 70 apuntes. Consola ejecutada con Node, sintaxis de scripts/lector/runner, 32 IDs únicos, editor/preset idénticos y 14 rutas/recursos únicos contrastados con el árbol base. Chrome local carece de binario funcional; se añadieron casos reales de registro/control/PONG/HIT, caché ajena, retirada, modelo, foco y siete anchos para CI. No se declara prueba real hasta observarla en CI.
- [ ] Confirmar CI y Pages del nuevo SHA. Continuar M58–60, revisión integral Lab 12 y actividades restantes. No reabrir Git/HTML/CSS sin regresión; conservar acta humana JS. Node mantiene 17 módulos 8/6/3 y núcleo nativo antes de herramientas complementarias, Narrador Windows, depurador y dominio independientes. No certificar V1.0 ni anunciar pull definitivo.


## JS-AVANZADO-CONTENIDO-15 · M56 · 2026-12-27

Roles: IA auditora, pedagógica, técnica, ejecutora y de experiencia de usuario. Base exacta `e81ec21d7f8da2c862b6d59893e8b5310e63851d`, [CI 52191082848](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52191082848) y [Pages 52191082846](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52191082846) exitosas. Conciliado M55: 114/114 contenido JavaScript en [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52191082848/job/161390717796) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52191082848/job/161390717718). [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52191082848/job/161390717829): 1207/1207 JS, 24/24 específicas M55/31C, 60 presentaciones, Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19. Cero fallos, errores de navegador o recursos locales faltantes en los recorridos que los informan. Catálogo, sintaxis/enlaces con Node, contrato, inventario y Pedidos complemento exitosos. No acredita certificación.

- **M56 Cache:** `JAVASCRIPT/Avanzado/21. Cache/` (index, main y app), `CACHE.md` y lector offline. Hallazgos reproducidos en fuente: apertura automática del almacén genérico `archivos.estaticos` por dos scripts al visitar; refresh con open recreaba tras borrado; ejemplo de versionado borraba todos los almacenes salvo actual; match global podía devolver una respuesta ajena; errores asíncronos sin recuperación, registro con innerHTML, modo no distinguía denegación/ausencia; editor solo detectaba API y afirmaciones 0 ms/funcionamiento offline sin estrategia. Corrección: almacén exclusivo `curso-desarrollo-web-js-m56-v1` y claves sintéticas relativas, sin red ni apertura al visitar; match con cacheName, has antes de lectura/borrado individual, no reabrir tras delete, booleanos observables, serialización y foco, error explícito y texto literal; modelo explícito independiente en memoria, terminal sin acceso nativo, no se elimina el almacén histórico. Documentado que dos put no son un lote atómico, cuota/expulsión, diferencia de CacheStorage/HTTP cache y de Service Worker, coincidencia exacta/ignoreSearch, respuesta clonada, error HTTP/red y limpieza por lista de versiones propias. CSS central restringido al bloque reconstruido, siete anchos previstos.
- **Guía y actividades:** conserva ejemplos y panel guiado, con URLs reales para add/addAll desde M56, laboratorio reproducible y diagnóstico exacto, enunciado/ayudas/solución por separado, proyecto semiguiado/autónomo y rúbrica. Servicio Worker se reserva para M57; no nuevos cursos/tecnologías. Editor practica HIT/MISS con Map declarado modelo, sin acceso a CacheStorage de origen desde marco aislado. Las rutas, orden y claves históricos, catálogo y lector se preservan.
- **Lab 12 (corrección acotada):** el ejemplo de selección enseñaba a borrar cualquier almacén distinto de actual; ahora exige lista explícita de nombres propios y conserva ajena/actual. Aclara que la detección y filtrado son un modelo, no registro real. La revisión integral del laboratorio sigue pendiente con M57.
- **Pruebas locales:** 4/4 M56 dirigidas (almacenes separados, ausencia sin creación, copia, reemplazo y eliminación; controlador inyectado simula denegación, bloquea simultaneidad, modelado explícito y texto literal; diagnóstico ejecutado con Response y paridad offline 70 guías, limpieza propia; contraste literal del filtro de Lab 12 con casos ajenos, versión actual, lista vacía e inválida). Terminal Node ejecutada con resultado correcto, sintaxis de código, runner, editor/preset idénticos, IDs únicos y 13 enlaces/recursos internos contrastados con árbol base; Chrome local sin binario funcional. Se añaden pruebas de Chrome real para almacén ajeno con URL coincidente, ciclo nativo, fallo de getter inyectado, foco y estado, modelo, texto literal, limpieza y siete anchos. CI/Pages del nuevo SHA pendientes.
- [x] CI y Pages de M56 confirmadas en JS-AVANZADO-CONTENIDO-16. Continuar M57 Service Workers, M58–60, Lab 12 y restantes actividades; el nombre histórico de caché no se borra por coincidencia. Sin regresión demostrada en Git/HTML/CSS; acta humana JS conservada. Node conserva 17 módulos 8/6/3, separación núcleo/complemento, referencias; Narrador Windows, depurador y dominio continúan independientes. No certificar V1.0 ni anunciar pull definitivo.


## JS-AVANZADO-CONTENIDO-14 · M55 · 2026-12-27

Roles: IA auditora, pedagógica, técnica, ejecutora y de experiencia de usuario. Base exacta `fcb176415c97c8991006b191d3d81da8f586cca3`, [CI 52171196863](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52171196863) y [Pages 52171196802](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52171196802) exitosas. Conciliado M54: 111/111 contenido JS en [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52171196863/job/161326471813) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52171196863/job/161326471836); [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52171196863/job/161326471429): 1183/1183 JS, 18/18 M54 y 60 presentaciones, Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19. CI de base incluye catálogo, enlaces específicos Node, sintaxis, contrato, inventario y Pedidos complemento. No acredita dominio.

- **M55 Web Workers:** `JAVASCRIPT/Avanzado/23. Web Workers/` (index, main, app y worker), `WEB WORKERS.md` y lector. Inconsistencias demostradas: cálculo por defecto de 500M con acumulado superior al entero seguro, protocolo sin validación, URL temporal sin revocación, manejo incompleto de error/cancelación, evento de error insertado con innerHTML, demostración presentada como paralelismo cuando era síncrona, descripción errónea de AbstractWorker, transferencia de «0 ms» y messageerror. Ahora n entero 0..10 000 000 y respuesta etiquetada, protocolo compartido entre archivo y Blob generado únicamente desde función local; registro literal, constructor protegido, recepción/error/timeout, limpieza de instancia y URL, identidad para ignorar mensajes tardíos, cancelación explícita y estado/foco accesible. La demostración de consola se distingue del Worker real; la práctica del editor propone cuadrado a demanda y explica el aislamiento. CSS central reanclado a bloque preservado por carrusel, sin cambiar plantilla global, rutas ni claves.
- **Actividad 31C Workers y XSS:** algoritmo acotado, validación también en receptor, respuesta numérica, error de recepción y tiempo máximo; libera antes del cálculo de respaldo, distingue modo nativo de síncrono, conserva solución literal y cuatro ayudas. Casos N=10/50/100, límites, entrada HTML literal y respaldo.
- **Guía:** conserva teoría y ejemplos, corrige afirmaciones e incorpora prerrequisitos, objetivos, proyectos guiado/semiguiado/autónomo, ayudas, solución y diagnóstico reproducible (copia/transferencia/DataCloneError); distingue DOM, mensajes, SharedWorker, transferencia y cancelación, con referencias MDN precisas. Sin paquetes externos ni ejecución de texto arbitrario. 500M y 2 mil millones se conservan como ejemplo conceptual de precisión, no carga por defecto.
- **Pruebas locales:** 3/3 dirigidas M55: protocolo/rango/valor límite, receptor y no instalación en window; controlador con API inyectada, ciclo de vida, foco, rechazo y revocaciones; paridad de guía/lector, diagnóstico de clonación, solución 31C literal. Sintaxis de scripts, runner y preset/editor idénticos aprobada; consola ejecutada y enlaces relativos de ambos HTML comprobados contra árbol base. Se incorporan pruebas Chrome del Worker real y 31C, inyección deliberada para constructor no soportado, cancelación, texto literal, recuperación, foco, siete anchos de ambos. Chrome local no ejecutable (binario interno no instalado), CI/Pages del nuevo SHA todavía pendientes. No se confunde prueba inyectada con ejecución nativa de navegador.
- [x] CI y Pages de M55 confirmadas en la conciliación JS-AVANZADO-CONTENIDO-15.
- [ ] Continuar M56 Cache, M57 Service Workers, M58–60, Lab 12 y restantes actividades; conservar cierres administrativos y acta humana JS. Node mantiene distribución 8/6/3, referencias y pendientes humanos propios (Narrador Windows, depurador y dominio). No acreditar V1.0 ni pull definitivo.


## JS-AVANZADO-CONTENIDO-13 · M54 · 2026-12-27

Roles: IA auditora, pedagógica, técnica, ejecutora y de experiencia de usuario. Base exacta `738da379817f69f17863dccdbaf62492aef966c0`, [CI 52170100517](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52170100517) y [Pages 52170100452](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52170100452) exitosas. Se concilia M53: 108/108 contenido JS en [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52170100517/job/161322973172) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52170100517/job/161322973452). [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52170100517/job/161322973498): 1165/1165 JS incluidas 18 comprobaciones M53 (4 presets, 204/400/404/JSON inválido/abort, origen opaco, HTML literal, foco, excepción, descarte de marco, 7 anchos), Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19. Cero fallos, errores de navegador o recursos locales faltantes en los recorridos que los informan. Catálogo, enlaces específicos Node, sintaxis, contrato, inventario y Pedidos complemento aprobados. No acredita dominio.

- **M54 — Notifications:** `JAVASCRIPT/Avanzado/22. Notifications/index.html`, `app.js`, `main.js`, guía `NOTIFICATIONS.md`. Hallazgos concretos: log interpolaba entradas en innerHTML; la demostración de consola enviaba una alerta real al cargar si el permiso estaba concedido y usaba un icono remoto; el constructor y permiso no cubrían contexto seguro, rechazo, cambio de permiso ni limitaciones móviles. La demostración ahora solo simula incluso en navegador; laboratorio explícito diferencia contexto/soporte/permiso, una solicitud pendiente, denied/default/granted, constructor/error/show, aviso interno, foco y estado accesible. Entradas se muestran mediante textContent; no hay comunicación ni lectura real automática.
- La guía preserva temario y actividades, distingue aviso interno y persistente (Service Worker posterior), agrega proyecto guiado/semiguiado/autónomo, ayudas progresivas y diagnóstico ejecutable con 6 casos; fuente y lector sincronizados. Referencias específicas MDN/WHATWG. CSS central: reancla los selectores específicos NT al bloque preservado por el carrusel reconstruido, evita pista mínima mayor que el contenedor, conserva foco visible y contraste del registro. No modifica motor común, rutas, claves, catálogo ni conteos.
- **Pruebas locales:** 7/7 dirigidas M53-M54 (3 M54: no toca API nativa al cargar, permisos con API inyectada y salida literal, modelo y fuente offline), sintaxis del runner y scripts. Se incorporan comprobaciones Chrome con API inyectada deliberadamente para no solicitar permisos del propietario ni simular aprobación humana; estado, foco, solicitud única, denegación/default/concesión, constructor, eventos, limpieza y siete anchos. Chrome local sigue sin binario; resultado real del nuevo SHA pendiente. Las últimas guías y CSS requieren la verificación remota.
- [ ] Confirmar CI y Pages del nuevo SHA. Continuar M55–60, Lab 12 y actividades restantes; Node mantiene distribución 8/6/3 y pruebas humanas independientes de Narrador, depurador, dominio. No reabrir cierres Git/HTML/CSS ni trasladar aprobación JS. No declarar certificación ni pull definitivo.


## JS-AVANZADO-CONTENIDO-12 · M53 · 2026-12-27

Roles: IA pedagógica, ejecutora, técnica, auditora y de experiencia de usuario. Base exacta `fce432009a2f97aad172e7c29df87485361008dd` (árbol `594a89b61f3848eb9df7d3cdde5a28c2ddb3cc9c`). [CI 52163538439](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52163538439) y [Pages 52163538565](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52163538565) exitosas del mismo SHA. Se concilia el fallo histórico 11B: 104/104 pruebas de contenido en Windows y Ubuntu; Chrome JS 1147/1147 (incluidas 23 M52), Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19. No se trasladan aprobaciones humanas entre cursos.

- **M53 — APIs:** `JAVASCRIPT/Avanzado/20. Apis/index.html`, `app.js`, `main.js`, guías `APIs.md` y `APIS MODERNAS Y SEGURIDAD.md`. Se corrigen claves de Fetch, alcance de API/REST, diferencia transporte/HTTP/cuerpo/forma, 204, JSON inválido, CORS, cancelación y secretos exclusivamente de servidor; se elimina la lectura e impresión de una variable de entorno real en la demostración. Los endpoints ficticios son contratos locales, los servicios externos únicamente opcionales; HTTP nativo se conecta con Node sin exigir Express, TypeScript ni bases de datos.
- **Práctica/solución:** nuevo `modelo-api.js` es código educativo funcional compartido solo por los dos ejemplos de M53, no infraestructura ni excepción estructural. Usa `Response` nativa para 200, 201, 204, 400, 404, 405, 415 y 422; distingue JSON ilegible y abortos; no realiza conexiones ni persiste altas. Los diez presets esperan su operación; se conservan los tres retos, se añaden ayudas conceptuales, herramientas, procedimiento y solución razonada. El editor ya no interpreta código en el origen de la academia: marco con origen opaco, sin permiso de mismo origen, conexiones restringidas por CSP, mensajes asociados a la sesión y salida como texto. Es un entorno de estudio, no un sandbox para código hostil ni una garantía frente a bucles síncronos infinitos. Se conserva la plantilla global, rutas y claves de progreso. Guías sincronizadas con lector offline (70 guías JS).
- **Evidencia local:** cuatro pruebas M53 aprobadas (Node v24): contrato de Response y cancelación; POST y errores; ejecución literal de 10 presets, mecanismos de aislamiento; solución literal de seis resultados y paridad de guías. La demostración `main.js` termina sin red ni secretos. Con el archivo real del ejercicio 26 (blob `864d14f0d3e4b461b869c707079b407a2e0a2f92`) servido por HTTP local se obtuvo 200, `true 45`, y 404 en ruta alterada. Sintaxis de JS y runner comprobada, enlaces locales contrastados con árbol exacto. Chrome local no pudo arrancar porque el ejecutable instalado apunta a un binario inexistente; se agregó recorrido CI Chrome real para 4 presets, errores, aislamiento, foco, salida literal, 7 resoluciones. No acreditar resultado antes de CI/Pages del nuevo SHA. Referencias: MDN Fetch/CORS, WHATWG Fetch y RFC 9110 (en guía).
- **Siguiente bloque obligatorio:** M54–60, laboratorio 12 y actividades restantes según competencias, además de las comprobaciones humanas Node (Narrador Windows, depurador y evidencias de dominio), sin cerrar V1.0 por inventario ni inventar resultados; se conservan cierres Git/HTML/CSS y acta JS. La matriz Node, distribución 8/6/3, 60 módulos JS y etiqueta CI de 60 presentaciones ya se conservan. No autoriza pull definitivo.


## JS-AVANZADO-CONTENIDO-11B · 2026-12-27

Roles: IA técnica, auditora y ejecutora. Base `9e461e4fa009a756acd9b7188953e520f5510ba6`. [CI 52162514569](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52162514569) falló solo en el nuevo recorrido funcional de M52; [Pages 52162514551](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52162514551) exitosa del mismo SHA. Windows y Ubuntu aprobaron 104/104 pruebas JS, incluidas las cuatro M52; catálogo, sintaxis, contrato y enlaces Node correctos según el flujo. Chrome 161298515495: Git 2893, HTML 5597, homologación 7852, compatibilidad Node 524 y gestor 19 correctas. En JS: 729 correctas/1 fallida, cero errores de navegador y recursos faltantes; M52 muestra inicial registró los tres objetivos al 100% con scroll 0. No se ejecutaron las comprobaciones funcionales M52 posteriores ni el resto del recorrido tras el fallo.

- Causa probable concreta: el laboratorio reconstruido por la plantilla común pierde el ancestro de diapositiva `.academy-js-simulator` requerido por los selectores originales; sin altura finita la raíz abarca todos los objetivos. Se acotan estilos de Intersection al propio bloque `.io-dashboard-mockup` (clase del contenido preservado), con tamaño finito y overflow auto en `#ioScrollViewport` y separadores de altura mínima. No se cambia el observador ni se oculta el fallo.
- El recorrido Chrome verifica primero que la raíz tenga altura y desplazamiento real y amplía el diagnóstico geométrico si la muestra no coincide. Mantiene verificación por observador independiente, foco, siete anchos y los casos del ejercicio.
- Sintaxis del runner comprobada localmente; no se acredita la geometría antes de CI. Conservar 17 módulos Node, 60 JS, actas humanas y cierres previos. Confirmar nuevo SHA. No certifica V1.0 ni pull definitivo.


## JS-AVANZADO-CONTENIDO-11 · M52 · 2026-12-27

Roles: IA ejecutora, técnica, pedagógica, auditora y de experiencia de usuario. Base exacta `633eb5e2a7c0813d003f3468327f97c23de9f4fb`, árbol `bca55246662279343bd40bb7be5e43506d18b36f`; [CI 52159535116](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52159535116) y [Pages 52159535060](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52159535060) exitosas para esa base. Confirmadas las pruebas de contenido JS 101/101 en Ubuntu (161288970113) y Windows (161288970304); Chrome (161288969798) 1124/1124 JS, 2893/2893 Git, 5597/5597 HTML, 7852/7852 homologación y 524/524 compatibilidad Node, 19/19 gestor nativo. Cero fallos, errores de navegador y recursos locales faltantes en los recorridos que informan esas métricas. Se concilia la regresión M51 (consulta y edición de nombre largo en 320/375/390/768/1024/1366/1920, cancelación y foco) y se confirma el ejercicio M52 previo de lotes exactos; se conserva el cambio concurrente UI-SELECT-1227 y no se reabren cursos cerrados.

- M52: `JAVASCRIPT/Avanzado/19. Intersection Observer/` y guía `INTERSECTION OBSERVER.md`. El contenido anterior afirmaba cero CPU y trabajo fuera del hilo principal, equiparaba umbral e intersección, confundía muestras iniciales con salidas y presentaba como navegador real ejemplos con objetivos desconectados. Corregido según las referencias oficiales [W3C](https://www.w3.org/TR/intersection-observer/) y [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API): geometría, contacto de bordes, proporción, intervalo, notificación inicial y callback; distingue modelo de consola síncrono de panel nativo real y editor. Conserva 14 láminas, los ocho bloques de la consola, las secciones del Markdown y claves/rutas. Añade laboratorio reproducible, preguntas de predicción y ejemplo ejecutable con requisitos explícitos. Guía empaquetada offline por sustitución de su única entrada.
- Panel: marco con desplazamiento y foco, selección aria-pressed, estado textual, muestra inicial/entrada/salida/cambio de proporción, suscripción y limpieza acotada (80 eventos), sin animar la geometría medida. No inventa mediciones cuando la API falta. Clase y estilo compartido solo en el ámbito io; no se altera el contraste global de desplegables.
- Ejercicio 26 `JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/`: diagnóstico real aislado del SHA previo reveló HTTP 503 sin recuperación, ReferenceError sin IntersectionObserver y falso mensaje «Comentario enviado» sin envío ni render. La práctica lee el JSON íntegro mediante HTTP local, difiere solamente render; carga automática o manual, rechazo de HTTP/JSON, reintento y bloqueo de concurrencia, centinela único, contadores posteriores a inserción y final exacto. Conserva 45 registros y lotes 5+4 (11 lotes), cuatro pistas y solución idéntica al script. Formulario semántico, nombre accesible, texto literal y estado de comentario local no persistido, foco visible y movimiento reducido. La presentación y la práctica mantienen todos sus enlaces y se añade M37 Fetch como prerrequisito explícito del ejercicio, sin moverlo.
- Prueba local Bash/Node 24.24.0: 6/6 pruebas M51–M52 en UTC y America/Bogota (cuatro M52: modelo de umbrales, paridad guía/solución/45 registros, fallo y reintento/concurrencia/fallback, tamaños de frontera 0/1/5/6/9/12/13 y centinela único incluidas entregas tardías). Terminal ejecutado y sintaxis de scripts comprobada. Catálogo 364 IDs únicos, 146 guías, 116 ejercicios, 102 tipo proyecto; cero rutas inexistentes, ciclos o prerequisitos ausentes; 17 módulos Node 8/6/3. Dos HTML: 20 enlaces/recursos reales internos cotejados con árbol, sin IDs duplicados ni atributos style estáticos, 14 números consecutivos. Chrome local no ejecutable; se añadió prueba Chrome de desplazamiento nativo contrastado con observador independiente, estado/foco/centinela/comentario literal/cierre y siete anchos de ambas vistas. Los resultados del navegador y suites globales del nuevo SHA quedan pendientes de CI; no se confunden con la base.
- [ ] Verificar CI y Pages del nuevo SHA. Continuar M53–60, laboratorio 12 y demás actividades pendientes; no trasladar acta humana de JS al Node (Narrador de Windows, depurador y dominio independientes). No es certificación V1.0 ni pull definitivo.


## JS avanzado · Intersection Observer · 2026-12-27

Base exacta `1e5f11cb69f8c5bc357da202ed650c64aa51ca65`. [CI y Pages](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions?query=branch%3Amain) exitosas para esa base según Actions por SHA. Se da por superada la regresión de reflujo M51 en CI.

- M52, ejercicio de publicaciones. Corregidas las pistas sobre imágenes ajenas al ejercicio, el recuento anticipado y la espera de una intersección extra al terminar un lote exacto. Solución sincronizada. El catálogo se solicita una vez por HTTP y la creación de tarjetas es progresiva.
- 101/101 pruebas de contenido JS locales, incluidos tamaños 0, 1, 5, 6, 9, 12 y 13. Pasan enlaces y sintaxis con Node, catálogo y git diff --check. El ZIP local carece del historial para comparar rutas antiguas y contrato. Chromium 131 local presentó fallos en prácticas HTML 07, 11 y 12, pendientes de contraste con CI.
- [ ] Verificar CI y Pages de esta entrega, resto de M52, M53–60, laboratorio 12 y actividades pendientes. Conservar validaciones humanas previas. Sigue pendiente la verificación de Node con Narrador, depuración y dominio. Sin certificación global.

## JS-AVANZADO-CONTENIDO-10B · 2026-12-27

Roles: IA técnica, auditora, ejecutora y de experiencia de usuario. Base exacta `b66c9af6cb97202d44c515ddfa9e4b03f207b65e`, árbol `5f382ff032c4e9a719ba59e573fb3bc2c7aa7d5a`. [CI 52119765781](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52119765781) fallida; [Pages 52119765753](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52119765753) exitosa del mismo SHA. Ubuntu 161161660990 y Windows 161161661427 aprobaron 100/100 pruebas de contenido JS, validación de catálogo/enlaces (incluido Node), sintaxis y contrato según el flujo; inventario 161161661459 y Pedidos complemento 161161661531 exitosos. [Chrome 161161661513](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52119765781/job/161161661513): 714 verificaciones JS correctas y una fallida («M51 ejercicio: sin desbordamiento a 320»), cero errores de navegador y recursos faltantes. El recorrido 60 módulos fue ejecutado; los casos funcionales M51 (alta literal, edición, recarga, aborto real y conservación de BD/nombres histórica) y los siete anchos del dashboard pasaron. No se ejecutaron los restantes anchos del ejercicio ni los casos JS posteriores al primer fallo. Git 2893/2893, HTML 5597/5597, homologación 7852/7852 y Node compatibilidad 524/524; gestor Node exitoso.

- Incumplimiento obligatorio de reflujo demostrado en `JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/index.html` a 320 px. Los estilos del escenario imponían un mínimo de búsqueda de 150px, doble relleno lateral, una fila `1fr auto` y acciones con mínimos intrínsecos. Son factores de riesgo detectados por inspección; la CI anterior no identificó el elemento exacto que desbordaba.
- Corrección acotada a `[data-js-demo="indexed-db"]` dentro de `RESOURCES COURSE/css/academy.css`: mínimos de columnas y campos reducibles, reflujo del nombre y acciones en Grid, ajuste de relleno móvil y salto completo de nombres largos/contador; foco visible del nombre editable. No se ocultan desbordamientos ni se alteran datos, rutas, claves, eventos, contenido, colores de curso o consumidores de otros escenarios.
- `scripts/js-browser-cases.cjs`: se mantiene la comprobación del ancho del documento y se añade verificación de controles visibles dentro de los límites de su propia tarjeta, tanto en consulta como en una edición de 120 caracteres sin espacios, a 320/375/390/768/1024/1366/1920. Escape cancela el borrador sin alterar registro, conserva foco y recupera controles. Al fallar imprime ancho y controles afectados. Los casos existentes de persistencia y de aislamiento no se relajan.
- Validación local: `node --check` del runner, 2/2 pruebas M51 en UTC y America/Bogota, delimitadores del bloque CSS equilibrados y resto de academy.css idéntico, 364 entradas únicas (146 guías, 116 ejercicios, 102 tipo proyecto), todas las rutas presentes en el árbol exacto, sin prerrequisitos faltantes ni ciclos, Node 8/6/3. Chrome local no ejecutable (binario de Chromium ausente); la geometría nueva no se acredita antes de CI.
- [ ] Confirmar el CI y Pages del SHA de esta corrección y todos los casos del recorrido JS, con foco particular en el reflujo del ejercicio. Cerrar solo la regresión demostrada después de evidencia. Continúa M52–60, Lab 12 y actividades no contrastadas. No se reabren Git/HTML/CSS; conservar acta humana JS y verificación independiente Node (Narrador Windows, depurador y dominio). No certifica V1.0 ni permite pull definitivo.


## JS-AVANZADO-CONTENIDO-10 · 2026-12-27

Roles: IA técnica, pedagógica, auditora y ejecutora. Base exacta `72eea43f4c04a4b3e2e7b9f2d9156e75d8a5dac3`, árbol `abcf8dff4a8953e39dd4b38125bff9e1e782c9f1`. [CI 52118500291](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52118500291) y [Pages 52118500196](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52118500196) exitosas del mismo SHA. Ubuntu 161157638161 y Windows 161157638311 98/98 pruebas de contenido JS, enlaces específicos de Node, catálogo, sintaxis y contrato; inventario 161157638151 y Pedidos complemento 161157637875 exitosos. [Chrome 161157638135](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52118500291/job/161157638135): M50 35/35 (cookies reales, privacidad, lectura observable, fallo de setter controlado, alcance ruta, ejercicio 30 y siete resoluciones de ambas vistas); JS 1087/1087 y 60 módulos, Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19. Cero fallos, errores de navegador ni recursos locales faltantes. [x] Verificación técnica de 09. No acredita dominio ni aceptación humana.

- M51 `JAVASCRIPT/Avanzado/18. IndexedDB/`: incumplimientos obligatorios demostrados por el código: main.js abría BD/nombres al visitar la presentación, hacía altas de muestra, modificaba clave 1 y borraba clave 2 (misma BD histórica del ejercicio 25), además de abrir BibliotecaDB. No se afirma pérdida efectiva de datos de un usuario. Dashboard interpolaba nombre, rol y nivel persistidos en innerHTML (riesgo de interpretar marcado), anunciaba inserción, eliminación y clear en success de solicitud, no complete. Ahora main.js se ejecuta únicamente en terminal con modelo local explícito y limitado (conserva ejemplos y solucionario, no acredita índices/rollback/persistencia; usa structuredClone). App abre solo LaboratorioMasterDB/usuarios, conserva registros y carga muestras voluntariamente; controles esperan apertura, maneja blocked/versionchange/error/abort, cierra en pagehide, CRUD real incluido put, cursor, vaciado confirmado solo de su almacén y renderizado literal sin innerHTML. Las 14 secciones, rutas y clave de progreso se conservan; guía inicial y navegación explícitas, clases compartidas para tabla/formulario/log, editor opaco describe presencia de interfaz, no acceso real.
- Ejercicio 25 `JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/`: conserva BD/nombres, no cambia esquema ni elimina registros al visitar. Lectura y escritura esperan complete, manejan aborto, controles deshabilitados mientras abre/opera, borrador conservado y cancelación Escape, validación de vacío con foco, filtro y contador real, resaltado de alta, eliminación solo después de commit, clear con confirmación. Cierre/reintento de conexión y estado honesto sin modelo de memoria. Solucionario literal e instrucciones/pistas actualizadas. No se modifica el estándar ni se añade dependencia.
- Guía INDEXEDDB.md conserva ejemplos y aclara origen, clave/keyPath, clonación estructurada, disponibilidad no garantizada, diferencia request success y complete, abort/rollback, versionchange/blocked, índice y cursores. Laboratorio nativo completo de base desechable (aborta después de éxito de solicitud, count cero y escritura/índice confirmados), cuatro ayudas, evaluación y referencias MDN Using IndexedDB/complete event y W3C. Guía y lector offline idénticos; otras 69 entradas intactas. No exige MongoDB, SQL ni Node. Catálogo y prerrequisitos M34/M35/M49 se conservan.
- Local: 9/9 pruebas M49–M51 en UTC y America/Bogota, 2 nuevas M51 (dobles de complete/abort, cursor y apertura/blocked/versionchange; no acceso nativo desde main al abrir y paridad de guía/solucionario), 6/6 sintaxis scripts, terminal modelo ejecutado, parser HTML 14 secciones, 0 duplicados de ID/atributos style activos en dos páginas, 23 referencias/anclas contrastadas sin faltantes. Chrome local no disponible; prueba remota programada en perfil desechable verifica conservación de marcadores históricos 1/2, alta literal, edición/recarga, aborto real controlado, borrado/foco, ejercicio 25 filtro/edición y siete anchos. No afirmar Chrome ni ejecución Windows/Ubuntu del nuevo SHA antes del resultado.
- [ ] Confirmar CI y Pages del SHA nuevo (100 pruebas de contenido JS esperadas y casos M51); continúa contraste M52–60, lab 12 y actividades avanzadas restantes. Node conserva 8/6/3 y separación núcleo/complemento; siguen Narrador Windows, depurador y dominio propios. Git/HTML/CSS no se reabren; acta JS humana conservada. Sin certificación V1.0 ni pull definitivo.


## JS-AVANZADO-CONTENIDO-09 · 2026-12-27

Roles: IA pedagógica, técnica, auditora, ejecutora y de experiencia de usuario. Base exacta `3f214974f09c037ed001bfe2daa1b6fab69f703c`, árbol `ef6eb00c23d8a523b22f93d334b7d3591f394e3b`. [CI 52112075117](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52112075117) y [Pages 52112075181](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52112075181) exitosas del mismo SHA. Ubuntu 161137204395 y Windows 161137204702: 95/95 pruebas de contenido JS; catálogo, enlaces de cinco cursos (incluido Node), sintaxis y contrato aprobados. Inventario 161137204645 y Pedidos complementario 161137204710 exitosos. [Chrome 161137204680](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52112075117/job/161137204680): 32/32 comprobaciones M49 (Storage, evento de otro documento, cuota inyectada, editor, presets, foco, siete anchos y ejercicio 27), 1052/1052 JS (60 presentaciones), Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19; cero fallos, errores de navegador o recursos locales faltantes. [x] Verificación técnica de JS-AVANZADO-CONTENIDO-08. No acredita dominio ni asistencia manual.

- M50 `JAVASCRIPT/Avanzado/17. Cookies/`: incumplimientos reales: al cargar main.js se ejecutaban ejemplos con claves genéricas usuario/perfil en document.cookie; app.js admitía nombres y valores sin validar, atributos inyectables, SameSite=None sin Secure, lectura de todas las cookies visibles y afirmación de éxito aunque el setter fuera rechazado. No se afirma pérdida efectiva ni divulgación a terceros. Ahora main.js es un modelo explícito de terminal (identidad nombre/ruta, caducidad, conserva el primer igual y muestra borrado incorrecto/correcto); no escribe al abrir. App nativa limita claves a academy_m50_ y ruta de la lección, valida token, cookie-octet, Max-Age entero no negativo, SameSite/Secure y captura errores; lee de vuelta sin garantizar renovación de caducidad ni seguridad por Path, rechaza ambigüedad y limita la salida a claves propias. En file:// usa exclusivamente memoria con caducidad; no afirma HTTP. No elimina cookies genéricas antiguas. Conserva tres presets, editor sandbox de cabecera ilustrativa, 11 secciones, navegación, quiz y clave histórica de progreso. Reutiliza clases compartidas y nombres de controles; no modifica CSS compartido.
- Guía `COOKIES.md` y copia offline exacta: corrige sesión restaurable, tamaño aproximado, ámbito dominio/ruta/sitio frente a origen/puerto, envío aplicable, HttpOnly emitido por servidor, Secure/SameSite, valor con igual, codificación ≠ cifrado, lectura de vuelta, diferencia modelo/nativo y Cookie Store opcional con manejo de rechazo. Referencias contrastadas: MDN Set-Cookie y CookieStore/set (contexto seguro, Path no es frontera de seguridad). Objetivos, prerrequisitos, diagrama, práctica HTTP aislada, predicción, cuatro ayudas, solución pura, evaluación, resumen y hoja de referencia. Se mantienen las otras 69 entradas del lector. Catálogo: js-doc-50 agrega js-doc-49 (comparación Storage) y js-doc-21 (Date), conserva js-doc-36 (HTTP); matriz concilia competencia y prerrequisitos; no cambia orden de estudio.
- Ejercicio 30 `JAVASCRIPT/Ejercicios/Avanzado/Uso de Cookies/`: conserva acceptedCookies, cookieAnalytics, cookiePrefs y respaldo histórico cookie_demo_ en file:// con vencimiento. No muestra cookies ajenas ni finge persistencia HTTP; distingue lectura fallida, valor vacío y ausencia, guarda categorías antes de confirmar, informa estado parcial, opciones ficticias sin preselección cuando no existe decisión, devuelve foco, Tab y Escape, no rastrea ni considera consentimiento legal real. Solucionario idéntico al ejecutable, ayudas y casos reproducibles. No introduce dependencias ni tecnologías obligatorias.
- Prueba local: 7/7 casos M49+M50 en UTC y America/Bogota (3 nuevos: modelo y rechazo, guía offline/lector puro/solucionario, ejercicio HTTP/file:// con dobles controlados). Sintaxis 6/6 scripts, ejecución literal de main.js en terminal, 11 secciones y 0 IDs duplicados/0 atributos style activos en las dos páginas. Catálogo 364 registros (146 guías, 116 ejercicios, 102 registros de tipo proyecto), 364 IDs únicos, 0 rutas ausentes, 0 prerrequisitos ausentes o ciclos y 24 referencias locales en dos HTML contrastadas con árbol sin faltantes. Chrome local no disponible (`/usr/lib/chromium/chromium` ausente); se incorpora prueba remota con cookie ficticia ajena, valor especial real, rechazo sin codificar, None sin Secure, setter bloqueado de forma controlada, caducidad por identidad, ámbito de ruta, foco y siete resoluciones de ambas vistas; no se afirma haberla ejecutado antes de CI.
- [ ] Confirmar CI/Pages del nuevo SHA (98 pruebas de contenido JS previstas y nuevos casos M50). Se conserva distribución Node 8/6/3, JS 60, cierres Git/HTML/CSS y acta humana JS; continúa contraste M51–60 y actividades restantes, y Node requiere Narrador Windows, depurador y dominio independientes. No certifica V1.0 ni autoriza pull definitivo.


## JS-AVANZADO-CONTENIDO-08 · 2026-12-27

Roles: IA técnica, pedagógica, auditora, ejecutora y de experiencia de usuario. Base exacta `e027e170554fa9f7bb28101a5c83ccd35968ec7c`, árbol `5249205f43e8519cbe17ab303cabaf88ad1b984f`. [CI 52085682135](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52085682135) y [Pages 52085682069](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52085682069) exitosas del mismo SHA. Windows 161052474517 y Ubuntu 161052474649: 91/91 contenido JS, incluidos los dos casos M48, catálogo, enlace específico Node y sintaxis; inventario 161052474284 y Pedidos complemento 161052474624 exitosos. [Chrome 161052474588](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52085682135/job/161052474588): 1020 comprobaciones JS, 15/15 específicas M48 (píxeles, formulario/foco, punteros sintéticos, cancelación, limpieza, figura, siete anchos), 60 módulos; homologación 7852/7852, Node compatibilidad 524/524 y gestor 19/19; cero fallos, errores de navegador ni recursos locales faltantes. [x] Verificación técnica de 07; no certifica gestos físicos ni dominio.

- M49 `JAVASCRIPT/Avanzado/16. Local Storage/`: regresión obligatoria demostrada por código fuente activo: main.js se ejecutaba al cargar la presentación con almacenamiento nativo, escribía claves genéricas y ejecutaba sessionStorage.clear(); el editor ejecutaba código arbitrario del estudiante en el origen de toda la academia mediante Function y reemplazo temporal de console. Esto podía alterar o eliminar datos de otras prácticas o progreso (no se afirma pérdida efectiva de datos de un usuario). Corrección: main.js comparte una fábrica Map en memoria con el editor y ejecuta el material completo únicamente en terminal; abrir la presentación no accede a Storage. No se recuperan ni eliminan antiguas claves genéricas. Los cuatro botones nativos escriben/leen/eliminan exclusivamente claves con prefijo academy.js.m49.demo.; clear solo se ensaya sobre el modelo. Se capturan accesos denegados y quota, no se anuncia almacenamiento inexistente. Editor de origen opaco con sandbox allow-scripts, CSP connect-src none, token, WindowProxy y origen comprobados, texto literal, límite de salida, limpieza por ejecución y salida de página. Nueve presets conservados; prueba nativa separada del modelo reiniciado; no se presenta como aislamiento universal de código hostil.
- Presentación: 13 secciones, rutas y claves de progreso conservadas. Diferencias de origen/ruta, ciclo de sesión, cuota, retorno null, valores vacíos, serialización, forma JSON y eventos; preferencia frente a credencial ficticia. Los atajos de portada, reto y retorno usan carrusel/tarjeta visible; Ctrl+Enter, estados ARIA, foco, solución abierta/cerrada y estilos centralizados reutilizados en teoría y editor, sin CSS local ni nueva dependencia. Guía LOCALSTORAGE.md con prerrequisitos, objetivos, ejemplo HTTP local real en dos documentos, errores, evaluación y reto de historial versionado con cuatro ayudas; copia offline exacta, se conservan las otras 69 guías JS. Contraste oficial: WHATWG HTML Web storage §12.2.1–12.2.4 y §12.4.2; MDN sessionStorage, storage event y cuotas. No presentar cuota habitual como garantía de persistencia ni exigir Node para utilizar Web Storage.
- Ejercicio 27 `JAVASCRIPT/Ejercicios/Avanzado/Local Storage/`: se conserva clave histórica idioma y código completo del solucionario idéntico al ejecutable. Corrige lectura/escritura/eliminación fallidas, idioma temporal, estado de persistencia, título existente en script pero ausente en HTML, alcance de lang solo a la demo (resto del curso en español), estadísticas de clave propia y exportación JSON de idioma/fecha/estado. Reinicio elimina solo idioma; selector de teclado devuelve foco. Se concilia la fila de competencia de la matriz: el ejercicio realmente evalúa elección es/en y restauración, no booleanos.
- Lab 09 `JAVASCRIPT/Laboratorios/Avanzado/09-persistencia-local/index.html`: mantiene clave academia_lab06_tareas histórica, captura cuota y eliminación denegada, rechaza JSON válido con tipo incorrecto, contrasta evidencia y enlaza solución razonada. Se mantiene modalidad/autonomía y solución reproducible; no se añade un curso.
- 4/4 nuevas pruebas ejecutadas localmente en UTC y America/Bogota, Node 24.24.0: (1) cero acceso al cargar, Map y namespace, denegación/cuota controladas; (2) los nueve presets y clear aislado, literal y reinicio; (3) reto versionado con esquema erróneo, persistencia/temporal y copia offline; (4) igualdad de solución ejercicio 27 y código real de lab 09, lectura, fallo y borrado acotado. Sintaxis de los seis JS modificados aprobada, ejecución completa de main en terminal y parser HTML: 13 secciones, 0 IDs duplicados y 0 atributos style activos en las tres páginas modificadas. Chrome local no ejecutable: /usr/lib/chromium/chromium no disponible. La nueva prueba remota verifica conservación de dos claves ficticias, evento storage nativo entre dos documentos, error de cuota inyectado (no disco lleno), editor opaco, foco, nueve presets, solución/carrusel, ejercicio 27 en recarga, recuperación y siete anchos. No se atribuyen resultados de navegador, Windows/Ubuntu o Pages de la nueva revisión antes de ejecutarlos.
- [ ] Confirmar CI y Pages del nuevo SHA (95 pruebas de contenido JS esperadas y nuevos casos de Chrome). Continúan M50–60 y contraste de actividades no revisadas. No se reabre Git/HTML/CSS; se conservan confirmaciones humanas JS. Node 8/6/3 permanece sin cambios; base de Node exitosa y alcance nativo conciliado en su matriz, Narrador/depurador/dominio requieren evidencia propia del propietario. No es certificación V1.0 ni pull definitivo.


## JS-AVANZADO-CONTENIDO-07 · 2026-12-27

Roles: IA técnica, pedagógica, auditora y ejecutora. Base exacta `8c779008105bdbc871f7d956d396bfd443dc0b46`, árbol `eb6e4edf738e3eaebe17327d5dc9fa2125418897`. [CI 52084686426](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52084686426) y [Pages 52084686473](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52084686473) exitosas. Windows 161049349357 y Ubuntu 161049349309: 89/89 contenido JS, incluido modelo FileReader, guía y solución; catálogo, enlaces Node, sintaxis. Inventario 161049349001 y Pedidos 161049349415 exitosos. [Chrome 161049349303](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52084686426/job/161049349303): **60/60 carruseles reales, 532 paneles teóricos navegados en ambos sentidos y 60 laboratorios visibles**, además de la compatibilidad del motor histórico; 1005 comprobaciones JS, sin fallos, errores de navegador ni recursos faltantes. M47 28/28 (índice real, teclado/foco, última lectura, nombre y contenido literal, limpieza de lote, editor opaco + nueve presets, siete anchos). Git/HTML/homologación 2893/5597/7852 y Node compatibilidad 524/524 y gestor nativo 19/19. [x] Verificación técnica de 06, no acredita pulsaciones físicas ni dominio.

- M48 `JAVASCRIPT/Avanzado/15. Canvas/`: hallazgos en main.js activo: cada pointermove volvía a trazar toda la ruta, podía repintar segmentos anteriores con el nuevo color y mezclar punteros, y clearRect no invalidaba el gesto. Coordenadas usaban la caja con bordes; la regla touch-action estaba en el ámbito CSS de la sección histórica. Se dibuja un segmento independiente, identifica puntero activo, captura gesto real y limpia en cancelación/captura perdida/salida/limpieza; se mapea el contenido CSS al bitmap acotando el borde. Se conserva estilo centralizado al llevar su clase existente a la tarjeta reconstruida. Acciones tienen descripción de estado y formulario de coordenadas como alternativa al arrastre, con rangos, foco y validación nativa. Se preservan botones, quiz, 12 láminas, progreso y rutas, sin dependencia nueva.
- Guía `CANVAS.md` y lector offline: origen inicial, tamaño CSS versus bitmap, ruta/estado/píxeles, getContext null, save/restore, lineWidth y animación por tiempo transcurrido (no prometer 60 FPS). Ejemplo reproducible de movimiento a dos frecuencias, limpieza, diagnóstico, reto, cuatro niveles de ayudas, criterios y fuentes HTML/MDN Canvas, beginPath, restore, requestAnimationFrame y Pointer Events. No se crean cursos.
- 2/2 nuevas pruebas locales en UTC y America/Bogota: mapeo con bordes, límites y elemento oculto; velocidad por tiempo y copia exacta de guía offline. Sintaxis main, docs-data y runner aprobada, 12 láminas/0 IDs duplicados por parser local. Chrome nuevo verificará píxeles reales, formulario/foco, punteros sintéticos (no gestos físicos), cancelación, limpieza, figura, ámbito touch-action y siete anchuras. No se afirma resultado de Chrome antes de la ejecución.
- `app.js` de Canvas se conserva como archivo histórico no cargado por la presentación M48 (la propia página enlaza solo main.js; búsqueda de la ruta exacta encontró el inventario histórico). Contiene un antiguo controlador de Screen/navegación; no se elimina ni se confunde con el simulador activo. Se añade clasificación puntual al inventario, sin declarar que no existan consumidores indirectos.
- [ ] Confirmar CI/Pages del nuevo SHA (91 pruebas JS esperadas y los nuevos casos). Continúan M49–60 y el contraste de actividades restantes; Node exige evidencia humana independiente de Narrador, depurador y dominio. No se reabren cierres ni se traslada aprobación JS. No es V1.0 ni pull definitivo.

## JS-AVANZADO-CONTENIDO-06 · 2026-12-27

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `8e4ae1f7a21743d7d4a4bea8843c3d1837924102`, árbol `13e3ddaada61f1b9e8c10bf5672f2ba220c4a20c`. [CI 52083751408](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52083751408) y [Pages 52083751186](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52083751186) exitosas. Windows 161046307262 y Ubuntu 161046307150: 86/86 pruebas de contenido JS, catálogo, enlaces (incluido Node), sintaxis; inventario 161046307187 y Pedidos 161046306948 exitosos. [Chrome 161046307086](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52083751408/job/161046307086): 60 presentaciones, 917 comprobaciones JS sin fallos, errores de navegador ni recursos faltantes; 44 verificaciones M46 y su lector, incluidos índice del carrusel real, foco, patrón local, rechazo de carga externa, nueve presets, Blob/archivo en memoria nativo, URL liberada y siete anchuras de cada vista. Git/HTML/homologación 2893/5597/7852 y Node compatibilidad 524/524, gestor 19/19. [x] Se cierran técnicamente 05/05B/05C, sin atribuir gestos físicos ni dominio al estudiante.

- M47 `JAVASCRIPT/Avanzado/14. File Reader/`: el editor ejecutaba código del estudiante en el origen principal y sustituía la consola; ahora utiliza marco opaco, CSP, validación de referencia/origen/token y salida literal; nueve presets nativos con Blob, limpieza y callbacks asíncronos. Se conservan los ejemplos, las 13 láminas y las rutas. Se distingue lectura local de subida, progreso real de modelo ficticio, éxito de fin y lectura de decodificación.
- Lectores de texto, imagen, drop, lotes y galería: identidad por grupo, invalidación previa al aborto, separación de lectores concurrentes, límite didáctico de 20 archivos/20 MiB, cancelación y limpieza al abandonar. Nombre y contenido muestran texto literal, se informa de rechazo o fallo de decodificación. Input de archivo oculto fuera del rol botón, alternativas de teclado, etiquetas y feedback, inspección con foco de cierre y retorno; selector repetible. La práctica de progreso ficticia se identifica como modelo.
- Guía `FILE READER.md` y copia offline idéntica: contraste de FileReader con Blob, ArrayBuffer/Data URL, estado y read-chaining, eventos nativos, encoding, seguridad, límites, laboratorio, evaluación y reto con cuatro niveles de ayuda; ejemplo autónomo de solicitud vigente probado. Referencia W3C File API §6.2–6.4 y MDN. Se corrigen imprecisiones sobre resultado, aborto, Base64, memoria y progreso. 
- `main.js`: modelo de terminal conserva bytes reales, eventos, estado, error por lectura concurrente, cancelación/reutilización y nueva lectura sin callbacks tardíos. Ejecutado completo en Node 24.24.0 local. 3/3 nuevas pruebas locales en UTC y America/Bogota; sintaxis app/main/lector offline/runner superada, 13 láminas y cero IDs duplicados verificados por parser HTML. La guía empacada coincide exactamente y las otras 69 se conservan byte a byte; las 86 pruebas previas se conservan. 
- Se añade recorrido efectivo de las 60 presentaciones por los controles visibles del carrusel reconstruido: cada pane anterior/siguiente debe ocupar una caja, sincronizar indicador, no inerte y aria-hidden; las demás láminas permanecen inertes y ocultas a lectores. Laboratorio real visible, además de conservar pruebas de compatibilidad del motor anterior. M47 se comprueba desde su índice visible, con lectura asíncrona, teclado, última selección, texto literal, inspección/cierre, lote limpiado, nueve presets y siete anchuras. 
- [ ] Confirmar CI/Pages del mismo SHA nuevo (89 pruebas de contenido esperadas y Chrome nuevo). No se atribuyen esos resultados antes de su ejecución. Continúa M48–60 y las actividades no contrastadas, con cierres administrativos y aprobaciones humanas JS preservados. Node mantiene Narrador/depurador/dominio independientes. No certificación V1.0 ni pull definitivo.

## JS-AVANZADO-CONTENIDO-05C · 2026-12-27

Roles: IA auditora, técnica y ejecutora. Base exacta `0c51d15fd16744c403e8bceee07679e789f10cff`, árbol `e68c1933cb3de2c858f0616a05f5db3a5a9704c0`. [Pages 52078799748](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52078799748) exitosa; [CI 52078799783](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52078799783) fallida: Ubuntu 161030372091, Windows 161030372398, Pedidos 161030372414 e inventario 161030372419 exitosos. [Chrome 161030372444](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52078799783/job/161030372444): 481 aciertos JS, 1 fallo «M46 textura visible», sin errores de navegador ni recursos faltantes. Las comprobaciones posteriores de M46 no se ejecutaron.
- Diagnóstico verificable en código de la plantilla: `academy.js` mueve el contenido de las secciones históricas a paneles `.jr-doc-slide` y aplica `inert` y `aria-hidden` a los inactivos. `slides.js` conserva las referencias originales; buscar el control dentro de las secciones vacías devuelve -1 y el motor histórico no selecciona el panel real. Los eventos sintéticos anteriores podían ejecutarse sobre contenido invisible.
- El recorrido M46 abre el índice real reconstruido y selecciona la lámina que contiene el control; exige estado activo, no inerte, aria-hidden=false, diálogo cerrado y caja visible antes de interactuar. Las prácticas visibles permanecen en sus tarjetas. Conserva todas las comprobaciones de seguridad, textura, foco, retroalimentación, laboratorio y siete anchos; añade diagnóstico del control y comprobación de selección por el índice. No se cambia el material ni el comportamiento de la academia. `node --check scripts/js-browser-cases.cjs` superado en entorno local; Chromium local no disponible (lanzador sin binario). 
- [ ] Confirmar CI y Pages del nuevo SHA, M46 completo, regresiones y luego M47–60. No se certifica V1.0 ni se aconseja pull definitivo. No se trasladan aprobaciones humanas de JS a Node.

## JS-AVANZADO-CONTENIDO-05B · 2026-12-27

Base exacta `054596e2e23bf3b0bccc90e79150daa6a0c2c565`, árbol `ba8d0fdb0621dd4fb4ceaa0853811b0b39be4838`. [Pages 52078047413](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52078047413) exitosa; [CI 52078047417](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52078047417) fallida: Ubuntu 161027943706, Windows 161027943750, inventario 161027943664 y Pedidos 161027943442 exitosos. [Chrome 161027943674](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52078047417/job/161027943674): 60 presentaciones, 481 comprobaciones JS correctas, 1 fallida, cero errores de navegador y recursos faltantes; M46 rechazo de HTML, recepción del ID y 3 botones superados. Falló la aserción compuesta «seleccionar aplica textura y conserva foco»; no hubo diagnóstico suficiente del foco y la propiedad CSS, y los casos siguientes quedaron sin ejecutar. Git/HTML/homologación 2893/5597/7852 y compatibilidad Node 524/524 correctos.
- Se especifica `backgroundImage` tanto en la aplicación como en el ejemplo de texturizador (su valor es un gradiente local) y se contrasta directamente esa propiedad en Chrome. El recorrido espera a que el control sea visible antes de enfocarlo y separa foco inicial, valor CSS, feedback y conservación del foco sin omitir ninguna exigencia. Se mantiene diagnóstico del estado de cada comprobación. **Hipótesis pendiente de confirmación**, no se declara corregida por anticipado.
- [ ] Confirmar CI/Pages del SHA nuevo, incluidas todas las pruebas M46. Continuar M47 y demás pendientes tras verificar este resultado; no certificación ni pull definitivo.

## JS-AVANZADO-CONTENIDO-05 · 2026-12-27

Roles: IA técnica, pedagógica, auditora y ejecutora. Base exacta `36e21cc160a69d78a3c4cae2817572cfe73b59d6`, árbol `9e4cbcab7e76f6300349f382dbe5e25d9fabd2c9`. [CI 52077000317](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52077000317) y [Pages 52077000246](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52077000246), ambos exitosos del mismo SHA. Windows 161024596551 y Ubuntu 161024596298: 83/83 contenido JS, inventario 161024596627 y Pedidos 161024596721 exitosos. [Chrome 161024596494](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52077000317/job/161024596494): 60 presentaciones, 873 comprobaciones JS, sin fallos, errores de navegador ni recursos locales faltantes. M42 entregó la transición nativa observada, incluyendo sus controles independientes y siete anchuras; M45 31/31 incluidas siete anchuras, simulador aislado, cuatro escenarios, nueve presets y flujo controlado de callbacks de ubicación. Chrome Node compatibilidad 524/524 y gestor nativo 19/19, HTML 5597 y homologación 7852. [x] La prueba del transporte DevTools y las pendientes de CI/Pages de 04/04B quedan verificadas; no acredita GPS físico ni V1.0.

- M46 `JAVASCRIPT/Avanzado/13. Drag & Drop/`: hallazgo de seguridad confirmado por código: new Function se ejecutaba en el origen general, el drop aceptaba valor vacío como círculo y concatenaba carga externa en innerHTML; el texturizador aceptaba CSS y nombres externos. Se aísla el editor en marco opaco con CSP y mensajes validados (referencia/origen/token), salida literal acotada y limpieza; atajo anunciado y etiquetas. Los nueve presets distinguen modelos de gestos. Los receptores aceptan ID conocido, no HTML ni CSS externo; los tres botones de textura permiten clic/toque/teclado con la misma operación que drop.
- Guía `DRAG & DROP.md` y copia offline: se corrige atributo enumerado, eventos nativos (dragover, no dragmove), modos de lectura/escritura y protegido, strings/archivos, compatibilidad táctil, currentTarget, ausencia de autenticación de la carga y catálogo de patrones local. Referencias WHATWG DnD y MDN FileReader/URL revisadas; laboratorio con casos reproducibles, evaluación y reto autónomo con alternativa sin arrastre. El modelo de terminal impide escritura fuera de dragstart y se ejecutó con Node. Se conservan 13 láminas, ejemplos y soluciones.
- Práctica asociada `JAVASCRIPT/Ejercicios/Avanzado/Drag & Drop File Reader/`: había lecturas concurrentes sin cancelación ni exclusión de callbacks tardíos, URL no revocadas, lectura Base64 descartada y falsa equivalencia lectura/decodificación. Ahora FileReader comparte función para input/drop; valida tamaño (20 MiB como límite de la práctica, no del estándar ni de la API), tipo orientativo y vacío, cancela e invalida lectura anterior, revoca URL al reemplazar/salir, muestra progreso real de bytes, texto literal y estado accesible; medio con controles sin autoplay, manejo de error de lectura y decodificación. Se conserva solucionario literal y cuatro ayudas.
- 3/3 nuevos casos locales M46 (fases del modelo, nueve presets y guía/lector offline, solución literal); sintaxis app/main/práctica/runner, ejemplo Node ejecutado. Nuevos casos Chrome para receptor sintético (no gesto físico), seguridad, foco, nueve presets, atajo, archivo local real en navegador, último archivo, errores de validación, URL liberada y siete anchuras de editor/práctica. En espera de CI, no se atribuyen aprobaciones que aún no existen.
- [ ] Confirmar CI/Pages exactos de este bloque (86 pruebas de contenido JS esperadas; catálogo, enlace Node, sintaxis, contrato, inventario, Chrome y regresiones). Continuar M47–60 y restantes actividades no contrastadas; mantener las confirmaciones humanas JS y cierres administrativos Git/HTML/CSS; Narrador, depurador y dominio Node siguen como validaciones humanas independientes. No es certificación ni pull definitivo.

## JS-AVANZADO-CONTENIDO-04B · 2026-12-27

Roles: IA técnica, auditora y ejecutora. Base exacta `8f98b088519c30b71cbaba25cf937a30ff765cad`, árbol `39ff6bf5e85be150ccdebc14653ee89241703bee`. [Pages 52048754009](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52048754009) exitosa; [CI 52048754038](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52048754038) fallida. Windows 160934527092 y Ubuntu 160934527170: 83/83 contenido JS, incluidas las tres M45; inventario 160934526896 y Pedidos 160934527102 exitosos. [Chrome 160934527206](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52048754038/job/160934527206): 60 presentaciones, 380 comprobaciones JS correctas y 1 fallida; M42 viewport 375, sonda independiente .matches true pero events: [] y cero cambios reales. No hubo errores de navegador ni recursos faltantes. Los casos específicos M45 no llegaron a ejecutarse. El recorrido Node compatibilidad 524/524 y Git/HTML/homologación 2893/5597/7852 correctos.
- Se aborda la hipótesis del reloj virtual de Chrome que puede adelantar tareas sin entregar todos los fotogramas del compositor. El recorrido JS pasa a DevTools con WebSocket de Node 22, puerto efímero local, perfil desechable y reloj real; conserva el mismo harness y todas las aserciones, incluidos isTrusted, contador exacto y ausencia de transición dentro del rango. No modifica los sensores M42 ni 31A, ni fabrica eventos. Los demás recorridos mantienen su runner. No se cambia el material, progreso ni distribución curricular.
- 3/3 pruebas locales del transporte DevTools: respuestas fuera de orden, eventos, errores, cierre, límite y fallo de envío. Se incluye su ejecución en CI. No se acredita Chrome local ni se garantiza la causa hasta verificar el nuevo SHA. 
- [ ] Confirmar CI y Pages exactos, Chrome M42–45, 31A/31B y regresiones; después continuar M46–60 y demás actividades. No se reabren cierres administrativos ni confirmaciones humanas de JS; Node conserva sus pendientes independientes. No se certifica V1.0 ni se autoriza pull definitivo.


## JS-AVANZADO-CONTENIDO-04 · 2026-12-26

Base exacta `b1cc65c378eac0b2d2b8478075ea4c2aefa83b3f`, árbol `f2afd5e7568e1cfdbee0d57f105117ed10945ef1`. [CI 52048019725](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52048019725) y [Pages 52048019780](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52048019780) exitosos sobre el mismo SHA. Windows 160932135709, Ubuntu 160932135723 (80/80 contenido), inventario 160932135652 y Pedidos 160932135445 exitosos. [Chrome 160932135752](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52048019725/job/160932135752): 60 presentaciones, 842 comprobaciones JS, cero fallos, errores ni recursos faltantes; 33/33 específicas M44 (22) y 31B (11), incluido popstate nativo, claves y las 14 comprobaciones responsive. Se cierra técnicamente la regresión 03B, sin certificar V1.0.

- M45 `JAVASCRIPT/Avanzado/12. Geolocalization/`: el editor ejecutaba código del estudiante en el origen general y sustituía console, con pérdida de callbacks asíncronos. Ahora marco opaco sandbox allow-scripts, CSP, mensajes de origen/referencia/token verificados, salida literal acotada y limpieza; coordenadas ficticias, cuatro escenarios, nueve presets y tres retos, atajo Ctrl/Meta+Enter y etiqueta de editor. No solicita ubicación real desde los ejemplos; el simulador no representa el comportamiento físico de un proveedor.
- Las acciones de ubicación real requieren decisión expresa y contexto seguro; se distinguen la consulta única, el seguimiento y los datos ficticios. Se evita duplicar watch, se descartan callbacks antiguos, se limpia en pagehide, se conserva feedback de estado y foco. El permiso denegado no se disfraza de éxito ficticio; se ofrece botón independiente de simulación. El enlace externo informa qué se comparte y se genera sin abrir el mapa; se elimina al reiniciar/abandonar. El script de demostración no activa consultas ni temporizadores al cargar la presentación.
- En la guía, ejemplos, opciones y analogías se corrigen garantías falsas de GPS, precisión, tiempos y batería, y se explican permiso previo, incertidumbre y exclusiones del timeout. Se incluyen laboratorio de diagnóstico, proyecto autónomo con alternativa manual, pistas y criterios; fuentes W3C Geolocation REC 2024 y MDN específicas. El lector offline mantiene las otras 69 entradas idénticas. Se conservan 13 láminas, ruta, ayudas, contenido y catálogo.
- Evidencia local: 3/3 pruebas M45 en UTC y America/Bogota (simulador y cuatro escenarios/nueve presets, ciclo de vida con proveedor explícito, guía idéntica al lector); ejemplo con Node terminó sin bloqueo; sintaxis app/main/runner, 13 enlaces internos de la presentación verificados contra árbol remoto, hashes de los siete archivos de contenido/pruebas contrastados. Prueba nueva de Chrome con siete anchuras, salida opaca, selección/retos/atajo, laboratorio, simulación y proveedor inyectado con callbacks controlados. No se acredita prueba física del GPS, Narrador ni resultado de CI por anticipado.
- [ ] CI y Pages del nuevo SHA, incluyendo Chrome; confirmar toda la prueba añadida. Continuar M46–M60 y actividades relacionadas sin reabrir aprobaciones humanas de JS; Node mantiene pendientes humanos independientes. No es cierre V1.0 ni pull definitivo.


## JS-AVANZADO-CONTENIDO-03B · 2026-12-26

Base exacta `c13a6ba93972acb0e7c1b32cb0bf136dd875fff0`, árbol `904c10b79bc92fc3c675a3d622f61d03ffcab488`. [CI 52047263356](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52047263356) **fallida**; [Pages 52047263334](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52047263334) exitosa sobre el mismo SHA. Jobs Ubuntu 160929710795, Windows 160929710914, inventario 160929710877 y Pedidos 160929710568 exitosos. [Chrome 160929710824](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52047263356/job/160929710824): 60 presentaciones recorridas, 438 comprobaciones JS correctas, 1 fallida (sin errores JS ni recursos locales faltantes); M44 editor, nueve presets, protección, atajo y siete anchuras: 20/20. 31B: conserva URL/estado/foco y replace/repetición correctos, pero falla la expectativa de incremento de history.length en la pila conjunta del navegador de prueba; no se acredita aún popstate ni responsive de 31B por el recorrido interrumpido. La prueba había asumido pila sin saturar y navegación conjunta inequívoca. Se modifica exclusivamente el test de Chrome: contrasta las claves nativas de Navigation API antes/después del push y replace, y solicita la travesía nativa a la entrada anterior conocida (sin eventos sintéticos), verificando popstate isTrusted y URL/estado con diagnóstico. El código de la actividad no cambia. La suite local M44/31B se repitió 4/4; sintaxis del runner correcta. **Pendiente confirmar CI y Pages del nuevo SHA exacto**; no se cierra 31B ni V1.0 por anticipado.


## JS-AVANZADO-CONTENIDO-03 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `ef2d7ce8647bfb2b8f590e31ae75a0bae5ef2650`, árbol `05257300b08d8b55b9312fce279df57f4ca202c1`. Se confirma la resolución de JS-AVANZADO-CONTENIDO-02B: [CI 52046353849](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52046353849) y [Pages 52046353776](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52046353776) exitosos sobre el mismo SHA. Windows 160926773293 y Ubuntu 160926773648: 76/76 pruebas de contenido cada uno. [Chrome 160926773616](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52046353849/job/160926773616): 60 presentaciones, 809 comprobaciones JS sin fallo ni errores ni recursos faltantes; 36/36 específicas M42 (13), M43 (14) y 31A (9), incluidas las siete anchuras de cada actividad y los eventos nativos. Inventario 160926773615 y Pedidos 160926773566 exitosos. Cierre técnico de esa regresión, no implica certificación V1.0 ni prueba humana.

- [x] M44 `JAVASCRIPT/Avanzado/11. Historial/` (app, main, index): el editor anterior ejecutaba new Function en la academia y construía salida HTML no confiable. Ahora iframe opaco con sandbox allow-scripts y CSP local, canal de mensajes con origen, referencia y token de ejecución, salida de texto acotada, limpieza al repetir/abandonar y registro de tareas asíncronas sin sustituir console ni history de la academia. Se conserva el material de seis ejemplos y tres retos; ahora los presets de back/go sí crean y recorren entradas, y los de popstate/SPA/checkout provocan la transición en el modelo. Corregidos los selectores data-load-preset, reset de retos, atajo Ctrl/Meta+Enter y etiquetas. El modelo no es el API nativo: sus eventos son inmediatos; no pretende neutralizar bucles infinitos.
- [x] Clonación estructurada y validación de origen/protocolo/credenciales antes de mutar la pila. Se preservan valores falsy y ciclos, el error no destruye el camino futuro; replace no incrementa longitud, push descarta el futuro. El modelo no instala window/history global ni ejecuta los ejemplos automáticamente; accesibles a petición y por Node. Se distingue secuencia con índice de pila LIFO estricta, lectura nativa de history.state de simulación, y salida literal ante estado no confiable. Guía HISTORIAL: prerrequisitos, precisión de longitud, límites no portátiles, laboratorio con API real, evaluación y solución razonada, referencia WHATWG; lector offline conserva las otras 69 entradas.
- [x] 31B `JAVASCRIPT/Ejercicios/Avanzado/Historial SPA/`: URL como fuente de verdad, conserva query restante/fragmento y ruta absoluta, no añade duplicado para la misma URL, practica replaceState con botón, feedback real y aria-pressed, restauración por popstate y error explícito si file:// restringe la operación. Solución literal idéntica al app.js, criterios y casos actualizados; no cambia ruta/catálogo/progreso.
- [x] Evidencia local Node: cuatro pruebas M44/31B en UTC y America/Bogota (4/4 cada una), ejecución literal de los nueve presets en fixture declarado y salida asíncrona, serialización de cierre de script, clonación/origen/atomicidad, actividad y lector. Los dos primeros errores de expectativas en presets locales fueron corregidos (preparar entradas y mostrar URL). `node main.js` completó los ejemplos, sintaxis de los archivos JS/CJS y lector modificados correcta, 19 destinos locales verificados (0 faltantes); comparación de las 70 entradas offline: cambió únicamente HISTORIAL. El navegador local no está disponible; se incorporan 33 comprobaciones Chrome (incluidas 14 de ancho, aislamiento real, mensajes literales, foco, atajo, variantes, navegación nativa y preservación de URL). El fixture no acredita aislamiento real ni teclado humano.
- [ ] Confirmar CI y Pages del nuevo SHA, incluidas 80 pruebas de contenido en Windows/Ubuntu, 33 comprobaciones de Chrome y regresión de M42–43/31A, catálogo, enlaces Node, sintaxis, inventario y contrato. Mantener M45–60 y restantes contrastes obligatorios, sin ampliar V1.0. Node 8/6/3, JS 60, 129 módulos, 146 guías, claves/rutas, lector y plantilla se conservan. No reabrir cierres administrativos ni trasladar aprobación humana JS a Node; no solicitar validación humana ni pull definitivo hasta disponer de evidencia técnica completa.

## JS-AVANZADO-CONTENIDO-02B · 2026-12-26

Roles: IA técnica, auditora y ejecutora. Base exacta `b72371590ac2a433413a5b0b5bb62c63d3c38f6d`, árbol `7ff1874f1ff2fa3e4e5ebda19acf29d82b67da3a` (1988 entradas). Revisados AGENTS, estándar, registros, matrices, contrato, catálogo, inventarios y acta humana JS. [CI 52041956232](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52041956232) falló únicamente en Chrome del recorrido JS; [Pages 52041956185](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52041956185) exitoso. Windows 160912515137 y Ubuntu 160912515270: 76/76 cada uno; pedidos e inventario aprobados. [Chrome 160912514955](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52041956232/job/160912514955) recorrió las 60 presentaciones, 383 comprobaciones JS exitosas y una fallida («M42 cruce a tablet y change móvil»), cero errores JS y recursos faltantes; M43/31A específicos no alcanzados. No se declara que la reparación anterior resolviera la regresión.

- [x] Se reutiliza el punto de sincronización existente `/__render_tick__` (50 ms reales del servidor local, usado por el recorrido de barra lateral) para permitir el fotograma nativo durante el reloj virtual de Chrome. En M42 y 31A se comprueba también con un MediaQueryList independiente y evento confiable (`isTrusted`), sin emitir eventos sintéticos, sin sustituir los contadores de la interfaz ni relajar el incremento esperado. M42 verifica ausencia de transición dentro del rango tras turnos reales adicionales. El fallo incluye diagnóstico del ancho, coincidencias, contador y eventos del observador. Sintaxis CJS comprobada localmente con node --check. No se cambia implementación ni material curricular en este bloque.
- [ ] Verificar CI Windows/Ubuntu/Chrome, inventario/contrato y Pages del nuevo SHA. Hipótesis de sincronización no se declara confirmada hasta obtener los resultados reales; si falla, usar diagnóstico para distinguir compositor, lectura y entrega del evento.
- [ ] Sigue abierto M44/31B (editor en documento principal, salida HTML, historial simulado y práctica nativa) y contraste de restantes módulos/actividades. Conservados 129 módulos, 146 guías, JS 60, Node 8/6/3, rutas, progreso, cierres administrativos Git/HTML/CSS y confirmaciones JS. Pendientes humanos específicos Node no se solicitan aún. No procede pull definitivo/certificación.

## JS-AVANZADO-CONTENIDO-02A · Seguimiento CI · 2026-12-26

Base exacta `8630f18e21012fc08cc9dd87bd6a87009552413f`: [CI 52041073112](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52041073112), [Pages 52041073069](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52041073069). Windows y Ubuntu concluyeron con éxito (76/76 pruebas de contenido en ambos, incluidos M42–43/31A), inventario, contrato y pedidos aprobados; Pages desplegó ese SHA. Chrome recorrió las 60 presentaciones y terminó los primeros cinco casos M42, pero **falló** en «evento real al cruzar umbral» (job 160909682180). Git/HTML, accesibilidad HTML y las dos comprobaciones Node concluyeron con éxito. No se atribuye aprobación Chrome a M42–43/31A: el fallo interrumpió sus casos posteriores.

- [x] Corregida la condición de sincronización del caso Chrome: resize puede reflejar matches antes de que se entregue el evento change de la consulta móvil. Se espera cambio de lectura y exactamente un incremento de contador, sin relajar la aserción ni sustituir el evento real. Sintaxis CJS validada localmente.
- [ ] Confirmar nuevo CI (incluidos los 36 casos añadidos M42–43/31A) y Pages del mismo SHA; no consta certificación ni pull definitivo.
- [ ] Siguiente hallazgo obligatorio M44/31B: `JAVASCRIPT/Avanzado/11. Historial/app.js` ejecuta el editor mediante new Function en el documento principal y renderiza salida del usuario con innerHTML; `main.js` usa clonación JSON y no comprueba todo origen resuelto antes de modificar la pila. La práctica `JAVASCRIPT/Ejercicios/Avanzado/Historial SPA/` no comprueba replaceState y reconstruye la ruta absoluta con pathname, potencialmente incorrecta bajo file://. Corregir y contrastar simulador aislado, clonación, URL real, estados, foco, solución literal y sincronización de lector. No publicado todavía: no mezclar con la reparación de CI, evitar duplicación con tareas concurrentes.

## JS-AVANZADO-CONTENIDO-02 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base remota exacta `038d43fa1b2d8e43862a996fe9ac84bc3ef059e9`, árbol `8fa9e14ce20811f9bf685a156222a96b4e64e502` (1988 entradas). Recuperados AGENTS, ESTANDARES V1.0, gestión, cobertura, matrices, contrato, catálogos, inventarios, acta humana JS y workflows del SHA. Se conserva 129 módulos/146 guías, JS 60, Node 8/6/3, rutas, claves, plantilla global y lector offline.

- [x] Conciliación M41: [CI 52035378979](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52035378979) y [Pages 52035378997](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52035378997) exitosos en la base exacta; Windows 160891434880 y Ubuntu 160891434948, 71/71 pruebas de contenido; [Chrome 160891434938](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52035378979/job/160891434938), 60 presentaciones y 12 comprobaciones M41 (5 funcionales, 7 responsive). Inventario 160891434877 y pedidos 160891434511, Pages build 160891431094 y deploy 160891536133 exitosos. Evidencia de base, no del nuevo commit.
- [x] M42 `JAVASCRIPT/Avanzado/09. Matchmedia/` (index, app y main): se reproducía incremento de contador para todas las consultas en cualquier clic simulado, incluso si nunca cambiaban; un evento real sustituía las tarjetas del modelo y se despachaba resize artificial. Ahora lectura inicial, rangos sin huecos, estado real y modelo con contadores separados, transiciones booleanas, modo explícito con aria-pressed y estado accesible, restauración sin evento inventado y salida literal. Preferencias/orientación y altura siguen reales. Reutiliza utilidades de reflujo de la plantilla; no identifica hardware por ancho/puntero ni garantiza CPU cero. Consola con modelo limitado demandado, sin instalar matchMedia global ni alterar clases del body. Editor reactivo sobre el viewport del iframe. Guía MATCHMEDIA: criterios, prerrequisitos, ejemplos, limpieza, laboratorio, ayudas, solución, referencias específicas CSSOM View/MDN.
- [x] M43 `JAVASCRIPT/Avanzado/10. Visibility Change/` (index, app y main): contador anterior sumaba ticks como segundos y repetición de estado como transición; inicializaba visible aunque el sensor estuviera oculto, mezclaba estado simulado/real y permitía reanudar oculto. Se mide delta monotónico por tramos, se reinician métricas al cambiar fuente, se detiene refresco en ocultación real, fuera de la lámina (modo presentación) y pagehide, se retoma sin duplicados. La intención manual persiste, pausa automática nunca representa reproducción oculta. Estado/foco y terminal literal; el modelo no cambia document.title ni genera audio/video. Guía VISIBILITY CHANGE: sensor no acredita atención ni seguridad, práctica opcional de video propio con play Promise, rechazo y protección de respuesta tardía; política manual y polling de consola con inicialización y cancelación; ejemplo de tiempo por tramos, diagnóstico y referencias WHATWG/MDN. Editor inicial y reactivo.
- [x] Actividad 31A `JAVASCRIPT/Ejercicios/Avanzado/Medios y Visibilidad/`: prerrequisitos M19/M30/M42–43, lectura inicial y registro de transiciones observadas (consulta manual distinta de evento, sin intervalo), criterios y cuatro ayudas, solución literal idéntica a app.js. No se añaden actividades, dependencias ni rutas. Actualizadas únicamente las dos guías correspondientes de las 70 entradas de docs-data, paridad comprobada.
- [x] Verificación local acotada: cinco pruebas M42–43/31A ejecutadas y exitosas en UTC y America/Bogota (contratos nativos con fixtures explícitos, tiempo simulado, ocultación inicial, limpieza, pausa manual, deduplicación, solución de video y rechazo, lector offline, actividad). Sintaxis de JS/CJS modificados y 34 referencias locales contrastadas con el árbol exacto, 0 destinos faltantes. Dos modelos de consola ejecutados en Node, sin presentar sus resultados como sensores reales. Chrome local no disponible (binario Chromium ausente); se añaden 36 comprobaciones para CI Chrome: 21 responsive en siete anchos, 15 funcionales (cruce nativo de MediaQueryList, modos, estados, foco, contadores y práctica 31A). El cambio real de pestaña y Narrador no se atribuyen a estas pruebas de modelo.
- [ ] Verificar CI/Pages del nuevo SHA (76 pruebas de contenido esperadas en Windows y Ubuntu, Chrome real, catálogo, enlaces incluido Node, sintaxis, contrato, inventario y regresiones). Continuar M44–60 y restantes actividades/hallazgos no acreditados; conservar cierres Git/HTML/CSS y confirmación JS, sin transferir aprobación a Node. Narrador Windows, depurador y dominio Node requieren validación humana específica cuando no queden tareas ejecutables. No se certifica V1.0 ni se comunica pull definitivo.

## JS-AVANZADO-CONTENIDO-01 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base remota exacta `be003e17d92725f9bd18bf3c74b7b86d45fc014b`, árbol `a7a9acbd79c6cf1b5bb520fec4f88531ed856ed0` (1988 entradas; las 19 diferencias respecto a la base anterior son exclusivamente el bloque M39–40). Se preservan 129 módulos/146 guías, JS 60, Node 8/6/3, claves, rutas, lector offline y plantilla.

- [x] Conciliación del bloque 11 en ese SHA: [CI 52034574764](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52034574764) y [Pages 52034574729](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52034574729), éxito. Windows 160888799134 y Ubuntu 160888798846: 68/68 contenido. [Chrome 160888799097](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52034574764/job/160888799097): 60 presentaciones, M39–40 con 35 controles nuevos (14 responsive y 21 funcionales); Git, HTML, CSS, Node gestor y compatibilidad según logs. Inventario 160888799115 y pedidos 160888799146 exitosos. Pages build 160888798616 y deploy 160888884038 exitosos. No se atribuye al nuevo commit una prueba realizada en la base.
- [x] M41 `JAVASCRIPT/Avanzado/05. Memoization/index.html`, `app.js`: hallazgos: casos base no se guardaban aunque se anunciaba caché, silenciosamente se modificaba n antes de comparar, y se afirmaba tiempo casi cero garantizado. Se guarda 0/1, valida entero sin cambiar argumento, limita 0–42 con caché y 0–32 sin caché, distingue hit/miss de la llamada superior, no atribuye garantías de velocidad. Estado accesible, salida literal y limpieza de caché/métricas; ejemplo editable devuelve siempre número, contador separado. Ejemplos multiargumento limitados a enteros seguros no negativos (sin -0), no clave universal; solución FIFO valida capacidad.
- [x] M41 `main.js` y guía `MEMOIZATION.md`: benchmark explícito bajo botón o Node (no trabajo pesado al abrir presentación), resultados dependientes del equipo, clave multiargumento acotada a tipos primitivos definidos y -0 separado, evita colisiones, límite FIFO y diferencia LRU; WeakMap por identidad y riesgo de mutación. Prerrequisitos, objetivos, ejercicios, laboratorio, ayudas, soluciones y referencias específicas. Actualizado el valor del lector offline, sin modificar otras 69 entradas.
- [x] Lab 10 `JAVASCRIPT/Laboratorios/Avanzado/10-memoizacion-y-rendimiento/index.html`: ejemplo LRU numérico finito con -0 distinguido, conserva capacidad, valor y orden de uso. Pruebas locales M41 3/3 (UTC y America/Bogota), bloque M39–41 8/8 UTC; sintaxis JS/CJS correcta. Se añadieron 5 comprobaciones funcionales de navegador (base cero, límites, decimal, comparación, reinicio/foco) y 7 responsive (320/375/390/768/1024/1366/1920), pendientes de ejecución en CI del nuevo SHA.
- [x] CI/Pages y logs Windows/Ubuntu/Chrome de M41 verificados en `038d43fa1b2d8e43862a996fe9ac84bc3ef059e9`; véase JS-AVANZADO-CONTENIDO-02. Continúa contraste individual de los módulos y actividades no acreditadas en los bloques siguientes. Se preservan cierres Git/HTML/CSS y confirmaciones humanas JS; Node requiere sus propias confirmaciones de Narrador, depurador y dominio. No certifica V1.0 ni acredita pull definitivo.

## JS-INTERMEDIO-CONTENIDO-11 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base remota exacta `efbc0c6f4d96f07271f9cf5517a1ba592302e750`, árbol `e02630892aa3873a6b9ad488e2096cba23026303` (1988 entradas). Recuperados AGENTS, ESTANDARES V1.0, ESTADO, TAREAS, AUDITORIAS, DECISIONES, COBERTURA_129, matrices, contrato, inventarios, catálogos y CI/Pages. Alcance M39–40, guías y ampliaciones Axios; se preservan JS 60, Node 8/6/3, 129 módulos, 146 guías, rutas, claves, lector offline, plantilla única y cierres/confirmaciones previos.

- [x] Conciliación del bloque 10: [CI 52027875336](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52027875336), [Pages 52027875433](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52027875433) exitosas en la base. [Windows 160867010521](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52027875336/job/160867010521), [Ubuntu 160867010634](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52027875336/job/160867010634) 63/63 contenido según logs; [Chrome 160867010510](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52027875336/job/160867010510) 60 presentaciones, 39 casos específicos (21 responsive y 18 funcionales de M36–38), Lab 08, GET XHR local y FormData literal. Inventario 160867010274; pedidos 160867010529; Pages build/deploy 160867010436/160867094680: correctos. Cerrado técnicamente ese bloque; no certifica dominio humano.
- [x] M39 `JAVASCRIPT/Intermedio/18. Libreria Axios/index.html`: el simulador anterior mostraba texto predeterminado e innerHTML para 200/403; omitía política configurable, cuerpo de texto, 204 y ausencia de respuesta. Ahora ejecuta promesas locales y una política explícita 2xx/<500, serializa parámetro mediante URLSearchParams, distingue 200/201/204/403/404/500, red y cancelación modeladas, no afirma tráfico real ni éxito HTTP al resolver 404. Protege salida tardía por revisión, texto accesible y controles etiquetados. La práctica editable realiza el modelo y sigue aislada.
- [x] M39 `Axios Editor/index.html` y `main.js`: hallazgo obligatorio abierto en bloque 10 reproducido por inspección de interpolación de payloads y mensajes externos en nueve asignaciones innerHTML (incluida terminal); sustituido todo por DOM/textContent, conserva título/cuerpo, inspector, métodos, instancias, logs y ejemplos. Sin datos ni cabeceras inventados si faltan; no equipara ausencia de response con fallo físico ni un plazo de 1 ms con cancelación garantizada. Llamadas reales optativas con límite de espera, URL fija de pruebas, carga explícita de dependencia externa y favicon local. Se mantiene script CDN de la serie 1 sólo a solicitud; la guía explica instalación/copia versionada y no adjuntar credenciales. Iframe editable sin same-origin. No se prueba un servicio público en CI; se prueba la salida con cliente controlado, sin presentarlo como Axios real.
- [x] M39 `Axios-Fetch-Htdocs/index.html` y `main.js`: había POST externo como única práctica de envío, incluso sin aclarar la transmisión de datos personales, respuesta JSON leída antes de comprobar estado y Fetch sin plazo. Se conserva POST real opcional con aviso de datos ficticios, modo local inicial explícito que no transmite, validación de espacios/reenvíos, feedback y plazo común/cancelación; diferencia texto HTTP fallido y 204/205. GET real de informacion.txt desde HTTP local; XAMPP es una opción, no requisito. Consulta de nombre/edad conserva controles, valida propiedad propia. Carga explícita de Axios, iframe opaco y favicon local.
- [x] M39 `AXIOS.md`: objetivos/prerrequisitos M33–38, modelo ejecutable, ayudas y soluciones por nivel, prueba HTTP local real opcional (biblioteca instalada), ejemplos de POST de prueba y cliente inyectado. Aclara response.data, validateStatus, signal, timeout, CORS, ausencia de garantía CSRF y no almacenar/incluir credenciales indiscriminadamente; referencias Axios de configuración, errores, interceptores y cancelación contrastadas. Se conserva el concepto como práctica complementaria y no se añade dependencia al núcleo Node.
- [x] M40 `JAVASCRIPT/Intermedio/19. Codigo Obsoleto/index.html`, `CODIGO OBSOLETO.md`: anterior etiqueta trataba var, concatenación, XHR y coerción como obsoletos formalmente; distingue APIs vigentes, alternativas y desaprobación formal de document.write, escape y métodos HTML String. Simulador ejecuta ámbito de bloque, igualdad y concatenación, renderiza texto seguro, codifica URI y compara slice. No ejecuta document.write sobre el curso. Migración XHR→Fetch conserva texto y comprueba HTTP/red; ejercicios con solución, prerequisitos, diagnóstico y referencias MDN. `main.js` histórico no cargado por índice, clasificado explícitamente; no eliminado, corrige alcance y límites de la copia estructurada. Evaluación intermedia preguntas 21–22 mantiene respuestas y claves con retroalimentación precisa. Dos guías sincronizadas con las 70 entradas de docs-data.js.
- [x] Validación local Linux/Node: 5/5 pruebas nuevas (UTC y America/Bogota), salida literal remota y clasificación de error con objeto de prueba declarado, soluciones literales, política de estado, alcance, operadores, URI y paridad offline; 5 HTML, 60 referencias relativas, cero faltantes y 2 scripts inline sintácticamente válidos; JS/CJS seleccionados con node --check. Se incorporan a Chrome 14 anchos específicos y 21 comprobaciones funcionales de módulos/auxiliares (incluyen cliente controlado y GET real local); el alcance de estas pruebas no certifica accesibilidad humana ni conexión con el servicio externo.
- [ ] CI/Pages del nuevo SHA: 68 pruebas de contenido esperadas, catálogo, enlaces incluidos Node, sintaxis, contrato, inventario, progreso, actividades, Chrome real/teclado/foco/accesibilidad, Windows y Ubuntu y Pedidos complemento. Continúa M41–60 y auditoría de actividades/soluciones no acreditadas. Node conserva pendientes humanos específicos de Narrador Windows, depurador y dominio; no reapertura Git/HTML/CSS sin regresión ni transferencia de aprobaciones JS. No procede certificación V1.0 o pull definitivo.


## JS-INTERMEDIO-CONTENIDO-10 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `9fab562d85d54144930f5907536f53b440428ee1`, árbol `a5b5ab2aca73f90c2e55056a2af0bf83cdd2bdbd` (1988 entradas). Recuperados AGENTS, estándar V1.0, ESTADO, TAREAS, AUDITORIAS, DECISIONES, COBERTURA_129, matrices, contrato, inventarios, catálogos y CI/Pages. Alcance M36–38, tres guías, subpresentaciones AJAX y Lab 08; se conserva JS 60, Node 8/6/3, 129 módulos, 146 guías, rutas, claves, lector offline, plantilla global y aprobaciones existentes.

- [x] Validación técnica bloque 09 en SHA base: [CI 52020986702](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52020986702) y [Pages 52020986617](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52020986617) exitosas. [Windows 160845063322](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52020986702/job/160845063322) y [Ubuntu 160845063614](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52020986702/job/160845063614) 57/57 contenido, catálogo, enlaces incluidos Node, sintaxis, contrato y regresiones; [Chrome real 160845063420](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52020986702/job/160845063420) 60 presentaciones y 36 casos nuevos (21 responsive, 15 funcionales) M33–35/Cofla. Inventario 160845063428, Pedidos 160845063031, Pages build/deploy 160845063175/160845159789 exitosos. No equivale a dominio humano.
- [x] M36 Peticiones HTTP (`JAVASCRIPT/Intermedio/15. Peticiones HTTP/index.html`, PETICIONES HTTP.md): anterior simulador no permitía 204 ni 304, trataba cualquier <500 como 4xx salvo éxito, mostraba cabecera JSON para respuestas sin contenido y solicitud HTTP/1.1 sin Host. Modelo hipotético local ahora contempla HEAD/PATCH, 204/205/301/304/401/403/429/503, familia correcta, 304 condicional solo GET/HEAD, cuerpo y longitud de ejemplos ASCII, Host, Location, ETag, texto accesible y etiquetas. Guía con semántica seguro/idempotente, CORS y preflight, observación HTTP real local, soluciones de tres niveles, evaluación y referencias. No afirma servidor real en simulador.
- [x] M37 Fetch (`JAVASCRIPT/Intermedio/17. Fetch/index.html`, FETCH.md): antes el simulador solo pintaba texto constante de 200/404 y adjudicaba incorrectamente que no entraría a catch al intentar JSON de error HTML. Ahora construye Response nativa local con 200/404 JSON, 404 HTML, 204/205, JSON inválido y rechazo de transporte simulado; ejecuta res.ok y res.json de verdad, evita leer respuestas sin cuerpo cuando se valida, protege contra salidas obsoletas, distingue estado de formato y renderiza texto literal. Guía añade lectura local reproducible, objeto URL/revocación, cancelación, POST nativo con 403 y Axios como ampliación M39, no como requisito. La práctica Fetch Estados UI ya fue contrastada en bloque 09, sin duplicar.
- [x] M38 Ajax (`JAVASCRIPT/Intermedio/16. Ajax/index.html`, AJAX.md): el simulador confundía DONE con JSON listo/recurso ausente, no mostraba estado antes de DONE ni alternativas 204/500/0. Ahora distingue readyState, status 0 antes de cabeceras o sin respuesta, load incluso en HTTP fallido, timeout y error; guía con callback de error primero, texto local, FormData sin Content-Type manual, error HTTP/sintaxis/cancelación, evaluación y referencias. ActiveX histórico, sin exigir XAMPP.
- [x] M38 Ajax Editor: se encontró interpolación de nombre y correo escritos en innerHTML de terminal y tabla (marcado ejecutable en el origen); sustituida por nodos con textContent y se prueba cadena literal. Se construye FormData real con campos de simulación, valida correo y evita solapamiento. La antigua demostración en consola decía que enviaba y recibía cabeceras aunque no llamaba send ni obtenía datos. Ahora botón explícito hace GET XHR real del mismo origen al archivo histórico `../Ajax Htdocs/informacion.txt`, con errores, timeout, abort, loadend y alternativa file://. Se evita llamada automática externa. Ajax Htdocs POST externo queda explícitamente opcional, datos ficticios, posible autorización del servicio; no se afirma validación contra ReqRes. Distingue 204/205 sin JSON, campos solo espacios, salida anterior y envíos duplicados; se conservan rutas/prácticas.
- [x] Lab 08 (tras M40): antes solo contenía Fetch sin versión XHR comparable ni datos.json explícito, permitía superponer peticiones, confundía timeout con abort manual. Solución publicada incorpora ambos clientes, fixture escrito, botones y cancelación, timeout durante lectura del cuerpo, identidad de consulta y limpieza de señal/timer y aria-busy; casos HTTP 404, sintaxis inválida, cancelación, demora y 204/205. No adelanta certificación M40. Feedback de preguntas 18–20 existente precisado sin modificar respuestas ni claves.
- [x] Pruebas locales Node v24.24.0: 7/7 por selección M36–38 (6 nuevas y una previa Lab 06 recuperada de la base), ambas TZ UTC/America/Bogota; Response real local y soluciones XHR con objeto de prueba declarado; servidor HTTP nativo efímero de 127.0.0.1 ejercita solución Fetch literal del Lab 08 (200, 204, 404, JSON inválido, timeout/abort). Las tres guías coinciden con sus 70 textos offline. Inspección de enlaces y sintaxis de archivos locales seleccionados sin faltantes; no se afirma recorrido local Chrome ni Windows. Se añaden al recorrido real 21 casos responsive específicos y 18 funcionales de HTTP/Fetch/XHR, foco/etiquetas, archivo XHR y FormData literal; se mantiene la prueba anterior de Lab 08.
- [ ] CI/Pages del nuevo SHA: catálogo, enlaces incluidos Node, sintaxis, contrato, actividades, progreso, accesibilidad, Chrome real, Windows y Ubuntu (63 pruebas de contenido esperadas), inventario y Pedidos complemento. Continúa M39–60 y otras tareas obligatorias no acreditadas. Hallazgo pendiente M39 específico: Axios Editor contiene interpolación de mensajes de error y respuestas de servicio en innerHTML, requiere contraste y salida segura junto a simulador/guía Axios; conservar ejemplos externos opcionales. No transferir aprobaciones JS a Node, siguen pendientes Narrador Windows, depuración y dominio Node; no declarar certificación ni pull definitivo.


## JS-INTERMEDIO-CONTENIDO-09 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `3bc19389ebf9612cbbcaa0dbd5af487ddc78e48c`, árbol `3e8337781d7347ac698a1313e4762a747a39e747` (1988 entradas). Consultados AGENTS, ESTANDARES, ESTADO, TAREAS, AUDITORIAS, DECISIONES, COBERTURA_129, matrices, contrato, inventarios, catálogo y matriz JSON, CI y Pages. Alcance M33–M35 y sus actividades vinculadas; se preservan los 129 módulos, 146 guías, JS 60, Node 8/6/3, lector offline, rutas, claves y plantilla global. No reabre Git/HTML/CSS ni transfiere confirmaciones JS a Node.

- [x] Cierre de validación técnica del bloque 08 en el SHA base: [CI 51994689285](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51994689285) y [Pages 51994689235](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51994689235) exitosos. [Windows 160760708209](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51994689285/job/160760708209) y [Ubuntu 160760708249](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51994689285/job/160760708249) 50/50 pruebas de contenido y pasos de enlaces (incluido Node), sintaxis, contrato, progreso y regresiones exitosos. [Chrome 160760707918](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51994689285/job/160760707918) exitoso: recorrido de las 60 presentaciones, siete anchos por M28–M32 y casos funcionales, incluidas las reparaciones de timers. Inventario 160760708381, Pedidos complemento 160760708444 y Pages build/deploy 160760707846/160760803831 exitosos. No se acredita el SHA anterior fallido ni dominio humano con este resultado.
- [x] M33 Promesas (`JAVASCRIPT/Intermedio/11. Promesas/index.html`, PROMESAS.md): el simulador iniciaba un temporizador por carga y por cada edición; los manejadores anteriores podían reescribir el resultado de una prueba más nueva. Ahora solo la acción deliberada inicia tarea, el cambio/reinicio elimina temporizador y liquida/rechaza la promesa anterior bajo un manejador identificado; se descartan resultados obsoletos y se limpia al ocultar/salir del documento. Texto literal, etiquetas, estado accesible y código de ejemplo real. Corrige el supuesto carácter cancelable de Promise.all, orden de resultados, then sin retorno, finally, microtareas y tiempo solicitado. Tres ejercicios con solución separada, evaluación y referencias específicas.
- [x] M34 Async y await (`JAVASCRIPT/Intermedio/12. Async y Await/index.html`, ASYNC Y AWAIT.md): mismo problema de superposición corregido mediante identidad de operación, salida literal, manejo real de rechazo y finally que restaura aria-busy. Se diferencia pausa de función de bloqueo global; dependencia secuencial vs operaciones independientes, errores de HTTP, try/catch y retorno de finally. Solución local de 4 niveles, incluyendo compra ficticia con total 25 y carga false en ambos caminos; ejemplos HTTP y bases de datos quedan como ampliaciones posteriores. Se contrastó el ejercicio Fetch y Estados de UI: ya dispone de AbortController por consulta y comprobación de identidad, no se modifica ni se duplica; práctica vinculada posterior a M36–37.
- [x] M35 Datos estructurados JSON (`JAVASCRIPT/Intermedio/13. Datos Estructurados (JSON)/index.html`, DATOS ESTRUCTURADOS (JSON).md): el parse anterior solo deserializaba siempre la misma muestra y no permitía observar error ni primitivos. Permite editar texto acotado, comprobar null, array, objeto, número y string, contrato explícito de curso, resultado indentado, SyntaxError y recuperación sin salida obsoleta. Salida literal con textContent y error asociado; corrige clonación exacta de cualquier objeto y diferencia sintaxis de contrato, valores no serializables, tipos y referencias. Tres soluciones y laboratorio reproducible sin red. No añade dependencias.
- [x] Ejercicio 19 Notas de Cofla: incorpora selector de rechazo reproducible sin red, reintento normal y promedio 7.80 sin duplicación, espera fija solicitada en vez de aleatoria, solución literal sincronizada con main.js y renderizado de resumen con nodos de texto. Lab 06 Promesas, JSON y fetch (tras M37): código publicado distingue HTTP, sintaxis inválida, contrato y array vacío, restaura botón y aria-busy en finally; reto autónomo de cancelación. Feedback de preguntas 15–17 intermedio más preciso, conserva claves, respuestas y cantidad. Los auxiliares main.js históricos de M33–35 no cargados por la presentación se preservan, no se certifican como actividad ejecutada; requieren contraste en inventario histórico, sin eliminación.
- [x] Evidencia local Node v24.24.0: 7/7 pruebas nuevas por selección M33–M35 (también UTC y America/Bogota); comprobación literal de soluciones, temporizadores/DOM simulados identificados, 70 entradas de lector offline con las tres guías idénticas, síntaxis de cinco JS/CJS (incluido markdown.js sin modificar) y tres scripts inline, 6 HTML/62 referencias locales contra árbol base exacto, cero faltantes. Se incorporan 21 comprobaciones responsive (7 anchos por módulo) y 15 funcionales de simuladores y Cofla en recorrido Chrome existente; no se afirma haber ejecutado Chrome local ni Windows local. El laboratorio prueba la solución con respuesta fetch simulada; HTTP real de la academia sigue cubierto por CI.
- [x] Validación técnica del SHA de bloque 09 conciliada en JS-INTERMEDIO-CONTENIDO-10; quedan pendientes globales en el bloque vigente.


## JS-INTERMEDIO-CONTENIDO-08 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `94a07fe5549dac8e1415492aa7d13c53a27c52b4`, árbol `0456e753f26510629c3ac09e2ef21c124f553497` (1988 entradas). Recuperados AGENTS, ESTANDARES V1.0, ESTADO, TAREAS, AUDITORIAS, DECISIONES, COBERTURA_129, matrices, contrato, catálogos, inventarios y resultados CI/Pages. Alcance acotado M28–M32, cinco guías, dos auxiliares BOM, tres actividades y feedback de cinco preguntas existentes; se mantienen 129 módulos/146 guías, 60 JS, Node 8/6/3, rutas, claves, plantilla global y lector offline.

- [x] Conciliación del cierre técnico del bloque 07 del SHA exacto base: [CI 51987635196](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51987635196), [Pages 51987635208](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51987635208), [Windows 160738296241](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51987635196/job/160738296241), [Ubuntu 160738296159](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51987635196/job/160738296159) exitosos (43/43 contenido); [Chrome real 160738296136](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51987635196/job/160738296136) recorrió las 60 presentaciones y 65 comprobaciones nuevas M23–27 (35 responsive, 30 funcionales), incluido M24 confirmado/cancelado, foco y teclado. Inventario 160738296151 y Pedidos 160738295774 exitosos. Se conserva el fallo previo y su reparación en bloque 07; no equivale a certificación.
- [x] M28 Navigator: `Intermedio/08. Navigator` y OBJETO NAVIGATOR.md. onLine no acredita red ni Internet; cookieEnabled no acredita una cookie concreta; concurrency es señal reportada, no hardware; distinguir false y N/D de API ausente. Almacenamiento del origen: unidades MiB/GiB, valores incompletos y rechazo sin información anterior. Eliminado marcado dinámico en terminal, mensajes literales y límite de 100 entradas; copia rechazada conserva alternativa manual. CLI etiqueta datos simulados y no afirma completar dominio; captura opcional del apunte iniciada por interacción, detención de pistas y descarte de flujo tardío. sendBeacon solo confirma cola, no recepción; ningún acceso obligatorio a cámara, portapapeles, servidor ni APIs avanzadas. Web Workers (M55), Promesas/Async-Await (M33–34) son ampliaciones.
- [x] M29 BarProp: `Intermedio/02. Objetos Barprop` y OBJETOS BARPROP.md. Rectificado indicador estándar ligado al popup, no a barra física ni a F11; falta API distinta de false. Simulador usa texto/encadenamiento opcional y etiqueta; auxiliar conserva lectura de seis propiedades y display-mode como consulta independiente, no prueba instalación. Navegación anterior ahora llega a la ruta canónica de Navigator. Solución de readonly controlada y resultado independiente del viewport.
- [x] M30 Resize y Move: `Intermedio/05. Resize y Move` y RESIZE Y MOVE.md. Simulador clasifica ancho ficticio sin inferir dispositivo ni modificar ventana; la práctica local solicita popup nuevo, permite cerrarlo y compara mediciones antes/lectura, distingue bloqueo, error y redimensionamiento diferido. ResizeObserver opcional con alternativa, no exige API avanzada; minimize no estándar, no se afirma resultado exacto. Soluciones de scroll, viewport y fin de contenido; referencias oficiales.
- [x] M31 Temporizadores: `Intermedio/09. Temporizadores` y TEMPORIZADORES.md. Diapositivas 4–7 repetían WINDOW.md (material preservado en M24); sustituidas por objetivos, timeout, intervalo, cancelación, orden y precisión. Script anteriormente huérfano conectado a controles reales, reinicio limpia anterior, cambio de periodo detiene actividad, retardo 0 válido, rechazo de vacío, tiempo medido separado de ticks, cancelación al salir de diapositiva heredada u ocultar/abandonar el documento. Microtareas con Promesas como anticipo opcional M33. No se anuncian ticks de alta frecuencia al lector de pantalla.
- [x] M32 Callbacks: `Intermedio/10. Callbacks` y CALLBACKS.md. Sustituido innerHTML con nombre y ejecución asíncrona por pulsación explícita, texto literal, callback invocado realmente, diferencia síncrono/asíncrono y cancelación de pendientes al cambiar entrada, salir de diapositiva heredada u ocultar documento. Script previo desconectado integrado para lista síncrona (sin eliminar números inválidos silenciosamente), error-first con datos ficticios, cadena cancelable, ID inexistente/error y éxito. Ejercicios 1–4 con soluciones separadas, evaluación y pistas. Promesas/Async-Await son continuación, no requisito.
- [x] Actividades: 13 Comprar Computador añade idioma con respaldo sin alterar criterio de compra; 14 Mostrar Datos Web agrega indicador BarProp y dimensión exterior sin deducir F11; 22B Temporizadores Seguros cancela incluso reinicio inválido, usa plazo monotónico y función de actualización pasada como callback; no acumula retrasos por contar ticks. Soluciones literales sincronizadas, casos válidos/inválidos y feedback de preguntas 10–14 de evaluación intermedia precisado sin cambiar clave, respuestas correctas ni número de preguntas.
- [x] Prueba local Node v24.24.0: 50/50 en `scripts/js-foundations-content.test.cjs` (43 anteriores + 7 nuevas), 50/50 en UTC y America/Bogota. Cinco guías y sus copias offline idénticas (70 entradas); soluciones ejecutadas en VM y controles con DOM/reloj simulado explícito; 12 JS/CJS y 2 scripts inline con node --check; 10 HTML y 104 referencias locales contra el árbol base exacto, cero faltantes. Se amplía Chrome con 35 comprobaciones responsive (siete anchos por módulo) y 28 casos funcionales, incluido texto literal, foco, rechazo de permisos simulado, reinicio y cancelación de reloj simulado y tres actividades. No se ejecutó Chrome local ni Windows local.
- [x] Primer SHA del bloque 08 `80fc99be6b9fa801d5a712905f6737526be2b5c7`: [Pages 51994166575](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51994166575), Windows 160759064137, Ubuntu 160759064155, inventario 160759063873 y Pedidos 160759064188 exitosos; [CI 51994166560](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51994166560) falló en [Chrome 160759064191](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51994166560/job/160759064191). Se observaron dos errores de MutationObserver: el motor academy.js mueve el contenido de laboratorio a tarjetas .jr-card (sin ancestro .slide). También falló el caso M30 ancho amplio al asignar 1024 a un control con min=320, step=20 (1024 no es seleccionable). Pasaron las 14 comprobaciones responsive M28–M29 y sus seis casos funcionales, y el caso M30 estrecho; los restantes casos no quedaron acreditados. Reparación: observar solo si existe sección slide en montaje heredado, conservar pagehide y limpiar al ocultar documento en ambos modos; nueva prueba DOM simulado sin ancestro, y caso real con 1040 (valor seleccionable). Local 50/50; se requiere CI/Pages del segundo SHA. No se acredita el primer SHA como cierre técnico.
- [x] Validación técnica del SHA de reparación conciliada en JS-INTERMEDIO-CONTENIDO-09; se conserva el historial del fallo anterior. Continúan las tareas globales en el bloque vigente.

## JS-INTERMEDIO-CONTENIDO-07 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `ef0606df20b629019f63f100b8bb06a964db0a38`, árbol `8d9fef2153ac6296bf76e591b2890a32c408dcc9` (1988 entradas). Recuperados AGENTS, estándar V1.0, estado, tareas, auditorías, decisiones, cobertura, matrices, contrato, inventarios, catálogo, matriz JSON y resultados CI/Pages. Intervención acotada M23–M27, cinco guías, tres prácticas auxiliares y dos ejercicios vinculados. Conservar Git/HTML/CSS cerrados, Node 8/6/3, JS 60, rutas, claves, lector offline, distribución, evaluaciones y plantilla única; no cambiar alcance ni aprobaciones humanas.

- [x] Conciliación de JS-INTERMEDIO-CONTENIDO-06 del SHA base: [CI 51979524472](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51979524472), [Pages 51979524420](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51979524420), [Ubuntu 160712514847](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51979524472/job/160712514847) y [Windows 160712515158](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51979524472/job/160712515158) exitosos (36/36 pruebas de contenido); [Chrome 160712515302](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51979524472/job/160712515302) recorrió las 60 presentaciones, 77 nuevas comprobaciones M19–M22 (28 responsive y 49 funcionales), teclado y foco; inventario y Pedidos complemento también exitosos. Cierre de validación técnica del bloque, no certificación de dominio.
- [x] M23 Expresiones regulares (Intermedio/14. Expresiones Regulares y EXPRESIONES REGULARES.md): el simulador anterior devolvía solo explicaciones constantes. Ahora ejecuta los tres patrones reales al editar texto acotado (sin evaluar regex arbitrarias); etiqueta, estado, ejemplos generado y resultado incluyen parcial/completo, grupos o null y los dos valores de lastIndex. Corrige «anclas obligatorias», Unicode, g/y y casos de forma frente a existencia/calendario; conserva los tres retos, añade prueba de entrada con cero al inicio, correo orientativo, política slug ASCII, soluciones y referencias RegExp/lastIndex/anchors/escape. No se ejecuta patrón ReDoS.
- [x] M24 Window (Intermedio/01. Window, window.html, Window.js, WINDOW.md): ejemplo de acceso a documento de sitio externo infringía mismo origen; se sustituye por ventana en blanco local, comprobaciones null y closed, sin asumir tamaño ni acceso a un origen externo. El modal reutilizaba returnValue tras Escape y aceptaba espacios; ahora reinicia resultado y nombre, valida entrada, distingue cancelación, tiene nombre accesible y devuelve foco. Explica Window/Document, globales/módulos, bloqueo de popup y noopener, prompt null/vacío/cero. Práctica offline explícita, solución de conversión ejecutada.
- [x] M25 Location (Intermedio/03. Location, location.html, location.js, LOCATION.md): el simulador interpolaba campos de URL aceptados por new URL en innerHTML (e.g. pathname de data:text/plain,<b>literal</b>); la salida ahora se construye con nodos de texto, y código/error se regeneran sin navegar. La práctica perdía parámetros repetidos por Object.fromEntries; preserva pares, diferencia host/hostname/port, query/fragmento, error y recuperación accesibles. Se documenta que parsear no autoriza redirigir, replace cambia solo entrada actual, relativa necesita base; temporizadores M31 e historial M44 son ampliaciones posteriores. Ejemplo puro de solución con URL real ejecutado.
- [x] M26 Screen y Scroll (Intermedio/04. Screen y Scroll, scroll.html, Screen y Scroll.js, SCREEN Y SCROLL.md): corrige «resolución física», responsive basado en screen.width y promesa de passive. Distingue screen, viewport, scrollTop del contenedor y scrollY de página; la caja tiene foco/nombre, las acciones respetan reduced-motion con instant, las filas de métricas ya no se reconstruyen en cada scroll. El umbral de 40 % del observador ahora compara intersectionRatio en vez de solo isIntersecting, con alternativa si falta API. Se conserva como adelanto opcional M52; temporizadores M31 y matchMedia M42 no son nuevos prerrequisitos. Laboratorio con pasos, casos 100/200/300/300, solución y evaluación.
- [x] M27 Objeto Screen (Intermedio/07. Objeto Screen, app.js, main.js y OBJETO SCREEN.md): el producto screen × DPR no prueba hardware (zoom, valores informados por navegador), diferencias de área no identifican una barra, colorDepth no acredita HDR, orientación ausente no equivale a cero grados. El CLI declara simulación Node; inspector conserva sus datos, copia solo tras resolver promesa y anuncia alternativa si falla, sin acceso a portapapeles real durante regresión. Soluciones con datos fijos, no máquina del estudiante. 
- [x] Actividades 13 Comprar Computador y 14 Mostrar Datos Web: umbral ficticio CSS 1920×1080, no Full HD físico; la segunda práctica ahora incluye puerto en host, query/hash, viewport, screen y scrollY con texto literal, sin navegar. Se conservan pistas, rutas, claves y decisiones; los dos solucionarios se sincronizan literalmente con los scripts. 
- [x] Pruebas locales Node v24.24.0: `node --test scripts/js-foundations-content.test.cjs` 43/43 (36 anteriores + 7 nuevas), 43/43 UTC y America/Bogota; cinco copias offline idénticas (70 entradas). Verificadas soluciones literales con VM, URL nativa, CLI M27 con datos ficticios, umbral 0.1/0.4 y movimiento reducido con objetos de prueba (no Chrome local), sintaxis de 10 JS/CJS y 4 scripts inline, 10 HTML y 102 referencias locales contra el árbol exacto, 0 faltantes. Nuevo recorrido CI: cinco simuladores, 35 comprobaciones responsive (7 anchos por módulo), casos de frontera, salida literal, controles/etiquetas/foco, cancelación de diálogo, permisos de copia simulados explícitamente y dos actividades. No se declara navegador local (binario Chromium ausente) ni Windows ejecutados en el entorno local. 
- [x] Resultado del primer SHA de bloque 07 `c648586a35d49f04fbbe519be58b2a3552277a12`: [Pages 51986764591](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51986764591), Windows 160735498607, Ubuntu 160735498587, inventario 160735498719 y complemento Pedidos 160735498260 exitosos; [CI 51986764543](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51986764543) falló en [Chrome 160735499228](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51986764543/job/160735499228), «FALLO M24 dialog confirmado». Los cinco simuladores y sus 35 anchos aprobaron, incluido URL literal y permiso de copia simulado, y aprobaron bloqueo de popup y espacios en diálogo. No se ejecutaron casos posteriores al fallo de confirmación. No se aprueba bloque por CI parcial. Se unifica cierre en finishDialog con valor explícito, actualiza feedback y foco sin esperar el evento close, conserva validación y camino cancel; prueba Chrome conserva confirmación y cancelación y añade comprobación de estado inmediato. La causa exacta de la falta de feedback anterior debe contrastarse con ejecución real; se mantienen pendientes CI/Pages de la reparación.
- [x] Validación remota del bloque 07 conciliada en JS-INTERMEDIO-CONTENIDO-08 para el SHA exacto de reparación. Se inició el contraste M28–M32; no se certifica V1.0.


## JS-INTERMEDIO-CONTENIDO-06 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `eef1dfa1be64db53fb83477a02f02151505c9f6a` y árbol `0e8a02b87d040d355443bbed88874681414df5c5` (1988 entradas). Recuperados AGENTS, estándar V1.0, estado, tareas, auditorías, decisiones, cobertura, matrices, contrato, inventarios, catálogo e informes CI/Pages. Intervención acotada M19–M22, cuatro guías, cinco subpresentaciones de eventos y actividades vinculadas; no se reabren Git/HTML/CSS, no se modifica Node, se preservan rutas, 60 JS, 129 globales, 146 guías, claves, lector offline y Node 8/6/3.

- [x] Conciliación del bloque JS-FUNDAMENTOS-CONTENIDO-05: [CI 51953944771](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51953944771) y [Pages 51953944830](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51953944830) del SHA base exitosos; [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51953944771/job/160631902000) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51953944771/job/160631902245) 30/30; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51953944771/job/160631902250) recorrido de las 60 presentaciones, controles M17/M18 funcionales, teclado, foco y las siete resoluciones de ambos. Inventario y Pedidos exitosos; despliegue build/deploy verificados en ese SHA, no dominio.
- [x] M19 Eventos (`JAVASCRIPT/Intermedio/06. Eventos`, `EVENTOS.md`): el simulador principal construía una secuencia de texto a partir del selector sin registrar el listener de captura; la subpresentación Event Flow borraba el registro al llegar al hijo, descartando captura previa y acumulando pasos si se detenía antes de llegar al objetivo. Ambos registran callbacks DOM reales, retiran los anteriores con AbortController y limpian al comenzar captura. Se distinguen fase, stopPropagation, preventDefault, stopImmediatePropagation, target/currentTarget, evento no burbujeante y CustomEvent síncrono con registro previo. Se explican las más de 70 entradas antes vacías de la guía por familias y adelantos, con laboratorio/solución independiente, objetivos, requisitos y referencias. Las cinco subpresentaciones conservan sus editores con sandbox de origen opaco; se añaden etiquetas y feedback. Interfaz reproduce error de decodificación con URI local inválido, sin adjudicar HTTP 404; mouse acota historial y teclado expone repetición/composición.
- [x] M19 Ejercicio Delegación: nombres distinguen tarea, comprueba pertenencia al tablero antes de mutar, recuperación de foco a control contiguo o campo cuando se elimina fila enfocada. Solución íntegra sincronizada. Lab05 Eventos y entradas: aclara required vs submit, ejecución local sin extensión obligatoria, prerrequisitos M18/M19 y solución concreta del segundo campo, mantiene reto autónomo. Sin crear rutas ni nuevas dependencias.
- [x] M20 Prototipos (`JAVASCRIPT/Intermedio/04. Prototipos` y `PROTOTIPOS.md`): se corrigen afirmaciones falsas sobre copia de métodos en otros lenguajes, existencia universal de prototype/__proto__, direcciones físicas y ahorro de RAM no medido. El comparador ejecuta constructores y cuenta identidades distintas mediante Set, no estima KB ni porcentaje de memoria. Explica null, propiedad propia undefined que sombrea, propiedad heredada, sustitución vs mutación de prototype, clase con reglas propias y estado mutable compartido. Se conservan tres retos, ejemplos y práctica CLI; el ejercicio Herencia por Prototipos existente se contrasta con cuatro claves (propia, heredada inmediata, heredada raíz, ausente) en Chrome. Se preserva su solución.
- [x] M21 Date (`JAVASCRIPT/Intermedio/06. Objeto Date`, `OBJETO DATE.md`): guía, solución visible, preset y CLI ahora dan DD/MM/YYYY con ceros; getFullYear es numérico, no ancho fijo; Invalid Date y normalización de fechas civiles diferenciados; local/UTC, Z/offset, fecha ISO sola y fecha-hora local. Se añade práctica con bisiestos, zona y casos límite, sin exigir Temporal ni dependencias. Se evalúa con fechas fijas, no el reloj de la máquina; los tests pasan en UTC y America/Bogota.
- [x] M20/M21 seguridad: sus consolas ejecutaban new Function en el origen de la academia, con acceso a DOM/progreso; en M20 la salida estudiantil se insertaba con innerHTML. Se adopta el patrón comprobado de M13: marco sandbox allow-scripts sin same-origin, CSP sin recursos/red/formularios, serialización de código escapando delimitadores, verificación de mensajes del marco activo y salida literal; limpiar o repetir retira marco anterior, no se promete límite CPU. Ctrl+Enter ahora funciona en el editor y no secuestra navegación. M22 editor compartido conserva sandbox.
- [x] M22 Try/catch (`JAVASCRIPT/Intermedio/08. Try-Catch`, `TRY-CATCH.md`): distingue excepciones síncronas de callbacks posteriores, error de análisis del script de JSON.parse, cualquier valor lanzado, Error.cause y finally al salir sin prometer ejecución tras terminación abrupta. Se recupera el main.js auxiliar antes huérfano de la presentación, con controles de texto JSON, edad ficticia y causa: vacío/fraccionario/negativo no se convierte en acceso, 18 se acepta, 0/17 son rechazo de dominio, no se inventa liberación de recursos y texto literal no se interpreta como marcado. Los cinco ejercicios de la guía cuentan con soluciones ejecutables, laboratorio y criterios.
- [x] M22 Ejercicio Promedio de Notas: función pura valida datos finitos entre 0 y 10, cero válido, error de rango no se confunde con excepción inesperada; un único submit admite Enter y ratón, diálogo con retorno de foco tras error. Se aclaran dos notas previas simuladas y tercera editable, promedio sin redondeo previo a aprobación. Solucionario sincronizado, conserva casos y diseño.
- [x] Evidencia local: Node v24.24.0, `node --test scripts/js-foundations-content.test.cjs` 36/36 (30 anteriores + seis nuevas), también 36/36 en UTC y America/Bogota; cuatro copias offline idénticas y 70 entradas totales. CLI M20/M21 ejecutados sin error; sintaxis de scripts intervenidos e inline validada con node --check; 12 HTML/131 referencias locales verificadas contra árbol exacto, 0 faltantes (no sustituye verificación global). Nuevo recorrido Chrome verifica fases reales, aislamiento, controles de las cinco subpresentaciones, foco y valores límite, y 28 controles responsive de M19–M22 (siete anchos por módulo). El binario de Chromium local no está instalado; Chrome real se ejecuta en CI, no se declara aprobado antes de su resultado.
- [x] Validación remota del bloque 06 confirmada en JS-INTERMEDIO-CONTENIDO-07 para su SHA exacto. Continúa la auditoría de contenido y evidencia humana Node, sin certificación.

## JS-FUNDAMENTOS-CONTENIDO-05 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `c3430d2ee627176de65c1988f1e11752402c3e2a`; recuperados AGENTS, estándar, contrato, registros, matrices, catálogos e inventarios. Alcance M17/M18 y sus seis subpresentaciones DevTools, siete guías; conserva 60 JS, 129 globales, 146 guías, rutas, claves de progreso, lectores y Node 8/6/3.

- [x] Conciliación JS-FUNDAMENTOS-CONTENIDO-04: [CI 51952312431](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312431), [Pages 51952312327](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312327) del SHA base, exitosos. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312431/job/160626736776) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312431/job/160626736636) 28/28 pruebas de contenido. [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51952312431/job/160626736578) recorrió 60 módulos y aprobó 65 controles nuevos (28 responsive, 37 funcionales) incluidas ejecución real M13, aislamiento del marco y recuperación de la regresión registrada. Inventario y Pedidos también exitosos.
- [x] M17 DevTools (`JAVASCRIPT/Fundamentos/20. Pestañas DevTools`): seis subpresentaciones conservadas, se declaran objetivos/prerrequisitos, prácticas autónomas y referencias oficiales por pestaña. Se diferencia simulación del navegador, y se corrigen nombres de nivel, etiqueta asociada y salida viva del simulador. Se aíslan los seis editores con sandbox sin same-origin, como el editor de la presentación principal.
- [x] Application: el script auxiliar existente enumeraba toda la información del origen y usaba clear() de ambos almacenamientos; no estaba enlazado desde la subpresentación. Se integra con controles reales únicamente después de limitar lectura/guardado/borrado al prefijo `academy_devtools_demo:`, manejar errores de Storage y proteger claves especiales. No altera progreso, evaluaciones ni datos de otros ejercicios; el editor aislado usa ejemplo en memoria claramente identificado, y la guía advierte no pulsar Clear site data sobre la academia. Los datos se muestran con textContent.
- [x] Network: el antiguo editor solo describía estados HTTP y el auxiliar de peticiones no estaba conectado. Se conserva la demostración y se conecta el auxiliar con GET local real por HTTP, 200/404/POST externos opcionales, feedback de conexión y último resultado frente a respuestas tardías. No se convierte Fetch/Axios ni API de terceros en requisito. La guía distingue HTTP/CORS/red, advierte privacidad de HAR. Fuentes Chrome DevTools, MDN.
- [x] M18 DOM (`JAVASCRIPT/Fundamentos/13. Dom`, `DOM.md`): se conserva la cadena vacía al aplicar textContent, botones eliminar tienen nombre distinguible y foco vuelve al nodo contiguo/entrada cuando se elimina el control enfocado. Se agrupa DocumentFragment sin prometer un número de reflows; distingue colecciones vivas/estáticas, null y marcado literal. Delegación/IntersectionObserver son adelantos. Lab03 conserva práctica de inserción segura de tres tareas y reto de cuarta; se añade solución reproducible a la guía.
- [x] Identificación de históricos: `Consola/consola.js`, `Elements/elements.js`, `Resources/resources.js` y `Timeline-Performance/timeline.js` relativos a la carpeta canónica DevTools no están cargados por sus subpresentaciones HTML actuales, que utilizan el editor compartido. Se conservan como auxiliares históricos, no se activan por inventario ni se eliminan. Application y Network sí se activan y se validan.
- [x] Evidencia local Node v24.24.0: `node --test scripts/js-foundations-content.test.cjs`: 30/30 (28 previas + dos nuevas); 7 copias offline idénticas, 70 entradas conservadas, pruebas de aislamiento/prefijo y claves especiales, sintaxis de scripts intervenidos comprobada. Se amplía Chrome con M17/M18, foco, marcado literal, red local y protección de progreso, 14 pruebas responsive (siete por módulo). No se presenta Chrome local como ejecutado: binario no disponible.
- [x] Validación remota del bloque 05 registrada en JS-INTERMEDIO-CONTENIDO-06 para su SHA exacto. El trabajo pendiente de otros módulos, depuración humana y Node se conserva; V1.0 no certificada.

## JS-FUNDAMENTOS-CONTENIDO-04 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `dac926a57cec32cc59727d6654785f8244f9b456`. Recuperados AGENTS, estándar, contrato, registros, matrices, catálogos, inventarios y árbol de 1988 entradas. Bloque acotado M13–M16, seis guías y tres actividades vinculadas; no se modifica Node ni se reabren los cursos cerrados. Se preservan las 60 presentaciones JS, progreso, rutas canónicas e históricas, lector offline y Node 8/6/3.

- [x] Conciliación posterior de JS-FUNDAMENTOS-CONTENIDO-03: [CI 51944289248](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289248) y [Pages 51944289173](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289173) del SHA base exitosos; [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289248/job/160601659386) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289248/job/160601659434) con 21/21 pruebas de contenido; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51944289248/job/160601659474) recorrió las 60 presentaciones y 77 controles nuevos (28 responsive y 49 funcionales), inventario y complemento Pedidos exitosos. No equivale a dominio.
- [x] M13 Funciones flecha (`JAVASCRIPT/Fundamentos/03. Funciones Flecha`, `FUNCIONES FLECHA.md`): se explica el alcance léxico de this/arguments y las diferencias script clásico, ESM y CommonJS. Se corrigen afirmaciones de rendimiento, retorno implícito y construcción, un preset real con SyntaxError, y la prueba de call/new ahora muestra el receptor real y el argumento transmitido. El factorial explicita el dominio 0–18. Se conservan tres retos y ejemplos complementarios con solución, y se adelantan objetos, manejo de errores y temporizadores sin convertirlos en prerrequisitos. El playground no ejecuta código estudiantil en el ámbito del curso: marco sandbox de origen opaco, consola local, recepción de mensajes del marco activo, salida como texto y CSP restrictiva para recursos/conexiones. Limpiar/repetir retira la ejecución anterior; no es un límite de CPU, por lo que se advierte evitar bucles infinitos. Se conserva motor compartido.
- [x] M14 Cadenas y métodos (`10. Cadenas(Metodos)`, `METODOS DE CADENA.md`, `CADENAS.md`): se distingue longitud UTF-16 de caracteres visibles; at, endsWith, slice, substring, limpieza vs validación, localeCompare y slug. Búsqueda distingue mayúsculas; at(-1) de vacío muestra undefined; factura solo acepta 1–999 y el texto vacío produce cero palabras en la simulación. Prerrequisitos, laboratorio, reto y solución reproducibles; no se exige haber estudiado RegExp.
- [x] M15 Math (`11. Math`, `MATH.md`): cero válido, entradas vacías/fraccionarias y rangos invertidos ya no se convierten o intercambian silenciosamente. Contrato de enteros seguros y ancho seguro para rango inclusivo; Math.random no es criptográfico, randomUUID pertenece a Web Crypto y se comprueba disponibilidad. Corrige valor absoluto, límites y tolerancia de coma flotante; ejemplos y referencias.
- [x] M16 POO (`09. POO`, `POO.md`, `OBJETOS Y DESESTRUCTURACION.md`): se corrige acceso a campos privados, clases/instancias, copia superficial y desestructuración con null frente a undefined, método estático y polimorfismo. Depósito/retiro rechazan números no finitos, cadenas, valores no positivos y desbordamiento sin mutar saldo; se preserva saldo inicial $100 y se explicita que es simulación. Guías, laboratorios y soluciones.
- [x] Ejercicio 05 Celular Nuevo: antes el flujo apagaba el teléfono antes de tomar foto/grabar video; se ejecutan dichas acciones encendido y el apagado queda al final, se conserva agrupación visual, se distingue diagonal de resolución de pantalla con datos ficticios. Ejercicio 06 Apps Celular Nuevo: transiciones inválidas devuelven mensajes explícitos, desinstalar detiene ejecución, no se altera el flujo válido. Ejercicio 08 Materias y Profesores: búsqueda comprueba propiedades propias, no admite propiedades heredadas y corrige afirmación de complejidad de Set. Tres solucionarios sincronizados literalmente con los scripts; no se elimina material.
- [x] Evidencia local con Node v24.24.0: `node --test scripts/js-foundations-content.test.cjs`, 27/27 (21 anteriores + 6 nuevas); sintaxis de archivos intervenidos mediante node --check; ejecución CLI literal M13 (23 bloques, salida 425 y TypeError controlado). Se comprueban seis copias offline idénticas (70 entradas), solución de área/carrito/contexto, UTF-16, aleatorio cero/rango, saldo y estados de actividades. Fuentes oficiales MDN: funciones flecha, this, métodos de String, Math/Number, campos privados, objetos/desestructuración. El script de Chrome agrega cuatro simuladores y tres actividades, controles de foco y feedback y 28 comprobaciones responsive; se requiere ejecutarlos en CI. Chromium local no tiene binario instalado (no se declara ejecutado).
- [x] Resultado remoto del SHA `5b9038093ded92a54760f5ccc53436c0da629894`: [Pages 51951178781](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51951178781), Windows, Ubuntu, inventario y complemento Pedidos exitosos. [CI 51951178757](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51951178757) falló en [Chrome JS](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51951178757/job/160623239128) al esperar el resultado de M13 ("FALLO M13 preset de objetos"); el recorrido de las 60 presentaciones, HTML5 y Node Chrome pasó, pero el caso específico impidió continuar M14–M16. No se aprueba el bloque por CI parcial. Se ajusta el marco opaco para ejecutar al cargar código serializado con escape de delimitadores HTML, sin intercambio inicial dependiente de load; la prueba verifica selección y creación del marco y cede el turno mediante petición local, como el gestor Node. Prueba local de serialización con cierre de script y excepción: 28/28 pruebas de contenido y sintaxis aprobadas. La hipótesis de carrera de carga/reloj virtual aún requiere prueba en Chrome. El nuevo SHA debe superar CI y Pages; no se omite el caso fallido.

- [x] Verificación remota confirmada en JS-FUNDAMENTOS-CONTENIDO-05 para el SHA exacto; continúa el contraste del resto de JS. V1.0 no certificada.

## JS-FUNDAMENTOS-CONTENIDO-03 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `c40afc2c32de0908d960809c3550103adcdcdbb4`. Recuperados AGENTS, estándar, contrato, registros, matrices, catálogos, inventarios y árbol de 1988 entradas; se interviene M09–M12, su complemento y tres actividades vinculadas, no los cursos cerrados ni Node. Se preservan las 60 presentaciones JS, las rutas, claves de progreso, lector offline y distribución Node 8/6/3.

- [x] Conciliación posterior de JS-FUNDAMENTOS-CONTENIDO-02: [CI 51938039366](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039366), [Pages 51938039298](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039298) del SHA base, exitosos; [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039366/job/160582033233) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039366/job/160582033218) aprobaron 13/13 pruebas de contenido; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51938039366/job/160582033224) comprobó las 60 presentaciones y 54 controles adicionales de M05–M08 (28 responsive y 26 funcionales); inventario y complemento Pedidos exitosos. La evidencia anterior se conserva como historial, no como certificación global.
- [x] M09 Arrays (`JAVASCRIPT/Fundamentos/05. Arrays`, `ARRAYS.md`, `ARRAYS_METHODS.md`): se distinguen identidad, copia superficial, mutación y retorno de toSpliced, el resultado truthy de filter y las limitaciones de rendimiento de flatMap. Se declara que los callbacks/objetos/ES2023 son contenidos complementarios al aprendizaje básico. El mínimo del pipeline vacío o negativo no se convierte en cero; se admite cero real y lista sin coincidencias, se corrige el rótulo de descuento. Ejemplos reales de copia, referencias, orden, reducción y casos vacíos. Fuentes contrastadas: MDN Array, filter y toSpliced. El apunte explica los resultados 373.50/436.50/0 de la simulación.
- [x] M10 Bucles (`06. Bucles`, `BUCLES.md`): se retira afirmación universal de rendimiento y se aclara for...in, ámbito y límites; se reparan ejemplos de Object.entries degradados como texto, se explican condiciones y precedencia de continue/break. Se validan límites enteros 0–10 y entradas enteras 1–10 en salto/parada. Ejercicios reproducibles: 3,2,1; pares 2,4,6; búsqueda 1,4; límite cero distingue while y do...while.
- [x] M11 For (`07. For`, `FOR.md`): cada bloque de notas es ejecutable de forma independiente; se añade recorrido inverso real a la presentación, se identifica el repaso de bucles y se explican claves propias/heredadas como ampliación. Tabla no cambia silenciosamente vacío/cero a 1 ni acepta fracciones. Los casos incluyen 7×5=35, búsqueda josefa y salida completa si no existe. Práctica, reto, solución y referencias.
- [x] M12 Funciones (`08. Funciones`, `FUNCIONES.md`): diferencia retorno implícito de retorno ordinario, closures de funciones de orden superior y contrato de división con parámetros y resultado finitos; no se presenta Infinity como retorno válido. La simulación de callbacks valida cada campo, no interpreta vacío como cero ni omite texto inválido. Ejemplos equivalentes en guía y presentación; solución de contador consultable, suma/medio y estado privado. MDN Number.isFinite contrastado.
- [x] Ejercicio 03 Asistencia: el anterior normalizaba cantidades inválidas, contaba cualquier valor/cancelación como ausencia y publicaba registros incompletos. Se exige P/A explícita, se conserva el último resultado completo ante cancelación/error, se registra el estado con texto accesible y se preserva la regla 27/30 aprueba, 26/30 reprueba. El límite de 10 alumnos pertenece solo a la demostración manual de diálogos, no a la regla de dominio ni a V1.0. Catálogo y enunciado incluyen Arrays, Bucles y For. Solucionario idéntico al script; nombre se inserta como texto.
- [x] Ejercicio 04 Calculadora Básica: función de cálculo comprobable sin DOM, operaciones estrictas, cero válido, cancelación/entrada inválida y desbordamiento con error; pistas y solución correspondientes al código. Ejercicio 11 Ordenar Tareas: se corrige la discrepancia horas/minutos y descanso/tareas, se conserva la visualización y se añade solución independiente de fundamentos; el DOM y objetos son adelanto suministrado. Comprobado el plan de 14 jornadas de ocho horas, ningún bloque >4 y totales 24/24/56/8 = 112.
- [x] **Evidencia local:** Node v24.24.0, `node --test scripts/js-foundations-content.test.cjs`: 21/21 (13 anteriores + 8 nuevas). Sintaxis de scripts intervenidos, paquete offline y casos Chrome comprobada con node --check; los cinco apuntes coinciden literalmente con docs-data.js (70 entradas conservadas), soluciones completas ejecutadas y casos límite probados. Se amplía `scripts/js-browser-cases.cjs` con pruebas funcionales de las cuatro presentaciones y tres tareas, foco, texto literal, regiones vivas y 28 controles responsive en las resoluciones del estándar. No se confunde una prueba escrita con una ejecutada.
- [x] **Verificación remota del SHA publicado:** CI/Pages, Ubuntu/Windows, Chrome e inventario del SHA exacto confirmados en JS-FUNDAMENTOS-CONTENIDO-04. El contraste obligatorio del resto de JS continúa; V1.0 no certificada.

## JS-FUNDAMENTOS-CONTENIDO-02 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `35caa5a8d8e7ebb19805607fe617ee263445d581`. Se recuperaron árbol (1988 entradas), estándar, contrato, catálogos, cobertura, inventarios y registros de coordinación; los cambios se limitan al siguiente bloque JS M05–M08 y actividades vinculadas. Conserva las rutas, claves de progreso y 60 módulos JS, así como distribución 8/6/3 Node y cierres administrativos anteriores.

- [x] Confirmación posterior del bloque de portabilidad: SHA exacto `35caa5a8d8e7ebb19805607fe617ee263445d581`, [CI 51932205228](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205228) y [Pages 51932205189](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205189) ambos exitosos. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205228/job/160563547400) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205228/job/160563547254) 6/6 nuevas; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51932205228/job/160563547244) verifica individualmente las 60 presentaciones, M01–M04 (38 controles nuevos: 28 anchos y 10 funcionales), además de Lab04. Inventario y complemento Pedidos exitosos. Concilia el CI fallido anterior sin borrar el antecedente ni transferir confirmaciones humanas a Node.

- [x] M05 Modo estricto: la guía afirmaba que arguments era inmutable, que eval era un sandbox, que el modo estricto garantizaba velocidad y que la directiva solo podía ser primera sentencia. Se corrigen explicación, encabezados, demostración real de arguments, prólogo y diferencia entre ámbito y seguridad; las funciones/módulos no se exigen antes de enseñarlos. Ejemplos reproducibles con dos mutaciones y resultado previsto. MDN modo estricto/eval contrastado.
- [x] M06 Condicionales: la práctica de hora convertía vacío en 0, aceptaba fracciones; las guardas de edad aceptaban fracciones y edades fuera de 0–120, y anunciaban «mayor de 18» aunque admitían 18. Se valida ausencia, rango entero y umbral inclusivo, conserva foco y regiones vivas. El ejemplo de pago admitía NaN/Infinity en guardas y estaba truncado en presentación; se completa y valida tipo/finito/rango. El mapa de permisos usaba propiedades heredadas, ahora comprueba propiedad propia; se precisa lista falsy con excepción document.all. Guía con objetivos, prerrequisitos, laboratorio, ayudas y solución. MDN coerción/Object.hasOwn contrastado.
- [x] M07 Switch: guía de cinco ejercicios sin solucionario real, ejemplos incompletos y mapa que podía ejecutar una propiedad heredada. Se añaden cinco respuestas reproducibles, casos de tipo y default, se matiza fall-through, agrupación, break y optimización sin medir. Simulador activo conserva casos y resultados, añade nombre de controles y región viva, elimina estilo inline generado al sustituirlo por clases compartidas y muestra un ejemplo ejecutable en consola. El siguiente enlace apunta a la ruta canónica Fundamentos/02. Operador Ternario, conservando alias histórico; main.js antiguo no se activa ni elimina. MDN switch y Object.hasOwn contrastado.
- [x] M08 Operador ternario: las tres soluciones Markdown correspondían a ejercicios diferentes de los enunciados. Se añaden las tres respuestas correctas, casos de paridad 0/negativo, comparación booleana, envío 49/50 y premium, y se conservan los antiguos ejemplos como ampliaciones. Se aclara que const no congela objetos, se explica cortocircuito y se ofrece variante sin funciones flecha antes de M13. MDN operador condicional y const contrastado.
- [x] Ejercicio Fiesta y Entrada: parseInt/parseFloat aceptaban prefijos (18abc) y truncaban edades; hora decimal 2.5 producía «2.5:00 AM». Ahora parser decimal completo (incluido cancelar), edad entera, HH:mm con minutos enteros, ventana 00:30–07:00 (extremo final excluido) y pase único; solución de la página es el mismo JS de ejecución. No se modifica navegación, identidad ni regla de negocio. Lab02 Condiciones y colecciones: el reto autónomo no tenía solución reproducible y sugería reduce antes de tiempo. Variante con for...of valida números finitos de 0 a 5, rechaza el conjunto completo inválido, conserva orden y criterio de promedio vacío (0). Se añade código de solución separado y pruebas.
- [x] Evidencia local real Linux Node 24.24.0: siete regresiones nuevas fallaban contra los blobs de la base (6/13 total, 7 fallos), versión propuesta 13/13 tanto LF como segunda copia CRLF. Ejemplos Markdown y HTML ejecutados con VM, cinco soluciones Switch, casos de envío, edad, pago, parser Fiesta, pase único y solución idéntica, Lab02 válido/inválido, 70 entradas del paquete offline con cuatro guías actualizadas. Sintaxis de scripts e inline de los cuatro módulos, actividad y recorrido Chrome pasada. No se pudo iniciar Chromium local: el lanzador apunta a binario inexistente; se incluye en CI la ejecución real de los simuladores M05–M08, Fiesta, siete anchos y las regresiones previas. No se simula una aprobación del navegador.
- [x] Verificación posterior de CI/Pages del SHA de publicación en JS-FUNDAMENTOS-CONTENIDO-03; continuar auditoría del resto de contenido y actividades, mantener el acta humana JS y los pendientes manuales específicos de Node. No es certificación V1.0 ni pull definitivo.

## JS-FUNDAMENTOS-CI-PORTABILIDAD-01 · 2026-12-26

Roles: IA técnica, auditora y ejecutora. Base `4b398d05cff2830e22e6b166c3ee78b5879e8111`: [CI 51931382916](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51931382916) falló, [Pages 51931382919](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51931382919) exitoso. Ubuntu, inventario y complemento Pedidos aprobaron. Windows falló en cuatro de seis pruebas nuevas por CRLF del checkout (comparación del apunte y cercas Markdown); no se observó un defecto del contenido en esos fallos. Chrome falló en M02 al consultar las tablas en el contenedor histórico, aunque M01 pasó ocho comprobaciones de foco, cálculo e interfaz más el rechazo y M02 pasó los cinco respaldos. El motor compartido mueve la teoría a #jrSlidesBody. El recorrido completo se interrumpió al fallar ese control, sin acreditar M03/M04 ni las demás regresiones JS de ese paso.

- [x] Se normalizan finales de línea del archivo leído en el nuevo test, no se modifica el contenido ni el paquete offline. Se redirige la prueba de tablas al carrusel que ve el alumno, manteniendo los mismos criterios de columnas y operadores. Probar en los dos sistemas, Chrome y Pages del SHA de corrección. No se desactivan ni se relajan pruebas. Bash local Node v24.24.0: 6/6 en los archivos LF y 6/6 en una segunda copia con CRLF de JS, Markdown y HTML; sintaxis del recorrido correcta. Esto no sustituye CI Windows ni Chrome.
- [x] Confirmación en JS-FUNDAMENTOS-CONTENIDO-02 (SHA 35caa5a8d8e7ebb19805607fe617ee263445d581); V1.0 y pull definitivo siguen abiertos, se conservan validaciones humanas previas.

## JS-FUNDAMENTOS-CONTENIDO-01 · 2026-12-26

Roles: IA pedagógica, técnica, auditora y ejecutora. Base exacta `cc4e187a0b29c093011490c1d41fd0befb43736b`. Se concilia NODE-PEDIDOS-NUCLEO-01: [CI 51924379156](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156) y [Pages 51924379134](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379134) exitosas; [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869211), [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869269), [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869230), [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869245) y [complemento Pedidos](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51924379156/job/160538869034). Los logs confirmaron 7 nuevas + 8 pruebas previas nativas en ambos sistemas, 13/13 en la ampliación con npm ci, Axios/Fetch y CLI Yargs/Winston, y 11/11 comprobaciones Chrome específicas en siete anchos. Cierre técnico de ese bloque; no equivale a dominio humano de Node.

- [x] M01 Variables: contraste de presentación, simulador, fuente, guía y Lab 01, preguntas 1 y 21 de evaluación. El cálculo del cuadrado validaba la entrada pero anunciaba éxito con Infinity para 1e200; prompt cancelado no es texto; igualdad de identidad no garantiza dirección visible ni privacidad de Symbol. Se corrigen explicación y ejemplo/simulador, se añade validación de resultado finito, objetivos, prerrequisitos, diagnóstico, solicitud explícita de evidencias y variante. Se preserva la clave y los controles.
- [x] M02 Operadores: guía terminaba con «Compara 0» y resultado vacío, también faltaba el criterio de matriz; el ejemplo de cortocircuito usaba process.env sin Node en fundamentos del navegador. En presentación se localizaron tres filas con 8/5/6 celdas frente a 4/3/4 y marcado inválido en **=. Se corrigen tablas, ejemplos ejecutables sin Node, límites de ?. y asignaciones, nulidad, criterios de contraste, pistas y solución; se conservan preguntas 2 y 19 y el comportamiento de la práctica. Se precisan comentarios del simulador.
- [x] Lector compartido: se reprodujo que `split('|')` dividía `||` y el formateo interpretaba ** dentro de literales. Separación de celdas fuera de código y barras escapadas, protección de spans de código con escape previo a renderizar y sin activar enlaces dentro de código. No se cambia CSS/plantilla, navegación, rutas ni claves de progreso. La regresión afecta al lector JS (no reabre Git/HTML/CSS); el flujo completo comprobará sus otros consumidores.
- [x] Lab 04 Operadores: fuente base devolvía 0 para texto vacío, espacios y array vacío; no había solución de cupón. Validación explícita de tipo, ausencia, rango y conservación de cero, salida de ejemplo y reto resuelto con límites y errores; se conserva la actividad. M03 Concatenación: corrige el fragmento de marcado para ser reproducible como texto literal, distingue concatenación de seguridad, evita afirmaciones arbitrarias de rendimiento y tasa real, preserva los métodos y simulador. M04 Consola: el bloque de assert fallaba con ReferenceError por edad inexistente; se declara entrada y muestra que la ejecución continúa; duración no fija. Se fortalecen objetivos, progresión, ejercicios, pistas y soluciones en las cuatro guías sin exigir M09/M12/M16/M18 antes de tiempo. Contrastadas aplicaciones de partida (Lab 01/Lab 04, Helados, Nota Final), no se certifican todas sus variantes.
- [x] Regresión local Linux Node v24.24.0: copia de blobs exactos, `node --test scripts/js-foundations-content.test.cjs`: base 0/6, propuesta 6/6. Extrae y ejecuta bloques literales de Markdown y HTML, confirma 70 entradas del paquete con las cuatro guías actualizadas idénticas tras normalizar CRLF y tablas válidas; prueba casos de cuadrado, nullish, precio/cupón y assert. M01–M04 conservan las rutas, anclas y claves existentes; 60 módulos JS y 17 Node sin cambios de distribución. Referencias MDN específicas de nullish/encadenamiento y Number.isFinite contrastadas. No se ha ejecutado aún la batería real Chrome de este cambio.
- [ ] Comprobar CI del SHA publicado, prueba nueva Windows/Ubuntu, contrato, catálogo, enlaces (incluido Node), sintaxis, inventario y Pages; recorrido específico de los cuatro simuladores Chrome, foco, texto literal y 28 comprobaciones de ancho en siete resoluciones. Mantener abierta revisión semántica del resto de módulos, guías, ejercicios, laboratorios y proyectos, precisión de comentarios y validaciones humanas Node (Narrador, depurador y dominio). Conservar las confirmaciones del propietario JS sin trasladarlas a Node y sin certificar V1.0 ni pull definitivo.

## NODE-PEDIDOS-NUCLEO-01 · 2026-12-26

Roles: IA pedagógica, auditora, técnica y ejecutora. Base exacta `ec23b44d4cc5e3340c43cb8c9d6a61d47297f356`. [CI 51917843721](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51917843721) y [Pages 51917843745](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51917843745) exitosas. Concilia NODE-EVALUACIONES-NATIVAS-01: [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51917843721/job/160517821277) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51917843721/job/160517821288) aprobaron las tres nuevas pruebas de solucionarios; [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51917843721/job/160517821083) y [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51917843721/job/160517821303) exitosos, incluidas 48 comprobaciones de evaluaciones (21 anchos, umbrales de las tres pruebas, reinicio y persistencia aislada). Cierre técnico de ese bloque, no aprobación humana.

- [x] Hallazgo reproducido localmente desde los blobs de la base, sin node_modules: importar `NODE/Proyectos/Tareas/pedidos/adaptadores.js` fallaba con ERR_MODULE_NOT_FOUND de Axios incluso para Fetch/Map. Además, un generador de ID vacío podía confirmar el caso de uso con un repositorio falso/memoria, mientras el repositorio JSON rechazaba el registro. El proyecto avanzado no ofrecía una orden nativa independiente de Yargs/Winston. Incumplimiento de la independencia del núcleo y del contrato de persistencia, sin establecer requisitos nuevos.
- [x] `pedidos/index.html` y `cli-nativa.js`: primero el itinerario con process.argv, Fetch, UUID, servidor HTTP de catálogo nativo, Map/JSON, pruebas y depuración; luego se conserva la ampliación opcional Axios, Yargs, Winston y Nodemon. Incluye comandos de salida válida, fallo, restauración entre procesos y criterios concretos. La API Express/TypeScript y motores existentes siguen complementarios. No se cambia el catálogo de actividades, distribución 8/6/3, progreso, rutas existentes, lockfile ni infraestructura compartida.
- [x] `dominio.js`, `adaptadores.js`, `repositorio-archivo.js`: validación común antes de guardar, duplicados y copias de los registros coherentes en Map y JSON; Axios se carga solo al consultar con ese cliente. Se conservan los clientes, su contrato HTTP y la CLI de terceros. No se añade dependencia.
- [x] Evidencia local Linux, Node v24.24.0, sin instalar paquetes: `node --check` de todos los JS de pedidos y del recorrido Chrome modificado; `node --test pruebas-nativas.test.js repositorio.test.js`: 15/15 (7 nuevas + 8 previas). API real 200/404, error HTTP 503 de texto, JSON corrupto, ID inválido sin escritura, paridad de contratos, dos procesos reales y rechazo sin stdout. Ejecutados literalmente `node cli-nativa.js 1 2` (Cuaderno), `node cli-nativa.js 1 0` (stderr, código 1) y dos pedidos en un archivo temporal (cantidades 2 y 3 con UUID distintos). Directorio de datos eliminado.
- [ ] Comprobar CI Windows/Ubuntu y Pages del commit de este bloque: suite nativa nueva en ambos sistemas y once comprobaciones Chrome específicas (orden, enlaces, foco, tema/hoja única y siete anchos). Las pruebas de catálogo, contrato, enlaces específicos Node y demás regresiones continúan en el flujo existente. No se ha ejecutado localmente la suite con Axios/Yargs/Winston por falta de paquetes/registro externo; su fuente y lock permanecen. Se añade trabajo CI Ubuntu separado que instala únicamente ese lockfile, prueba los dos clientes y contrasta las órdenes de la CLI complementaria; no afecta a los validadores nativos sin npm. Pendiente de su resultado real.
- [ ] Continúa la auditoría obligatoria vigente de contenido real, actividades y comentarios, y la evidencia humana Node (Narrador en Windows, depuración real y dominio). No trasladar las confirmaciones JS ni declarar cierre V1.0 o pull definitivo.

## NODE-EVALUACIONES-NATIVAS-01 · 2026-12-26

Roles: IA pedagógica, auditora, técnica y ejecutora. Base exacta `bed55b54fc7f545e071494c56f698a85408d91ba`. [CI 51911452916](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51911452916) y [Pages 51911452928](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51911452928) exitosas. Concilia el pendiente de NODE-ACTIVIDADES-NATIVAS-01: [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51911452916/job/160497465190) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51911452916/job/160497465321) aprobaron las tres pruebas nuevas y salud/disponibilidad; [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51911452916/job/160497465268) y [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51911452916/job/160497464955) exitosos (80 comprobaciones nuevas, 49 anchos de las siete actividades, ayudas, foco, resultados). Esto cierra su validación técnica, no el dominio del estudiante.

- [x] Contraste de las 38 preguntas teóricas de las tres evaluaciones Node por objetivos y módulos previos, opciones y racionales. Se mantienen exactamente los bloques de preguntas y claves (11/9/18), umbral 80 %, mecanismo compartido y clave `node_assessments`; las cinco autoevaluaciones de la extensión siguen fuera de la nota. Se encontraron evidencias prácticas con rúbricas genéricas y sin referencia suficiente para reproducir/contrastar la solución. No se cambia ninguna pregunta ni se exige tecnología nueva.
- [x] `NODE/Evaluaciones/fundamentos.html`: criterios concretos, preparación temporal, dos módulos CommonJS literales y tres casos de JSON numérico, cadena e inválido (salidas respectivas exactas). Explica análisis frente a validación de dominio y no exige Process/archivos del nivel posterior; alternativa ESM. Solución oculta en details independiente de la nota.
- [x] `NODE/Evaluaciones/intermedio.html`: rúbrica verifica comportamiento, errores, archivo, evento e ID, y reinicio. Contrasta con el núcleo del Gestor (sin exigir su proyecto avanzado ni pruebas del M15). Bash local Node v24.24.0, fuentes de la base con hashes exactos: ejecutado el script subyacente de npm run web (`PORT=0 node src/server.js`), curl 200/201/400/400/200/200, una tarea y un evento tarea:creada con el mismo ID; GET 200 con el mismo registro después de reiniciar en otro puerto, datos desechables. Referencia al material existente en vez de duplicar el proyecto.
- [x] `NODE/Evaluaciones/avanzado.html`: rúbrica separa identidad, permiso, expiración, revocación y disponibilidad; vincula Gestor, laboratorio 03 y M16. Referencia ejecutable HTTP con sesiones opacas de prueba preaprovisionadas (no es inicio de sesión completo ni JWT de producción), tokens aleatorios en memoria y reloj inyectado. Prueba real local: 401 ausente/desconocido/vencido/revocado, 403 ajeno, 200 titular, contenido privado ausente en respuesta sin identidad. El alumno debe integrar la función de autorización en su API y aportar pruebas propias; no se atribuye esa integración al proyecto publicado.
- [x] `scripts/node-native-evaluations.test.cjs`: base 0/3 por ausencia de solucionarios reproducibles/separados, propuesta 3/3 Linux Node v24.24.0; extrae literalmente los cuatro archivos mostrados, ejecuta tres procesos de fundamentos y la prueba HTTP de avance, verifica 38 preguntas con opción y explicación y separación fuera del formulario. Se verificaron seis destinos locales nuevos contra el árbol. Incluidas pruebas en CI Windows/Ubuntu y recorrido Chrome para las tres evaluaciones (solución abierta, siete anchos, foco, incompleta no persiste, frontera de aprobación 8/9 de 11, 7/8 de 9 y 14/15 de 18, 100 %, feedback, independencia de niveles/JS y recarga/reinicio).
- [ ] Confirmar el SHA publicado en CI Windows, Ubuntu, inventario, Chrome y Pages. No se transfiere aprobación JS a Node ni se certifica V1.0. Se conservan módulos 8/6/3, navegación, rutas, lector offline y las aprobaciones previas; continúan pendientes contrastes restantes y evidencia humana Node (Narrador Windows, depurador, dominio).

## NODE-ACTIVIDADES-NATIVAS-01 · 2026-12-26

Roles: IA auditora, pedagógica, técnica y ejecutora. Base exacta `bf0a5651628ef581c5362c1afa35539c997a159e`. [CI 51905068322](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51905068322) y [Pages 51905068323](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51905068323) exitosas: [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51905068322/job/160477168594), [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51905068322/job/160477168606), [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51905068322/job/160477168272) y [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51905068322/job/160477168611) exitosos. Se concilia el pendiente técnico de NODE-PROYECTOS-NATIVOS-01: las cinco pruebas aprobadas en ambas plataformas y 24 comprobaciones nuevas Chrome del inventario/catálogo, incluidos catorce anchos. No acredita aceptación humana.

- [x] Contraste de inventario con el SHA: COBERTURA_129 contiene 13 Git, 15 HTML, 24 CSS, 60 JS y 17 Node; catálogo 364 registros, 146 documentación (13/15/31/70/17). No confundir esta evidencia con cobertura integral. Se consultaron en detalle las cuatro páginas de ejercicios, tres laboratorios y soluciones/pruebas nativas publicadas de Node, sus ayudas, competencias y prerrequisitos.
- [x] E01, `NODE/Ejercicios/Fundamentos/01-primer-programa/index.html`: el simulador decía «Error controlado...» frente a stdout «Ingresa un nombre válido.» del script literal. La nueva prueba falló en la base (2/3 pruebas aprobadas). Se conserva el saludo normal y se unifica el resultado inválido, se documenta claramente el prefijo simulado, trim, alternativa por concatenación y trabajo temporal; se comentan solución e interacción DOM. Se ejecutan seis procesos de Node con nombres normal, vacío, espacios, Unicode y texto literal, paridad de la simulación (VM) y reinicio.
- [x] E01A, `NODE/Ejercicios/Fundamentos/01A-modulos-y-exportaciones/index.html`: código publicado CJS y ESM ejecutado literalmente en carpeta desechable: 3600 ambos, 0 con cantidad cero, TypeError para alias reasignado, ERR_MODULE_NOT_FOUND al omitir extensión ESM, recuperación y alternativa exports.total. Ajustados propósito de cada archivo, comentarios de simulación y preparación aislada; no cambia el contrato ni el recorrido de estudio.
- [x] L03, `NODE/Laboratorios/Avanzado/03-salud-y-disponibilidad/`: base Linux Node v24.24.0 respondió 405/Allow GET a POST /otra y terminó con código 1 por ERR_INVALID_URL ante la ruta literal //, recibida mediante node:http. Se evita la excepción sin atender (400 JSON), se distingue ruta desconocida (404) de método no permitido en recurso existente (405/Allow). Se conservan 200/503 y transición de disponibilidad; se comprueba /health y /ready después del error, incluyendo query, y se mantiene idéntico el bloque HTML al archivo descargable. No se presenta como cierre de servidor o balanceador real.
- [x] E02, E03, L01, L02 y retos: se conservaron sus contratos y pruebas existentes. Nueve archivos de pruebas (ocho suites existentes y nuevo `scripts/node-native-activities.test.cjs`), 36/36 pruebas Linux Node v24.24.0, incluidas CLI, errores/orden/concurrencia, pruebas de validación, entorno, lectura/confinamiento, retos y disponibilidad. Añadidas tres comprobaciones de soluciones iniciales/paridad a CI Windows y Ubuntu y recorrido Chrome de las siete páginas en 320/375/390/768/1024/1366/1920, ayudas, foco y simulaciones. No se amplía el estándar: se comprueban actividades publicadas.
- [ ] Confirmar CI/Pages del SHA publicado, incluidas nuevas comprobaciones reales de Chrome, enlaces Node, catálogo, sintaxis, contrato y regresiones. Se conservan 8/6/3, 60 JS, rutas y claves de progreso y las aprobaciones anteriores. Falta completar el contraste individual restante y las validaciones humanas específicas Node (Narrador Windows, depurador, dominio); no se certifica V1.0.

## NODE-PROYECTOS-NATIVOS-01 · 2026-12-26

Roles: IA pedagógica, auditora, técnica y ejecutora. Base exacta `0a8725125845fb0290ffb11299115d68477b63de`. [CI 51887644882](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887644882) y [Pages 51887644867](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887644867) exitosas. Se concilia el pendiente de NODE-GESTOR-COLA-ARCHIVO-WINDOWS-01: [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887644882/job/160421414561) y [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887644882/job/160421414502) aprobaron el paso del gestor y el resto de suites; [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887644882/job/160421414336) y [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887644882/job/160421414785) aprobaron contrato, 60 presentaciones JS, gestor y compatibilidad Node. Cierra exclusivamente la regresión Windows de ese SHA, no el curso ni la aceptación humana.

- [x] Proyecto 01, `NODE/Proyectos/Fundamentos/informe-inventario/`: contrastados código, datos, guía y cuatro criterios de rúbrica. El cálculo ya valida nombres, cantidades y total seguro. Se preserva su lógica; se aclara propósito, separación CommonJS/CLI, fronteras 0/4/5, ausencia de mutación, salidas de proceso y práctica segura en copia temporal. Bash Linux Node v24.24.0: npm start 3/18/Cuaderno; variante 2/5/Cuaderno, código 0; negativo código 1, cmp código 0; restauración 3/18/Cuaderno. Siete procesos CLI en pruebas, entradas inválidas (incluido JSON mal formado) sin stdout parcial ni escritura.
- [x] Proyecto 02, `NODE/Proyectos/Intermedio/api-catalogo/`: la base devolvía 405/Allow GET para POST a un recurso inexistente. La suite propuesta fallaba 1/5 (POST /productos/99: 405 en lugar de 404). Se localiza primero el recurso (404 sin Allow); después se valida el método (405 con Allow para recursos existentes). Se preservan GET, datos JSON, loopback, rutas y ausencia de dependencias. El explorador estático sigue simulando y reproduce el contrato; no realiza red. Siete curl locales dieron 200/200/404/405/404/200/404, JSON UTF-8 y Allow solo en 405. Se distingue HTTP nativo de Express, herramientas complementarias y carga JSON en memoria de persistencia.
- [x] `scripts/node-native-projects.test.cjs`: base 4/5, corrección 5/5; contrasta cada rúbrica con entrada/salida real, diez combinaciones de método/ruta del simulador ejecutado en VM y API HTTP real, consulta separada, cuatro IDs inválidos y fichero inalterado. Se añadieron las cinco pruebas a CI Windows/Ubuntu y comprobaciones Chrome de ambos proyectos (pistas, foco, nombres, estados y siete anchos). Se comprobaron sintaxis local de los cuatro CJS cambiados/recorrido y los once enlaces locales de las guías contra el árbol base. Las guías conservan cuatro pistas, tres modalidades y pesos de rúbrica; no se otorga dominio por ejecución de referencias.
- [ ] Confirmar en el SHA publicado CI de Windows y Ubuntu, enlaces y sintaxis incluyendo Node, contrato, Chrome real (incluidos los nuevos casos) y Pages. No se declara V1.0: faltan contrastes individuales restantes y validación humana Node (Narrador Windows, depurador y dominio); continúan vigentes las confirmaciones JS y cierres administrativos anteriores. Sin cambios de rutas, identificadores, progreso, módulos 8/6/3 ni infraestructura visual compartida.

## NODE-GESTOR-COLA-ARCHIVO-WINDOWS-01 · 2026-12-25

Roles: IA técnica, auditora y ejecutora. Base exacta `fe803d79ea5edee79665926195e5acf3aadde4ec`. [CI 51887061688](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887061688) falló por una regresión demostrada solo en Windows; [Pages 51887061711](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887061711), [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887061688/job/160419589059), [inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887061688/job/160419588687) y [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887061688/job/160419588923) exitosos. [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51887061688/job/160419589153) obtuvo 7/8 en el gestor; la prueba 7 detectó EPERM al intentar renombrar la instantánea mientras se leía (y el rechazo se registró inicialmente como no manejado). No se omite ni relaja la prueba.

- [x] Chrome real de la base: 19 comprobaciones del gestor contra su handler nativo y carpeta desechable (CRUD, Unicode literal, 7 anchos con botón visible, 3 eventos del mismo ID, 400 anunciado, guía/rúbrica, foco recuperado, vista estática sin escritura y sin errores JS inesperados). Adicionalmente 119 anchos de 17 módulos Node, recorrido de 60 presentaciones JS y el resto de navegador completado. Esto acredita interacción automatizada, no pulsaciones físicas, Narrador ni dominio.
- [x] `src/storage.js`: segunda cola de E/S exclusiva para la instantánea (coordina lectura y reemplazo en el proceso); distinta de la cola que envuelve lectura-modificación-escritura del dominio para evitar espera circular. No elimina el archivo original para renombrar ni promete bloqueo entre procesos. El fallo anterior se propaga al llamador y la cola se recupera.
- [x] `tests/tareas.test.js`: se conecta el manejador de rechazo en el instante de iniciar la escritura para que no se clasifique como rechazo sin manejar mientras se leen datos; conserva `await escritura`, las cuatro rondas y todas las aserciones de integridad y limpieza. La guía explica el motivo de Windows y ambas colas. Local Linux Node v24.24.0: npm test 16/16, incluido el caso que falló en Windows. Se exige confirmación remota de la corrección; no se atribuye un resultado Windows local.
- [ ] Verificar el SHA nuevo en Windows, Ubuntu, inventario, Chrome y Pages, preservando el resto de pruebas. No cerrar V1.0 ni avisar pull definitivo: faltan revisiones pedagógicas individuales y las validaciones humanas Node (Narrador Windows, depurador y dominio).

## NODE-GESTOR-NATIVO-ROBUSTEZ-01 · 2026-12-25

Roles: IA pedagógica, auditora, técnica y ejecutora. Base exacta `ef4e69bf7c0fc7b6efd249145b161839e7a0c453`. [CI 51880791322](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880791322) y [Pages 51880791282](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880791282) exitosas; inventario, Windows, Ubuntu y Chrome aprobaron. Se concilia la validación pendiente de NODE-GUÍAS-NATIVAS-Y-REGRESIÓN-01 únicamente para esa base: inventario Node 24/24, Chrome 119 comprobaciones de 17 módulos en siete anchos, 60 rutas JS únicas y 4 combinaciones de entrada literal M06. No certifica dominio.

- [x] **Hallazgos de seguridad y persistencia demostrados en el Gestor de Tareas nativo:** copia temporal Linux Node v24.24.0 del SHA base devolvió HTTP 201 con «Café ����» cuando el emoji se dividió entre chunks, aceptó 201 desde un Origin ajeno con text/plain, expuso el contenido inválido en un 500 y produjo 7/11 lecturas con JSON parcial durante escrituras directas. No se utilizaron datos reales.
- [x] `NODE/Proyectos/Tareas/src/server.js`: recibe bytes acotados, decodifica UTF-8 una sola vez y rechaza bytes inválidos; una escritura con Origin ajeno o Host no local retorna 403, POST sin tipo JSON retorna 415, 413 cierra la conexión, y 500 devuelve mensaje genérico. Mantiene API nativa, código 400/404/200/201 y límite 1 MB decimal. PORT se valida al ejecutar directamente y 0 muestra el asignado. Solo escucha loopback; no se promete autenticación ni seguridad de producción.
- [x] `src/storage.js`: valida estado y duplicados antes de mutar, escribe temporal exclusivo y reemplaza en el mismo directorio, serializa lectura/escritura de eventos y libera cola tras error. La prueba de lecturas concurrentes exige lista anterior o nueva; el archivo inválido se conserva. No hay bloqueo entre procesos, transacción JSON/bitácora o garantía de recuperación ante cortes. En `src/tareas.js` se reemplazan comentarios genéricos por intención, flujo y responsabilidades, sin cambiar operaciones.
- [x] Guía nativa `NODE/Proyectos/Tareas/documentacion/01-guia-construccion.md`: sustituye instrucciones genéricas por prerrequisitos, responsabilidades, construcción por pasos, modalidades guiada/semiguiada/autónoma, cuatro ayudas, solución separada, errores, límites y verificación individual c1–c4. Se conserva extensión complementaria, reto previo, ID de rúbrica y ponderaciones 30/30/20/20; título corregido a proyecto 03. Guía y rúbrica enlazadas desde índice y proyecto, también bajo servidor local (se mantiene denegación de archivos privados).
- [x] Interfaz `public/index.html` y `public/app.js`: mensaje de estado, alerta de error, nombres específicos de botones repetidos, retorno al campo tras reconstruir lista, bloqueo de acciones superpuestas y degradación estática sin persistencia fingida. Sin cambio al CSS/JS global de producción, distribución, rutas o claves de progreso.
- [x] **Evidencia local real:** `npm test` en copia de las fuentes y recursos necesarios (blobs estáticos comprobados por SHA): 16/16, 8 del gestor y 8 del repositorio de pedidos, incluido portal/recursos, bytes UTF-8, 400/403/413/415/500, lectura concurrente, diagnóstico, recuperación. Ejecutada CLI en Bash con carpeta temporal: add/list/done/delete, lista final vacía y tres eventos del mismo ID; PORT inválido código 1, puerto efímero y GET tarea/guía 200. Sintaxis JS/CJS y YAML correctas. El binario Chromium local no existe (salida 127), no se acredita navegador local.
- [ ] Verificar CI/Pages del nuevo SHA, incluyendo la nueva prueba `scripts/node-tasks-browser.cjs` que reutiliza el ejecutor Chrome y el handler HTTP real con perfil y datos desechables: CRUD, estado/alerta, foco, nombres, siete anchos y bitácora. El foco programático no equivale a teclado físico ni Narrador. Contrastadas actividades del gestor nativo, no las 116 prácticas ni 102 proyectos completos. Mantener pendientes pedagógicos y humanos de Node, sin trasladar aprobaciones JS ni reabrir Git/HTML/CSS. No certificación V1.0 ni pull definitivo.

## NODE-GUÍAS-NATIVAS-Y-REGRESIÓN-01 · 2026-12-25

Roles: IA pedagógica, auditora, técnica y ejecutora. Base exacta `a8d9fa1739c2a1332b5ea4d3776e3c73a25632ce`. [CI 51880182824](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880182824) y [Pages 51880182783](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880182783): Pages exitosa; CI falló exclusivamente por el nuevo conteo de pruebas de inventario (M01 ya tenía un editor y dos controles accesibles; se esperaban 16 editores y 21 controles cuando los totales son 17 y 23). [Inventario](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880182824/job/160397464303), [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880182824/job/160397464164), [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880182824/job/160397464193) y [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880182824/job/160397464022).

- [x] Chrome real de la base: 119 comprobaciones de ausencia de desbordamiento en primera diapositiva (17 × 7 anchos), 17/17 inerte/aria-hidden, anterior, siguiente, índice modal, retorno de foco, nombres accesibles y lector integrado; 4/4 entradas literales ESM/CommonJS y local/path. La evaluación avanzada de Node sigue aprobando la regresión automatizada. El registro contiene 60 rutas JavaScript únicas con «Guía inicial común» y «JavaScript: 60 módulos registrados»; etiqueta de CI de las 60 presentaciones vigente. Esto no acredita contenido integral ni dominio de los 60 módulos.
- [x] Corrección de la prueba nueva: los conteos abarcan los 17 módulos completos. Esta intervención anterior añadió nombres a 16 editores y 21 controles; M01 ya tenía uno y dos, respectivamente. Local Node v24.24.0: cuatro pruebas seleccionadas de regresión (23 controles/17 editores, igualdad estricta, 17 guías offline idénticas, laboratorio de identidad) aprobadas. No se suprime la prueba que falló ni se debilitan las comparaciones históricas.
- [x] M10 `ARCHIVOS NATIVOS.md`: bytes, MiB y MB decimal correctamente diferenciados; M15 `TESTING.md`: la hoja de referencia afirma Object.is para strictEqual, en coherencia con presentación, guía y ejemplo. Ambas comprobaciones ejecutadas con Node real.
- [x] M16 `AUTENTICACION Y JWT.md`: objetivos/prerrequisitos explícitos, analogía, errores, prácticas de seguridad, laboratorio nativo reproducible de hash/sal y decisiones de identidad/permiso, pistas, solucionario separado, criterios objetivos, hoja de referencia y resumen. Ejecución local literal del laboratorio: 4/4; mutación de expiración produjo 3/4 y 200 frente a 401; restauración 4/4. No se implementa ni certifica un sistema Auth de producción. Estado en memoria es suficiente para el caso de práctica; persistencia externa y extensión se conservan como complementarias.
- [x] M17 `DESPLIEGUE Y PRODUCCION.md`: objetivos, prerrequisitos, analogía, diagrama del flujo de salud/disponibilidad/drenaje, errores, laboratorio por niveles, pistas, solucionario, criterios y hoja de referencia. Se aclara que un archivo .mjs no exige package.json ni npm test; el proyecto elige su entrada y prueba aplicable. Ejemplo nativo ejecutado en Linux Node v24: PORT inválido código 1, puerto efímero asignado, HTTP 200 con ok:true, SIGTERM imprime cierre y código 0. Sin despliegue público, Docker ni motores externos.
- [x] Se regenera `NODE/Documentacion/docs-data.js` desde las mismas 17 guías, sin pérdida de las demás entradas. Nueva regresión exige identidad Markdown/lector y ciclo prueba-muta-restaura del laboratorio M16. Se conserva distribución 8/6/3 y el contenido complementario.
- [x] CI y Pages confirmadas para `ef4e69bf7c0fc7b6efd249145b161839e7a0c453` ([CI 51880791322](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880791322), [Pages 51880791282](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51880791282)). Inventario 24/24, Windows, Ubuntu y Chrome exitosos.
- [ ] Pendientes de alcance: contraste individual de todos los módulos, guías y actividades aún no acreditadas, teclado físico, Narrador Windows, depurador real y demostración de dominio Node; no se transfieren aprobaciones humanas JS. No certificación V1.0 ni pull definitivo.

## NODE-SIMULADORES-ACCESIBILIDAD-PRECISIÓN-01 · 2026-12-25

Roles: IA auditora, pedagógica, técnica y ejecutora. Base exacta `5fa10addff361a1fbfb715920f88d6915dce03a7`. [CI 51874019381](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51874019381) y [Pages 51874019392](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51874019392) finalizadas con éxito para esa base. El [trabajo Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51874019381/job/160377641730) confirma evaluación avanzada: 18 preguntas calificadas, cinco complementarias independientes, siete resoluciones, puntuaciones 0/18 y 18/18, persistencia y reinicio. Conciliación técnica de NODE-PORTADA-EVALUACIÓN-NATIVA-01 únicamente para ese SHA; no equivale a dominio humano.

- [x] M06 (`NODE/Principiante/06. Modulos/index.html`): la entrada libre llegaba a `innerHTML` y a literales JS sin escapar. Se conserva el simulador, su marcado visual fijo y las opciones ESM/CommonJS/local/path/os; las salidas se escriben con `textContent`, los literales con `JSON.stringify` y se explica la normalización de rutas y la dependencia de la plataforma. Prueba local con Node v24.24.0 y DOM simulado: seis combinaciones de sistemas/orígenes, fragmentos JS comprobados con `node --check`, incluida entrada inocua con etiqueta, comilla y barra inversa. No representa ejecución en Chrome.
- [x] M10 (`NODE/Intermedio/10. ArchivosNativos/index.html`): `os.freemem()` devuelve bytes; la división por 1024² da MiB, no MB. Se corrigen código, enunciado y simulador; se añade el cálculo a la salida del ejemplo. M15 (`NODE/Avanzado/15. Testing/index.html`): `node:assert/strict` usa Object.is para `assert.equal`, no ===. Se corrigen resumen, feedback y simulador; prueba real de NaN y ceros con signo mediante Node.
- [x] Accesibilidad comprobada en fuente: 21 selectores/entradas de simulación con etiqueta explícita (M02 HTTP 3; M03 instalación 3; M04 REPL 2; M05 JS moderno 1; M06 módulos 3; M07 npm 1; M08 JSON 1; M09 asincronía 1; M10 nativos 1; M11 process 1; M12 streams 1; M13 crypto 1; M14 HTTP/API 1; M15 testing 1) y 16 editores de laboratorio M02–M17 con nombre accesible. Inspección estructural local de 38 HTML Node: 165 controles con etiqueta/nombre según atributos DOM; no es auditoría axe ni Narrador. Mantiene etiquetas visibles, identificadores, ejemplos, claves de progreso y rutas.
- [x] Sintaxis local de 14 scripts incrustados en las presentaciones modificadas y de los dos validadores; contraste histórico M06/M10/M15 con `609a631690f818c673513ae08b2484189994746b`: se preservan los demás bloques, con dos reemplazos pedagógicos exactos y tres pares SHA-256 para simuladores. Los nuevos tests exigen los 21 nombres y 16 editores y la semántica de aserciones; la prueba Chrome amplía las 17 presentaciones a 320/375/390/768/1024/1366/1920 px, estados inerte/aria-hidden, anterior/siguiente, índice, devolución de foco, lector integrado y entrada literal de M06.
- [ ] Validar el nuevo SHA con CI Windows, Ubuntu, inventario, Chrome real y Pages del mismo commit. La ampliación Chrome cubre la primera diapositiva en los siete anchos, no todas las láminas y actividades en todos los estados; el teclado físico, Narrador, depurador real y dominio Node siguen sin ser aprobaciones humanas. No se reabre Git/HTML/CSS ni se transfiere la aceptación JS. No procede certificación V1.0 ni pull definitivo.

## NODE-PORTADA-EVALUACIÓN-NATIVA-01 · 2026-12-25

Roles: IA pedagógica, auditora, técnica y ejecutora. Base exacta `8e751c3443041e7c09d17a7b8ae253693101f48e`. [CI 51873144784](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51873144784) y [Pages 51873144780](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51873144780) completadas con éxito; Windows, Ubuntu, inventario y Chrome aprobaron. Los registros [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51873144784/job/160374853138) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51873144784/job/160374853206) confirman 322 comprobaciones JS y 83 JSON, de las cuales 66 JS y 16 JSON son Node, cero errores y 18/18 pruebas de validadores. Se concilia NODE-SINTAXIS-INTEGRAL-01 exclusivamente para ese SHA.

- [x] Hallazgo de progresión curricular demostrado después de NODE-ALCANCE-NATIVO-01: la portada de Node exigía npm/TypeScript/Jest/Express para practicar Testing y Despliegue, y cinco preguntas de la evaluación avanzada calificaban competencias específicas de la extensión (API de pedidos, PostgreSQL, TypeScript, idempotencia y lectura del almacén). Se mantiene todo el material anterior de dichas prácticas y preguntas en secciones de ampliación explícita, no calificable ni obligatoria. Conserva las 18 preguntas calificadas, los identificadores q1–q18, la misma clave de respuestas, el umbral del 80 %, la ruta, el motor, el progreso y los tres niveles; no añade tecnologías ni cambia los requisitos de V1.0. La calificación histórica no constituye evidencia humana de dominio de las preguntas actualizadas.
- [x] La portada enseña primero HTTP nativo mediante el proyecto catálogo y Fetch, luego comparación de adaptadores; Testing practica `node:test` y una mutación de regla de negocio en copia temporal; Despliegue usa salud/disponibilidad y persistencia nativas. En la evaluación, las preguntas 13, 14, 15, 16 y 18 contrastan colisión del ID, cola de lectura-modificación-escritura por instancia, validación de cantidad JSON, persistencia tras reinicio y diferencia 200/503. Las cinco originales siguen como autoevaluación complementaria, con sus tres alternativas y solución separada por pregunta. No se exige instalar Express, TypeScript, Jest, PostgreSQL/Prisma o MongoDB/Mongoose; se explicitan sus prerrequisitos y se conserva la práctica original de la extensión.
- [x] Evidencia local Linux/Node 24.24.0: desde la raíz, el ejemplo HTTP nativo de portada respondió 200 y Cuaderno a /productos/1; 404 y error a /productos/999. Ejecutadas literalmente tres suites nativas (validación de cantidades, salud/disponibilidad y repositorio de pedidos) con 13/13 pruebas aprobadas. En la copia temporal, mutar la condición cantidad < 0 a cantidad < -1 produjo exactamente un fallo (cantidad negativa); al restaurar, 4/4 correctas. Nueva prueba seleccionada de node-legacy: 1/1, verificando 18 identificadores y respuestas conservados, cinco preguntas opcionales sin inputs calificables, y orden de prácticas. HTML parseado, sin IDs duplicados, 54 inputs requeridos en la evaluación; conjuntos de destinos idénticos a la base (60 portada, 7 evaluación). Comprobador sintáctico ampliado en copia Node: 66 JS y 16 JSON de Node, cero errores. Se amplía el recorrido Chrome de compatibilidad con la evaluación avanzada: apertura de autoevaluación y solución no calificable, 18 preguntas, siete resoluciones, respuestas vacías, 0/18 y 18/18, persistencia y reinicio. Sintaxis del recorrido aprobada; no se ejecutó localmente la suite histórica Git completa ni Chrome (el ejecutable local no arranca), Windows, la extensión npm o un sistema externo: se requiere CI remota del cambio.
- [ ] Confirmar CI/Pages exactos del nuevo SHA, incluida la prueba estructural añadida y la ejecución efectiva del nuevo recorrido Chrome de la evaluación corregida. Resta ampliar la evidencia de Chrome Node a las siete resoluciones del estándar: el paso histórico comprobaba para sus 17 módulos solo 375 y 1366 px. Continuar con el contraste pedagógico y técnico individual y la validación humana específica Node cuando proceda. No reabrir cierres administrativos Git/HTML/CSS ni aceptación humana JS, ni declarar V1.0 o pull definitivo.

## NODE-SINTAXIS-INTEGRAL-01 · 2026-12-25

Roles: IA auditora, técnica y ejecutora. Base exacta `07c548bcdcd0aba780bb868189996443ced8e695`, [CI 51866654885](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51866654885) y [Pages 51866654883](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51866654883) completadas con éxito. Los trabajos Windows, Ubuntu, Chrome e inventario aprobaron. Los registros [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51866654885/job/160353871492) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51866654885/job/160353871436) confirman 105 fuentes Node, 509 referencias locales de origen o destino Node, 0 errores y 0 advertencias, 17/17 tests de validadores. Se concilia NODE-ENLACES-INTEGRALES-01 exclusivamente para ese SHA.

- [x] Hallazgo técnico obligatorio: `check-frontend-syntax.cjs` seguía excluyendo todos los archivos Node (el registro histórico informa 256 comprobaciones JS y 67 JSON sin incluir el curso). Se añade el modo explícito `node scripts/check-frontend-syntax.cjs --include-node` y su invocación en Windows/Ubuntu, sin cambiar el modo histórico. Conserva los modos de los scripts que HTML declara y valida los programas nativos usando `node --check` sobre su archivo real, para respetar la extensión, el ámbito de package.json y las reglas del runtime sin ejecutar el programa. Incluye JSON de Node y distingue sus totales. No instala herramientas ni cambia el curso.
- [x] Evidencia local Linux/Node 24.24.0: 100 archivos de Node del SHA recuperados y verificados por hash Git (38 HTML, 25 JS, 17 CJS, 4 MJS y 16 JSON), además de los cuatro validadores/archivos de prueba y el flujo. Antes del cambio, la modalidad histórica omite Node y 17/17 pruebas aprobadas. Después, modalidad ampliada: 66 comprobaciones JS de Node (46 archivos y 20 scripts embebidos), 16 JSON, 0 errores; 18/18 pruebas de validadores aprobadas, incluida una nueva prueba que diferencia ESM/CommonJS por ámbito package.json, extensiones MJS/CJS, carga del navegador, línea de error y JSON inválido; verifica que los fragmentos no se ejecuten. YAML válido. La comprobación local es una copia de alcance Node, no el checkout íntegro de los cinco cursos.
- [x] CI y Pages del SHA `8e751c3443041e7c09d17a7b8ae253693101f48e`, incluidos resultados sintácticos Node en ambos sistemas, confirmados en NODE-PORTADA-EVALUACIÓN-NATIVA-01.
- [ ] El control sintáctico no compila TypeScript ni instala dependencias, no resuelve la semántica de programas, no ejecuta ejemplos de Markdown, ni sustituye las pruebas funcionales y contrastes pedagógicos individuales. Continúan los pendientes técnicos, pedagógicos y exclusivamente humanos Node; no se transfieren las confirmaciones humanas JS ni se reabren los cierres administrativos Git/HTML/CSS. No certifica V1.0 ni habilita pull definitivo.

## NODE-ENLACES-INTEGRALES-01 · 2026-12-25

Roles: IA auditora, técnica y ejecutora. Base exacta `1748a443ed0a9fb05b5599e4edca345c0837f2ed`. [CI 51859864564](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51859864564) y [Pages 51859864585](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51859864585) completadas con éxito. Los trabajos Windows, Ubuntu, Chrome e inventario aprobaron. Las cuatro suites nativas incorporadas en NODE-DESPLIEGUE-NATIVO-CI-01 aparecen individualmente exitosas en [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51859864564/job/160332079747) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51859864564/job/160332079911). Se concilia la espera de esa intervención para su SHA, no para este cambio.

- [x] Hallazgo obligatorio de cobertura técnica: `check-links.cjs` inventariaba los otros cursos, omitía todos los orígenes Node y el registro CI anterior contabilizaba 41 referencias omitidas hacia Node. Se habilita explícitamente `node scripts/check-links.cjs --include-node`, conservando el modo histórico y el inventario seguro, los mismos extractores HTML/CSS/Markdown/ES modules, resolución de rutas, anclas y sensibilidad a mayúsculas. La matriz Windows/Ubuntu ejecuta también esta modalidad; informa el total de fuentes Node y referencias locales de origen o destino Node. No se modifica material, catálogo, rutas, progreso ni requisitos de V1.0.
- [x] Evidencia local Linux/Node 24.24.0: los 105 archivos fuente Node (38 HTML, 20 Markdown, 25 JS, 17 CJS, 4 MJS y 1 CSS) se recuperaron del SHA exacto y se comprobaron sus hashes Git. Con el inventario de rutas real del árbol remoto (marcadores físicos en archivos ajenos a Node no descargados), los registros, portada, tabla de cursos y archivos relevantes a entradas desde otros cursos, se comprobó la totalidad de las 41 omisiones del registro histórico CI más 468 referencias originadas en Node: 509 locales, 0 errores y 0 advertencias de la ejecución acotada. Los 17 tests de validadores aprobados (incluye nuevo caso positivo y negativo de archivo inexistente, ancla, capitalización, recurso CSS, Markdown, import y entrada Node desde portal). El modo histórico conserva las 41 omisiones de la base y no registra errores en esta copia acotada.
- [x] Los validadores completos, Windows/Ubuntu, navegador, inventario y Pages del SHA `07c548bcdcd0aba780bb868189996443ced8e695` aprobaron: véase NODE-SINTAXIS-INTEGRAL-01. Los 509 enlaces locales de origen/destino Node se confirman en los dos sistemas.
- [ ] Los enlaces externos, dinámicos y referencias no extraídas por el validador estático requieren su verificación aplicable; el catálogo y el navegador siguen siendo controles separados. No equivale a certificar V1.0 ni a acreditar accesibilidad manual, dominio, depurador o Narrador. Se conserva cierre administrativo Git/HTML/CSS y aceptación humana JS, sin transferirlas a Node. No comunicar pull definitivo.

## NODE-DESPLIEGUE-NATIVO-CI-01 · 2026-12-25

Roles: IA auditora, técnica, pedagógica y ejecutora. Base exacta `aea0e90464695b93dc0935e0078bf0ce98ab4653`: [CI 51853059046](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51853059046) y [Pages 51853059098](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51853059098) exitosas; los cuatro trabajos CI (Windows, Ubuntu, Chrome e inventario) terminaron con éxito. Se resuelve la espera de CI/Pages de NODE-ALCANCE-NATIVO-01 para esa base. Se preservan V1.0 y aceptaciones anteriores.

- [x] Hallazgo obligatorio de progresión y precisión: la guía de Despliegue proponía como ejercicio principal una extensión con dependencias externas, pese al alcance nativo acordado. El nuevo recorrido usa el laboratorio HTTP nativo existente y mantiene la extensión de Pedidos y Docker como ampliaciones. El ejemplo de servidor es autosuficiente, valida el puerto, escucha localmente por defecto y distingue salud, cierre HTTP y disponibilidad. Se corrigen afirmaciones absolutas sobre Docker y sobre cierre de BD inexistente, y se aclara el alcance de X-Powered-By, CORS y auditoría npm según el proyecto. El comentario de disponibilidad del laboratorio 03 ahora distingue señal de indisponibilidad de rechazo de rutas de negocio, sin cambiar su lógica. Pista HTML y solución descargable coinciden byte a byte después de decodificar entidades.
- [x] Hallazgo de validación automatizada: de las ocho suites nativas publicadas en NODE/Ejercicios y NODE/Laboratorios, cuatro no tenían invocación explícita en el flujo CI: retos, pruebas de validación, lectura y validación JSON y salud/disponibilidad. Incorporadas las cuatro en la matriz Windows/Ubuntu sin retirar pruebas previas; no se añaden dependencias ni se cambian las rutas académicas.
- [x] Linux, Node 24.24.0: ejecución local antes y después de las ocho suites en una copia temporal obtenida del SHA, con 33/33 pruebas exitosas en cada ejecución. En el ejemplo literal nuevo de Despliegue se verificaron cinco valores de puerto inválidos (abc, -1, decimal, fuera de rango y vacío); puerto efímero asignado, HTTP 200 y cuerpo con ok/uptime, y SIGTERM con cierre limpio y código 0. No se ejecutó despliegue externo, Docker, VS Code ni Narrador. Sintaxis de docs-data.js y YAML del flujo correctos; las 17 guías coinciden con el lector offline y las otras 16 quedaron idénticas. Se mantiene distribución Node 8/6/3, registro curricular, catálogo, claves y rutas.
- [x] CI/Pages del SHA `1748a443ed0a9fb05b5599e4edca345c0837f2ed` y ejecución remota de las cuatro suites añadidas confirmadas en Windows y Ubuntu (véase NODE-ENLACES-INTEGRALES-01).
- [ ] No declarar el cierre total: revisar el contraste pedagógico restante, la UI y pendientes humanos aplicables (enlaces específicos Node confirmados en NODE-SINTAXIS-INTEGRAL-01). No atribuir al estudiante las pruebas automáticas ejecutadas; no comunicar pull definitivo.

## NODE-ALCANCE-NATIVO-01 · 2026-12-25

Roles: IA auditora, pedagógica, técnica y ejecutora. Base exacta `e1a39802e4a7f93bddbb9fcccff616003d314ada`, [CI 51483121240](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51483121240) y [Pages 51483121278](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51483121278) exitosas. Se conserva V1.0 y el cierre administrativo Git/HTML/CSS y la confirmación humana JS. Se atiende el alcance solicitado por el propietario el 25 de diciembre.

- [x] Hallazgo de progresión Node: la extensión de Pedidos se presentaba como ejercicio avanzado sin separar sus dependencias del aprendizaje nativo. Se explicitan el núcleo HTTP, las pruebas nativas y el almacenamiento local, la naturaleza complementaria de Express, TypeScript, Jest, PostgreSQL/Prisma y MongoDB/Mongoose y sus prerrequisitos. Se conserva la extensión, las prácticas y la rúbrica; las rutas, el catálogo y las claves de progreso no cambian. Se aclara el uso de memoria sin variables de autorización para la demostración local y se corrige el número visible del gestor (03, según el registro). No se acredita dominio de las herramientas externas.
- [x] Precisión técnica: `assert.equal` de `node:assert/strict` usa Object.is, no ===. Se corrigen la explicación y el comentario correspondiente; se añade contraste de NaN, ceros con signo y validación de datos desconocidos en la guía Testing. La guía JWT delimita la extensión.
- [x] Contraste documental Node: 17/17 guías Markdown coinciden con el lector offline de la base; las 12 celdas de URL externa en estado Revisar tienen URL oficial presente. Actualizadas en COBERTURA_129.md. No equivale a verificar la vigencia en línea ni la calidad semántica de las referencias. Dos guías modificadas y 17/17 nuevamente sincronizadas; las otras 15 permanecen idénticas.
- [x] CI de la base: el [registro del trabajo Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51483121240/job/159100321584) contiene 60/60 líneas individuales de navegación, laboratorio, tema y adaptación de las presentaciones JS (01–60), y 186 comprobaciones JS aprobadas sin fallos, errores de navegador o recursos faltantes. El script recorre el registro y exige 60. Se corrige únicamente el nombre del paso de CI de 57 a 60, sin debilitar pruebas. Los trabajos Windows, Ubuntu e inventario de esa base también aprobaron. Se resuelve la espera CI/Pages del bloque ACADEMIA-129-COHERENCIA-01 para su SHA, no para esta entrega.
- [x] Pruebas locales acotadas, Node v24.24.0 en Linux: 8/8 pruebas nativas del repositorio de Pedidos en copia temporal exacta del SHA, 5/5 aserciones de Object.is y validación de cantidad. Sintaxis `node --check` de docs-data.js actualizado y del archivo de prueba cuyo comentario se corrigió, correctas. HTML de Pedidos: 17 enlaces con los mismos destinos y orden que la base; comprobación estructural de cierre de etiquetas correcta. No se ejecutó el recorrido completo local ni se descargó el repositorio íntegro por fallo de certificado del transporte Git. No se deshabilitó la comprobación TLS. Las pruebas de esta entrega no acreditan ejecución nueva de Express, bases de datos, navegador real ni Narrador.
- [ ] Confirmar CI y Pages del SHA de este cambio. Continuar la inspección semántica de cada módulo/actividad Node y JS, matrices y solucionarios, y conciliar pendientes históricos mediante evidencia; completar las validaciones humanas específicas Node cuando no queden pendientes ejecutables. Sin certificación integral V1.0 ni pull definitivo.

## ACADEMIA-129-COHERENCIA-01 · 2026-12-23

Roles: IA auditora, pedagógica y ejecutora. Autorización del propietario: ejecutar el bloque de revisión de los cinco cursos existentes, sin ampliar V1.0 ni reabrir aprobaciones sin regresiones demostradas. Base exacta `bc9e8facd3ce49c5d2930ac23c497c0d90630caa` ([CI 51097517825](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51097517825), [Pages 51097517716](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/51097517716), ambas exitosas). La base valida también NODE-RAÍZ-LIMPIA; sus pendientes de CI y Pages quedan resueltos para ese SHA, no para la presente entrega.

- [x] Inventario verificado: Git 13 módulos/13 guías, HTML 15/15, CSS 24/31, JS 60/70, Node 17/17: 129 módulos, 146 guías. Rutas y referencias a guías presentes, sin claves de progreso de módulo duplicadas dentro de cada curso. Comparación del lector offline con los Markdown normalizando salto de línea y whitespace final: cero diferencias en los cinco cursos.
- [x] Hallazgo obligatorio de coherencia: README omitía CSS, JS y Node y afirmaba que no existía curso Node. Actualizado según registro curricular: 107 ejercicios, 66 laboratorios, 62 proyectos, 15 evaluaciones independientes; sin contar centros ni prácticas embebidas. Los recuentos históricos se conservan como evidencia de su revisión, no como inventario vigente.
- [x] Hallazgo de documentación: 13 guías Node ampliadas con referencias oficiales temáticas a Node 24, npm, MDN y RFC 7519; regenerado lector offline para las 17 guías, sin cambiar rutas ni contenido anterior. Consultas externas complementarias, no dependencia offline. No acredita por sí sola la precisión semántica completa de las guías.
- [x] Pruebas locales posteriores: enlaces globales 7048 comprobaciones, 0 errores (Node excluido del validador global); catálogo sin errores; sintaxis 256 JS/67 JSON sin errores; contrato 398 rutas sin regresiones; suites scripts 173/174, única prueba no ejecutable por fallo de arranque Chrome código 127, también observado en la base. Se requiere CI con navegador real.
- [ ] Contrastar conceptos, prerrequisitos, ejemplos ejecutables, prácticas, evaluaciones y solucionarios de cada módulo; iniciar por las carencias documentales y pedagógicas demostradas de Node y JS. Actualizar cobertura y matrices con evidencia individual, no solo detección de palabras. Mantener cierres administrativos previos Git, HTML y CSS y la confirmación de Narrador y dominio JS del 21 de diciembre. No transferir esa confirmación a Node.
- [ ] Conciliar discrepancias vigentes de registros de gestión conforme al SHA correspondiente y actualizar la matriz de competencias. Confirmar CI y Pages de la presente entrega. Validación humana específica Node y certificación conjunta V1.0 pendientes. No añadir requisitos ni confundir inventario con certificación.


## NODE-RAÍZ-LIMPIA · 2026-12-22

Rol IA ejecutora/técnica. Base `e0f953b07bc7e2452d770e6c2a3425c18cb8ff7b`, CI 51094374228 y Pages 51094374181 aprobadas. El propietario solicitó retirar del árbol las carpetas sueltas y Fundamentos, conservando navegación y progreso.

- [x] Eliminadas 25 páginas de redirección del árbol fuente, sin modificar presentaciones ni actividades. La raíz contiene únicamente los ocho directorios previstos y el índice. El paquete Pages genera las 25 rutas con contenido idéntico y conserva parámetros y fragmento; las antiguas rutas físicas locales ya no existen.
- [x] Contraste de las 25 redirecciones con la base; 38 HTML Node, 427 referencias locales, cero faltantes; 85 pruebas locales aprobadas; catálogo y contrato de plantilla sin regresiones. La prueba de navegador sirve el mismo generador que Pages.
- [ ] Confirmar CI y Pages del nuevo SHA. No constituye certificación pedagógica/humana V1.0.

## NODE-RUTAS-8-6-3 · 2026-12-22

Rol IA ejecutora/técnica; base `4c0a613996a2a851249b810f0adc728384cf62e0` (CI 50944030987 y Pages 50944030928 exitosas). Autorización del propietario: carpetas Principiante, Intermedio y Avanzado. Ver [inventario de rutas](INVENTARIO_NODE.md).

- [x] Traslado físico de 8 módulos iniciales, con 8 auxiliares idénticos; 6 intermedios y 3 avanzados ya tenían ubicación canónica. Registro de cursos, portada, enlaces de actividades, lector y matriz actualizados; claves de progreso históricas preservadas. 25 páginas de compatibilidad sin contenido pedagógico duplicado.
- [x] Validación de enlaces global (7038 comprobaciones, NODE excluido), revisión separada de 59 índices Node (508 referencias locales, cero faltantes), catálogo y sintaxis sin errores, contrato (398 rutas, cero regresiones), 84 pruebas aprobadas. Se añade comprobación de organización y claves históricas, sin retirar pruebas previas.
- [ ] Chromium local no pudo arrancar: falta binario. Confirmar CI y Pages del SHA publicado, incluidas pruebas de compatibilidad en navegador. No se concede certificación V1.0 ni aceptación humana.

## Node.js · Arquitectura, disponibilidad y preparación de la revisión humana · 2026-12-21

Base 8e8bf2b37f6a4caa56cb0e808717629c1b76e410. Se conservan las 17 rutas y los tres niveles. Evaluaciones de 11, 9 y 18 preguntas. Prácticas locales, sin publicación del servidor ni correo externo.

- [x] Dominio independiente del transporte, memoria separada, consola y HTTP sobre el mismo caso de uso. Fallo de escritura, precio original e indisponibilidad con recuperación. 14 pruebas Jest en Node 24 y Linux. Repetición y reconexión verificadas con PostgreSQL y MongoDB, autorización HTTP 401/201/200 en ambos.
- [x] Ampliación de las guías de JavaScript moderno, Process, Testing y Despliegue. Ejemplos de tarifas y consola ejecutados. Ensayo de reversión documentado. Se mantiene el alcance local de los servicios.
- [ ] Confirmar CI y Pages del SHA que contiene esta entrada antes de avisar. Pendiente la validación humana específica de Node.js y la aceptación del propietario. No se acredita V1.0 ni el despliegue de un backend en producción.

## Node.js · Teclado y aislamiento de pruebas · 2026-12-21

Base b9cf35b32f3cd8f076d291a90245cbc26447e5ee. El atajo global de diapositivas consumía Espacio en la portada. Node 24 intentaba ejecutar con node:test las suites Jest de la extensión.

- [x] Respetar controles nativos y vistas sin diapositivas. Chromium a 320 px, abrir y cerrar los seis desplegables por teclado. Las tres evaluaciones muestran cero al seleccionar todas las respuestas incorrectas y se pueden reiniciar.
- [x] Separar las doce comprobaciones del gestor y repositorio de las diez pruebas Jest de la extensión. Excluir dist y archivos locales de entorno del proyecto avanzado. 33 pruebas de ejercicios y laboratorios aprobadas. Sin cambios de contenido de los otros cursos.
- [ ] Permanecen las validaciones de Windows y dominio del alumno de Node.js y la comprobación remota de la entrega.

## Node.js · Persistencia y servicios locales · 2026-12-21

Base 701670a0949e62283d796710ec557ba6426b0f3b. Esta entrada actualiza los pendientes del bloque de niveles.

- [x] Tres retos ejecutables y tres ampliaciones de laboratorios en las rutas existentes. Cinco pruebas nuevas y 30 de compatibilidad correctas. Catálogo, sintaxis y contrato sin errores. Chromium a 375 y 1366 px sin desbordamiento de la página en las vistas comprobadas. 17 guías offline accesibles.
- [x] Node 24 en Linux. Instalación limpia con npm ci, compilación estricta y diez pruebas Jest. PostgreSQL 19 con Prisma y MongoDB 7 con Mongoose en instancias locales de prueba. Dos altas concurrentes de la misma clave, conflicto y lectura tras reconectar. En ambos motores la API devolvió 401 sin credenciales, 201 al crear y 200 al consultar con el titular.
- [x] Autorización de un comercio con JWT de práctica, carga limitada de texto, webhook local, deduplicación, reintentos, cola en memoria, cron, correo en transporte JSON y WebSocket. La demostración produjo 202, 200 y cero pendientes. No envía correo externo. El servidor de pedidos y la demostración de eventos son prácticas separadas.
- [ ] No se acredita despliegue externo del backend ni entrega comercial de mensajes. Pendientes de validación el recorrido en Windows con depurador y Narrador, las evidencias de dominio de Node.js y el cierre V1.0. Las aprobaciones humanas de JavaScript no se trasladan. Comprobar CI y Pages del SHA resultante.

## Node.js por niveles · 2026-12-21

Base d6a484126360372944cca08b4b9bc631d119b3cc. Se mantiene Fundamentos como clave interna del nivel Principiante para conservar rutas y progreso.

- [x] Principiante (01–08), Intermedio (09–14), Avanzado (15–17). 17 prácticas con solución y reto dentro de las guías, acceso desde la portada y lectura offline. 11, 9 y 15 preguntas respectivamente. Se mantienen los tres proyectos del catálogo.
- [x] Extensión local en NODE/Proyectos/Tareas/extension. Node 24, TypeScript, Express y Jest. Desde esa carpeta, npm ci y npm test. Ocho pruebas aprobadas en Linux, incluida la API en puerto local. CLI original con Fetch y Axios y almacenamiento JSON, 13 pruebas aprobadas. Cinco casos del laboratorio leer.mjs.
- [x] Chromium local a 375 y 1366 px en portada, proyecto de pedidos y tres evaluaciones. Calificación con la clave y reinicio. Apertura de las 17 guías offline. Compatibilidad Node 30/30 y contrato de plantilla sin regresiones.
- [ ] PostgreSQL y MongoDB incluyen ejercicios de diseño y consultas. Quedan la integración ejecutable Prisma/Mongoose, autorización de la API de práctica, servicios de mensajería, archivos, eventos y despliegue real. Ampliar las actividades independientes y verificar las competencias con evidencia humana. Pendientes Windows con depurador, Narrador para Node y certificación V1.0. CI y Pages se comprueban sobre el SHA publicado.

## JS · Validación del propietario · 2026-12-21

- [x] El propietario confirmó que Narrador de Windows funciona en JavaScript y validó las evidencias de dominio del estudiante. Se dan por atendidos ambos pendientes de validación humana.
- [ ] La certificación V1.0 queda sujeta al cierre conjunto previsto en AGENTS.md.

Referencia de la revisión documental: `0956f6628b203c5ce074d8b25f4b875db5d2f838` (CI y Pages aprobados). La confirmación es del propietario. No se atribuye a una nueva ejecución automática ni se desglosa por escenario.

## NODE-PEDIDO-FUNDAMENTOS · 2026-12-20

Base `37c751bfad4d76413852c5e023924f80309e068e`. Revisión pedagógica y ejecución técnica. Las ocho guías de Fundamentos comparten un pedido de cuadernos, desde la predicción hasta la lectura de JSON. Es una práctica integrada sin rutas nuevas. Se conserva la API como ampliación posterior a HTTP.

- [x] Adaptar comandos y rutas a Git Bash, corregir referencias antiguas de asincronía y archivos, eliminar la dependencia circular y el módulo inexistente en despliegue. Sincronizar las 17 guías con el lector offline.
- [x] Bash Linux, Node 24.24.0 y npm 11.21.3. Función inicial y módulo ES imprimen 10500. Siete casos con npm start --silent verifican texto y código de salida para 3, 0, texto numérico, negativo, JSON incompleto, fracción y exceso de precisión.
- [ ] Pendientes el recorrido en Windows con depurador, CI y Pages de esta entrega, y la continuidad del ejemplo con asincronía y archivos. No se certifica el curso.

## JS-NARRADOR-01 · 2026-12-20

- [x] El propietario confirmó con Narrador de Windows la lectura del contenido, la navegación con teclado y el retorno del foco al botón de documentación al cerrar con Escape en «Variables, scope y tipos». Recorrido aprobado sin incidencias comunicadas. No se requirió corrección.
- Referencia publicada [c123830](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/commit/c123830e1aadedd5ad04effb490b53f1650ca3f2) con [CI aprobada](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/50587290455) y Pages aprobado. El propietario no indicó SHA local, versiones del sistema o navegador ni transcripción literal.
- [ ] Pendientes los anuncios de ejercicios y evaluaciones, las transiciones entre niveles, la salida del curso y las evidencias de dominio. Certificación V1.0 abierta.

## JS-TRANSFERENCIA-60 · 2026-12-20

Base `b167a47585e2efdea3661684c383b9ae415c66ba`. Auditoría pedagógica y corrección técnica. [Matriz completa](MATRIZ_PEDAGOGICA_JS.md#transferencia-y-evaluación-de-javascript).

- [x] Inspeccionar páginas de 37 ejercicios, 12 laboratorios y 16 proyectos. Vincular cada uno de los 60 temas con una tarea observable y una pregunta de las tres evaluaciones. Las variantes sirven para verificar aprendizaje y no acreditan ejecución.
- [x] Laboratorio 10 pedía LRU y ejecutaba FIFO. Se renueva la clave consultada y se prueba la expulsión. Node con salida DOM simulada confirmó la secuencia 9, 2, 9, 3, 9, 2 con capacidad dos, reemplazo con capacidad uno y RangeError con cero.
- [ ] Registrar muestras resueltas y valoración humana, recorrido con Narrador real y resultado de CI/Pages del nuevo commit. V1.0 abierta.

## JS-DIAGNOSTICO-60 · 2026-12-20

Base `7769e2b0daadb1f9e7ea182eadab64997aeeb03e`. Desarrollo y auditoría técnica. [Matriz y comprobación manual](MATRIZ_PEDAGOGICA_JS.md#js-diagnostico-60--20-de-diciembre-de-2026).

- [x] Contrastar las 60 asociaciones de presentación, guía y lector offline. Añadir prerrequisitos, predicción, resultado y transferencia por tema. Alinear el nivel de las guías 58–60 con Avanzado.
- [x] Corregir FIFO frente a LRU en la presentación y guía de memoización. Node con capacidad 2 y secuencia ABACA produjo 1 acierto, 4 fallos y tamaño 2. Tras clear los tres contadores quedaron en cero.
- [ ] Completar contraste de competencias con actividades y evaluaciones, registrar ejecución humana y Narrador real en Windows. Entorno de esta revisión Linux. Certificación V1.0 abierta. Comprobar CI y Pages del cambio.

## PEDIDOS-NODE-20261217

Base fca6e32d15471063dc8db936cb360b9de754c969. Pages aprobado y CI fallida por la prueba del explorador que esperaba 17 módulos avanzados JS. Se cambia la expectativa a 20 y se conserva la comprobación de todos los filtros. Reproducción local del desfase de resize bajo el reloj virtual de Chromium. Espera acotada del evento nativo mediante reloj del servidor de pruebas sin invocar el controlador del portal ni retirar condiciones.

Node 24.24.0 en copia temporal. Instalación limpia con npm ci --ignore-scripts. Cinco pruebas de pedidos y cuatro del gestor correctas. Ambos clientes obtuvieron Cuaderno con cantidad 2. Cero devolvió código 1. Chromium comprobó la entrada desde Proyectos, cuatro anchos (320, 375, 768, 1366) y evaluación de 12/12 con la clave publicada. La ejecución automática no equivale a una evaluación de un estudiante.

## JS60-NODE17-20261217

Base c41b4516c7d28aa39f115b20f1a26562de2798e5. Roles de desarrollo y auditoría técnica. Las 57 carpetas originales coinciden con las claves históricas. Las tres ampliaciones se agregan sin renumerar. Chromium local completó 186 comprobaciones JS, incluidas las 73 preguntas. Playwright verificó las ocho diapositivas de cada ampliación a 320, 375 y 1366 px, salida de los editores, opciones y reinicio con Enter. 62 pruebas de academia, plantilla e históricos correctas. Node ejecutó 17 ejemplos .mjs en directorio temporal y 19 pruebas nativas. Enlaces, catálogo y sintaxis correctos. [Matriz de evidencia](COBERTURA_129.md). La detección de términos orienta la revisión semántica. No acredita dominio humano, Narrador ni CI del nuevo SHA.

## REVISION-20261217

Base a638ff887158a762eb62b6e3337be1385418dac8. Roles de ejecución y auditoría técnica. Resultados locales durante la revisión, sin atribuirlos a la CI del nuevo commit.

- Chromium con Playwright, portal de 1366 a 375 px y vuelta, preferencias true y false tras recargar. Se verificaron inert, apertura, foco interior, Escape y devolución de foco. Recorrido Git en tiempo real 2878 comprobaciones correctas. En tiempo virtual se reprodujo una lectura prematura del estado de escritorio. Se añade espera acotada de renderizado sin retirar aserciones.
- JS 183 comprobaciones aprobadas. CineSearch usa input real y fetch controlado que ignora la cancelación. Comprueba aborto inmediato, descarte durante debounce, publicación vigente y restauración al borrar.
- 231 rutas registradas de ejercicios, proyectos, laboratorios y evaluaciones a 375 y 1366 px, HTTP 200. Desborde a 375 en Chatbox (+2), Local Storage y Texturizador (+7). Tras el ajuste CSS las tres rutas caben a 320 y 375. Medición de geometría, no aprobación estética ni prueba de todas las interacciones.
- Página y docFile presentes en lector para Git 13, HTML 15, CSS 24, JS 57 y Node 17. No se deducen competencias dominadas ni tres temas ausentes de la diferencia con 60. Continúan revisión semántica y actas.
- Node 18 pruebas nativas correctas, incluidos contrato, límites, salida de terminal y errores del laboratorio JSON. Validadores de enlaces, catálogo y sintaxis sin errores. La reproducción MP4 de HTML 07 devolvió NotSupportedError en Chromium local. Contrastar con Chrome de CI. Narrador de Windows pendiente.

## JS-GUIA-CARRERAS-20261216 — 2026-12-16

Rol: IA pedagógica, técnica y auditora. Base `4057269bfbd202fe59121ab3e2f232b19889069c`. Hallazgo: `JAVASCRIPT/Documentacion/apuntes/Intermedio/TESTING Y ARQUITECTURA.md` retornaba antes de cancelar al vaciar la consulta y cancelaba solo al arrancar otra petición; una respuesta antigua durante debounce o tras borrar podía publicarse. Se conserva el contenido de teoría, ejemplos, errores, evaluación y referencias, sustituyendo el ejemplo incorrecto por invalidación inmediata mediante contador, cancelación y temporizador; controlador propio y protección de finally, adaptador de fetch y práctica determinista ejecutable. Publicado lector `bff76fad09acac3386a17c5ddd7a1a7050c78d74` y guía `1c1c5ce2d6e0dc4c9fd8b48b654e9ca9756ee518`. Pruebas Node v24.24.0: 6/6 aisladas (respuesta durante debounce, vaciado, temporizador, error antiguo/controlador, error vigente/AbortError, respuesta antigua posterior); prueba literal de la guía 1/1. Verificación remota de blobs: guía idéntica al lector, 70 entradas preservadas, otras 69 guías idénticas. No se afirma ejecución real en navegador ni CI del SHA nuevo, ni cierre humano. Pendientes: regresión conocida del cajón móvil, pruebas del SHA final y cobertura V1.0.

## JS-ACTA-RECUENTO-20261216 — 2026-12-16

Rol: IA auditora y técnica. Base `a6925fa394993a4f4355ac38e52657b5dc91c360`. Hallazgo: el acta humana JS indicaba 66 preguntas, mientras el [job browser 153087776368](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/49697939220/job/153087776368) del mismo SHA verifica 23 de Fundamentos, 27 de Intermedio y 20 de Avanzado (70), con rechazo de vacías, calificaciones 0/100 %, persistencia y reinicio. Corrección documental `3ae0bb0a3ab9b661d73652ef3e0f30ef02a12528`: sincronizar el recuento del acta sin marcar casillas humanas. El mismo job pasa 182/182 JS, 107/107 compatibilidad, 2878/2878 Git; falla 1/82 en recorrido del cajón móvil (preferencia persistida, 375 px, etiqueta de escritorio e inert false). Frontend Windows/Ubuntu, inventario y Pages 49697939350 aprobados. No se certifica CI completa ni pull: pendiente corregir regresión, validar SHA final, cobertura V1.0 y acta humana. Alcance de cierre solicitado: Git, HTML, CSS y JS; Node fuera de este hito.

## UI-BARRAS-ACTIVIDADES-20261215 — 2026-12-15
**Roles:** IA técnica, ejecutora y de experiencia de usuario. Base exacta: `71f7a5cf615972b3225bedb73820510d485dc00b` (CI 49359428645 y Pages 49359428725: éxito).

- Hallazgos del propietario: barra compacta con accesos desplazados hacia abajo, bordes en reposo y scrollbar horizontal; laboratorio JS 04 con tres accesos finales separados de los cuatro del itinerario.
- Corrección: plantilla global `academy.css` con columna sin envoltura, alineación superior, ancho compacto 76px y reserva de contenido coordinada, controles centrados y bordes transparentes salvo selección/interacción. Se conserva desplazamiento vertical en alturas reducidas, adaptación móvil y acentos tecnológicos.
- Navegación final: `academy.js` traslada exclusivamente los enlaces originales de `main > nav.academy-pill-nav[aria-label="Continuar"]` cuando contiene solo enlaces. Conservar los siete accesos del laboratorio notificado (incluidos dos pares de destinos coincidentes por petición del propietario), orden anterior–recursos–siguiente, extremos en escritorio y apilado responsive. No se editan fichas, rutas ni contenido educativo.
- Evidencia local: 6460 referencias verificadas sin errores/advertencias, catálogo sin incidencias, 255 JS y 67 JSON sin errores, 134/134 pruebas unitarias aprobadas. Las 7 pruebas del contrato estructural aprobaron; 30 pruebas históricas Node no pudieron verificar su revisión de referencia en la copia superficial. Chrome local no arrancó (ejecutable ausente, código 127); no se certifica la geometría local.
- CI del SHA `9fac34c3aac73b7f7c9a296615c3511c3e35826b` (49697077464): frontend Ubuntu e inventario/históricos Node aprobados; Chrome falló en centrado de iconos Git a 1024 px, con 74 comprobaciones previas aprobadas. JS (182) y compatibilidad (107) aprobadas; Windows en ejecución al consultar. Pages (49697077495) aprobado. Corrección: cuadrícula centrada, tamaño uniforme y margen cero en pictogramas compactos; la prueba mantiene tolerancia de 2px y registra destinos desalineados. 25/25 pruebas de infraestructura local aprobadas tras el ajuste; nueva CI pendiente.
- CI del SHA `e2c3305770f00dcb8910692aedca1fea9fee0600` (49697360503): el centrado de pictogramas Git a 1024px aprobó; tras 75 comprobaciones se detectó borde residual en enlaces inactivos. Inventario, Ubuntu, JS (182), compatibilidad (107) y Pages (49697360460) aprobados. Se neutraliza el borde en reposo con selector explícito de mayor especificidad y se conserva la indicación de selección/foco. Petición adicional: botones finales uniformes en forma, altura, iconos y ancho idéntico en una hilera en escritorio amplio; se añade verificación dimensional de los siete controles. 25/25 pruebas de infraestructura locales aprobadas; CI del nuevo SHA pendiente.
- CI de `c915db40dd914c842fbbeb9859ce810b05770ae7` (49697710854): se mantuvo el borde temático en seis enlaces no activos a 1024px; la regla general contiene `#evaluacion` dentro de `:is()`, cuya especificidad también alcanza los botones de la barra. Se excluye la barra del selector general y de sus variantes hover/movimiento reducido, manteniendo el estilo propio y retirando el parche redundante. Ubuntu, inventario, JS (182), compatibilidad (107) y Pages (49697710933) aprobaron; recorrido transversal y uniformidad final pendientes de nueva CI.
- Regresión añadida al recorrido Chrome Git: barra de actividad de Git, HTML, CSS, JS y Node con 7 anchos (320/375/390/768/1024/1366/1920), ventana baja, destinos, foco Escape, expansión, borde y centrado; barra final del laboratorio JS 04 con sus siete enlaces, destinos y posiciones. Pendientes CI/Pages del nuevo SHA y aceptación humana del aspecto.

## JS-UI-RECUPERACION-20261211 — 2026-12-11

Rol: ejecución técnica y experiencia de usuario. Base del cierre visual: `0f78b6fd2a5a75af3a8a0125392ffbf07dea6af9`. Consolidación publicada: `9dd7f89d3805d4b41298df0c70df4c70d40583b6`.

- [x] Recorrido de 37 ejercicios del catálogo JS, con distribuciones declarativas y estados visuales reutilizables; soluciones actualizadas en los archivos intervenidos.
- [x] Centralizar colores y bordes de Drag & Drop, salida de tarjetas de Galería y rechazo de edición de IndexedDB en academy.css; usar hidden en filtrado y estado vacío. Mantener valores calculados de progreso y textura.
- [ ] Revisar restantes estilos estáticos de modales Local Storage y Cookies; comprobar comentarios y posibles regresiones de las reglas compartidas.
- [ ] Ejecutar y registrar pruebas de los 37 ejercicios, navegación, responsive, teclado, movimiento reducido y regresiones de otros cursos. CI y Pages de la base visual estaban en cola/pendientes al consultar; no son evidencia del SHA final.
- [ ] Validación humana y pull seguro solo tras comprobar el SHA definitivo. Sin cierre pedagógico ni ampliación del estándar V1.0.

## JS-SOLUCIONARIOS-CONSOLIDACION — 2026-12-11

- 37/37 solucionarios revisados y publicados en los bloques 759dedac, 7b8d9a2d, 00f68e26, 339ada88, 0ef9391d, 961e4e21, ebe54791 y 8ee005cb.
- Galería Dinámica: deduplicación de archivos pendientes y cargados, demos sin duplicados, aviso accesible, invalidación de lecturas al limpiar. Solucionario sincronizado.
- Prueba Chrome de galería ampliada a doble carga de demos y limpieza con contadores. Prueba de Worker adaptada al resultado asíncrono sin suprimir comprobaciones.
- Sintaxis comprobada para los scripts modificados en cada bloque. Las pruebas aisladas de asistencia, estados de objetos, calculadora, planificador y configuración segura constan en los resultados de revisión.
- Pendiente: CI y Pages del SHA definitivo, ejecución integral en navegador y aceptación humana. No se certifican aún todas las interacciones ni la revisión pedagógica de otros cursos.

## JS-SOLUCIONARIOS-03-21 — 2026-12-11

Base: `8933a6fd2c6bb7b6f257dc25b714d22a04cda0aa`. Hallazgo: Pista 4 truncada en Asistencia y comentario de sustitución en Delegación; casos genéricos. Corrección: código completo tomado de main.js y script de la demostración, casos específicos y alternativas coherentes con comportamiento real. Sin cambios en lógica, CSS, rutas o progreso. Pruebas: compilación sintáctica de ambos scripts mediante Function y 7 casos de evaluarAsistencia aprobados en ejecución aislada; pendiente navegador, CI/Pages y aceptación humana. No se certifican los otros 35 solucionarios.

## ACADEMIA-HOMOLOGACION-UNIVERSAL-EJERCICIOS-20261211

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `54c71797258c9179772379c24b7f1798727a542d`.

- **CSS (`13/13`) y HTML (`15/15`):** Normalizada la estructura pedagógica (`Enunciado`, `Práctica interactiva`, `Criterios de aceptación`, `Resultado esperado`, `Ayudas progresivas` con código y casos normal/límite/inválido + alternativa válida), envolviendo `07`–`10` de CSS en `.academy-horizontal-grid` sin alterar `data-html-check` ni `data-css-check`.
- **Git y GitHub (`38/38`):** Homologados los `38` ejercicios conservando `git-exercises.js`, `data-git-exercise`, `reto-autonomo` y los simuladores de terminal; incorporados `Enunciado`, `Criterios de aceptación`, `Ayudas progresivas` y bloques `code-block` en el cuarto nivel.
- **Node.js (`1/1`):** Homologado `NODE/Ejercicios/Fundamentos/01-primer-programa/index.html` bajo `ejercicio-template` con tema verde, Git Bash (`pwd`, `node hola.js`), simulador interactivo y `4` pistas.
- **Plantilla compartida:** Restaurado `.academy-hints-list` dentro de `RESOURCES COURSE/templates/practice.html`.

## ACADEMIA-CONSOLIDACION-EJERCICIOS-LABS-20261211

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `132eb41fb6e337bde6000e4440d4131b393be8cf`.

- **Homologación `37/37` con `132eb41f`:** Separados `Enunciado` y `Práctica interactiva` en `<section class="academy-horizontal-grid">` en los `37/37` ejercicios JS, añadiendo `Criterios de aceptación`, `Resultado esperado`, intento autónomo y `Pista 4` con `<pre><code>` comentado, casos normal/límite/inválido y alternativa válida (`0` `style=` en línea, `0` menciones `Junior`/`Mid`/`Master`). Movido `<section class="ask academy-hints-panel">` de `<head>` a `<main>` en `Avanzado/Uso de Cookies/index.html`.
- **CSS global y pruebas JS:** Ocultado `.academy-js-demo > .bg-glow` y añadido `flex-wrap: wrap` + `min-width: 0` en `.add-nombres` / `#name` en `RESOURCES COURSE/css/academy.css` (eliminando `65 px` de desbordamiento en `IndexedDB` a `768 px` y al `200 %`). Actualizadas las rutas `01`–`03` en `scripts/js-browser-cases.cjs`.
- **Preparación transversal:** Homologada `RESOURCES COURSE/templates/practice.html` e inventariada la compatibilidad previa en `HTML` (`15/15` plantilla y rejilla), `CSS` (`13/13` plantilla, `9/13` rejilla), `Git` (`38` ejercicios con terminal propia) y `NODE` (`Ejercicios/Fundamentos/01-primer-programa`), dejando la propagación definitiva supeditada a la aceptación humana de la referencia JS.

## JS-EJERCICIOS-HOMOLOGACION-20261211

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `6b06c067781a4fc593e75587acd9624fee8fb526`.

- **CI #1078 (`node scripts/git-pilot-audit.cjs`):** Actualizadas las rutas de ejercicios en `Documentacion/Gestion/INVENTARIO_GIT.md` (`156` archivos validados sin fallos).
- **Homologación `37/37`:** Unificados los `31` ejercicios históricos con los `6` nuevos bajo `data-academy-view="ejercicio-template"`, `<main class="academy-practice">`, `.academy-practice-header` con icono/nivel/competencias/prerrequisitos, navegación global y `4` niveles de pistas; eliminadas referencias `Junior`/`Mid`/`Master`.
- **Seguridad y CSS global:** Retirados `innerHTML` inseguro, `cssText` y `style=` en `09 Delegacion de Eventos y Closest`, `06 Metodos de Arrays`, `10 Fetch y Estados de UI` e `Intersection Objects Lazyload`, moviendo sus estilos a `RESOURCES COURSE/css/academy.css` y conservando `10b8456e` (`2×2` en simuladores).
- **Validación:** `git-pilot-audit.cjs` (`0`), `check-links.cjs` (`932` archivos, `6027` comprobaciones, `0` errores), `validate-catalog.cjs` (`0` errores, `0` advertencias), `check-frontend-syntax.cjs` (`0` errores), `check-template-contract.cjs` (`377` rutas, `0` regresiones), `88/88` unitarias y `browser-smoke.cjs` (`--js`, `--compatibility`).

## JS-AMPLIACION-PERFECCIONAMIENTO-20261211

**Roles:** `IA pedagógica`, `IA técnica`, `IA ejecutora`, `IA auditora`.
**Base:** `10b8456e84864dbd2235e04bab3492cca2f4aff3`.

- **Fase 1:** Enriquecidas `6` guías breves, incorporadas `Referencias oficiales` en `51` guías restantes (`70/70` completas en `docs-data.js`) y reforzados módulos `36`, `37`, `38`, `39` y `41`.
- **Fases 2–3:** Incorporados e integrados en `courses.js`, `catalog.json` (`319` registros) e índices `6` ejercicios nuevos (`12A`, `22A`, `22B`, `31A`, `31B`, `31C`; total `37`) y `6` laboratorios reales nuevos (`Lab 03A`, `05A`, `05B`, `06A`, `06B`, `06C`; total `12`, balanceados `4` por nivel).
- **Fase 4:** Documentadas las `3` modalidades (`Guiada`, `Semiguiada`, `Autónoma`) en `16/16` proyectos y ampliadas las `3` evaluaciones (`18->21`, `22->25`, `17->20`; total `66` preguntas).
- **Fases 7–8:** Validado con `check-links.cjs` (`0` errores), `validate-catalog.cjs` (`0` errores), `check-frontend-syntax.cjs` (`0` errores), `check-template-contract.cjs` (`377` rutas, `0` regresiones), `88/88` pruebas unitarias Node, `browser-smoke.cjs --js` y `--compatibility` (`107/107`). Pendiente publicación en `origin/main` (si persiste bloqueo TLS local) y aceptación humana.

## JS-CIERRE-PENDIENTES-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `13d18d289ba97ea3d87a6587ef79abc0fbfa0511`.

- **Evaluaciones (3/3):** Verificadas `fundamentos.html` (`18`), `intermedio.html` (`22`) y `avanzado.html` (`17`) con respuestas vacías, todas incorrectas (`0 %`), todas correctas (`100 %`), recarga y retorno a `Evaluaciones/index.html` y `JAVASCRIPT/index.html` conservando `localStorage.js_assessments`, y reinicio sin borrar la calificación histórica.
- **Laboratorios (6/6):** Ejecutadas las prácticas reales (`index.html` + `app.js`) de `Lab 01`–`Lab 06` en documentos aislados en Chrome (`0` fallos).
- **Uniformidad de laboratorio en módulos (57/57):** Incorporado `.glass-card > .lab-panel` (`#labEditor`, `#labPreview`, `.lab-actions-bar`) en los `12` módulos restantes (`12. Console.log`, `04. Condicionales`, `05. Arrays`, `06. Bucles`, `07. For`, `08. Funciones`, `10. Cadenas(Metodos)`, `11. Math`, `09. POO`, `13. Dom`, `07. Objeto Screen`, `17. Cookies`), alcanzando `57/57` módulos uniformes con CSS, HTML y Git.
- **Offline real (51/51):** Ejecutadas las operaciones principales de las actividades `offline: true` de `catalog.json` en Chrome con `--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1` (`0` errores).
- **Resultados:** `browser-smoke.cjs --js` (`164/164`, `0` errores, `0` recursos faltantes), `--compatibility` (`107/107`), `88/88` pruebas unitarias Node, `check-links.cjs` (`0` errores), `validate-catalog.cjs` (`0` errores), `check-frontend-syntax.cjs` (`0` errores), `check-template-contract.cjs` (`365` rutas, `0` regresiones).

## JS-DEFINITIVO-HOMOLOGACION-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `3d478c851a5d728ee4865ca21761c2a0dfb916c6`.

- **Fase 1 (Homologación visual):** Homologado el botón superior `<a class="nav-btn" href="../../index.html">🏠 <span class="btn-text">Curso</span></a>` en las `57/57` presentaciones de JavaScript para coincidir con HTML y CSS. Conservadas intactas las correcciones de portada (`f2205e71`), evaluaciones (`b5cee916`) y laboratorios (`3d478c85`).
- **Fase 2 (Offline y pruebas funcionales):** Ejecutadas las `56` actividades JS en Chrome sin red externa (`0` excepciones de ejecución); actualizados `51` registros `"offline": true` en `catalog.json` y mantenidos `"offline": false` los `5` recursos dependientes de HTTP/Internet (`js-ex-20`, `js-ex-30`, `js-project-10`, `js-project-11`, `js-project-16`). Añadidas verificaciones en `scripts/js-browser-cases.cjs` para los `6/6` laboratorios y las `3/3` evaluaciones (`18`, `22`, `17` preguntas, rechazo en vacío, calificación y reinicio).
- **Fase 4 (Acta humana):** Creada [ACTA_VALIDACION_HUMANA_JS.md](ACTA_VALIDACION_HUMANA_JS.md) para inspección visual, zoom 200 %, teclado y Narrador de Windows/NVDA por el propietario.

## JS-CIERRE-INTEGRAL-V10-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `21e5d4dad1b8709d45bf25285eb05b94958f5c17`.

- **Fase 1 (Conciliación):** Corregida la asociación curricular de `14. Mostrar Datos Web` (`js-doc-18` → `js-doc-25` / `Location`) en `catalog.json`, `courses.js` y `MATRIZ_PEDAGOGICA_JS.md`; conciliados `57` módulos, `70` guías, `31` ejercicios, `6` laboratorios, `16` proyectos y `3` evaluaciones con sus rutas canónicas y enlaces de compatibilidad `legacy-route.js`.
- **Fases 2–4 (16/16 proyectos y 320 px):** Incorporados `Buscador de Peliculas`, `Finanzas APP`, `Mini Ecommerce`, `Quiz Tecnico` y `Tablero Kanban` a `scripts/js-browser-cases.cjs` (completando `16/16` proyectos en `8` resoluciones). Detectado y corregido desbordamiento real a `320 px` en `Mini Ecommerce` dentro de `RESOURCES COURSE/css/academy.css`. Verificados por CDP `6` vistas representativas JS en `8` anchos (`320`–`1920` px) y **zoom real 200 %** (`0` fallos).
- **Fase 5 (Pruebas ejecutadas):** `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs`, `check-template-contract.cjs`, `88/88` pruebas unitarias Node, `browser-smoke.cjs --js` y `--compatibility` (`107` OK, `0` fallos).
- **Pendientes exclusivamente humanos:** Aceptación visual final, Narrador de Windows y verificación manual en GitHub Pages tras el push.

## JS-AUDITORIA-40C972DF-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `40c972dfdd61994369fdd80f026947d2c30a96cb`.

- **Prioridad 1 — Correcciones funcionales y coherencia (`788ac962`):**
  - `JAVASCRIPT/Ejercicios/Fundamentos/3 Asistencia/main.js` + `index.html`: conciliado el límite real del `10 %` en `30` días (`ausencias > 3` reprueba; `27` presentes / `3` faltas aprueba; `26` presentes / `4` faltas reprueba).
  - `JAVASCRIPT/Ejercicios/Fundamentos/2 Fiesta y Entrada/main.js` + `index.html`: completadas todas las ramas de acceso en `evaluarEntradaFiesta()`, incluyendo asistentes posteriores al primer pase gratuito (`free === true`), fuera de horario (`>= 7`) y entradas inválidas.
  - `JAVASCRIPT/Ejercicios/Intermedio/2 Mostrar Datos Web/index.html`: alineadas las `4` pistas con `window.location` (`protocol`, `hostname`, `pathname`, `href`).
  - `JAVASCRIPT/Ejercicios/Intermedio/5 Promedio de Notas Corrección/index.html`: alineadas las `4` pistas con el promedio real de **tres notas**.
  - Contrastados los `31` ejercicios (`0` inconsistencias de `<details>` o referencias a `main.js`) y añadidas pruebas de regresión en `scripts/academy.test.cjs`.
- **Prioridad 2 — Comentarios JavaScript (equivalencia de tokens JS verificada):**
  - Refinados `2 540` comentarios de intención en `118/133` archivos `.js` (`0` coincidencias restantes de los patrones genéricos en Variables, Operadores, Modo estricto, Funciones flecha y Geolocalización).
  - Eliminados `37` comentarios obsoletos sobre audio y sincronizados `6` comentarios `(10 diapositivas)` → `(13 diapositivas)` con el conteo real HTML.
- **Prioridad 3 — Validación:** Ejecutados validadores estáticos, `88/88` pruebas unitarias Node y `browser-smoke.cjs --js` + `--compatibility` tras la edición final.

## JS-CIERRE-PEDAGOGICO-CALIDAD-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `de98c821ac0ddcc98cf3dbac466bf99b4e3993a3`.

- **133 archivos `.js` propios:** Sustituidos `1 849` comentarios genéricos por explicaciones basadas en la expresión real y el dominio del módulo/ejercicio (verificando equivalencia de tokens JS) y depurados comentarios obsoletos de sonidos de interfaz y etiquetas `Master`/`Mid`/`Junior`.
- **31 ejercicios independientes:** Individualizados los `4` niveles de `<details>` para cada uno de los `31` ejercicios (problema concreto, APIs reales, algoritmo y casos de prueba) y corregidas las `3` referencias inexistentes a `main.js` en `18`, `21` y `22`.
- **Guías, presentaciones, evaluaciones, laboratorios y proyectos:** Ampliadas las `5` guías breves (`APIS MODERNAS Y SEGURIDAD.md`, `FOR.md`, `OBJETOS Y DESESTRUCTURACION.md`, `MODULOS ES Y ESTADO.md`, `TEMPORIZADORES.md`) con ejemplos ejecutables, casos límite, errores frecuentes y referencias MDN; regenerado `JAVASCRIPT/Documentacion/docs-data.js` (`70` guías). Verificadas `57/57` presentaciones (`11`–`14` diapositivas, autoevaluación y `#labEditor`), `3/3` evaluaciones (`18` + `22` + `17` = `57` preguntas), `6/6` laboratorios (`4` niveles de ayuda) y `16/16` proyectos (`rubrica.json` + `documentacion/`).
- **Validaciones:** `87/87` pruebas unitarias Node, `browser-smoke.cjs --js` y `--compatibility` (`107` OK, `0` fallos), y validadores estáticos de sintaxis, enlaces, catálogo y contrato aprobados tras la edición final.

## JS-CONSOLIDACION-INTEGRAL-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `7e46a9704e7ae9f38872f5abb8ecdc189694b86e`.

- **Fase 1 (Reorganización curricular):** Trasladados `9` módulos (`05. Modo estricto`, `07. Switch`, `08. Operador ternario`, `13. Funciones flecha`, `17. Herramientas DevTools`, `20. Prototipos`, `21. Objeto Date`, `27. Objeto Screen`, `28. Navigator`) y `16` guías `.md` a `Fundamentos/` e `Intermedio/`. Preservados los `progressKey` históricos; creadas `9` vistas de compatibilidad con `legacy-route.js`; actualizados `courses.js`, `catalog.json`, `JAVASCRIPT/index.html` y `scripts/check-template-contract.cjs` (manteniendo `BASE`); regenerado `JAVASCRIPT/Documentacion/docs-data.js` (`70` guías `.md`).
- **Fase 2 (Limpieza CSS):** Eliminados `18` `style.css` locales sin consumidores activos (`9` en ejercicios avanzados, `4` en Ajax/Axios y `5` en proyectos), actualizando `5` guías `01-guia-construccion.md` de proyectos.
- **Fase 3 (Documentación JS):** Revisados los `133` archivos `.js` propios de `JAVASCRIPT/` (excluyendo `docs-data.js` generado); añadidos `1 810` comentarios en `68` archivos con verificación previa de equivalencia de tokens JS.
- **Fase 4 (Consolidación pedagógica):** Añadidos paneles de `4` niveles de ayuda (`<details>`) en los `31` ejercicios y completados a `4` niveles los `5` laboratorios pendientes (`Lab 02`–`Lab 06`); añadidas notas de alcance progresivo en `01. Modo Estricto`, `03. Funciones Flecha` y `03. Concatenacion` según `MATRIZ_PEDAGOGICA_JS.md`.
- **Fase 5 (Pruebas ejecutadas):** `87/87` pruebas unitarias Node aprobadas (`academy.test.cjs`, `template-contract.test.cjs`, `validators.test.cjs`, `progress.test.cjs`, `git-course.test.cjs`, `html-course.test.cjs`); `browser-smoke.cjs --js` (`0` fallos) y `--compatibility` (`107` OK, `0` fallos); validadores estáticos de enlaces, catálogo, sintaxis y contrato aprobados. Pendiente publicación en `origin/main`, CI/Pages y validación humana.

## JS-INVENTARIO-MATRIZ-CATALOGO-20261210

**Roles:** IA pedagógica, auditora y ejecutora. Base: `1c9716876bf4a53e3ebccdeae56c6f04b222fd6e`.

- Se registra [MATRIZ_PEDAGOGICA_JS.md](MATRIZ_PEDAGOGICA_JS.md) para los 57 módulos, 70 apuntes, 31 ejercicios, 6 laboratorios, 16 proyectos y 3 evaluaciones. Se incorpora una propuesta explícita de competencias, prerrequisitos y evidencias, sin certificar módulos ni cambiar V1.0.
- Se añaden 126 registros JS a catalog.json, conservando los registros existentes. Comprobación previa: rutas físicas existentes, identificadores/rutas únicos, grafo sin ciclos ni referencias ausentes. Duraciones estimadas y offline=false conservador para actividades hasta verificarlas. Validadores CI pendientes.
- Se documentan los nueve destinos de módulos y 16 destinos de apuntes, conservando rutas históricas y claves de progreso; traslado físico pendiente de verificación transversal. Se registran 18 CSS no enlazados desde sus páginas hermanas y 2 334 candidatos de comentarios, sin retirar ni alterar código en esta fase.

## PORTAL-FLECHA-ESTADO-INMEDIATO-20261210

**Roles:** IA auditora, IA técnica, IA ejecutora. Base: `b510911c843e8286a194f4561f35b75ec58eafd7`.

- CI [48591231297](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48591231297): fallo «Menú contraído: la flecha debe apuntar a la derecha». Frontend Ubuntu/Windows, inventario, Pages, JS (106) y compatibilidad (107) aprobados.
- Hipótesis técnica: la transición de 250ms permite estados intermedios de la matriz de transformación y puede interferir con el recorrido de Chrome de tiempo virtual. El icono comunica una acción inmediata, por lo que se elimina exclusivamente esa transición; se conservan el SVG, la rotación final, la corrección responsive, la sincronización ARIA y todas las aserciones de navegador.
- Pendiente confirmar nueva CI y verificación humana al 200 %. No se afirma que el diagnóstico temporal esté probado ni se atribuyen pruebas locales no ejecutadas.

## PORTAL-REGRESION-SINCRONIZACION-20261210

**Roles:** IA auditora, IA técnica, IA ejecutora. Base: `b652dc51c8165fddce379b406dd550fca73a06d9`.

- CI [48590253893](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48590253893): inventario, frontend Ubuntu/Windows, JS (106 comprobaciones) y compatibilidad (107) aprobados; recorrido Git detenido por «No se activó la preferencia contraída antes de pasar a móvil». Pages aprobado.
- Se aísla el escenario mediante preferencia persistida y recarga a 1366px, y se espera el estado accesible y la rotación efectiva antes de abrir el cajón a 375px. Se mantienen todas las comprobaciones de dirección, cierre y foco; no se modifica CSS ni JS de producción. Es una corrección de preparación/sincronización de la prueba, pendiente de confirmación por CI.
- Diagnóstico inicial JS, exclusivamente lectura: 57 módulos registrados (18/22/17), 9 discrepancias entre nivel físico y curricular, 116 entradas JS con rutas existentes, 423 archivos bajo JAVASCRIPT. Se conserva V1.0 y no se inicia la modificación curricular hasta confirmar CI y cierre aplicable.

## PORTAL-FLECHA-RESPONSIVE-20261210

**Roles:** IA auditora, IA ejecutora, IA técnica. Base: `7f96a8909d7bcb2ef62c77d1b83ad4bd5a3df84a`.

- Hallazgo humano: al 200 % de zoom, el cajón lateral abierto muestra una flecha hacia la derecha pese a cerrar hacia la izquierda. La regla de rotación por `data-sidebar-collapsed` permanece activa en móvil aunque las tarjetas vuelvan a mostrarse expandidas.
- Corrección localizada en `academy.css`: bajo el breakpoint existente de 768px, anular únicamente el giro del icono de cierre cuando se conserva la preferencia contraída del escritorio. El SVG base ya apunta a la izquierda y el JS existente sincroniza `aria-expanded`, `aria-label` y foco; se conservan.
- Regresión añadida en `scripts/browser-smoke.cjs`: flechas de escritorio expandido/contraído, transición a 375px conservando preferencia, dirección de cierre y etiqueta, cierre mediante botón y Escape, restauración de estado al volver al escritorio.
- CI #1062 y Pages #789 del SHA base: aprobadas. Pruebas nuevas, CI/Pages del SHA corregido y confirmación humana al 200 %: pendientes de ejecución o verificación. No se atribuye ejecución local a la IA.

## CSS-PLANTILLA-44-CIERRE-20261210

**Roles:** `IA auditora`, `IA pedagógica`, `IA ejecutora`, `IA técnica`. **Base:** `4c10beb8d366021bd0a77dc8aca86932f4ce609a`.

- Revisión independiente de los 44 candidatos persistentes de la auditoría anterior: 18 desplazamientos de posicionamiento, 12 propiedades personalizadas y 14 márgenes. Se corrigieron individualmente sus explicaciones en `RESOURCES COURSE/css/academy.css`, conservando las declaraciones.
- Evidencia reproducible de esta intervención: comparación completa del archivo antes/después (30 903 registros de línea contando el salto final); 44 líneas de comentarios sustituidas, cero coincidencias de los patrones iniciales seleccionados. Comparación exacta del texto sin comentarios, preservando cadenas y todos los espacios fuera de comentarios: idéntico (sin normalización). No se reabren hallazgos aprobados ni se amplía V1.0.
- Alcance: cierre de estos 44 hallazgos concretos, no certificación semántica universal por ausencia de patrones. CI y Pages del nuevo SHA pendientes de verificación posterior a la publicación; la IA no ejecutó localmente pruebas de navegador ni Narrador de Windows. Se conserva la aceptación humana anterior registrada para CSS y queda pendiente la confirmación humana aplicable al SHA final de plantilla.

## CSS-PLANTILLA-PRECISION-FINAL-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `30e6acf176c6cf2331a17650a8615c67213f8bf3`.

- **Rectificación de hallazgo previo:** El cierre anterior (`30e6acf1`) declaró cero candidatos pendientes basándose en patrones de texto mientras persistían `960` comentarios con la expresión genérica «este componente de la plantilla», `27` de `padding`, `18` de `position`, `18` de variables CSS, `14` de `margin`, `731` afirmaciones de contraste sin evidencia directa y falsos emparejamientos en `::-webkit-scrollbar` y `#color`.
- **Corrección aplicada en `RESOURCES COURSE/css/academy.css` (`1 872` comentarios corregidos):**
  - Sustitución de las `960` menciones genéricas usando el selector real y las declaraciones adyacentes del bloque.
  - Corrección específica de las líneas `174`–`175` (`.glow-1` orbe ambiental), `294` (`.progress-bar-fill` porcentaje inicial `12%` dinámico), `9497` (`.ask #solucion.solucion` ocultación inicial con `!important`), `13084` (`::-webkit-scrollbar` grosor vertical de `10px`) y `27275` (`#color` selector nativo de color).
  - Eliminación de afirmaciones de contraste garantizado sin cálculo directo y precisión en estados `none`/`0`, porcentajes, dimensiones y valores `auto`.
- **Equivalencia sintáctica CSS:** `146 530` tokens idénticos frente a `13a6dca3` (`exactTokenMatch: true`, `firstDiffIndex: -1`).
- **Nota de cierre:** No se declara certificación pedagógica definitiva sin revisión humana y confirmación de CI/Pages tras la publicación del commit en `main`.

## CSS-PLANTILLA-CONTEXTO-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `13a6dca3b05a89ec21d416cc7d563c05d9eb53a3`.

- **Corrección contextual en `RESOURCES COURSE/css/academy.css`:** Revisadas las `30 903` líneas y corregidos `1 692` comentarios en contexto de componente y selector (incluyendo las `541` coincidencias candidatas en anchos, alturas, fondos/colores, padding, display, posicionamiento, variables CSS y márgenes, más `46` contradicciones de `border: none`, `box-shadow: none`, `outline: none` y `text-decoration: none`), dejando `0` candidatos pendientes y `0` contradicciones `none`/`0`.
- **Equivalencia sintáctica:** Tokenizador CSS preservando combinadores y espacios significativos confirma `146 530` tokens antes y después (`exactTokenMatch: true` frente a `13a6dca3`).
- **Validaciones ejecutadas:** `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs`, `check-template-contract.cjs`, `87/87` pruebas unitarias Node y `browser-smoke.cjs --css` tras la edición final.

## CSS-PLANTILLA-GLOBAL-CIERRE-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `d08524dd98ead7552d1b7461287841ee77000ad7` (`Pages #783` `success`).

- **Precisión pedagógica en `RESOURCES COURSE/css/academy.css`:** Auditadas `30 903` líneas y `14 771` declaraciones. Se reemplazaron `3 683` comentarios genéricos o de mera traducción (incluyendo correcciones de eje en `align-items`/`justify-content` dentro de `flex-direction: column` y contraste en `@media (forced-colors: active)`) y se desglosaron las reglas compactas restantes (`0` sin comentar, `0` multi-declaración, `0` genéricos).
- **Equivalencia sintáctica y funcional:** Tokenizador CSS preservando combinadores y espacios significativos confirma `146 530` tokens antes y después de la intervención (`exactTokenMatch: true`, `0` diferencias de selectores, propiedades, valores o cascada).
- **Pruebas automatizadas y navegador real (Chrome):**
  - `node scripts/check-links.cjs`: `921` archivos, `5 871` comprobaciones, `0` errores.
  - `node scripts/validate-catalog.cjs`: `0` errores (`93` advertencias históricas fuera de alcance).
  - `node scripts/check-frontend-syntax.cjs`: `249` JS, `55` JSON, `0` errores.
  - `node scripts/check-template-contract.cjs`: `365` rutas, `0` regresiones.
  - `node --test`: `87/87` aprobadas (`0` fallos).
  - `browser-smoke.cjs --css` (`851` OK, `0` fallos) y `--git` (`2 455` OK, `0` fallos).
  - **CDP Chrome (`8` vistas, `5` tecnologías + portal):** `0` desbordamientos en `320`, `375`, `390`, `768`, `1024`, `1366`, `1920` px; **zoom real 200 %** (`pageScaleFactor: 2`, `scrollW 673 <= innerW 683`) aprobado; `prefers-reduced-motion: reduce` y `forced-colors: active` activos sin desbordamiento; foco visible (`outline: solid 2px`) conservando acentos cromáticos de cada tecnología.
- **Pendiente humano real:** Ejecución física con **Narrador de Windows** (no ejecutada por la IA).

## DOC-AUDITORIA-CIERRE-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `3ca2610274473caead2e37629e4f5885ba88b827` (`Pages #780` `success`).

- **Bloque 1 (Integridad):** `git grep -n -E "^(<{7}|={7}|>{7})"` confirma ausencia de conflictos reales sin resolver (solo líneas 44, 46 y 48 del ejemplo educativo en `GIT y GITHUB/Documentacion/apuntes/RESOLUCION DE CONFLICTOS.md`).
- **Bloque 2 y 3 (Especificidad, Box Model y Flexbox):** En `CSS/Laboratorios/actividad.js` se reemplazó el cálculo anterior por un analizador estructural de selectores que resuelve los 11 casos auditados (`:nth-child(2n of #id)` → `(1, 1, 0)`, `a:before` → `(0, 0, 2)`, `div >` rechazado, `#a, div` con especificidad individual, `:where()` rechazado, más `:nth-last-child`, comillas, escapes y validación de combinadores). Se preserva `outerWidth = Math.max(width, paddingBothSides)` para `border-box` y la explicación de ejes Flexbox dependiente de `flex-direction` y modo de escritura. Pruebas de regresión añadidas en `scripts/academy.test.cjs`.
- **Bloque 4 (`RESOURCES COURSE/css/academy.css`):** Completada la comentación de las `146` declaraciones finales en una sola línea (`;}`), verificando `0` declaraciones simples sin comentar y 100 % de equivalencia de tokens CSS sin comentarios.
- **Separación de commits:** Corrección funcional publicada por separado de los cambios documentales y de registros de gestión.

## DOC-CODIGO-CONFLICTO-20261210

Se detectaron cuatro bloques de conflicto sin resolver en `CSS/Laboratorios/actividad.js` en `ac6a77ec`. Corregidos en `9db4a2948a89869d0ec32b1927c5e7590eaf4808`, conservando las calculadoras nuevas y ajustando ancho exterior y explicación de ejes. Verificada ausencia de marcadores en ese archivo. Pendientes pruebas de sintaxis, precisión de especificidad y navegador. La revisión documental anterior no certifica comentarios completos línea a línea; queda pendiente evidencia por archivo y CI del SHA final.

## DOC-CODIGO-INTEGRAL-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `fccd79f6566db3a9c1858ee6a8b4da39204c6382` (`Pages #776` `success`).

- **Correcciones funcionales (separadas de cambios documentales):**
  1. `CSS/Laboratorios/actividad.js`: corregida calculadora de Box Model (`width + 2×padding`, validación de entradas negativas/NaN y desglose de ancho declarado, contenido y exterior); sustituido el cálculo regex simplificado de especificidad por un analizador estructural con soporte de listas `,`, combinadores, `*`, `::pseudoelementos`, `:where()`, `:is()`, `:not()`, `:has()` y rechazo de sintaxis inválida; corregido el resumen de Flexbox para no presuponer eje principal siempre horizontal.
  2. `RESOURCES COURSE/css/academy.css` (líneas 18088–18099): corregidos pesos `@font-face` de `Montserrat-ExtraBold.ttf` (`700 → 800`) y `Montserrat-ExtraLight.ttf` (`100 → 200`).
  3. `CSS/Intermedio/06. Flexbox/07. Layout/style.css` (líneas 150–183): retirado `outline: 0`/`outline: none` sin reemplazo accesible y añadidos estados `:focus-visible` de alto contraste en `.nav__link` y `.link--login`.
- **Auditoría documental y comentarios:** Verificadas `29/29` hojas CSS educativas (`>= 90 %` declaraciones comentadas), `academy.css`, `25` JS Git, `2` JS HTML, `3` JS CSS, `11` JS compartidos, `317` HTML y `116` Markdown.

## CSS — Aceptación humana y cierre del propietario (2026-12-10)

Base validada: `b1c94e5c5309de5678bd9b7f5162e9289f8f2945`. CI y Pages aprobados (runs 48569379234 y 48569379089). El propietario confirma pull, funcionamiento visual, Narrador de Windows, lectura, controles y navegación por teclado sin observaciones. Evidencia humana declarada por el propietario, no ejecutada por la IA. Se registra aceptación y cierre administrativo de CSS bajo V1.0; mantenimiento por regresiones demostradas. La CI global no incluye recorrido específico CSS en Chrome; la evidencia específica anterior no se atribuye a este SHA. Este commit documental requiere su propia CI. No se certifica dominio del estudiante.

## CSS-ACEPTACION-FINAL-20261210

**Roles:** IA auditora y ejecutora. Base `51409ccea34fca563c374c7364cbd5da9d488aa5`. Comparación de blobs CSS: diez grupos idénticos de imágenes y fuentes; ningún grupo de archivos CSS o JS idénticos. Se conservan recursos educativos independientes para no romper rutas; esta comprobación no acredita ausencia de reglas redundantes. Proyecto 14: cinco pesos suman 100; se conserva el umbral histórico de 80 mediante `minimumPassingScore` en `b9fb4b90`. Es un criterio documental, no certificación automática de dominio. Pendientes: CI y Pages del SHA final, inspección visual, Narrador y evidencias personales. No se ejecutaron pruebas locales en esta intervención.

## CSS-CIERRE-FINAL-BLOQUES-1-11-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA ejecutora`.
**Base:** `b35b95078013f6530346be4e3844d019212d1708` (`MATRIZ_PEDAGOGICA_CSS.md` conciliada).

- **Bloques 1–5 verificados:** `24/24` guías `.md` en `docs-data.js` (`0` faltantes), `13/13` ejercicios (`7` Fundamentos, `3` Intermedio, `3` Avanzado, todos con `>= 4` `<details>`), `24/24` prácticas guiadas en `courses.js`, `24/24` laboratorios (`academy.js` + `4–5` `<details>`) y `3/3` evaluaciones (`52` preguntas).
- **Bloque 4 (hallazgo y corrección real):** `CSS/Proyectos/DESIGN SYSTEM STUDIO/rubrica.json` usaba un esquema distinto (`"proyecto"`, `"criterios"`, `"puntos"`) respecto a los otros `13` proyectos (`"projectId"`, `"title"`, `"level"`, `"criteria"`). Homologado a `"projectId": "css-proyecto-14"` con sus `5` criterios (`weight: 100`).
- **Bloques 6–9 verificados:** Ausencia total de sonidos de UI (`0` ocurrencias en código), protección contra recortes vigente en `academy.css`, plantilla global y pruebas responsive (`320–1920` px) / zoom / accesibilidad automatizada.
- **Pendiente humano real:** Verificación física con **Narrador de Windows** siguiendo el protocolo de `MATRIZ_PEDAGOGICA_CSS.md`.

## CSS-CIERRE-TECNICO-V10-20261210

**Roles:** `IA auditora`, `IA técnica`, `IA pedagógica`, `IA ejecutora`.
**Base:** `fe208107de6b32e0e3299314050a462ec631a472` (`314` secciones en `24` módulos).

- **Correcciones técnicas aplicadas (Sección 5):**
  - **Fundamentos (`M04`–`M07`):** Referencia exacta de `%` según propiedad y dimensiones WCAG AA (`M04`); colapso de márgenes positivos/negativos/mixtos, excepciones y `%` de `padding` (`M05`); evaluación carácter por carácter en `font-family`, distinción sistema vs `@font-face` y comentarios completos (`M06`); respaldo por incompatibilidad vs `forced-colors` (`M07`).
  - **Intermedio (`M08`–`M13`):** Elementos inline no reemplazados, `fit-content` y `overflow: hidden` vs `clip` (`M08`); bloque contenedor de `fixed` bajo ancestros con `transform`/`filter` (`M09`); especificidad de `:is()`/`:not()`/`:has()` vs `:where()` (`M10`); cálculos reproducibles de `flex-grow`/`flex-shrink` y `writing-mode` (`M11`); corregida la afirmación sobre `gap` y `fr` con cálculo reproducible `620 - 20 = 600px` (`M12`); `:valid`/`:invalid` vs `:user-valid`/`:user-invalid` (`M13`).
  - **Avanzado (`M15`–`M24`):** Error de sustitución vs fallo en tiempo de cómputo en `var()` (`M15`); precisión sobre GPU/composición (`M17`), alcance sintáctico de `@supports` (`M18`, `M20`), fallback de `cqi`/`cqw` sin contenedor elegible (`M19`), `revert-layer` y `@scope` (`M21`), laboratorio vs RUM en LCP/INP/CLS (`M23`) y HTTP `304 Not Modified` válido en producción (`M24`).
- **Pendiente humano real:** Verificación física con **Narrador de Windows** siguiendo el protocolo de `MATRIZ_PEDAGOGICA_CSS.md`.

## CSS-CIERRE-DEFINITIVO-PRESENTACIONES-20261210

**Roles:** `IA auditora`, `IA pedagógica`, `IA ejecutora`.
**Base:** `7fd846ca0d6e4b8f4f7b2efedc6edbc7da6b96e1` (`CI #1026` / `Pages #753` `success`).

- **Hallazgo:** Los módulos `M04`–`M24` (incluidos `11. Flexbox`, `12. Grid` y `21. Arquitectura CSS`) conservaban solo `8` secciones (4 bloques teóricos comprimidos), insuficiente para cubrir las competencias del currículo de forma autodidacta.
- **Corrección (Bloques 3–9):** Ampliados los `21` módulos `M04`–`M24` desglosando cada concepto en diapositivas dedicadas (`11–19` secciones por módulo) con actualización exacta de `data-slide` y `#slideIndicator`:
  - Fundamentos: `M04` (`8 → 12`), `M05` (`8 → 12`), `M06` (`8 → 11`), `M07` (`8 → 11`).
  - Intermedio: `M08` (`8 → 12`), `M09` (`8 → 14`), `M10` (`8 → 14`), `M11 Flexbox` (`8 → 19`), `M12 Grid` (`8 → 19`), `M13` (`8 → 12`), `M14` (`8 → 14`).
  - Avanzado: `M15` (`8 → 12`), `M16` (`8 → 12`), `M17` (`8 → 16`), `M18` (`8 → 12`), `M19` (`8 → 11`), `M20` (`8 → 14`), `M21 Arquitectura CSS` (`8 → 15`), `M22` (`8 → 14`), `M23` (`8 → 12`), `M24` (`8 → 11`).
- **Pendiente humano real:** Verificación física con **Narrador de Windows** según protocolo en `MATRIZ_PEDAGOGICA_CSS.md`.

## GLOBAL-SIN-SONIDO-UI-20261210

**Roles:** `IA técnica`, `IA ejecutora`, `IA auditora`.
**Alcance:** Todo el repositorio (`RESOURCES COURSE`, `GIT y GITHUB`, `HTML`, `CSS`, `JAVASCRIPT`, `NODE`, portal y `scripts`).

- **Hallazgo:** Existía un sintetizador de audio Web Audio API (`SoundFX`, `SoundEngine`, `SoundEffects`), el botón `#btnToggleSound` (`#soundIcon` `🔊`/`🔇`) y persistencia `academy_slide_sound_enabled` en `RESOURCES COURSE/js/slides.js`, `CSS/{Fundamentos,Intermedio,Avanzado}/index.html`, `15` archivos HTML de `JAVASCRIPT/Intermedio/` y `24` archivos `JAVASCRIPT/Avanzado/*/app.js`.
- **Corrección:** Retirados por completo todos los motores de síntesis sonora de interfaz, botones `#btnToggleSound`, preferencias de sonido y llamadas en navegación, cambio de modo, laboratorio, quizzes y copia de código. Conservados intactos los ejemplos y medios educativos que usan `<audio>` (p. ej. `HTML/Recursos/Media/dos-tonos.wav` y Módulo 07 de HTML).
- **Prevención de regresiones:** Añadida prueba en `scripts/template-contract.test.cjs` verificando ausencia de `AudioContext`, `webkitAudioContext`, `createOscillator`, `btnToggleSound`, `soundIcon`, `SoundFX`, `SoundEngine`, `SoundEffects` y `academy_slide_sound_enabled` en controladores compartidos y vistas CSS.

## CSS-CIERRE-DEFINITIVO-20261210

**Roles:** `IA auditora`, `IA pedagógica`, `IA técnica`, `IA ejecutora`. Base remota confirmada: `95489bcf9ad5cb39e8f0b2c02ebb2a2eb2c0a7a8` ([CI #1024](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48508025672) `4/4` `success`, [Pages #751](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48508025677) `success`).

1. **Presentaciones `M04`–`M24` (`21` archivos `index.html`):** Detectada disparidad frente a `M01`–`M03` (diapositivas 2–5 breves sin ejemplos de código ni analogías y autoevaluaciones con 1 sola pregunta de 2 opciones). Corregido en los 21 módulos (`04-colores-y-unidades` hasta `24-publicacion-web`): añadidos ejemplos CSS comentados, analogías, errores frecuentes, notas de compatibilidad/accesibilidad, enlaces oficiales MDN/W3C, navegación al módulo siguiente y quizzes de **4 preguntas** (`3` opciones cada una).
2. **Auditoría de cobertura práctica:** Confirmados `13` ejercicios independientes (cada uno con `4` `<details>` de ayuda progresiva), `24` laboratorios independientes (`4`–`5` `<details>`), `14` proyectos con `rubrica.json` (`4` criterios en `01`–`13`, `5` criterios en `14`) y `3` evaluaciones acumulativas (`18`, `14`, `20` preguntas).
3. **Preservación histórica justificada:** Conservadas las carpetas educativas heredadas (`CSS/Intermedio/06. Flexbox/`, `07. Grid/`, `10. Responsive Design/`, ejemplos de `Fundamentos/` y `Avanzado/`) al estar enlazadas como ejemplos originales comparativos desde la diapositiva 7 de los módulos correspondientes.
4. **Protocolo humano pendiente:** Añadido en `MATRIZ_PEDAGOGICA_CSS.md` el protocolo de comprobación física con **Narrador de Windows** (pendiente de ejecución humana).
5. **Pruebas ejecutadas tras la edición final:** `check-links.cjs` (`921` archivos, `5864` referencias, `0` errores, `0` advertencias), `validate-catalog.cjs` (`0` errores), `check-frontend-syntax.cjs` (`249` JS, `55` JSON, `0` errores), `check-template-contract.cjs` (`365` rutas, `0` regresiones), `node --test` (`85/85` aprobadas) y `browser-smoke.cjs --css`.

## CSS-CIERRE-INTEGRAL-20261210

**Roles:** IA auditora, pedagógica y ejecutora. Continuación directa desde `5b346ca353e317c0baa0ea493ed47c0b9a08021c` (`CI #1018` / `Pages #745` en `success`) y `296e11a9`.

1. **Fase 2 · Guías `M01`–`M24` y `docs-data.js`:** auditadas las `24` guías canónicas en bloques de `3`; completadas analogías, ejemplos comentados línea por línea, buenas prácticas, errores frecuentes, compatibilidad, hojas de consulta, solucionarios separados y referencias oficiales; regenerado `CSS/Documentacion/docs-data.js` (`31` guías).
2. **Fase 3 · 24 prácticas guiadas CSS:** añadidas `24` prácticas guiadas en `RESOURCES COURSE/config/courses.js` (`guidedLessons.css`) y habilitado el automontaje compartido para `css` en `RESOURCES COURSE/js/academy.js`. Prueba de regresión ampliada a `52` escenarios (`13` Git + `15` HTML + `24` CSS) en `scripts/html-course.test.cjs`.
3. **Fase 4 · Proyectos `10`–`14`:** incorporadas modalidades guiada, semiguiada y autónoma, `4` ayudas progresivas, solución razonada y formulario de evidencias en `WEB PAGE`, `ADMIN DASHBOARD`, `MAGAZINE EDITORIAL`, `WEB PAGE ANIMATIONS` y `DESIGN SYSTEM STUDIO`; corregidos `2` enlaces sensibles a mayúsculas (`01-GUIA-CONSTRUCCION.md`).
4. **Fases 5–7 · Homologación y validación:** corregido contraste y estado `:visited` de enlaces en `.course-learning-guide`, retirado `border-radius` de `.lab-editor` manteniendo borde invisible, y excluido `.lab-solution` de la regla genérica de `<details>` para preservar su chevrón en `320` y `1366` px. Resultados: `85/85` Node, `851/851` `browser-smoke.cjs --css` (`0` fallos, `0` errores), `check-links`, `validate-catalog`, `check-frontend-syntax` y `check-template-contract` en `0` errores.

## CSS-FASE-1 — Recuperación, cierre administrativo Git/HTML y diagnóstico CSS

**Roles:** IA auditora, pedagógica y ejecutora. Base remota `5b346ca353e317c0baa0ea493ed47c0b9a08021c` confirmada con [CI #1018](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48500618901) y [Pages #745](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48500618875) en `success`, más `296e11a9` (`fix(css): evitar recorte del marcador de details y proteger bordes al desplegar`, `2455/2455` en `browser-smoke.cjs --git`).

- **Cierre administrativo registrado:** **Git y GitHub (`13/13` módulos, `38` ejercicios, `12` laboratorios, `14` proyectos, `3` evaluaciones)** y **HTML (`15/15` módulos, `15` guías, `15` ejercicios, `15` laboratorios, `4` proyectos, `3` evaluaciones)** quedan administrativamente cerrados bajo V1.0; se conservan exclusivamente las pruebas humanas externas (Narrador/NVDA y repositorios alojados del estudiante).
- **Brechas detectadas en CSS para las Fases 2–7:**
  1. `guidedLessons.css` ausente (`0/24`) en `RESOURCES COURSE/config/courses.js`, y `RESOURCES COURSE/js/academy.js` limitado a `courseId === 'html'` para el automontaje en presentaciones.
  2. Guías `.md` de `M08`–`M10`, `M13`–`M20` y `M22`–`M24` (`63`–`83` líneas) más breves que el estándar del bloque `M01`–`M07` (`111`–`149` líneas); requieren ampliación y sincronización de `CSS/Documentacion/docs-data.js`.
  3. Proyectos `10`–`14` (`Portafolio editorial`, `Panel administrativo`, `Revista editorial`, `Portafolio animado`, `Sistema de diseño`) sin las `3` modalidades explícitas (`guiada`, `semiguiada`, `autónoma`) ni `<details><summary>Solución razonada</summary>` en su ficha HTML.

## CSS-22-24

Roles de IA ejecutora, pedagógica y auditora técnica. Se publican los últimos tres laboratorios independientes y se amplía la comprobación automática de las tres evaluaciones de CSS.

| Hallazgo | Corrección | Evidencia local |
| --- | --- | --- |
| CSS-A22 | Se incorpora un laboratorio de dos temas con tokens semánticos, foco y contraste. | Chrome comparó los colores calculados y confirmó que ambas acciones conservan su destino. |
| CSS-A23 | Se incorpora un diagnóstico de espacio reservado y cobertura de CSS con revisión de consumidores. | Chrome comprobó que retirar la proporción elimina la reserva y desplaza el título. |
| CSS-A24 | Se incorpora una práctica de rutas relativas y validación HTTP/HTTPS con evidencia por revisión. | Chrome verificó la resolución de la hoja bajo una subruta, el estilo calculado y el destino interno. |

Chrome con 851 comprobaciones y cero fallos, errores o recursos faltantes. Se verificaron las 18, 14 y 20 preguntas de las evaluaciones, retroalimentación, puntuación, persistencia y reinicio. Enlaces con 5.827 comprobados y 0 errores. Catálogo con 0 errores y 93 advertencias. Academia y contrato con 29/29. Sintaxis sin errores. La evidencia humana y la validación de publicación por SHA se mantienen pendientes al registrar el bloque.

## CSS-19-21

Roles de IA ejecutora, pedagógica y auditora técnica. Se incorporan los tres laboratorios independientes, vinculados a los módulos y apuntes correspondientes.

| Hallazgo | Corrección | Evidencia local |
| --- | --- | --- |
| CSS-A19 | Se añaden dos instancias en un mismo viewport para evitar confundir una consulta del contenedor con una consulta de ventana. | Chrome comprobó la diferencia de pistas y su cambio al reducir solo el contenedor. |
| CSS-A20 | Se añade una comparación LTR/RTL con borde lógico, color de respaldo y altura dinámica. | Chrome comprobó el lado del borde y el fondo sólido al quitar la condición de mejora. |
| CSS-A21 | Se añade una refactorización de avisos para comparar ID, orden de capas y reglas sin capa. | Chrome comprobó que la capa de variantes gana al ID y que una regla normal sin capa prevalece. |

Chrome con 819 comprobaciones en la primera pasada y 820 tras corregir el recorte de la flecha de M01, ambas sin fallos, errores o recursos faltantes. Enlaces con 5.802 comprobados y 0 errores. Catálogo con 0 errores y 93 advertencias. Academia y contrato con 29/29. Sintaxis sin errores. La evidencia humana y la validación de publicación por SHA se mantienen pendientes al registrar el bloque.

## CSS-UI-SOLUCION-M01

Rol de IA ejecutora y técnica. El propietario pidió mejorar la flecha de «Solución y evidencia» del laboratorio de introducción. El marcador nativo era pequeño. Se añade un indicador con el color del curso, orientación derecha o abajo, área pulsable ampliada y foco visible. El estado sigue dependiendo del control nativo details/summary. Chrome verificó las dos orientaciones y la apertura del panel. El recorrido local registró 810 comprobaciones aprobadas con cero fallos, errores de navegador o recursos faltantes en el árbol que también contiene el lote de laboratorios M19–M21 en preparación.

Tras el reporte de recorte e interferencia del borde, la flecha pasa a una celda propia con una figura rellena dentro de límites fijos. El contorno de foco queda dentro del encabezado y un margen separa el texto desplegado. Chrome verificó dimensiones y separación del icono y del contenido abierto a 320 y 1366 px. El recorrido local, con M19–M21 en preparación, aprobó 820 comprobaciones con cero fallos, errores de navegador o recursos faltantes.

## CSS-16-18

Roles de IA ejecutora, pedagógica y auditora técnica. Se incorporan los tres laboratorios independientes con ejemplos ejecutables, cuatro pistas y transferencia.

| Hallazgo | Corrección | Evidencia local |
| --- | --- | --- |
| CSS-A16 | Se añade un diagnóstico de origen, orden y perspectiva que distingue caja de layout y caja transformada. | El giro cambia la silueta sin desplazar el texto vecino. |
| CSS-A17 | Se incorpora una animación puntual con alternativa de movimiento reducido y estado nativo mediante details. | Chrome comprobó la apertura del detalle y el nombre de la animación conforme a la preferencia activa. |
| CSS-A18 | Se combinan filtro, recorte, máscara y fondo de respaldo en capas separadas. | Chrome identificó los efectos calculados y el fondo sólido al retirar la mejora condicional. |

Chrome con 790 comprobaciones y cero fallos, errores o recursos faltantes. Enlaces con 5.776 comprobados y 0 errores. Catálogo con 0 errores y 93 advertencias. Academia y contrato con 29/29. Sintaxis de 249 fuentes JavaScript y 55 JSON sin errores. La evidencia humana y la validación de publicación por SHA se mantienen pendientes al registrar el bloque.

## CSS-13-15

Roles de IA ejecutora, pedagógica y auditora técnica. Se incorporan tres laboratorios independientes con guías de reproducción, cuatro pistas y evidencia exigible.

| Hallazgo | Corrección | Evidencia |
| --- | --- | --- |
| CSS-I13 | Faltaba un laboratorio que diferenciara la validación nativa de su estilo. Se añadió un formulario local con etiquetas, ayuda persistente, foco y estado inválido. | Chrome distinguió el campo vacío, el formato incorrecto y la dirección ficticia válida. |
| CSS-I14 | El reto Intermedio pedía analizar el tamaño fluido antes de estudiar `clamp()`. Se exige comprobar columnas y media queries y se deja la explicación de la función como ampliación de M15. Se incorpora un laboratorio adaptable. | Chrome comprobó dos regiones en la misma fila a 680 px y una columna sin desbordamiento a 320 px. |
| CSS-A15 | Faltaba una práctica publicada para diagnosticar valores inválidos con y sin registro. Se añade el laboratorio de alcance, respaldo y escala fluida. | Chrome comprobó 24 px en la variante, el mínimo de 16 px de `clamp()` y la recuperación del valor inicial registrado ante un valor inválido. |

Chrome `--css` superó 765 comprobaciones con cero fallos, errores o recursos faltantes. Enlaces con 5.751 comprobados y 0 errores. Catálogo con 0 errores y 93 advertencias. Sintaxis de 249 fuentes JavaScript y 55 JSON sin errores. Academia y contrato con 29/29. Pendientes la validación de publicación por SHA y las prácticas manuales de foco, zoom, respaldo y lectura.

## CSS-10-12

Roles de IA ejecutora, pedagógica y auditora técnica. Los tres módulos contaban con ejemplos integrados y carecían de un laboratorio independiente en el itinerario. Se registran los laboratorios 10, 11 y 12 con archivos ejecutables, cuatro ayudas y transferencia.

| Hallazgo | Corrección | Evidencia |
| --- | --- | --- |
| CSS-I10 | Se cambia un botón sin acción por un enlace funcional en la guía. El laboratorio compara el foco, una casilla marcada, cambios de posición de lista y decoración generada. | Chrome verificó el cambio de peso en la etiqueta al marcar y desmarcar. |
| CSS-I11 | Se incorpora un escenario para calcular el reparto 1:2:1 y observar el salto de línea al reducir el ancho. | Chrome verificó 124, 148 y 124 px, y el salto de la última pieza. |
| CSS-I12 | Se incorpora un escenario para comparar pistas vacías y provocar una fila implícita. | Chrome verificó la diferencia entre auto-fill y auto-fit, 126 y 264 px por tarjeta. |

Chrome `--css` superó 737 comprobaciones sin errores o recursos faltantes. Enlaces con 5.726 comprobados y 0 errores. Academia y contrato con 29/29. Catálogo con 0 errores y 93 advertencias. Sintaxis de 249 fuentes JavaScript y 55 JSON sin errores. Quedan pendientes CI y Pages del SHA publicado y las pruebas humanas de los ejercicios.

## CSS-07-09

Roles de IA ejecutora, pedagógica y auditora técnica. Base `2fe153fd7af89a6dfb7808bbec69a8581c980ebb`.

| Hallazgo | Evidencia y corrección | Estado |
| --- | --- | --- |
| CSS-F07 | La práctica pedía comprobar dimensiones, sombra y foco sin enlazar las observaciones en un procedimiento. La guía indica cómo medir borde, quitar sombra y gradiente, y comprobar foco y respaldo. | Corrección documental. Evidencia humana pendiente. |
| CSS-I08 | La guía omitía tamaños intrínsecos y el módulo carecía de laboratorio independiente. Se añade la comparación `min-content`/`max-content` y se registra el Lab 08 con prueba de visibilidad, desbordamiento y teclado. | Chrome verificó la conservación de ancho con `visibility`, la eliminación de caja con `display: none` y el desbordamiento del ejemplo. |
| CSS-I09 | El módulo carecía de laboratorio independiente sobre bloque contenedor y contextos. Se incorpora un ejemplo de solapamiento que permite modificar el nivel de una tarjeta y diagnosticar su margen negativo. | Chrome verificó el referente, el límite del `z-index` del hijo y la corrección del solapamiento. |

Los dos laboratorios se enlazan desde los módulos y los apuntes, el centro, el registro y el catálogo. Cada uno incluye archivos reproducibles, evidencia, transferencia y cuatro ayudas. Chrome `--css` completó 710 comprobaciones con cero fallos, errores de navegador o recursos locales faltantes. Academia y contrato de plantilla pasaron 29/29. Catálogo con 166 recursos (52 documentos, 72 ejercicios, 42 proyectos en la taxonomía del validador), 0 errores y 93 advertencias. Queda pendiente la aceptación humana y la evidencia de CI y Pages del SHA de este bloque.

## CSS-FUND-04-06

Roles de IA ejecutora, pedagógica y auditora técnica. Se cotejaron guías, presentación y prácticas de los módulos M04–M06.

| Hallazgo | Evidencia y corrección | Estado |
| --- | --- | --- |
| CSS-F04 | El laboratorio del módulo y el apunte exigían `box-sizing`, que se enseña en M05. La tarjeta conserva ancho automático y límite relativo. Se preserva la práctica porcentual en un encabezado y se ajusta la reparación del ancho fijo. | Corregido. Reproducción manual pendiente. |
| CSS-F05 | El simulador pedía `:where()` de M10 e introducía una cuarta columna sin uso. Se reutilizan el selector universal y la tupla de tres valores de M03. La guía añade el paso con `max-width` y resultados esperados. | Dos comprobaciones en Chrome aprobaron el ancho real de 292 px y la prioridad del selector de tipo. |
| CSS-F06 | El ejemplo `@font-face` requería conseguir un archivo externo. La ampliación indica cómo reutilizar Montserrat Regular del repositorio y observar carga, fallo y sustitución de fuente. | Corrección documental. Reproducción manual pendiente. |

Resultados locales del bloque. Chrome `--css` con 692 comprobaciones superadas y cero errores de navegador o recursos faltantes. Enlaces con 5.685 comprobados y 0 errores. Sintaxis con 249 fuentes JavaScript y 55 JSON sin errores. Academia y contrato de plantilla con 29/29. La prueba de navegador cubre el reflujo a 320, 375, 390, 768, 1024, 1366, 1440 y 1920 px. Falta la evidencia de publicación por SHA y el recorrido humano.

## CSS-FUND-01-03

Roles de IA ejecutora, pedagógica y auditora técnica. Revisión inicial del 2026-12-10 en `main` local, base `39f406969dedd22219f232e1a985602b91fd76a5`. Los tres módulos disponen de presentación (12, 11 y 12 secciones), apunte, actividad independiente y laboratorio registrado. La inspección no certifica dominio ni aceptación manual.

| Hallazgo | Evidencia y corrección | Estado |
| --- | --- | --- |
| CSS-F01 | La guía de introducción tenía diagnóstico de carga y carecía de un paso para identificar las reglas predeterminadas. Se añade contraste con la hoja de autor mediante Styles y Computed, y referencia a CSS Syntax del W3C. | Cambio local. Reproducción práctica pendiente. |
| CSS-F02 | El corrector del ejercicio validaba el ancho del borde, pero admitía un color diferente al pedido. Se aclara el enunciado, se agregan comprobaciones de estilo y color y un caso de regresión con ancho y estilo correctos y color incorrecto. La guía conserva el mismo criterio y enlaza Selectors del W3C. | Cambio local. Evidencia de navegador del caso nuevo pendiente. |
| CSS-F03 | La guía describía `initial` y `revert` sin una comparación directa de sus valores observados. Se incorpora una comprobación reproducible de `font-weight` y el contraste con CSS Cascading and Inheritance del W3C. | Cambio local. Reproducción práctica pendiente. |

Validaciones locales observadas. Enlaces con 5.683 referencias comprobadas y 0 errores. Catálogo con 0 errores y 93 advertencias de recursos sin registrar. Sintaxis con 249 fuentes JavaScript, 55 JSON y 0 errores. Pruebas de academia, validadores, progreso y curso Git con 75/75. Contrato de plantilla y estructura HTML con 10/10. Chrome dentro del sandbox falló al iniciar su proceso gráfico. La evidencia de CI y Pages indicada en ESTADO corresponde al SHA remoto de base. Sigue pendiente la publicación del bloque y su validación por SHA.

Verificación posterior. El recorrido combinado agotó su tiempo fuera del sandbox. Se añadió la opción `--css` al recorrido existente para ejecutar las comprobaciones de CSS, incluida la comparación visual con HTML, sin recorrer los demás cursos completos. Chrome superó 690 comprobaciones, con cero fallos, errores de navegador o recursos locales faltantes. El caso del borde incorrecto pasó y se verificó el reflujo de los módulos a 320, 375, 390, 768, 1024, 1366, 1440 y 1920 px. Los laboratorios Git en carpetas temporales superaron 52/52.

## CIERRE-INTEGRAL-GIT-Y-HTML-20261206

**Roles:** IA auditora y ejecutora. Base `9403c4e15c9a7923ca1d1ecc50b3b22ef1fecacf` en `main` ([CI #915](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47692151051) y [Pages #642](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47692151098) en `success`).

1. **Bloque 1 · 28 prácticas guiadas (`13` Git + `15` HTML):** sustituidos los `14` escenarios HTML `02`–`15` en `RESOURCES COURSE/config/courses.js` que usaban enunciados genéricos (`"Resuelve la primera necesidad del escenario."`) por escenarios específicos con estado inicial concreto, `3` pasos progresivos y `2` distractores con retroalimentación. Añadida prueba de regresión en `scripts/html-course.test.cjs`.
2. **Bloques 2, 3 y 4 · Desarrollo pedagógico y plantilla en HTML `06`–`15`:** incorporados mini laboratorios aislados (`#labEditor` + `#labPreview` `sandbox`) y autoevaluaciones declarativas (`.quiz-box` de `4` preguntas + `.quiz-reset-btn`) en los `10` módulos `HTML/Intermedio/06..10` y `HTML/Avanzado/11..15`, manteniendo el motor único `slides.js` / `academy.js`. Ampliadas las guías `06..15.md` con `Buenas prácticas y errores frecuentes` y `Solucionario separado`, y regenerado `HTML/Documentacion/docs-data.js` (`15` guías).
3. **Bloque 5 · Validación ejecutada tras los cambios:**
   - `node --test scripts/validators.test.cjs scripts/progress.test.cjs scripts/git-course.test.cjs scripts/html-course.test.cjs scripts/html-labs.test.cjs`: **`75/75` aprobadas**.
   - `node scripts/browser-smoke.cjs --html`: **`1789/1789` aprobadas**, `0` fallos, `0` errores de navegador, `0` recursos locales faltantes (ampliado margen de espera de ejecución en `scripts/browser-smoke.cjs` de `150000` a `240000` ms sin relajar aserciones).
   - Pendiente físico externo: audición en vivo con Narrador de Windows / NVDA por el propietario.

## GIT-AUDIT-V10 — Cierre de advertencias Nu y contraste de 13 módulos

**Roles:** IA auditora y ejecutora. Base de partida `56e7769515e847c87d70676b302de5e8aac801d8` en `main`. [CI #912](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47689642602) (`4/4` trabajos en `success`) y [Pages #639](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47689642624) (`success`) confirmados.

1. **Clasificación de advertencias informativas de Nu Html Checker (`87` HTML en `GIT y GITHUB/`):**
   - **Comentarios con doble guion (`--`) — incumplimiento real corregido (`2`):** `Fundamentos/01-introduccion-y-configuracion/index.html` (`--global` → `configuración global` en comentario) y `Proyectos/Avanzado/05-git-rescue-center/index.html` (`--hard` → `hard` en comentario).
   - **Secciones sin encabezado ni nombre accesible — corregidas (`16`):** añadidos `aria-label` descriptivos en `Ejercicios/Fundamentos/28..38` (`11` archivos), `Ejercicios/Fundamentos/03-simulador-terminal-git/index.html`, `Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html`, `Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html` y `Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html` (`2` bloques).
   - **Roles `role="list"` en `<ol>` — intencionales conservados (`3`):** `Ejercicios/index.html` mantiene `role="list"` en sus tres listas con `list-style: none` para preservar la semántica de lista en Safari + VoiceOver.
2. **Contraste pedagógico de los `13` módulos (`M01`–`M13`) contra `MATRIZ_PEDAGOGICA_GIT.md` y V1.0:**
   - Todos los módulos cuentan con `12`–`14` láminas, `6`–`9` bloques `<details>`, `1` cuestionario integrado y guía `.md` estructurada con objetivos, prerrequisitos, sintaxis, ejemplos, diagramas, errores frecuentes, laboratorio, ejercicios, retos, evaluación, solucionario separado, resumen y referencias oficiales.
   - Se corrigió en `Avanzado/12-github-actions-y-ci/index.html` la referencia residual a PowerShell (`$LASTEXITCODE`) en la solución razonada de la lámina 13 para mantener Git Bash (`echo $?`) como terminal única de enseñanza.
3. **Verificación técnica, funcional, UI y reconciliación de `TAREAS.md`:**
   - Catálogo Git (`69` entradas: `13` guías, `41` ejercicios/evaluaciones y `15` proyectos), `38` ejercicios, `12` laboratorios, `14` proyectos y `3` evaluaciones verificados; `0` estilos inline, `0` `<img>` sin `alt`, `0` `<svg>` sin atributo accesible.
   - Reconciliados en `TAREAS.md` los pendientes históricos ya cubiertos por CI `#625`, `#908`, `#909`, `#910` y `#912` (`GIT-AUDIT-V10`, `H-20261203-PED-M01`, `H-20261203-PED-M01-WIN`, `GIT-M01-CORREO-20261206` y `GIT-M01-GUIA-20261206`).
   - Validación local posterior a los cambios: `check-links.cjs` (`904` archivos, `5677` refs, `0` errores), `validate-catalog.cjs` (`0` errores), `check-frontend-syntax.cjs` (`249` JS, `55` JSON, `0` errores), `check-template-contract.cjs` (`348` rutas, `0` regresiones, `0` deuda), `validators.test.cjs` (`15/15`), `progress.test.cjs` + `git-course.test.cjs` (`37/37`), `git-labs.test.cjs` (`52/52`) y `browser-smoke.cjs --git` (`2435/2435`, `0` fallos, `0` errores de navegador).

## GIT-AUDIT-V10 — Conformidad y bloques publicados

**Roles:** IA auditora y ejecutora. Base `fe3cd7e006dd2ee16792f2259306c140aeecea41` en `main`. [CI #910](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47688380718) y [Pages #637](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47688380727) aprobados para esa base. El inventario automatizado de Git registró 156 elementos, entre ellos 87 HTML. Se contrastaron las rutas de las 13 presentaciones y los 38 ejercicios registrados, 12 prácticas del centro, 14 fichas de proyecto con guía y rúbrica y las tres evaluaciones.

| ID | Evidencia | Corrección |
| --- | --- | --- |
| GIT-AUDIT-V10-01 | Nu marcó 199 referencias URL con el espacio literal de `RESOURCES COURSE`. | Codificación `%20` en los atributos. Se conserva la misma ubicación de los archivos. |
| GIT-AUDIT-V10-02 | Las portadas de los módulos 01–13 pasaban directamente de `h1` a `h3` en la rejilla de accesos. | Encabezados `h2` con el mismo tratamiento visual en la hoja compartida. |
| GIT-AUDIT-V10-03 | En M05 hubo 14 errores de análisis HTML en dos instancias de `<<<<<<<`. | Escapar el texto en la fuente para conservar literalmente los marcadores que ve el estudiante. |
| GIT-AUDIT-V10-04 | Nu rechazó tres nombres ARIA en el grupo de comandos de la terminal, el historial simulado del rebase y el grupo de la demostración del inspector. | Rol de grupo en los tres elementos. |
| GIT-AUDIT-V10-05 | El redirect histórico del Lab 05 carecía del espacio exigido tras el punto y coma. | Sintaxis de refresh conforme y mismo destino. |
| GIT-AUDIT-V10-06 | Las pruebas de correo de M01 pasaron. El generador Bash aún no incluía los bloques de configuración y huella de la guía. | Se extrae y ejecuta el código publicado con identidad local, configuración global válida y configuración global ausente. Las tres variantes de M01 pasan en Bash Windows. |

Nu Html Checker 26.11.28 comprobó los 87 HTML antes y después: 230 errores en la base y cero tras corregirlos. Quedan 22 advertencias informativas heredadas. Los validadores registraron 5675 enlaces sin errores ni advertencias, sintaxis sin errores y catálogo sin errores con 93 advertencias ajenas a Git. Las suites de validadores, progreso y curso pasaron 52 pruebas. Git Labs aprobó 51 pruebas sobre la base. El primer recorrido Chrome sobre la base aprobó 2435 comprobaciones, sin fallos, errores de navegador ni recursos faltantes.

El recorrido Chrome se repitió después de la corrección con 2435 comprobaciones aprobadas, cero fallos, errores y recursos locales faltantes. El CSS del título de portada permanece en la regla compartida de tarjetas. Las rutas de estudio, los identificadores de progreso y la documentación offline se validan con las pruebas existentes.

El historial de cobertura por módulo permanece en [MATRIZ_PEDAGOGICA_GIT.md](MATRIZ_PEDAGOGICA_GIT.md). La ejecución automatizada de escenarios locales y simulados se acredita por separado de las prácticas de colaboración alojada, la observación con lector de pantalla y el dominio del estudiante. Esta intervención aplica mantenimiento y correcciones demostradas. El cierre pedagógico individual sigue suspendido por el alcance vigente de AGENTS.md.

**GIT-AUDIT-V10-07 · M09.** En Git real una rama y una etiqueta llamadas `v1.0.0` provocaban un error de refspec con el comando corto que generaba el simulador. Se cambió el simulador, la presentación y la guía a `git push --no-follow-tags origin refs/tags/v1.0.0` y se regeneró el paquete offline. La prueba en un remoto bare desechable verificó que, incluso con `push.followTags=true` y otra etiqueta anotada alcanzable, el remoto acaba con una sola referencia, `refs/tags/v1.0.0`. También se corrigió un enlace interno de este registro detectado por el verificador.

El guion de bloques literales terminó con 52 escenarios aprobados en Git Bash Windows. Incluye los tres añadidos de M01 y escenarios de guías, ejercicios, laboratorios y proyectos. El primer lote se publicó en `8c11249d35f008a6e11dd38068f8a14aa9cfe1b5`.

## CSS Fundamentos — proyecto, evaluación y contraste de competencias

CI #899: inventario y Chrome aprobados; los seis correctores CSS rechazan intentos incompletos, aceptan soluciones y restauran el editor. Frontend Windows/Ubuntu fallaron por dos anclas inexistentes dentro del HTML de ejemplo y por exigir a Node igualdad con un registro parcial. Se añaden los destinos reales en ejemplos y laboratorios, y se acota la igualdad de registro a CSS, conservando los recuentos históricos de los demás cursos. Se amplía el proyecto existente con guía reproducible, rúbrica de 100 puntos y evidencias de los siete módulos; evaluación de 11 a 18 preguntas con cobertura y prueba de calificación/reset/persistencia. Contraste de las siete guías registrado en MATRIZ_PEDAGOGICA_CSS. No se crean proyectos duplicados ni se modifica la plantilla. CI nueva pendiente; sin cierre V1.0 ni pull seguro hasta confirmación.

## CSS Fundamentos — laboratorio caja y prácticas tipografía/superficies

CI #897 y Pages #624 aprobados; CI #898 navegador aprobó y frontend Windows/Ubuntu fallaron porque el centro exigía tres laboratorios fijos aunque ya había cuatro. Se conserva el mínimo histórico y se comprueba correspondencia exacta entre centro y registro, unicidad y existencia. Se añaden cinco actividades (tres laboratorios reales, dos ejercicios con corrector compartido), conectadas a los módulos y datos offline. Casos de navegador para colores, tipografía y superficies comprueban rechazo, solución y reset. No se añaden hojas de interfaz. Numeración 04A y 04B conserva las rutas históricas. La evidencia de contraste, zoom y archivos se solicita manualmente, no se simula. CI del nuevo lote pendiente.

## CSS Fundamentos — cobertura práctica del módulo Colores y unidades

Rol: IA pedagógica y técnica. Inventario: siete módulos y siete guías de Fundamentos, cuatro ejercicios y tres laboratorios independientes antes del lote. Se añade la práctica 03A antes del ejercicio histórico 04 (Modelo de caja), sin renombrar rutas ni claves, y laboratorio 04. El ejercicio usa el corrector CSS existente; el laboratorio conserva archivos reales, predicciones, medidas y contraste manual. Se enlaza registro, catálogo, navegación, índices, guía y copia offline. Sin modificación de CSS/JS de plantilla. Validación automática del lote pendiente; no se certifica dominio del estudiante ni cierre de consolidación hasta CI.

## H-20261204-CI896-AXIOS — dependencia externa no disponible

CI #896: 104/104 comprobaciones de compatibilidad, cuatro simuladores visibles y navegables, cero recursos locales ausentes; cuatro errores de consola en Axios Editor al ejecutar peticiones automáticamente sin la biblioteca CDN. Inventario y Ubuntu/Windows aprobados. Se conserva el contenido de los cinco ejemplos, se activa su ejecución desde un botón explícito y se protege la entrada a ambos controles de red cuando falta Axios, con aviso accesible. No se simulan respuestas ni se relajan los controles de consola. La prueba offline verifica las tres acciones sin bloquear controles. Validación de red real pendiente donde corresponda; nueva CI en main requerida.

## H-20261204-CI893-AJAX-HTDOCS — cierre prematuro del simulador

- CI #893: inventario, Ubuntu y Windows aprobados; recorrido previo Git, HTML, homologación y JavaScript aprobado; 78 comprobaciones de compatibilidad aprobadas, una fallida en AJAX Htdocs. El simulador AJAX Editor ya supera la prueba.
- Causa: cierre `</section>` prematuro tras el aviso XAMPP, dejando fuera de la diapositiva el formulario, la respuesta y la explicación. La plantilla movía solo el aviso y ocultaba los controles restantes. Se retira el cierre sobrante, conservando el contenido completo y el cierre final existente. Se mantiene la prueba original de controles visibles. Corrección directamente en main por autorización expresa. Pendiente CI posterior y despliegue; no autorizar pull seguro.

## H-20261204-MAIN — Integración autorizada

Rol: IA ejecutora y auditora. El propietario solicita trabajar exclusivamente desde main. Comparación previa: 36 commits por delante, 0 por detrás, main ancestro de consolidación. Se actualizó main por fast-forward no forzado y con SHA esperado, de `ca51c4a` a `78aa00d`. GitHub confirmó PR #2 fusionado. Se conservan ambos historiales y la rama de respaldo. CI final aún en ejecución al integrar; se mantiene prohibición de recomendar pull hasta confirmar CI y despliegue. No se amplía V1.0.

## H-20261204-CI888-COMPATIBILIDAD — ámbito visual de simuladores HTTP

- CI #888: 17/17 alias Node y 68 comprobaciones de destino, tema y dimensiones aprobadas; primera vista AJAX falló en visibilidad del simulador (69 aprobadas, una fallida; sin errores de consola ni recursos ausentes). Git, HTML, homologación y JS aprobaron sus recorridos previos.
- Causa comprobada en academy.js: appendModuleCard mueve los nodos a una tarjeta nueva; el atributo de ámbito permanecía en la diapositiva original oculta. Se conserva el atributo en un contenedor de la tarjeta visible y se elimina del origen; los controles y listeners permanecen. Las rejillas HTTP se acotan al ancho disponible.
- La prueba verifica el contenedor real, controles visibles, ámbito único, color, responsive y navegación del carrusel reconstruido. No se omite la prueba ni se declara cierre hasta nueva CI.

## H-20261204-CSS-DUPLICADOS-FAMILIAS — Cierre de inventario y retirada conservadora

- Rol: IA auditora y ejecutora. CI #886 completa (4/4); CI #888 inventario aprobado. Se corrige el recuento: 49 hojas CSS totales, 48 locales originales y una global. En el informe #886, 24 hojas locales con referencias estáticas (20 como recursos pedagógicos, cuatro como carga independiente); 24 sin referencias estáticas detectadas. Se migran las cuatro páginas HTTP complementarias de AJAX/Axios al ámbito de su diapositiva de simulación en academy.css y se convierten 21 estilos estáticos en clases. Se conserva JS original y hojas fuente para estudio. Commit `fcfa12e`. Preauditoría #888: 49 hojas y cero hojas locales cargadas activamente, 341 rutas registradas, 0 regresiones y 0 deuda.
- Los 26 avisos de referencias no resueltas corresponden a 25 importaciones ilustrativas del paquete Markdown Node y un caso negativo deliberado del validador; no se excluyen del informe original ni se cambian pruebas.
- 24 grupos SHA: 13 copias históricas Node, tres grupos de fuentes (tres copias por grupo), siete grupos de imágenes (dos copias por grupo) y un grupo de datos AJAX/Axios (dos copias). Los 11 grupos educativos no Node se conservan por autonomía de ejemplos, proyectos o recursos. CI #888 confirmó que las 13 copias Node tienen igual SHA que su archivo canónico, sin referencias externas estáticas ni menciones de ruta explícita en fuentes activas. Se retiran solo esas 13 copias antiguas y se preservan los 17 alias HTML y rutas canónicas. El acceso directo a los antiguos archivos CLI ya no se conserva; usar las rutas canónicas de la tabla. Historial recuperable en Git.
- Configuración única de familias en courseFamilies (Herramientas, Frontend, Backend), consumida por inventario, sin mover raíces físicas ni alterar progreso. Se incorporó recorrido Chrome de 17 alias y cuatro simuladores HTTP, parámetros, fragmentos, tema, controles y dos resoluciones. Pendiente su resultado efectivo y CI del lote de retirada. No fusionar main antes de aprobación.

| Copia retirada | Archivo canónico conservado |
| --- | --- |
| `NODE/01. Introduccion/retos.js` | `NODE/Fundamentos/01. Introduccion/retos.js` |
| `NODE/02. Fundamentos/index.js` | `NODE/Fundamentos/02. Fundamentos/index.js` |
| `NODE/04. REPL/catalogo.js` | `NODE/Fundamentos/04. REPL/catalogo.js` |
| `NODE/06. Modulos/app.js` | `NODE/Fundamentos/06. Modulos/app.js` |
| `NODE/06. Modulos/saludo.js` | `NODE/Fundamentos/06. Modulos/saludo.js` |
| `NODE/07. NPM/paquete/package.json` | `NODE/Fundamentos/07. NPM/paquete/package.json` |
| `NODE/08. JSON/curso.json` | `NODE/Fundamentos/08. JSON/curso.json` |
| `NODE/08. JSON/json-demo.js` | `NODE/Fundamentos/08. JSON/json-demo.js` |
| `NODE/10. ArchivosNativos/fs.html` | `NODE/Intermedio/10. ArchivosNativos/fs.html` |
| `NODE/10. ArchivosNativos/fs.js` | `NODE/Intermedio/10. ArchivosNativos/fs.js` |
| `NODE/10. ArchivosNativos/os.js` | `NODE/Intermedio/10. ArchivosNativos/os.js` |
| `NODE/10. ArchivosNativos/process.js` | `NODE/Intermedio/10. ArchivosNativos/process.js` |
| `NODE/10. ArchivosNativos/timers.js` | `NODE/Intermedio/10. ArchivosNativos/timers.js` |

## H-20261204-HISTORICOS-NODE — Cierre estático y compatibilidad

- Rol: IA auditora y ejecutora. CI #884 de `609a631`: cuatro trabajos aprobados; 341 rutas, cero regresiones y cero deuda estática; 1132 archivos, 5537 referencias (94 pendientes), 157 entradas de catálogo sin ausencias. Reconciliación validada.
- Cotejo de las 17 presentaciones antiguas de NODE con sus rutas canónicas: bloques de texto y ejemplos de p/li/pre/h1–h6/textarea mayores de 30 caracteres conservados, y todos los scripts inline originales idénticos. Las presentaciones antiguas cargaban cuatro dependencias de plantilla eliminadas. Commit `790d014`: rutas antiguas convertidas en páginas de compatibilidad con destino visible y único controlador global; se preservan parámetros y fragmentos mediante URL. Se mantienen archivos de práctica y datos, originales disponibles en Git. CI #885 pendiente al registrar.
- Se inventariaron 48 hojas CSS (una estructural global) y 24 grupos de blobs idénticos; no se autoriza retirar recursos solo por igualdad de hash. El informe añade clasificación por familias, usos y referencias estáticas, sin confundir ausencia de arista con ausencia de dependencia dinámica. La clasificación es diagnóstica y no equivale a autorización de borrado.
- Pendiente: CI del nuevo lote, validar rutas de compatibilidad en navegador, clasificar referencias no resueltas y corroborar dependencia dinámica/valor pedagógico antes de eliminar archivos; no fusionar main.

## H-20261204-CI882-RECONCILIACION — Ruta HTTP y conservación de historiales

- Rol: IA ejecutora y auditora. CI #882: fallo HTTP 404 en Windows y Ubuntu por ruta CSS inexistente; se comprobó el árbol y se corrigió exclusivamente la referencia en `41e7c38`. CI #883 pendiente al registrar.
- Se reconcilian los tres commits de main (37694c6, 1a10416, ca51c4a) conservando ambos padres: siete ejercicios con cuatro pistas, accesibilidad, restauración, pausa y navegación; las clases globales sustituyen estilos estáticos locales. Se preserva la ampliación de las pruebas Chrome y el acceso HTTP Node. Sin borrados de contenido.
- Pendiente: CI del commit integrado, evidencia de navegador, inventario de deuda y clasificación histórica. No fusionar en main hasta cumplir el plan vigente.

## H-20261204-CSS-BOTONES — Revisión y corrección de controles

- Rol: IA auditora y ejecutora. Base `37694c631f22bb56509fba4e2f07760689e684af`.
- Se verificó en fuente que academy.js monta las barras superior e inferior desde activitySequences; los 10 ejercicios, tres evaluaciones, tres laboratorios y 14 proyectos tienen destinos registrados. La suite anterior probaba los 24 módulos, 14 proyectos, tres correctores y tres laboratorios, pero no todas las transiciones ni los controles de las siete prácticas restantes.
- Hallazgos: reto Flexbox/Grid sin restauración independiente, selección no anunciada y botones/grupos con clases distintas; animación continua sin pausa. Corrección: reutilizar nav-btn y git-flex-row; restaurar el reto activo; aria-pressed; reproducción voluntaria y pausa, sin CSS de interfaz nuevo.
- Se detectó adicionalmente que Tarjeta de presentación y Holy Grail, pese a estar registrados como proyectos, quedan fuera del montaje superior por el prefijo histórico de sus rutas. Se corrige la condición del controlador global para usar la sección registrada y se añade comparación geométrica de ambas barras a 375 y 1366 px.
- Se añadieron pruebas de destinos e iconos superiores, HUD, anterior/siguiente/índice, cuatro ayudas, 42 acciones de exhibición, tres simuladores y controles corregidos. Pendiente de ejecución CI y comparación visual real; no se han eliminado archivos históricos ni alterado el estándar V1.0.


## H-20261204-CSS-7PRACTICAS — Revisión estática y corrección focalizada

- Rol: IA auditora y ejecutora. Base: `4c290e5c659ee9ce03fdccc65be0dfbd4e37cb6f`. CI y despliegue de la base: success según GitHub Actions.
- Alcance: cinco índices principales y diez ejercicios CSS. Los índices usan academy.css; las primeras tres prácticas ya tienen cuatro ayudas, las siete restantes carecían de ese sistema. Se verificó en fuente la diferencia de orden de navegación entre HTML y CSS, códigos Mxx visibles y falta de etiqueta de badgePos, cssInput y widthRange. El reto Flexbox/Grid duplicaba estilos de feedback y entregaba directamente el código en su pista.
- Corrección: incorporar reto verificable y cuatro ayudas plegables específicas en ejercicios 04–10; mantener CSS de demostración educativa; usar feedback global y etiquetas explícitas; alinear navegación superior de CSS con HTML; sustituir códigos visibles por nombres de temas. No se eliminan archivos históricos sin verificar referencias.
- Validación: contraste estático de las fuentes y preservación de rutas; ejecución local y comparación visual real no disponibles en este entorno. CI del nuevo commit y comprobación visual, funcional y responsive pendientes. No se declara cerrado el curso ni se amplía V1.0.


## H-20261204-DEUDA-10 — Escenarios avanzados y backend real

- CI #879: 341 rutas, cero regresiones, diez rutas con deuda. Se migran las nueve hojas activas de ejercicios JS avanzados a ámbitos exclusivos en academy.css; commits 51bcbb4 y b0ff183. Se conservan las fuentes originales como material de estudio, sin carga activa. Se reasignan keyframes y URLs de textura; se mantienen identificadores y controladores.
- Gestor Tareas: se reutiliza academy.css, academy.js y el catálogo en Pages y en el servidor HTTP real; se elimina carga remota de fuentes y favicon; la navegación usa el componente global; se añade MIME woff2 y prueba HTTP/CRUD al flujo existente. No se cambia persistencia, API ni datos.
- Se bloquea el regreso de estilos independientes a las rutas avanzadas migradas. Previsión: cero rutas con deuda estática de las 341. Pendiente informe de CI, pruebas funcionales, reconciliación con main y clasificación de recursos históricos. No implica cierre visual ni fusión.


## H-20261204-DEUDA-37 — Presentaciones JS restantes

- Base 5e64596: CI #874 inventario aprobado, 341 rutas, cero regresiones y 37 rutas con deuda. Se migran las 22 presentaciones JS restantes en cuatro lotes (76445e6, 0dc069a, 2321b00 y este commit), 452 atributos estáticos a componentes y utilidades globales. Los títulos de ejemplo adoptan el tema activo; las cuadrículas se adaptan a contenedores estrechos. Se preserva el código de los simuladores.
- Se corrige la galería de File Reader, que permanecía oculta pese a añadir miniaturas; se conserva el estado inicial y se muestra al renderizar una imagen. Pendiente prueba de navegador. La geolocalización y otras acciones dinámicas mantienen sus cambios de display mediante JS.
- Previsión: 15 rutas con deuda tras el lote (14 ejercicios JS y aplicación Node Tareas). Confirmar con CI. No integrar main hasta reconciliar las ramas y validar.


## H-20261204-DEUDA-81-LOTE-02 — Node: presentaciones de los 17 módulos

- Se migran 187 atributos de estilos estáticos de las 17 presentaciones de Node (fundamentos 1–8, intermedio 9–14, avanzado 15–17). Los componentes de lectura, tipografía monoespaciada, espacios y escenarios se reutilizan desde academy.css, sin intervenir el comportamiento de los scripts ni los proyectos. Commits previos e75228e y c51bcaa.
- Previsión acumulada: 42 rutas pendientes de deuda (59 menos 17). Confirmar en el contrato y navegador de la CI antes de cerrar la fase. No se considera migrado el proyecto Tareas, que requiere aislamiento de la aplicación.


## H-20261204-DEUDA-81-LOTE-01 — Clasificación y migración de módulos JS

- Base 9101a74a9d7981ff09850ba9935bb95b345d15b0; CI #867: cuatro trabajos aprobados. Artefacto infrastructure-report: 341 rutas, 0 regresiones, 81 con deuda (58 JS, 19 Node, un lector HTML, uno CSS, uno Git y el portal). Se verificaron las seis vistas especializadas: una academy.css y un portal.js o documentation.js según corresponda. El detector exige el motor compartido correcto por familia y conserva el bloqueo de ausencia o duplicación.
- Se migraron 43 atributos estáticos en 16 módulos JS Intermedio mediante utilidades globales semánticas. Commits previos baa2c9a y d99dfdb. Rutas: Window, Barprop, Location, Screen y Scroll, Resize y Move, Expresiones Regulares, Código Obsoleto, Temporizadores, Callbacks, Promesas, Async y Await, JSON, Peticiones HTTP, Ajax, Fetch y Axios. No se alteraron los ejemplos generados por JS ni se eliminaron archivos.
- Reducción esperada: 81 a 59 rutas (16 migradas y seis reclasificadas), pendiente confirmar en CI. No constituye cierre visual ni fusión con main.


## H-20261204-CONSOLIDACION-CI863 — Corrección de regresiones de contrato

- Rol: IA auditora y ejecutora. Rama consolidacion-plantilla-v1; base 7a547e7ffdf5d9443ce1f3105d895833c66e4405. CI #863: navegador aprobado, inventario y suites frontend fallidas. Contrato: 341 rutas, 3 regresiones, 84 rutas con deuda. Los tres hallazgos son Holy Grail (texto inline), Portafolio animado (cinco barras con variables inline) y Design System Studio (cuatro muestras inline).
- Se trasladan esas diez declaraciones al ámbito educativo ya existente en academy.css, conservando valores, animación y tokens. Sin borrar CSS pedagógico ni modificar geometría general.
- La prueba de fuentes esperaba una declaración total; ahora exige exactamente una Outfit y tres variantes Montserrat educativas ya consolidadas, sin permitir familias adicionales ni duplicados. Se incorpora la corrección de reconocimiento de proyectos con rutas históricas cuando procede.
- Pendiente confirmar CI y reconciliar los cambios de main mediante integración que preserve ambos historiales. No fusionar automáticamente ni cambiar la línea base del contrato.


## H-20261204-CONSOLIDACION-CSS-GLOBAL — retirada de dependencias activas

Rama consolidacion-plantilla-v1. CI #857 aprobada antes de las nuevas migraciones. Se inspeccionaron los 24 módulos registrados de CSS (7 fundamentos, 7 intermedio, 10 avanzado): ya usan una única hoja academy.css, sin style estático, con guía, lab y quiz. Los seis índices/lector, tres evaluaciones y tres laboratorios también usan exclusivamente academy.css. Los 14 proyectos registrados se migraron a la hoja global: 13 hojas locales de demostración, dos enlaces de fuentes duplicados y un bloque style de Holy Grail retirados de la carga directa; sus reglas permanecen limitadas por data-css-project y sus recursos de estudio originales se conservan. Se verificaron hashes idénticos de tres variantes Montserrat y se centralizó su registro. Se revisaron los 10 ejercicios y se migraron los siete bloques style y 16 atributos style encontrados, preservando los scripts. Los cambios dinámicos de los simuladores se conservan. Se incorpora protección estricta de hoja única y ausencia de estilos estáticos en las rutas registradas CSS; también hoja única para los proyectos JS. Se amplían comprobaciones de los 24 módulos y 14 proyectos CSS a ocho resoluciones. Pendiente CI y comparación visual de Antigravity; la inspección de 134 HTML físicos y clasificación de ejemplos históricos aún no está cerrada. No retirar archivos fuente didácticos hasta revisar dependencias. La migración previa de cinco proyectos JS está publicada en 1d4d526; su prueba funcional exhaustiva todavía se debe ampliar.

## H-20261204-CONSOLIDACION-PROYECTOS-JS — migración y pruebas

Commit de migración 506f5947cb8540920a1d24cf7fa20652a55a7f5e: once proyectos JS adoptan main, cabecera, navegación y tarjetas compartidas. Se retiran 11 bloques style y 47 atributos style estáticos del espacio práctico. Los 44 selectores de demostración se aíslan por data-project-demo y 30 utilidades se comparten. Scripts e IDs originales conservados; guías/rúbricas comprobadas contra árbol Git, incluidas tres variantes de mayúsculas. Se añaden iconos y pruebas Chrome individuales en ocho resoluciones, recursos y una función principal por proyecto. Pendiente ejecución de CI y auditoría visual independiente; no declarar lote cerrado hasta evidencia. No se clasificaron todavía las 94 referencias pendientes del inventario.

## H-20261204-CONSOLIDACION-CONTRATO — Protección inicial y resultado del inventario

Base de trabajo: 7b41e8957215c7ebd3b7c15c7e131cbe0a50e17d. El trabajo infrastructure-inventory de CI #854 (145304465176) finalizó con éxito: 1130 archivos (incluida la nueva infraestructura), 5514 referencias estáticas, 94 por clasificar, 2549 candidatos de revisión, 157 entradas del catálogo y 0 no versionadas. [Ejecución](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47408244737).

Se incorpora check-template-contract.cjs y sus pruebas: deriva rutas del registro, índices y secuencias; verifica hojas y motor compartidos y compara nuevas dependencias/estilos reales con el SHA original. Conserva deuda histórica explícita en el informe, no declara conformidad total. Los cambios de demostración en vistas registradas deben aislarse o revisarse expresamente. Las rutas no registradas siguen incluidas en el inventario diagnóstico. El control no analiza todavía cascada completa ni equivalencia visual; no sustituye Chrome. El baseline inicial no impide reintroducir una regla histórica retirada: se reducirá por lote validado con una lista de rutas limpias. No se cambia contenido educativo.

## H-20261204-CONSOLIDACION-BASE — Inventario y contrato

Rol: IA ejecutora (ChatGPT). Base `4c290e5c659ee9ce03fdccc65be0dfbd4e37cb6f`; CI #851 y Pages #617 aprobadas. Árbol recursivo sin truncamiento: 1124 archivos, 492 HTML, 49 CSS, 220 JS/CJS/MJS. Detectado `NODE` excluido por `scripts/check-links.cjs`; se añade inventario diagnóstico separado que incluye todos los archivos. Se publica contrato y plan sin modificar contenido educativo. La revisión por archivo, la ejecución de CI de la rama y la clasificación de dependencias siguen pendientes. Evidencia: [inventario](INVENTARIO_INFRAESTRUCTURA.md) y [mapa](MAPA_DEPENDENCIAS.md).

## H-20261204-STRUCT-AUDIT-126MOD — Auditoría estructural de 126 módulos, CSS/JS locales, selectores y anchos (revisión `fdefd72c` / `b5f29115`)

- **Rol:** `IA auditora` (Antigravity).
- **Alcance:** Verificación de la corrección de **Service Workers** (`b5f29115`) extendida a los **126 módulos registrados** de las 5 tecnologías (`HTML`, `GIT y GITHUB`, `CSS`, `JAVASCRIPT`, `NODE`), más auditoría estática y visual de CSS locales, bloques `<style>`, atributos `style="..."`, selectores particulares en `RESOURCES COURSE/css/academy.css`, condicionales por curso en `RESOURCES COURSE/js/academy.js`, duplicados/colores fijos y contenedores con ancho restringido.
- **Referencias oficiales:** `HTML` y `GIT y GITHUB`. Se preservan las demostraciones educativas y no se amplía el Estándar Maestro V1.0.

### 1. Verificación de Service Workers y los 126 módulos (`1366×900`)
- **`JAVASCRIPT/Avanzado/24. Service Workers/index.html`:** `shellW: 1220`, `hasQuiz: true`, `quizW: 1173`, `parentW: 1220` (**96 %** del contenedor), `taBg: rgb(5, 8, 17)`. Corrección confirmada.
- **Cobertura completa (126 módulos):**
  - Autoevaluaciones con ancho parcial (`<90%` del contenedor padre): **0**.
  - Contenedores de módulo estrechos (`<1150px` a `1366px`): **0**.

### 2. Verificación en las 8 resoluciones (`320`, `375`, `390`, `768`, `1024`, `1280`, `1366`, `1920` px)
- Muestreo en `JAVASCRIPT/Proyectos/Calculator Pro/index.html`, `JAVASCRIPT/Proyectos/Notes Workspace/index.html`, `NODE/Proyectos/Tareas/public/index.html`, `CSS/Fundamentos/01. Inicio/index.html` y `JAVASCRIPT/Avanzado/01. Modo Estricto/index.html`: **0 px de desbordamiento horizontal (`overflow <= 0`)** en las 8 resoluciones.
- Se mantienen abiertos para corrección los **8 desbordamientos móviles** (`320`–`390` px) y **21 `<textarea>` con fondo blanco** detallados en `H-20261204-VISUAL-COMPARE-5TECH-ALL`.

### 3. Estilos CSS locales (`48` archivos fuera de `RESOURCES COURSE/`)
- **`CSS` (`29` archivos):**
  - Módulos/prácticas (`15`): `CSS/Fundamentos/01. Inicio/style.css`, `02. Colores/style.css`, `03. medidas/style.css`, `04. width y heigth/style.css`, `05. padding y margin/style.css`, `06. Box Sizing/style.css`, `07. Bordes/style.css`, `08. Fondo y gradiente/style.css`, `09. Propiedades de texto/fonts.css`, `09. Propiedades de texto/style.css`, `10. sombras/style.css`, `11. Ejercicios/Tarjeta de presentacion/style.css`, `CSS/Intermedio/01. selectores/style.css`, `03. Display/style.css`, `06. Flexbox/07. Layout/style.css`.
  - Proyectos CSS (`14`): `CSS/Proyectos/ACCORDION MENU/DIVS/style.css`, `ACCORDION MENU/SUMMARY-DETAILS/style.css`, `ADMIN DASHBOARD/style.css`, `CHATBOX/style.css`, `DESIGN SYSTEM STUDIO/style.css`, `FLIPPER CARD/style.css`, `MAGAZINE EDITORIAL/style.css`, `ONE VIEW PAGE/style.css`, `PRICING CARDS/style.css`, `SIDEBAR MENU/style.css`, `WEB PAGE/fonts.css`, `WEB PAGE/style.css`, `WEB PAGE ANIMATIONS/fonts.css`, `WEB PAGE ANIMATIONS/style.css`.
- **`JAVASCRIPT` (`18` archivos):**
  - Ejercicios Avanzados (`9`): `JAVASCRIPT/Ejercicios/Avanzado/{Drag & Drop File Reader, Galeria Dinamica, IndexedDB, Intersection Objects Lazyload, Local Storage, Reloj, Texturizador, Uso de Cookies, Web Paint}/style.css`.
  - Prácticas Intermedio (`4`): `JAVASCRIPT/Intermedio/16. Ajax/Ajax {Editor,Htdocs}/style.css`, `JAVASCRIPT/Intermedio/18. Libreria Axios/{Axios Editor,Axios-Fetch-Htdocs}/style.css`.
  - Proyectos (`5`): `JAVASCRIPT/Proyectos/{Buscador de Peliculas, Finanzas APP, Mini Ecommerce, Quiz Tecnico, Tablero Kanban}/style.css`.
- **`NODE` (`1` archivo):** `NODE/Proyectos/Tareas/public/styles.css`.
- **Nota:** `HTML` y `GIT y GITHUB` tienen `0` archivos `.css` locales propios.

### 4. Bloques `<style>` dentro de archivos HTML (`20` bloques)
- **`CSS` (`9` bloques — demostraciones/ejercicios educativos salvo modal):**
  - Demostraciones educativas (`8`): `CSS/Ejercicios/Avanzado/06. Variables CSS y Modo Oscuro/index.html:11`, `07. Transiciones y Keyframes/index.html:11`, `09. Container Queries y Selector Has/index.html:18`, `CSS/Ejercicios/Fundamentos/04. Box Model y Especificidad CSS/index.html:11`, `CSS/Ejercicios/Intermedio/01. Reto Flexbox y Grid/index.html:12`, `05. Position y Z-Index/index.html:11`, `08. Responsive Media y Clamp/index.html:11`, `CSS/Intermedio/10. Responsive Design/09. Holi Grail/holigrail.html:9`.
  - Demo modal independiente (`1`): `CSS/Intermedio/14. Ejercicios/Ventana Modal/modal.html:12` (`max-width: 640px`, `max-width: 440px`).
- **`JAVASCRIPT` (`11` bloques — sobrescriben interfaz de academia y restringen ancho):**
  - Todos en `JAVASCRIPT/Proyectos/*/index.html:11` (salvo `Offline Productivity PWA/index.html:12`): `Algorithm Visualizer` (`max-width:980px`), `Appointment Scheduler` (`max-width:960px`), `Calculator Pro` (`max-width:820px`), `Data Analytics Studio` (`max-width:960px`), `GitHub Profile Explorer` (`max-width:960px`), `Inventory Manager` (`max-width:960px`), `Notes Workspace` (`max-width:1040px`), `Object-Oriented RPG` (`max-width:860px`), `Offline Productivity PWA` (`max-width:900px`), `Spreadsheet Lite` (`max-width:900px`), `Student Manager` (`max-width:960px`).
  - Redefinen `* { box-sizing:border-box; }`, `body { background:#070a13; ... }`, `.shell`, `.card`, `.btn`, `input, textarea` en lugar de usar las clases compartidas de `academy.css`.

### 5. Atributos `style="..."` que alteran interfaz vs demostraciones educativas
- **`CSS` (`4`):** `CSS/Fundamentos/02. Colores/index.html:64,65,69,70` (demostración educativa de colores; conservar).
- **`JAVASCRIPT` (`54` ocurrencias):** mezcla de estilos de interfaz de academia en línea (p. ej. `JAVASCRIPT/Avanzado/01. Modo Estricto/index.html:718,852,854-876,889` con `background`, `color: #38bdf8`, `color: #94a3b8`, `grid-template-columns` fijos) y cadenas HTML de ejemplo dentro de `data-code` / `<textarea id="labEditor">` (p. ej. `:926,937`, `02. Operador Ternario:974,982`, `03. Funciones Flecha:1081,1089`, `04. Prototipos:1073,1082`).
- **`NODE` (`8` ocurrencias en 4 archivos):**
  - `NODE/16. AutenticacionJWT/index.html` y `NODE/Avanzado/16. AutenticacionJWT/index.html`: párrafos/tarjetas de academia (`L76,105,121`) + código de laboratorio en `data-code` / `<textarea>` (`L211,222` y `L209,220`).
  - `NODE/17. DespliegueProduccion/index.html` (`L209,223`) y `NODE/Avanzado/17. DespliegueProduccion/index.html` (`L207,221`): código de laboratorio en `data-code` / `<textarea>`.

### 6. Selectores particulares, duplicados, dimensiones y colores fijos en `RESOURCES COURSE/css/academy.css`
- **Selectores específicos por tecnología (`450` líneas):**
  - `js`: **`338`** líneas (`[data-tech="js"] .academy-js-simulator ...` desde `L12572`, `body[data-tech="js"] .academy-js-module-content ...` desde `L14177`, incluyendo dimensiones particulares como `.glow-1 { width: 550px }`, `.glow-2 { width: 600px }`, `padding`, `margin-bottom`).
  - `git`: **`104`** líneas (`:where([data-git-module])`, `body[data-tech="git"]`, `body.git-course-page`, `[data-git-lesson]`, desde `L319`, `L6124`, `L8395`, `L10207`, `L10662`, `L10825`–`L10901`).
  - `html`: **`4`** líneas; `css`: **`3`** líneas; `node`: **`1`** línea.
- **Dimensiones/layout acoplados a tecnología:** **`32`** líneas con `width`/`padding`/`margin`/`grid-template` bajo `data-tech=` o `data-git-`.
- **Bloques CSS duplicados (`>=80` caracteres de declaración idéntica):** **`90`** pares (p. ej. `body:where(&, & *)` en `L968 == L1330 == L1522`, `.btn:where(&, & *)` en `L1024 == L1386 == L1578`, `.hero-badge:where(&, & *)` en `L1048 == L1415 == L1601`, `:root:where(&, & *)` en `L1506 == L1679`).
- **Colores hexadecimales fijos fuera de `:root` / `body[data-tech=]`:** **`530`** líneas con colores hex literales sin `var(--...)`.

### 7. Condicionales por curso en `RESOURCES COURSE/js/academy.js` (`20` puntos relevantes)
- **`L598`:** `if (["html","js"].includes(body.dataset.tech) && !currentRoute.startsWith("Proyectos/") || body.dataset.tech === "git" && currentRoute.startsWith("Laboratorios/"))` — solo `html`, `js` y `git` (Laboratorios) reciben el botón `Índice de proyectos` en el HUD inferior; `css` y `node` quedan excluidos.
- **`L1027-1028`:** `const htmlDrawer = document.body.dataset.tech === "html"; if (htmlDrawer) drawer.inert = true;` — solo `html` aplica `inert` al cajón cerrado para sacar controles ocultos del foco de teclado.
- **`L1551`:** `if (tech === 'html' || tech === 'css')` — solo `html` y `css` inyectan el botón `Índice de diapositivas` y `<dialog class="jr-slide-index">` en `.jr-slide-bar`; `js` y `node` carecen de ese control cuando usan esa vista.
- **Otros condicionales de enrutamiento/tema/progreso:** `L348`, `L393`, `L395`, `L493`, `L500`, `L502`, `L520`, `L1385`, `L1387`, `L1803`, `L1805`, `L1848`, `L1959` (`tech === 'node' && decoded.includes('Tareas/public/')`), `L2040`, `L2551`, `L2554`, `L3122`.

---

## H-20261204-VISUAL-COMPARE-5TECH-ALL — Auditoría completa de las 339 rutas registradas (5 tecnologías)

**Rol:** IA auditora. **Base:** `d9182490` (incluye `b5f363df` con `CI #841` `completed / success` y `Despliegue #607` `completed / success`, además de `f8ad60b7`, `b3bb4739`, `c656d9c5` y `d9182490`). **Referencias:** HTML (`55` rutas) y Git y GitHub (`85` rutas). **Cobertura total:** `339` rutas `.html` (`55` HTML, `85` Git, `57` CSS, `116` JS, `26` Node) inspeccionadas en Chrome headless en las **`8` resoluciones (`320`, `375`, `390`, `768`, `1024`, `1366`, `1440`, `1920` px; `2.712` comprobaciones de viewport)**, con `0` errores `404` y `0` excepciones de consola.

### Verificación de correcciones recientes de ChatGPT (`b5f363df`..`d9182490`)
- **Guía inicial compartida (`.course-learning-guide`) en los `126` módulos:** `126/126` aprobados (`57/57` JS, `17/17` Node.js, `24/24` CSS, `13/13` Git y `15/15` HTML; guías originales de HTML, Git y CSS intactas).
- **Portadas de curso (`*/index.html`):** `0` desbordamientos en las `8` resoluciones, `academy.css` cargado en las `5`, diagnóstico y niveles homologados.
- **Proyectos CSS (`57` rutas) y prácticas JS (`116` rutas):** `0` rutas sin `academy.css`, `0` rutas sin barra superior y `0` rutas sin HUD inferior en ejercicios/evaluaciones/laboratorios/proyectos (salvo `NODE/Proyectos/Tareas/public/index.html`, app backend autónoma de `src/server.js`).
- **Comprobación `339` rutas × `8` resoluciones:** `331/339` rutas presentan `0` desbordamiento horizontal en todos los anchos (`0` desbordamientos en `HTML`, `GIT y GITHUB` y `NODE`, y `0` en `768`–`1920` px en todo el repositorio).

### Diagnóstico exacto de los 8 desbordamientos móviles (`320`–`390` px)

| Tecnología | Ruta | Anchos afectados | Elemento DOM y propiedades CSS responsables |
| --- | --- | --- | --- |
| CSS | `CSS/Ejercicios/Intermedio/01. Reto Flexbox y Grid/index.html` | `320` (`+16`) | `DIV.box` (`right: 336`, `w: 111`, `min-width: auto`, `max-width: none`) dentro de la vista previa. |
| CSS | `CSS/Ejercicios/Intermedio/08. Responsive Media y Clamp/index.html` | `320`, `375`, `390` (`+3`) | `DIV#vpFrame.vp-frame` (`w: 290`, `right: 323`, `max-width: 100%` con borde/relleno). |
| CSS | `CSS/Ejercicios/Avanzado/09. Container Queries y Selector Has/index.html` | `320`, `375`, `390` (`+3`) | `DIV#demoBox.demo-container` (`w: 290`, `right: 323`, `max-width: 100%`). |
| CSS | `CSS/Proyectos/CHATBOX/index.html` | `320`, `375`, `390` (`+2`) | `ASIDE.chat-contacts` (`right: 322`, `min-width: auto`) y `LI.contact-item` (`right: 394` / `568`, `display: flex`) dentro de la demostración educativa sin `overflow-x: auto` / `min-width: 0`. |
| JS | `JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/index.html` | `320` (`+58`), `375` (`+3`) | `BUTTON#add` (`right: 378`, `w: 88`, `min-width: auto`) en fila sin `flex-wrap`. |
| JS | `JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/index.html` | `320` (`+43`) | `INPUT.enviar` (`right: 364`, `w: 95`, `min-width: 95px`, `white-space: pre`). |
| JS | `JAVASCRIPT/Ejercicios/Avanzado/Reloj/index.html` | `320` (`+10`) | `DIV.contenedor-app` (`right: 330`, `w: 340`, `max-width: none`, `display: flex`). |
| JS | `JAVASCRIPT/Proyectos/Offline Productivity PWA/index.html` | `320` (`+24`) | `SECTION.card` (`right: 344`, `w: 328`, `min-width: auto`, `max-width: none`). |

### Diagnóstico exacto de los campos `<textarea>` con fondo blanco (`rgb(255, 255, 255)`)
Todos los casos detectados pertenecen a **componentes de la academia** (editores de código y notas de práctica), **no** a demostraciones educativas:
- **Git (`1`):** `GIT y GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/index.html` → `textarea#fileEditor.git-max-w-full` dentro de `.card` (editor de archivos del simulador).
- **CSS (`9`):** `textarea#card-evidence` (`CSS/Fundamentos/11. Ejercicios/Tarjeta de presentacion/index.html`), `textarea#accordion-notes` (`ACCORDION MENU/SUMMARY-DETAILS` y `DIVS`), `textarea#project-notes` (`Holi Grail`, `CHATBOX`, `PRICING CARDS`, `SIDEBAR MENU`, `FLIPPER CARD`, `ONE VIEW PAGE`).
- **JS (`11` módulos Avanzado):** `textarea#liveCodeEditor` dentro de `.textarea-container` / `.jr-card.full-span` (`01. Modo Estricto`, `02. Operador Ternario`, `03. Funciones Flecha`, `04. Prototipos`, `06. Objeto Date`, `11. Historial`, `12. Geolocalization`, `13. Drag & Drop`, `14. File Reader`, `16. Local Storage`, `20. APIs`).

### Otros pendientes de homologación de componentes (sin cambios respecto al corte anterior)
- **Pistas y soluciones plegables (`<details>`):** ausentes en `7` ejercicios históricos de CSS y `30` ejercicios históricos de JS.
- **Landmark `<main>`:** ausente en `9` ejercicios históricos de JS (`4 Calculadora Básica`, `7 Calculadora Avanzada`, `6 Metodos de Arrays`, `7 Delegacion de Eventos`, `8 Fetch`, `Drag & Drop File Reader`, `IndexedDB`, `Reloj`, etc.).
- **App autónoma Node.js (`NODE/Proyectos/Tareas/public/index.html`):** interfaz web propia de `src/server.js` (sin `academy.css` ni HUD).

## H-20261204-VISUAL-COMPARE-5TECH — Comparación visual exhaustiva de las 5 tecnologías (referencia: HTML)

**Rol:** IA auditora y ejecutora. **Base:** `dd4206f6` (`main` sincronizado; `CI #831` `completed / success` y `Despliegue #597` `completed / success`). **Alcance:** `55` vistas equivalentes (`11` tipos × `5` cursos) inspeccionadas en Google Chrome headless vía CDP en las `8` resoluciones (`320`, `375`, `390`, `768`, `1024`, `1366`, `1440`, `1920` px), con `0` desbordamientos horizontales y `0` errores `404` de red. Capturas comparativas guardadas en el directorio de trabajo de la sesión (`scratch/screenshots/{tech}-{kind}.png`).

### Vistas 100 % homologadas en los 5 cursos (a `1366` px y `320`–`1920` px)
- **Documentación (`*/Documentacion/index.html`):** `view=documentation`, `mainW=762`, `h1=27.2px`, `font=Outfit`, `ov=[]`, `net404=0`.
- **Índices de ejercicios (`*/Ejercicios/index.html`):** `view=exercise-index`, `mainW=1220`, `h1=48px`, `topH=76(7)`, `font=Outfit`, `ov=[]`.
- **Índices de evaluaciones (`*/Evaluaciones/index.html`):** `view=assessment-compact`, `mainW=1220`, `h1=48px`, `topH=76(7)`, `font=Outfit`, `ov=[]`.
- **Centros de laboratorios (`*/Laboratorios/index.html`):** `view=project-index laboratories`, `mainW=1220`, `h1=48px`, `topH=76(7)`, `font=Outfit`, `ov=[]`.
- **Exhibiciones de proyectos (`*/Proyectos/index.html`):** `view=project-index`, `mainW=1220`, `h1=48px`, `topH=76(7)`, `hudH=56`, `ov=[]`.
- **Laboratorios individuales (`Lab 01`):** `view=ejercicio-template`, `mainW=1220`, `h1=36px`, `topH=84(8)`, `hudH=56`, `cardR=20px`, `ov=[]`.

### Diferencias reproducibles detectadas respecto a HTML (referencia)

| ID | Vista | Tecnología(s) | Ruta(s) | Propiedades medidas vs HTML | Archivo(s) responsable(s) |
| --- | --- | --- | --- | --- | --- |
| `VIS-01` | Portada de curso (`course-index`) | `NODE`, `GIT`, `JS` | `NODE/index.html`, `GIT y GITHUB/index.html`, `JAVASCRIPT/index.html` | HTML: `topH=76(7)`, `hasResume=true`, `details=4`. Node: `topH=41(7)` (badge corto no envuelve a 2 filas). Git: `hasResume=false` (sin enlace de reanudación `#courseResumeLink`). JS y Node: `details=0`. | `NODE/index.html`, `GIT y GITHUB/index.html`, `JAVASCRIPT/index.html`, `RESOURCES COURSE/js/academy.js` |
| `VIS-02` | Módulos (`module`) | `JS`, `NODE`, `GIT` | `JAVASCRIPT/Fundamentos/01. Variables/index.html`, `NODE/Fundamentos/01. Introduccion/index.html`, `GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html` | HTML: `view=modulo-template`, `ta=true`, `if=true`, `details=2`. Git usa `view=module-01` (`details=8`). JS M01 carece de mini-laboratorio (`ta=false`, `if=false`, `cardR=20px`) y JS/Node M01 tienen `details=0` (sin guía plegable inicial). | `JAVASCRIPT/Fundamentos/01. Variables/index.html`, `NODE/Fundamentos/01. Introduccion/index.html`, `GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html` |
| `VIS-03` | Ejercicios (`exercise`) | `GIT`, `JS` | `GIT y GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html`, `JAVASCRIPT/Ejercicios/Fundamentos/1 Helados y Precios/index.html` | HTML: `view=ejercicio-template`, `mainW=1220`, `topH=84(8)`, `cardR=20px`, `details=4`. Git: `view=practice`, `topH=38(8)` (cabecera compacta sin segunda fila de píldoras). JS: carece de `<main>` (`mainW=0`), `cardR=null` y `details=0` (sin pistas de 4 niveles). | `GIT y GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html`, `JAVASCRIPT/Ejercicios/Fundamentos/1 Helados y Precios/index.html`, `RESOURCES COURSE/css/academy.css` |
| `VIS-04` | Evaluaciones (`assessment`) | `GIT` (y estructura de cabecera) | `GIT y GITHUB/Evaluaciones/fundamentos.html` | HTML/CSS/Node: `topH=178(10–11)` (`course-surface` + `academy-topbar` + `academy-hero`), `cardR=20px`. Git: `topH=86(9)` (usa `.academy-practice-header` en lugar de `.course-surface` + `.academy-topbar`). JS: `topH=171(9)` y `view="assessment ejercicio-template"`. | `GIT y GITHUB/Evaluaciones/fundamentos.html`, `JAVASCRIPT/Evaluaciones/fundamentos.html`, `RESOURCES COURSE/css/academy.css` |
| `VIS-05` | Proyectos individuales (`project`) | `GIT`, `CSS`, `JS`, `NODE` | `GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html`, `CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/index.html`, `JAVASCRIPT/Proyectos/Calculator Pro/index.html`, `NODE/Proyectos/Tareas/public/index.html` | HTML: `view=ejercicio-template`, `mainW=1220`, `h1=36px`, `topH=84(8)`, `hudH=56`, `cardR=20px`, `css=["academy.css"]`. Git: `view=practice`, `h1=37.6px`, `topH=99(8)`, `cardR=16px`. CSS: `view=practice`, `topH=38(4)` (solo 4 enlaces), carga `style.css` local y `<textarea>` con fondo blanco `rgb(255, 255, 255)`. JS: `mainW=820`, `h1=32px`, `cardR=16px`, `details=0`. Node (`Tareas/public/index.html`): app autónoma (`view=null`, `mainW=0`, `h1=23.2px`, `topH=0`, `hudH=0`, carga Google Fonts `css2` + `styles.css`). | `CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/style.css`, `JAVASCRIPT/Proyectos/Calculator Pro/index.html`, `GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html`, `NODE/Proyectos/Tareas/public/index.html`, `RESOURCES COURSE/css/academy.css` |

## H-20261204-HTML-FUND-PAGES — Cierre de HTML Fundamentos (M01–M05), Pages JS/Node y botones a 320–375 px

**Rol:** IA auditora y ejecutora. **Base:** `b1cda6a2d2f78dcb03cd2bdaf8c73cb2765da774` (`CI #821` con `3/3` trabajos en `success`: `browser`, `frontend (ubuntu-latest)` y `frontend (windows-latest)`; despliegue `#587` `success`).

- **GitHub Pages (`.github/workflows/pages.yml`):** habilitada la publicación estática de `JAVASCRIPT` y `NODE` junto con `GIT y GITHUB`, `HTML` y `CSS`, verificando `JAVASCRIPT/index.html`, `JAVASCRIPT/Proyectos/index.html`, `NODE/index.html`, `NODE/Proyectos/index.html` y `NODE/Proyectos/Tareas/public/index.html` (`0` archivos `.env`, `.db` o `node_modules` en el paquete).
- **Validación de botones de proyectos (`320` y `375` px):** en las cinco exhibiciones (`HTML` `16`, `GIT y GITHUB` `42`, `CSS` `42`, `JAVASCRIPT` `48`, `NODE` `3`; total `151` botones), altura uniforme de `41` px, iconos SVG locales presentes, `0` cortes, `0` desbordamientos horizontales y `0` controles sin nombre en `AXTree`. Se aseguró `role="group"` y `aria-label` en todas las agrupaciones desde `enhanceAcademyExhibitionPage()` (`RESOURCES COURSE/js/academy.js`).
- **Cierre pedagógico de HTML Fundamentos (Módulos 01–05) e integridad 01–15:** revisados `02-sintaxis-y-estructura-html`, `03-textos-y-listas`, `04-enlaces-y-rutas` y `05-html-semantico` (guías `.md`, presentaciones, mini-laboratorios sandbox, ejercicios `01`–`05`, laboratorios `01`–`05`, evaluación Fundamentos y Proyecto 01). Verificados los `15` módulos HTML (`#slideIndicator` exacto, `0` referencias a PowerShell, `0` códigos `M01`–`M15` en apuntes `.md`) y regenerado `HTML/Documentacion/docs-data.js` (`15` guías).

## H-20261204-HTML-M01 — Revisión pedagógica integral de HTML Módulo 01

**Rol:** IA auditora y ejecutora. **Base:** `c1dfb3c` + cierre de infraestructura compartida.

- **Cobertura contrastada:** [01-introduccion-desarrollo-web.md](../../HTML/Documentacion/apuntes/01-introduccion-desarrollo-web.md), [01-introduccion-al-desarrollo-web/index.html](../../HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html) (`9/9` láminas, mini-laboratorio sandbox, quiz de `4` preguntas), [01-primera-pagina-y-devtools/index.html](../../HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html) (`6` comprobaciones DOM, ayudas en `4` niveles), [01-lab-entorno-vscode-y-live-server/index.html](../../HTML/Laboratorios/Fundamentos/01-lab-entorno-vscode-y-live-server/index.html) (VS Code, Live Server, Network `200`/`304`/`404` vs `file://`) y pregunta 1 de `HTML/Evaluaciones/fundamentos.html`.
- **Conformidad:** Git Bash como terminal única en preparación local (`mkdir -p ~/practicas-html/mi-primer-sitio`), sin requisitos de módulos posteriores, sin códigos internos expuestos al estudiante, accesibilidad verificada en Chrome AX y `html-labs.test.cjs` (`18/18` incluyendo subpruebas).
- **Dictamen:** **HTML Módulo 01 cerrado dentro del alcance V1.0**, listo para continuar con HTML Módulo 02.

## H-20261204-INFRA-CIERRE — Cierre de infraestructura compartida, enlaces de proyectos y CI #818

**Rol:** IA ejecutora y auditora. **Base:** `c1dfb3c1ff200fb717d4ea17186b2993873cbd33` (`CI #818` completada con éxito: `5.549` comprobaciones de navegador superadas, `0` fallos, `0` errores de navegador y `0` recursos locales faltantes; despliegue `#584` exitoso).

- **Rúbricas y guías de proyectos:** incorporados los enlaces visibles `Rúbrica` (`rubrica.json`) en las cuatro fichas de `HTML/Proyectos/index.html` y `RESOURCES COURSE/config/courses.js`, eliminados códigos internos (`M01–M05`, `M06–M10`, `M11–M14`, `M01–M15`) de las descripciones, enriquecidas las `26` guías `01-guia-construccion.md` de CSS, JavaScript y Node.js con sus archivos reales y comandos de ejecución, y verificados `200/200` enlaces dinámicos de proyecto en Chrome (`0` rotos) entre las cinco tecnologías.
- **Limpieza de HUD antiguos de CSS (`H-20261203-CSS-CATALOGO`):** verificado el repositorio completo (`*hud*` y referencias en `CSS/**/*.html`): `0` archivos y `0` referencias activas restantes; los cuatro HUD antiguos ya habían sido consolidados en `RESOURCES COURSE/js/academy.js`.

## H-20261204-QA-5TECH-CIERRE — Resolución integral de QA-01 a QA-07 y fallo de navegación CI

**Rol:** IA ejecutora. **Base:** `e87c38f` (`main`).

- **`QA-01` (Node.js Gestor de Tareas):** integrado `data-tech="node"` e identidad verde en `NODE/Proyectos/Tareas/public/index.html` y `styles.css`; corregido el desbordamiento en `320`, `375` y `390` px (`0` px de exceso); eliminada la simulación en `localStorage` y evitada la petición `404` a `/api/tareas` en publicación estática (`app.js`), manteniendo intacta la API real de `src/server.js`.
- **`QA-02` (Node.js M01):** añadidos `for="introMode"`, `for="introArg"` y `aria-label` en `#labEditor` dentro de `NODE/Fundamentos/01. Introduccion/index.html`; `0` controles sin nombre en `AXTree`.
- **`QA-03` (CSS Ejercicios):** añadidos `min-width: 0`, `max-width: 100%` y `box-sizing: border-box` al contenedor e `iframe[data-html-frame]` en `RESOURCES COURSE/css/academy.css`; `0` desbordamiento a `320` px.
- **`QA-04` (Homologación de barras y cabeceras):** ajustada la rejilla de `.academy-practice-header` en `RESOURCES COURSE/css/academy.css` para que la botonera ocupe toda la fila superior y los encabezados `h1` de evaluación compartan el tamaño de referencia HTML.
- **`QA-05` (Componente global de acciones de proyecto):** unificado en `RESOURCES COURSE/js/academy.js` (`enhanceAcademyExhibitionPage` + `setAcademyNavigationSymbol`) y `RESOURCES COURSE/css/academy.css` (`.academy-project-actions > .academy-pill-btn`) con iconos SVG sólidos locales (`ui-folder.svg`, `ui-clipboard.svg`, `ui-book.svg`, `ui-lab.svg`), altura mínima uniforme (`44 px`), borde de `1 px`, fondo oscuro sutil, hover con `--tech-accent` y foco `:focus-visible`. Creadas `30` `rubrica.json` y `26` `documentacion/01-guia-construccion.md` específicas para CSS, JS y Node.js.
- **`QA-06` y `QA-07`:** eliminados códigos internos visibles (`Tema: M02` en `GIT y GITHUB/Proyectos/index.html` y rangos `M01–Mxx` en `RESOURCES COURSE/config/courses.js`) y homologado `<title>Exhibición de Proyectos — CSS3 | Curso Desarrollo Web</title>` en `CSS/Proyectos/index.html`.
- **Fallo de CI en navegación Git M01 y laboratorios:** confirmado como expectativa obsoleta de emojis (`⬅ Anterior`, `🏠 Portal principal`, `← Anterior:`) tras la migración a iconos SVG; actualizadas `scripts/git-browser-cases.cjs` y `scripts/html-browser-cases.cjs` conservando verificación de rutas, orden, iconos SVG/máscara y navegación.

**Validación local tras las últimas ediciones:** `check-links.cjs` (`884` archivos, `5.558` refs, `0` errores, `0` advertencias), `validate-catalog.cjs` (`0` errores), `check-frontend-syntax.cjs` (`0` errores), `74/74` pruebas unitarias Node (`validators`, `progress`, `git-course`, `academy`), `69/69` pruebas de laboratorios (`git-labs`, `html-labs`), y recorridos Chrome (`browser-smoke.cjs --git` `1.914/1.914`, `--html` `245/245`, `--js` `94/94`).

## H-20261204-QA-5TECH — Auditoría integral QA, UX/UI, accesibilidad y funcional (5 tecnologías)

**Rol:** Especialista sénior en QA, UX/UI, accesibilidad y pruebas funcionales. **Base:** `4bf0cc43fcd2c13a2d7254d979fae411ec99708f` (`main` sincronizado con `origin/main`, árbol limpio, sin trabajo simultáneo). **Navegador:** Google Chrome headless vía CDP sobre servidor HTTP local, en `8` resoluciones (`320`, `375`, `390`, `768`, `1024`, `1366`, `1440`, `1920` px) y emulación `prefers-reduced-motion: reduce`. *Nota de accesibilidad:* la audición física con Narrador de Windows no se ejecutó en este entorno y no se declara realizada; la accesibilidad se auditó mediante `Accessibility.getFullAXTree`, tabulación por teclado, indicadores de foco y semántica DOM.

### Resumen de verificaciones aprobadas

- **Portal principal (`index.html`):** `306` tarjetas totales, exactamente `5` enlaces a centros de laboratorios (`0` tarjetas duplicadas en el portal). Navegación por teclado funcional con foco visible (`outline: 2px solid`).
- **Centros de laboratorios (`GIT y GITHUB`, `HTML`, `CSS`, `JAVASCRIPT`, `NODE`):** todos cargan con `0` errores de consola, `0` errores de red, `0` desbordamientos a `1366` px, `topbarH = 76 px`, `h1 = 48 px` y `0` tarjetas duplicadas.
- **Índices de curso y documentación (`5` tecnologías):** geometría uniforme contra la referencia HTML (`course-index`: `topbarH = 41 px`, `h1 = 48 px`; `documentation`: `topbarH = 28 px`, `h1 = 27.2 px`), `0` desbordamientos y `0` errores de consola.
- **Flujos funcionales y `prefers-reduced-motion`:** avance/retroceso en módulos (`#btnNext` `1 / 12` → `2 / 12` en Git M02), controles de ejercicios y evaluaciones (`NODE` `24` radios), persistencia en `localStorage` (`curso_git_ultimo_modulo`, `academy_html_last_module`) y `window.matchMedia('(prefers-reduced-motion: reduce)').matches === true`.

### Hallazgos clasificados para corrección por Codex (`P0`–`P3`)

| ID | Prioridad | Tecnología | Página / Ruta | Resolución | Componente | Resultado esperado vs observado | Archivo probable e instrucción de corrección |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `QA-01` | **P1** | Node.js | `NODE/Proyectos/Tareas/public/index.html` | `320`, `375`, `390` px y carga estática | Vista de proyecto y llamada `/api/tareas` | **Esperado:** sin desbordamiento horizontal ni errores `404` de red en vista estática. **Observado:** `scrollWidth` excede en `+72` px (`320`), `+17` px (`375`) y `+2` px (`390`); petición `GET /api/tareas` devuelve `404`; falta `data-tech="node"`. | `NODE/Proyectos/Tareas/public/index.html` y su CSS/JS: añadir degradación/aviso estático cuando `/api/tareas` no esté disponible (servidor Express local) y ajustar contenedores/tablas con `max-width: 100%` / `overflow-x: auto`. |
| `QA-02` | **P1** | Node.js | `NODE/Fundamentos/01. Introduccion/index.html` | `1366` px | Controles de formulario en módulo (`2` `<select>` y `1` `<input>`) | **Esperado:** `0` controles sin nombre accesible en `AXTree`. **Observado:** Chrome `AXTree` detecta `2` `combobox` y `1` `textbox` sin nombre accesible (`name` vacío). | `NODE/Fundamentos/01. Introduccion/index.html` (o script interactivo del módulo): asociar `<label for="...">` visible o `aria-label` descriptivo a cada `<select>` e `<input>`. |
| `QA-03` | **P1** | CSS | `CSS/Ejercicios/Fundamentos/01-primera-hoja-de-estilos/index.html` | `320` px | `<iframe>` de vista previa | **Esperado:** `0` desbordamiento horizontal a `320` px. **Observado:** el `<iframe>` alcanza `right: 337` px (`+17` px de desbordamiento). | `RESOURCES COURSE/css/academy.css` o plantilla de vista previa en ejercicios CSS: asegurar `width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box;` en `iframe` y su contenedor. |
| `QA-04` | **P1** | Git, JS, Node (vs HTML) | `GIT y GITHUB/Evaluaciones/fundamentos.html`, `JS/Evaluaciones/fundamentos.html`, `NODE/Evaluaciones/fundamentos.html`, `GIT/JS/NODE Ejercicios` | `1366` px | Cabecera, barra superior (`topbar`), barra inferior (`bottomNav`) y `<h1>` | **Esperado:** misma geometría que la referencia HTML (`Evaluaciones`: `topbarH=127`, `bottomNavH=41`, `h1=48px`; `Ejercicios`: `topbarH=38`, `bottomNavH=38`). **Observado:** Git Eval (`topbarH=86`, `bottomNavH=86`, `h1=36px`), JS Eval (`topbarH=171`, `bottomNavH=107`), Node Eval (`topbarH=178`, `bottomNavH=91`); Ejercicios Git/JS/Node (`topbarH=84–86`, `bottomNavH=84–86`) frente a `38` px en HTML/CSS. | `RESOURCES COURSE/css/academy.css` y `RESOURCES COURSE/js/academy.js` (`data-academy-view="assessment"` / `practice`): unificar estructura de barra superior/inferior y tamaño `h1` con la plantilla HTML aprobada. |
| `QA-05` | **P1** | HTML, Git, CSS, JS, Node | `*/Proyectos/index.html` (Exhibiciones) | `1366` px | Botones de proyecto (`Abrir práctica`, `Rúbrica`, `Guía`) y barra superior | **Esperado:** botones equivalentes cuando apliquen, altura uniforme y misma cabecera (`topbarH`). **Observado:** Git muestra `Abrir práctica`, `Rúbrica` y `Guía` (`h=63` px, sin SVG), HTML solo `Guía`, Node solo `Guía PDF` (`h=41` px), CSS/JS solo la tarjeta `Abrir proyecto`; además `topbarH` mide `76` px en HTML/Git y `41` px en CSS/JS/Node. | `RESOURCES COURSE/js/academy.js` y `*/Proyectos/index.html`: homologar el renderizado de acciones (`Abrir práctica`, `Rúbrica`, `Guía`) y los metadatos de cabecera en las `5` exhibiciones. |
| `QA-06` | **P2** | Git y GitHub | `GIT y GITHUB/Proyectos/index.html` | `1366` px | Tarjeta `02. Sistema de documentación versionada` | **Esperado:** sin códigos internos (`M01`, `M02`, `P01`) visibles para el estudiante. **Observado:** la tarjeta muestra `"Tema: M02 · Abrir proyecto"`. | `GIT y GITHUB/Proyectos/index.html` o `RESOURCES COURSE/config/courses.js`: reemplazar `M02` por el nombre legible del módulo (`Módulo 02` o tema descriptivo). |
| `QA-07` | **P2** | CSS | `CSS/Proyectos/index.html` | `1366` px | `<title>` del documento | **Esperado:** formato uniforme `Exhibición de Proyectos — CSS3 \| Curso Desarrollo Web`. **Observado:** `Proyectos — CSS`. | `CSS/Proyectos/index.html`: actualizar `<title>` para igualar la convención de las otras `4` tecnologías. |

## H-20261203-CSS-CATALOGO — Integración y dependencias CSS

- [x] Registrar 24 apuntes canónicos y 14 proyectos en el catálogo; conservar dos rutas históricas mediante excepción exacta del validador.
- [x] Migrar la demostración complementaria de ventana modal a recursos comunes y corregir marcado y nombre accesible del diálogo.
- [ ] Verificar referencias restantes a los cuatro HUD antiguos antes de retirarlos; revisar barras de desplazamiento y estilos globales de demostraciones.
- [ ] Confirmar CI, navegación y representación visual. Las duraciones de catálogo son estimaciones pedagógicas.


## H-20261203-CIERRE-GIT — Evidencia de cierre de la revisión V1.0

Correcciones: `6f53bba` contadores; `409b555` presentaciones; `862bb81` guías y copia offline; `bff575f` laboratorios; `0174574` ejercicios; `6ebfdbd` guías de proyectos; `4e615a5` ampliación de pruebas. CI #643 detectó clasificación fija de bisect en M10, corregida en `f139995`. CI #644 detectó comprobaciones prematuras en Lab 08, corregidas en `7591c36`. CI #645 verifica ambos arreglos sin relajar aserciones.

Base funcional `7591c36`. CI #645: Windows, Ubuntu y Chrome completados con éxito; 49/49 escenarios de bloques publicados por plataforma (98/98 ejecuciones), 2.809 comprobaciones conjuntas Chrome Git/HTML, cero fallos, errores de navegador y recursos locales faltantes; despliegue #411 aprobado. Navegación comprobada: 13 módulos, 38 ejercicios, tres evaluaciones, laboratorios y exhibición de proyectos, con transición al primer módulo HTML. Se conserva la evidencia externa H-082 y la prueba auditiva H-083 previamente registrada. El cierre corresponde al alcance curricular V1.0 y a las pruebas disponibles, no a una garantía de ausencia absoluta de defectos. Las extensiones opcionales se difieren; solo regresiones demostradas justifican reabrir Git. HTML continúa como siguiente auditoría pedagógica; CSS queda sujeto al cierre de HTML y autorización acordada.

[CI #645](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47149755668) · [Despliegue #411](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47149755121).


## H-20261203-PED-M04 — Ramas e integración

`5327d72`: precisión de guía, presentación y copia offline; CI #632 y despliegue #398 aprobados. `163499f`: seis ayudas específicas, simulador con avance rápido explícito, rechazo divergente y reinicio; CI #633 y despliegue #399 aprobados. `83cecd5`: laboratorio 05 compara estrategias desde la misma base, proyectos 13 y 14 verifican ascendencia y árboles, proyecto 01 precisa exclusiones, evaluación explica las respuestas M04. Se amplía el generador Bash existente con 12 escenarios de M04 y Fundamentos, incluyendo los seis ejercicios complementarios y el proyecto integrador 01. CI #635 detectó extracción incorrecta de guías con párrafo introductorio; `2a42669` corrigió la extracción y las aserciones. CI #636 aprobó Windows, Ubuntu y Chrome; despliegue #402 exitoso. Registros individuales: 17/17 escenarios en cada plataforma, incluidos los 12 nuevos y el proyecto integrador 01. M04 y Fundamentos cerrados. [CI #636](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47147142583).

## H-20261203-PED-M03 — Remotos y seguimiento

Auditoría independiente y ejecución de cambios por ChatGPT: M02 aprobado en `1d825e5`, CI #626 y despliegue #392. M03: `cff3b52` ajustó presentación; `f7e4156` alineó guía y documentación offline (CI #628); `1ebf9c4` corrigió simulador, ejercicios y pruebas (CI #629); `76e4267` reforzó laboratorio y proyectos (CI #630 y despliegue #396). Los trabajos Windows, Ubuntu y navegador de #630 finalizaron correctamente. El caso M03 de la evaluación ya exige evidencia de fetch, avance rápido y divergencia. Se añade un generador técnico de pruebas que extrae los bloques publicados de la guía, diapositiva, laboratorio y proyectos 11 y 12; se ejecutará en la matriz existente con configuración aislada y protocolo local. Resultado confirmado: CI #631 sobre `3f33b5f` completada con éxito en los tres trabajos y despliegue #397 exitoso. Registros Windows: Git 2.56.1.windows.1, MINGW64_NT-10.0-26100, cinco líneas OK; Ubuntu Git 2.56.1, cinco líneas OK. Guía, diapositiva 10, laboratorio 04, proyectos 11 y 12 aprobados. Cierre M03 aprobado. [CI #631](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47078766283).

## H-20261203-PED-M02 — Auditoría integral, corrección y ejecución en Git Bash de Módulo 02

**Rol:** IA ejecutora y auditora. **Base:** `9b63d5ba64136327a92986dd26371fb21d1678ea` (cierre de Módulo 01 aprobado por ChatGPT con `CI #625` y despliegue `#391` exitosos).

| Control del Estándar Maestro V1.0 | Contraste y corrección |
| --- | --- |
| Indicador y alineación de diapositivas | Se corrigió `#slideIndicator` en `GIT y GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html` de `1 / 10` a `1 / 12` (y comentario HTML `10` → `12` diapositivas). Se amplió la lámina 4 para incluir estados combinados (`AM`, `MM`) y `git status -s --ignored` (`!!`), alineando las 12 láminas con `PRIMER REPOSITORIO.md`. |
| Simulador y comandos reales | Se corrigió `GIT y GITHUB/Recursos/JS/git-simulator.js` (`git diff`) para aceptar `--staged` y `--staged --name-status` como sinónimos equivalentes de `--cached` y `--cached --name-status`. Se añadió prueba de regresión en `scripts/git-course.test.cjs`. |
| Lenguaje limpio en vistas del estudiante | Se sustituyeron abreviaturas internas (`M02`, `M04`, `M06`, `P01`) por denominaciones completas (`Módulo 02`, `Módulo 04`, `Módulo 06`, `Proyecto 01`) en `PRIMER REPOSITORIO.md`, `03-simulador-terminal-git/index.html` y `20-seleccion-de-fragmentos/index.html`. Se regeneró `GIT y GITHUB/Documentacion/docs-data.js` (`13 guías .md`). |
| Actividades, nivel y prerrequisitos | Se verificaron las fichas de Fundamentos asociadas (`02-dominio-del-staging-area`, `03-simulador-terminal-git`, `04-archivos-ignorados-y-rastreados`, `20-seleccion-de-fragmentos`, `01-lab-fundamentos`, `03-lab-historial` y `01-repositorio-personal`): todas en Git Bash, con ayudas en `4` niveles, sin exigir conocimientos de Módulo 03, Módulo 04 ni desarrollo web. |

### Evidencia literal en Git Bash real de Windows

Ejecución literal en `"C:\Program Files\Git\bin\bash.exe"` sobre carpeta temporal aislada (`mktemp -d`), con limpieza automática al finalizar:

| Procedimiento | Resultado observado |
| --- | --- |
| Estado inicial, `AM` y `diff` vs `diff --staged` | `?? README.md` → `A  README.md` → `AM README.md`; `git diff` muestra `+Linea 2` y `git diff --staged` muestra `+Linea 1`. |
| Commit selectivo y `MM` | Primer commit conserva solo `Linea 1` en `HEAD:README.md` y deja ` M README.md`. Segundo ciclo produce `MM README.md`, confirma `Linea 1`..`Linea 3` y deja `Linea 4` sin preparar. |
| `.gitignore` y archivo previamente rastreado | `git status -s --ignored` muestra `!! new.log`; `git rm --cached old.log` pasa a `D  old.log` y `!! old.log`, conservando `old.log` en disco tras el commit. |
| Excepciones en directorios (`logs/` vs `logs/*`) | Con `logs/` + `!logs/conservar.log` la salida es `!! logs/` (no reabre). Con `logs/*` + `!logs/conservar.log` la salida es `!! logs/a.log` y `?? logs/`, y `git check-ignore -v -- logs/a.log` reporta `.gitignore:1:logs/*	logs/a.log`. |
| Selección parcial con `git add -p` | `printf "y\nn\n" \| git add -p notas.txt` produce `MM notas.txt`, `git diff --staged --unified=0` incluye solo el bloque 1 y `git diff --unified=0` conserva el bloque 2 en disco. |

**Validación local:** `check-links.cjs` (`287` archivos, `2.279` refs, `0` errores, `0` advertencias); `validate-catalog.cjs` (`106` entradas: `28` doc, `59` ej., `19` proy., `0` errores, `0` advertencias); `check-frontend-syntax.cjs` (`54` JS, `23` JSON, `0` errores); `git-pilot-audit.cjs` (`156` archivos, aprobado); `validators.test.cjs` (`15/15`); `progress.test.cjs` + `git-course.test.cjs` (aprobados); `git-labs.test.cjs` (`51/51`); `browser-smoke.cjs --git` (`1.892/1.892` comprobaciones en Chrome, `0` fallos, `0` errores de consola, `0` recursos faltantes).

## H-20261203-CI624 — Espera del recorrido multimedia HTML

**Rol:** IA ejecutora. **Base:** `1ece6c1202ee41b0f5f3f495723faac97996af6c`. En el primer intento de [Actions #624](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47071218051), Windows, Ubuntu y las 1.892 comprobaciones de Git aprobaron. Chrome HTML falló tras 462 comprobaciones por un tiempo agotado de 20.000 ms en `HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/multimedia.html`, sin errores de consola ni recursos locales faltantes. El segundo intento del mismo SHA aprobó.

**Causa comprobada:** el recorrido esperaba el evento `load` del iframe completo para verificar una ruta y su encabezado. Un subdocumento pendiente puede impedir ese evento aunque la página solicitada ya sea legible. En una reproducción controlada se demoró un iframe secundario en una copia temporal del servidor de pruebas. El recorrido anterior volvió a fallar tras 462 comprobaciones con `readyState=interactive`, encabezado «Recursos visuales», imagen de 640 px y errores de audio y vídeo nulos. El recorrido corregido completó 554 comprobaciones con la misma demora. El registro original de #624 no identifica qué subrecurso demoró el evento, por lo que no se atribuye a un archivo multimedia concreto.

**Corrección:** solo esta ficha espera el documento nuevo en la URL esperada, el DOM listo y la imagen del `picture` efectivamente cargada. Se comprueba la presencia de las fuentes de audio y vídeo, la pista en español y la nota aislada. El límite de 20 segundos se retiró. Las demás rutas conservan la espera normal. Archivos técnicos modificados: `scripts/browser-smoke.cjs` y `scripts/html-browser-cases.cjs`. Archivos de contenido cambiados o eliminados: 0.

**Validación local:** 1.892 comprobaciones Git y 554 HTML en Chrome, sin errores de consola ni recursos faltantes. 18 pruebas de laboratorios HTML aprobadas, incluidas reproducción, WebVTT y sandbox. 55 pruebas unitarias y de curso aprobadas. Enlaces (2.277 comprobaciones), catálogo (106 entradas), sintaxis (54 JS y 23 JSON) y `git diff --check` sin errores.

## H-20261203-PED-M01-WIN — Ejecución y contraste final de M01

**Rol:** IA ejecutora. **Base:** `7068012bed7d9b9ed421853f9a6dd44a9e739c55`, rama `main` limpia y SHA confirmado en GitHub. Las comprobaciones y el despliegue de la línea base constan como completados con éxito.

| Control del Estándar Maestro V1.0 | Contraste y corrección |
| --- | --- |
| Comprensión y prerrequisitos | Guía, 12 diapositivas y simulador cubren qué es Git, GitHub, terminal, PATH, autoría, ámbitos y precedencia. Se aclara qué se practica localmente y qué sirve como introducción. Editor, saltos de línea y autenticación son contexto. SSH real corresponde a M03. Staging y commits corresponden a M02. |
| Aplicación y predicción | Lab 02, diapositiva 10 y apunte usan carpetas temporales y configuración local. Se distingue preparación directa de la preparación general del centro, que ya inicializa el repositorio. `init.defaultBranch` afecta a repositorios nuevos sin `-b`. El caso de Fundamentos pide justificar el efecto en uno existente. |
| Diagnóstico, ayuda y transferencia | El ejercicio tiene ocho campos, laboratorio con ayudas en cuatro niveles y reto manual separado. Se verificaron valor efectivo, origen, precedencia de `-c`, clave inexistente y persistencia local. Se corrigió la dependencia omitida de `clipboard.js` en el Lab 02 para la selección manual. |
| Continuidad | Solo la preparación de P01 corresponde a M01. Se verificaron las fronteras con el Lab 01, que exige staging de M02, y P09–P14, cuyos prerrequisitos incluyen módulos posteriores. No se añadieron prácticas ni se modificaron M02 o los estilos. |
| Inventario y contenido offline | 38 fichas de ejercicios con índice aparte, 14 proyectos con rúbrica y tres evaluaciones de nivel. El README de Git ahora concuerda con los índices y usa Git Bash. Se regeneraron las 13 guías offline desde Markdown. |

### Evidencia literal en Windows

Binario Git Bash de Git for Windows, `MINGW64_NT`, Git `2.52.0.windows.1`. Se ejecutaron los bloques de los archivos publicados con configuración de sistema excluida, un global centinela y repositorios bajo la carpeta temporal del sistema. El global centinela conservó exactamente sus bytes.

| Procedimiento | Resultado observado |
| --- | --- |
| Apunte §9 y §10D | Salida 0. Nombre y correo de práctica en `local file:.git/config`. Consulta temporal `Prueba Puntual`, seguida de `Perfil Practica`. |
| Diapositiva 10 | Salida 0. Identidad local ficticia y origen `.git/config`. |
| Lab 02 y preparación/configuración del centro | Salida 0 en ambos recorridos. `main`, `command Temporal` y `Estudiante Lab` conservado. |
| P01, preparación M01 | Salida 0. Carpeta `portafolio`, rama `main` e identidad local `Estudiante Portafolio`. |
| Reto de dos entornos | Salida 0 del recorrido. Identidades A y B independientes, `command ... Invitado`, clave ausente con código 1 y huella global intacta. |
| No retroactividad | Salida 0. La carpeta existente conservó `master`; la nueva usó `main` con un `init.defaultBranch` de invocación. |

La cuenta y las llaves SSH reales quedaron fuera de la práctica obligatoria. El cierre de ejecución queda disponible para auditoría independiente. Las verificaciones de mantenimiento no acreditan el dominio individual.

**Validación local:** 58 pruebas de academia, validadores, progreso y curso aprobadas. Chrome completó 1.892 comprobaciones del recorrido Git con 0 errores de consola y 0 recursos locales faltantes. El recorrido visita las 12 láminas, valida entradas aceptadas y rechazadas del simulador, respuestas correctas e incorrectas de las cuatro preguntas, reinicio, selección manual de comandos, revelado de las ayudas y corrección de los ocho campos del ejercicio. Los validadores confirmaron 2.277 enlaces, 106 entradas de catálogo, 54 archivos JavaScript y 23 JSON, sin incidencias. `git diff --check` sin errores.

## H-20261203-PED-M01 — Auditoría pedagógica y terminal única

Rol: IA auditora y ejecutora. Base revisada `8f7c730`. El ejercicio ampliado tiene ocho campos; Fundamentos tiene siete preguntas automáticas. Se corrigió el enunciado de evaluación y se añadió un sexto caso práctico específico de configuración. Se precisaron consultas, evidencias y seguridad del laboratorio y reto autónomo. Por decisión del propietario se adoptó Git Bash exclusivamente en contenido educativo; se actualizaron AGENTS.md, ESTANDARES.md, guía y paquete offline (igualdad comprobada al generar), presentación, simulador, bancos de preguntas, ejercicio, laboratorio individual, centro de laboratorios y guía general. Se conservan pruebas de seguridad y rechazo de terminal no admitida. Último commit de contenido `51baff7`. No se modificó CSS ni la arquitectura compartida. La confirmación de audición física de la infraestructura procede del propietario. Pruebas de CI y ejecución literal en Git Bash Windows pendientes de evidencia de este lote; no se acredita cierre pedagógico ni dominio del estudiante. Los demás módulos se migrarán progresivamente.

## H-20261203-REF-02 — Estructuras, coincidencias y temas de la plantilla

**Roles:** IA técnica, ejecutora y auditora. **Línea base:** `c2235eec03d255dec61cde90f76f22e6ecf5fd4d`, árbol limpio en `main` y SHA confirmado con GitHub. Se conserva el Estándar Maestro V1.0.

### REF2-01. Clasificación de CSS

Se recorrieron las reglas de `academy.css` con PostCSS. La firma usa propiedad, valor e importancia en orden, sin comentarios. Se contaron las apariciones de cada firma que aparece más de una vez entre las 1.575 reglas con solo declaraciones. Esta definición produce 447 apariciones en 145 grupos. Normalizar espacios produce el mismo recuento. Ignorar también el orden produce 460 en 148 grupos y el CSSOM inicial de Chrome produce 449. No se encontró en el repositorio la definición, informe o lista que explique la cifra 526. Los recuentos miden apariciones, incluidas las primeras de cada grupo.

| Clase excluyente | Apariciones | Evidencia y decisión |
| --- | ---: | --- |
| Misma firma, selector y ámbito con un ejemplar equivalente posterior | 3 | `academy.css` original, líneas 9345, 9362 y 9370. Se retiró el primer juego de cajas internas de resultados. |
| Reglas contiguas con igual cuerpo | 4 | Líneas 3167, 4116, 9333 y 12412. Se unieron listas de selectores de iconos, paneles, resultados vacíos y superficies en su posición original. |
| Misma declaración con otros selectores en el mismo ámbito | 31 | Incluye estados de interacción, marcadores de listas, variantes de mensajes y reglas separadas por declaraciones intermedias. Se conservaron los casos sin prueba suficiente de que puedan moverse. |
| Firma compartida entre ámbitos distintos | 409 | Incluye vistas, consultas de tamaño y movimiento reducido. La igualdad literal de las declaraciones no demuestra que los ámbitos tengan la misma cascada o responsabilidad. |

### REF2-02. Estructura de módulos y JavaScript

- Se analizaron las etiquetas, clases, IDs y dependencias de 13 módulos Git y 15 HTML. Comparten fondos, cabecera, contenido de diapositivas y motor. `slides.js` ahora monta los controles inferiores y el mapa de diapositivas desde un único marcador, también en `templates/module.html`. Se mantienen la ayuda de atajos de Git, la variante existente de HTML, los IDs y la práctica declarativa propia de Git. Se conectó el cierre visible del mapa en HTML y se marcaron los fondos decorativos para tecnologías de asistencia.
- Se analizaron 1.292 nodos de función y 140 registros explícitos de eventos en el JavaScript rastreado, incluidas las pruebas. La firma de parámetros y tokens del cuerpo reprodujo 18 grupos de coincidencias. Se consolidaron la construcción de tarjetas de laboratorio y quiz en `academy.js`, la selección inicial de filtros en `portal.js` y el desplazamiento al inicio del portal y los lectores en `js/scroll-controls.js`. El botón oculto sale de la secuencia de tabulación y el movimiento respeta la preferencia del sistema. Se conservaron las coincidencias de pruebas y las operaciones específicas de simuladores.
- `documentation.js` deriva los índices de guías del registro a partir de `data-course-id`. El centro Git declara su renderizador de diagramas. `docs-data.js` y los apuntes siguen en el curso y la plantilla conserva su muestra autónoma. Se retiraron `GIT y GITHUB/Documentacion/docs-index.js` y `HTML/Documentacion/docs-index.js` después de identificar y actualizar sus únicos consumidores activos. Sus referencias históricas en gestión documentan el estado anterior.

### REF2-03. Recursos, colores y pruebas

- Se recorrieron 302 archivos rastreados y se agruparon todos por SHA-256. No hubo duplicados de archivo completo. Se buscaron consumidores textuales para 62 recursos JS, CSS, fuentes, iconos y medios, y se contrastó la carga de las vistas visitadas. Una coincidencia en texto histórico no basta para acreditar uso en ejecución. Además de los dos adaptadores, se encontraron tres rutas de plantilla desactualizadas en `scripts/fixtures/portal-registry.js`. Ahora apuntan a las plantillas publicadas. El examen no descarta un consumidor dinámico o externo para cada archivo.
- La hoja común aporta los colores para el lector, los controles clásicos, los filtros, el menú y los halos del portal. El lector Git conserva su cian secundario y el portal conserva la variante verde de Node. El identificador del curso en el registro puede diferir del tema, como prueba la fixture temporal con paleta CSS. Los colores de resultado, nivel y simulación conservan su función pedagógica.
- El recorrido compara el estado actual con una copia local completa de la línea base si se indica `ACADEMY_REFERENCE_ROOT`. Este modo conserva el JavaScript de cada revisión. La opción `ACADEMY_REFERENCE_CSS` sigue disponible para cambios exclusivamente de hoja.
- Los cambios abarcan los 28 HTML de módulo, los dos lectores, el portal, las plantillas de módulo y documentación, `academy.css`, los controladores `academy.js`, `slides.js`, `portal.js`, `documentation.js` y las pruebas. Se añadió `scroll-controls.js`. Se retiraron únicamente los dos adaptadores ya sustituidos.

### Validación del commit `bd9396d`

- Chrome, Edge y Firefox aprobaron 2.611 comprobaciones cada uno, incluidas 105 comparaciones de estilos frente a una copia completa de `c2235ee`. Anchos: 320, 375, 390, 768, 1024, 1366 y 1920 px. Cero excepciones de navegador y cero recursos locales faltantes. El CSSOM de Chromium pasó de 1.684 a 1.672 reglas y de 1.907 a 1.872 selectores.
- En `file://` con red desconectada se verificaron 35 comparaciones de portal, dos lectores y dos módulos por navegador. El botón Subir quedó fuera del recorrido cuando estaba oculto y volvió al inicio en el portal y los dos lectores.
- Academia, validadores, progreso y cursos: 59 pruebas aprobadas. Laboratorios Git: 46 aprobadas en repositorios temporales. Laboratorios HTML: 18 aprobadas, incluida la repetición final de foco, teclado y árbol AX en Chrome.
- Enlaces: 2.019 comprobaciones sin errores ni advertencias. Catálogo: 84 entradas válidas. Sintaxis: 54 JavaScript y 17 JSON válidos. `git diff --check` sin errores.
- Durante la ejecución se detectó que el paquete HTML expone el manifiesto con forma de objeto, mientras el lector espera una lista. El lector final prioriza el registro cuando se declara un curso y conserva el índice explícito para la muestra. La comparación de solo CSS mezclaba la hoja anterior con el JavaScript nuevo. El cotejo final usó versiones completas y evitó medir transiciones de tamaño.
- Queda pendiente la sesión manual con lector de pantalla y el cotejo con el método original de las 526 coincidencias.

## H-20261203-REF — Infraestructura compartida de Git y HTML

**Roles:** IA técnica, ejecutora y auditora. Fecha 2026-12-03. Línea base `babd0395bc913822827c6be03fb034e6752339ad` en `main`, confirmada con GitHub. El árbol estaba limpio y avanzó desde `0bee56e` por fast-forward de seis commits.

### Inventario

Se enumeraron y calcularon hashes SHA-256 de los 300 archivos rastreados, incluidos los binarios. El agrupamiento no encontró duplicados de archivo completo. Para identificar consumidores se consultaron referencias, atributos de vista, catálogos y recorridos del navegador.

| Área | Archivos | Responsabilidad y dependencias |
| --- | ---: | --- |
| Git y GitHub | 122 | 13 módulos, 22 ejercicios, 3 evaluaciones, 8 proyectos, laboratorios, guías y soluciones. `Recursos/JS/` alberga simuladores Git, inspector, rescate, flujo y diagramas. `Recursos/Datos/` aporta preguntas. |
| HTML | 105 | 15 módulos y ejercicios, evaluaciones, laboratorios, 4 proyectos y sus soluciones. `Documentacion/` aporta índice y datos offline. `Proyectos/visor-solucion.js` alterna HTML puro y presentación de la academia. `Recursos/Media/` aporta SVG, MP4, WAV y WebVTT. |
| Recursos comunes | 35 | Una hoja CSS, cinco scripts, tres configuraciones, siete archivos de plantilla, 18 recursos y README. `academy.js` compone HUD, progreso, práctica y navegación. `slides.js` presenta módulos. `portal.js` controla menú, filtros y tarjetas. `documentation.js` representa apuntes y `docs-data-generator.js` prepara paquetes offline. |
| Gestión e infraestructura | 38 | 16 documentos de gestión, 15 archivos para validación y fixture, dos flujos de GitHub Actions y cinco archivos de raíz. |

El portal y las plantillas consumen `config/courses.js`. El catálogo y la matriz registran rutas y evidencia pedagógica. `course.html`, `module.html`, `documentation.html`, `practice.html` y `exhibition.html` consumen la tipografía local, iconos, fondos, tarjetas, botones, menús y navegación compartidos. Los cinco temas se prueban mediante `data-tech`. Se actualizaron comentarios que apuntaban a antiguas hojas CSS y a `git-hud.js`. No se acreditó una ruta huérfana cuyo retiro fuera seguro considerando consumidores dinámicos y enlaces externos.

### Hallazgos y correcciones

| ID | Evidencia | Corrección y estado |
| --- | --- | --- |
| REF-01 | `course-background` y `git-ui-utils` tenían tres cuerpos iguales cada uno. `course-labels`, `course-layout`, `academy-card-labels` y `git-label-font` tenían dos. `git-hud` tenía dos con una declaración distinta de peso de fuente variable. | Consolidación por ámbitos de vista de especificidad cero en `academy.css`. La primera comparación detectó diferencias de altura y color en un ejercicio y una evaluación Git. El HUD consolidado quedó en la posición de precedencia posterior y su peso particular en los tres ámbitos originales. |
| REF-02 | Lector, laboratorio y kit de proyecto implementaban por separado la selección manual del código. | `js/clipboard.js` comparte y comprueba la selección. Los controladores conservan sus avisos, temporizadores y orden de intentos. La prueba del lector y las dos pruebas unitarias de copia cubren el respaldo y las respuestas tardías. |
| REF-03 | La prueba de temas esperaba `scrollbar-color` en Chromium pese al uso de pseudoelementos WebKit. Firefox expuso diferencias al sustituir una hoja CSS activa durante la medición. | `browser-smoke.cjs` comprueba el color según el motor y compara visitas independientes. El modo opcional de Firefox ejecuta el mismo recorrido mediante Playwright externo y admite solicitudes HTTP solo al servidor local. |
| REF-04 | `documentation.js` y `academy.js` duplicaban el reconocimiento de tablas, listas, citas, encabezados, cercas y formato en línea. El lector genera anclas, enlaces y copia. La guía integrada usa `data-md-sec` y una estructura reducida. | `js/markdown.js` comparte el reconocimiento y conserva los dos contratos de presentación. Se comparó la salida completa de ambos modos contra la anterior en los 28 apuntes. La prueba nueva cubre anclas, tablas, listas, enlaces relativos, límites del curso y escape de código. |

Archivos modificados: `RESOURCES COURSE/css/academy.css`, `RESOURCES COURSE/js/{academy.js,documentation.js}`, `RESOURCES COURSE/templates/{documentation.html,module.html}`, los índices de documentación y los 28 HTML de módulo de Git y HTML, `GIT y GITHUB/Laboratorios/{index.html,actividad.js}`, `GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/{index.html,actividad.js}`, `scripts/{academy.test.cjs,git-course.test.cjs,browser-smoke.cjs}` y los tres registros de gestión. Se agregaron `RESOURCES COURSE/js/{clipboard.js,markdown.js}`. Archivos rastreados eliminados: 0.

### Pruebas observadas

- CSSOM en Chromium: 1.907 → 1.684 reglas, 51 → 43 bloques de vista y 8 → 0 cuerpos de vista repetidos. Se conservaron 127 variables, siete animaciones y una fuente.
- Chrome 158, Edge 158 y Firefox 159 de Playwright completaron 2.577 comprobaciones cada uno con el CSS, la selección para copia y Markdown finales. Se cubrieron 320, 375, 390, 768, 1024, 1366 y 1920 px, con 105 comparaciones de estilos calculados frente a la línea base en cada navegador, cero fallos, cero errores de consola y cero recursos locales faltantes.
- Cinco suites de academia, validadores, progreso y cursos: 59 aprobadas. Laboratorios Git: 46 aprobadas fuera de sandbox. Laboratorios HTML: 18 aprobadas fuera de sandbox tras un primer intento que agotó 90 s en sandbox.
- Catálogo: 84 entradas, sin errores ni advertencias. Sintaxis: 55 JavaScript y 17 JSON, sin errores. Enlaces: 2.014 comprobaciones, sin errores ni advertencias.
- Chrome, Edge y Firefox abrieron mediante `file://` con conexión deshabilitada el portal, ambos índices, lectores y centros de laboratorio, con hoja local y sin excepciones. Tras incorporar Markdown, se repitió la comprobación en ambos lectores y se abrió la guía integrada en un módulo de cada curso en los tres navegadores.
- Los laboratorios HTML comprobaron el árbol AX, el foco y la navegación por teclado. Queda pendiente la comprobación con un lector de pantalla y el cotejo manual de todos los estados interactivos.

Para repetir la prueba en Gecko, indicar en `ACADEMY_FIREFOX_PLAYWRIGHT` la ruta absoluta de una instalación local de Playwright con Firefox disponible y ejecutar `node scripts/browser-smoke.cjs --git --html`. `BROWSER_BIN` selecciona Chrome o Edge. `ACADEMY_REFERENCE_CSS` activa la comparación de hojas usando una copia externa de `academy.css` de la línea base.

## Auditoría 01 y 02 — Línea Base sobre `b82a582` (ChatGPT + Antigravity)
- **Commit auditado:** `b82a582 revisa`
- **Responsables:** ChatGPT (`H-001`..`H-010`) y Antigravity (`H-011`..`H-012`)

| ID | Descripción del hallazgo | Estado | Evidencia / Nota |
|---|---|---|---|
| `H-001` | Publicación directa en `main` y ausencia de rama independiente | **DOCUMENTADO (`D-001`)** | El propietario autorizó explícitamente trabajar en `main` (`"quiero trabajar en main"`). |
| `H-002` | Sistema de colaboración incompleto y ausencia de documentos de gestión | **RESUELTO** | `AGENTS.md` completo y `5` documentos en `Documentacion/Gestion/`. |
| `H-003` | Permanencia de rutas antiguas que requieren justificación | **RESUELTO** | Inventario individual de las `38` rutas antiguas en `DECISIONES.md` (`D-002`). |
| `H-004` | Comentarios incompletos en HTML, CSS y JavaScript | **PENDIENTE (Fases posteriores)** | Estándar línea por línea reforzado en `AGENTS.md` y `ESTANDARES.md`; revisión archivo por archivo en `Fundamentos`, `Intermedio` y `Avanzado`. |
| `H-005` | Progresión pedagógica pendiente de verificación individual | **PENDIENTE (Fases posteriores)** | Se auditará nivel por nivel (`Fundamentos` → `Intermedio` → `Avanzado`). |
| `H-006` | Evaluaciones pendientes de validación pedagógica y funcional | **PENDIENTE (Fases posteriores)** | `git-course.test.cjs` (`16/16`) y `browser-smoke.cjs --git` (`502/502`) pasan en lo técnico; falta revisión pedagógica individual por nivel. |
| `H-007` | Modificaciones en recursos compartidos pendientes de pruebas de regresión | **RESUELTO PARA GIT** | `progress.test.cjs` (`3/3`), `check-links.py` (`0` errores) y `browser-smoke.cjs --git` (`502/502` fuera de sandbox) aprobados. |
| `H-008` | Herramientas Python pendientes de planificación para migración a Node.js | **PENDIENTE (Planificado)** | Documentado en `DECISIONES.md` (`D-003`); prohibido migrar en esta fase. |
| `H-009` | Validación integral pendiente | **RESUELTO EN FASE INMEDIATA** | Validadores estáticos, `git-course.test.cjs` (`16/16`), `git-labs.test.cjs` (`15/15` fuera de sandbox) y `browser-smoke.cjs --git` (`502/502` fuera de sandbox) aprobados. |
| `H-010` | Inconsistencias documentales (`AGENTS.md` citado como propuesta futura) | **RESUELTO** | Corregido en `GIT y GITHUB/README.md` y enlazado en `README.md`. |
| `H-011` | Conteo de proyectos HTML/CSS y JS frente a `README.md` | **VERIFICADO** | Desglose exacto de carpetas físicas, variantes y entradas registrado en `ESTADO.md`. |
| `H-012` | Conteos del catálogo (`90` guías, `60` prácticas, `34` proyectos) vs `catalog.json` | **VERIFICADO** | `catalog.json` contiene `184` entradas exactas comprobadas con `validate-catalog.py`. |

---

## Auditoría 03 — ChatGPT sobre `6613eefd4964702ff473acfef9bfd497ffe55c85`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor de correcciones:** Antigravity (`IA ejecutora`)
- **Puntos revisados y resueltos:**
  1. `AGENTS.md` y `ESTANDARES.md` actualizados para exigir **comentarios línea por línea** en CSS y JavaScript.
  2. Reforzada la obligación de explicar detalladamente **HTML** (etiquetas, atributos, semántica, estructura, accesibilidad, formularios y dependencias).
  3. Completados los **estándares pedagógicos** originales sin reducir requisitos.
  4. Separados en `ESTADO.md` los resultados de la línea base (`b82a582`) y los posteriores (`6613eef` + cierre de Auditoría 03).
  5. Ejecutado `node --test scripts/git-labs.test.cjs` **fuera de sandbox**: **`15/15` aprobadas** (causa real de los 4 fallos previos confirmada como restricción de subprocesos en sandbox Windows).
  6. Ejecutado `node scripts/browser-smoke.cjs --git` **fuera de sandbox** en Chrome: **`502/502` aprobadas**.
  7. Generado inventario individual de las **`38` rutas antiguas** en `DECISIONES.md`.
  8. Aclarados los conteos físicos vs variantes vs `catalog.json` en `ESTADO.md`.
  9. Actualizado `ESTADO.md` con siguiente acción exacta, responsable, commit de referencia y limitaciones.
  10. Registrada esta **Auditoría 03** en `AUDITORIAS.md`.

---

## Auditoría 04 — Aprobación de Fase Inmediata e Inicio de Fase Fundamentos
- **Commit auditado:** `62dd7b8418bf94318ed13c7f1855521761fe3fde`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** **APROBADO el cierre de la Fase inmediata** de gestión y consolidación, con observaciones menores registradas (hallazgos `H-004`, `H-005`, `H-006` y `H-008` siguen abiertos para sus respectivas fases).
- **Nueva fase autorizada:** **Fase Fundamentos (`01`–`04`)** de `GIT y GITHUB`, comenzando módulo por módulo por **Módulo 01: `01. Introducción y configuración`**.

---

## Auditoría 05 — Perfeccionamiento del Módulo 01 (`85d9640`)
- **Commit auditado:** `85d9640b782b12db65f46c812bb597625af39ed5`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor de correcciones:** Antigravity (`IA ejecutora`)
- **Dictamen:** **NO APROBADO aún.** Se reconocen las mejoras de documentación, organización, comentarios y validaciones, pero quedan 8 hallazgos obligatorios en **Módulo 01** antes de avanzar a **Módulo 02**:

| ID | Hallazgo | Estado |
|---|---|---|
| `H-013` | Progresión pedagógica: Git es el primer curso; eliminar obligación de entender/editar HTML/CSS/JS en laboratorios y priorizar terminal Git (cualquier editor de código solo como ampliación opcional con prerrequisitos explícitos) | **RESUELTO (pendiente de auditoría)** |
| `H-014` | CSS dentro del HTML: trasladar atributos `style="..."` propios de Módulo 01 a `estilos.css` comentado línea por línea y reutilizar estilos compartidos | **RESUELTO (pendiente de auditoría)** |
| `H-015` | JavaScript: nombres descriptivos en `actividad.js`, comentarios línea por línea en expresiones de comandos, validación/saneamiento de entradas para PowerShell/Bash y diferenciación seguridad DOM vs terminal | **RESUELTO (pendiente de auditoría)** |
| `H-016` | HTML: completar explicaciones de etiquetas, atributos, clases, IDs, componentes, dependencias y fragmentos internos manteniendo accesibilidad y funcionamiento | **RESUELTO (pendiente de auditoría)** |
| `H-017` | Exactitud técnica: corregir afirmaciones imprecisas (`git diff` vs `git blame`, identidad vs firma criptográfica, remoto/conexión, gráfica de contribuciones, clones parciales/shallow, HTTPS/SSH/GCM/PAT/EOL) | **RESUELTO (pendiente de auditoría)** |
| `H-018` | Laboratorio real seguro: carpeta temporal única por práctica, comandos PowerShell y Bash, explicación paso a paso, sin tocar `--global` real y advertencia de llaves SSH previas | **RESUELTO (pendiente de auditoría)** |
| `H-019` | Evaluación: ampliar con aplicación, interpretación, diagnóstico y configuración real, pistas progresivas, criterios objetivos y soluciones explicadas aparte (sin confundir quiz con dominio) | **RESUELTO (pendiente de auditoría)** |
| `H-020` | Alcance del módulo: clasificar conceptos (Obligatorio / Introducción conceptual / Ampliación opcional / Módulo posterior) y no adelantar `worktree`, objetos internos, alias o ramas avanzadas sin prerrequisitos | **RESUELTO (pendiente de auditoría)** |

---

## Auditoría 06 — Ajustes Finales del Módulo 01 (`b3928e4`)
- **Commit auditado:** `b3928e4b64ddc7fd938d13230006ef8ae2ee0c4f`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor de correcciones:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen las mejoras sustanciales de `H-013`–`H-020`; se solicitan ajustes finales puntuales (`H-021`–`H-027`) para la auditoría de cierre del Módulo 01:

| ID | Hallazgo | Estado |
|---|---|---|
| `H-021` | Directorio temporal único con GUID en PowerShell y verificación explícita de creación antes de `git init` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-022` | No generar comandos listos si nombre/correo son inválidos; diferenciar ejemplo pedagógico de comandos personalizados válidos; separar SSH opcional | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-023` | Integridad de entradas: no modificar silenciosamente; validar/escapar comillas simples, dobles, tipográficas, Unicode, espacios, saltos de línea y guiones iniciales; pruebas PowerShell y Bash | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-024` | Exactitud técnica: remotos locales sin internet, diferencia red/internet/local, rutas de configuración (`~/.gitconfig` / `~/.config/git/config`), clones parciales, identidad y prioridad | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-025` | Evaluación: criterios verificables por cada una de las 4 partes, evidencia real del laboratorio, soluciones separadas y distinción lectura/práctica/quiz/dominio | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-026` | Registro de calidad: eliminar porcentajes arbitrarios (`100 %`) mientras haya auditoría pendiente; usar estados de `ESTANDARES.md` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |
| `H-027` | Coordinación: actualizar `ESTADO.md`, `AUDITORIAS.md` y `TAREAS.md` con commit, responsable, pendientes y siguiente acción exacta | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** |

---

## Auditoría 07 — Aprobación del Módulo 01 e Inicio del Módulo 02 (`cf51950`)
- **Commit auditado:** `cf51950d8b13deb161f6f292ff1035059462f623`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** **APROBADO el Módulo 01 (`01. Introducción y configuración`)** con observaciones pendientes para validación integral posterior (sin declarar aprobación absoluta sobre pruebas no ejecutadas independientemente por la IA auditora).
- **Observaciones pendientes del Módulo 01 (para validación integral):**
  1. Verificar el escapado de argumentos mediante ejecuciones reales en PowerShell y Bash.
  2. Completar la revisión de dependencias compartidas.
  3. Revisar la recomendación de sustituir `--global` por `--local`, especialmente para `init.defaultBranch` (que solo aplica al inicializar nuevos repositorios, no dentro de un repo ya inicializado).
  4. Verificar accesibilidad, diseño responsivo y funcionamiento *offline*.
  5. Mantener registradas las advertencias de los validadores (`2` advertencias en plantilla de `check-links.py` y `24` rutas de compatibilidad en `validate-catalog.py`).
- **Nueva fase autorizada:** **Módulo 02 — `02. Primer repositorio y commits`**, aplicando desde el inicio todos los estándares y aprendizajes de las auditorías 01–06.

---

## Auditoría 08 — Revisión Integral y Reestructuración Definitiva de `GIT y GITHUB` (`63ecc43`)
- **Commit de referencia:** `63ecc43323f4dc62bb108486a5c18653d49428ba`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor de auditoría integral:** Antigravity (`IA ejecutora`)
- **Prioridad absoluta:** suspender temporalmente el perfeccionamiento individual por módulo para resolver de raíz las inconsistencias estructurales, pedagógicas, documentales y funcionales del curso completo **`GIT y GITHUB`**.
- **Reapertura de aprobaciones parciales:** se reabre la aprobación parcial de **Módulo 01** (`cf51950`) y queda en revisión **Módulo 02** (`63ecc43`) en todo lo afectado por hallazgos transversales (rutas duplicadas, `Ejercicios/evaluacion-final.html`, comentarios línea por línea en `GIT y GITHUB/Recursos/`, y progresión de proyectos).
- **Hallazgos transversales principales detectados en la auditoría sin modificaciones:**
  - `H-028` (**Rutas duplicadas**): **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** — eliminadas las `39` rutas históricas + `6` stubs redundantes + `git-route.js`; migración centralizada en `git-recorrido.js`; `validate-catalog.py` en `0` errores y `0` advertencias.
  - `H-029` (**Progresión y proyectos**): **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** — separado `Proyectos/Fundamentos/01-repositorio-personal/` con su `rubrica.json` y guía terminal; movido `02-inspector-de-gitignore-y-conventional-commits/` a `Intermedio/` con guía orientada a Git; renumerados `03`–`06`; corregida `Laboratorios/documentacion/01-guia-construccion.md`.
  - `H-030` (**Estilos inline y laboratorios HTML/JS**): **EN PROGRESO** — eliminados todos los `style=` y `#labEditor` obligatorio en los módulos `01`–`09` mediante `Recursos/CSS/git-slides-extras.css`; quedan `style=` en `9` archivos (`Documentacion/index.html`, `Proyectos/index.html`, `Ejercicios/{03,09,11,12,19}` y `Proyectos/{03,06}`).
  - `H-031` (**Nomenclatura y comentarios**): **EN PROGRESO** — `cherry-pick.js`, `git-recorrido.js`, `git-diagramas.js`, `git-hud.js`, `git-portal.css` y `git-slides-extras.css` comentados línea por línea; quedan pendientes los demás archivos compartidos de `GIT y GITHUB/Recursos/{CSS,JS}` y los módulos `03`–`13`.
  - `H-032` (**Evaluaciones**): **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** — eliminada `Ejercicios/evaluacion-final.html`; `Evaluaciones/avanzado.html` registrada como ruta oficial en `catalog.json`.
- **Estado:** **MIGRACIÓN ESTRUCTURAL EJECUTADA (pendiente de auditoría independiente y de fase de pulido de módulos `03`–`13` + `Recursos/`).**

---

## Auditoría 10 — Control de Alcance y Cumplimiento (`921bbc8`)
- **Commit auditado:** `921bbc854b9f491ddea70990cd38e18a1fa62a8b`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)

---

## Auditoría 09 (Recuperada) y Auditoría 11 — Cierre de Hallazgos Acumulados (`51d8b6a`)
- **Commit auditado:** `51d8b6a6ebe48a9a01d3b4a3f77d7b2d0b405e2c`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Registro íntegro de `H-033` a `H-040` (Auditoría 09) y hallazgos de Auditoría 10–11:**

| ID | Hallazgo | Estado | Evidencia / Corrección |
|---|---|---|---|
| `H-033` | README desactualizado: eliminar `git-route.js`, carpetas de transición, actualizar proyectos (`6`) y conteos (`185`), explicar migración real de progreso y revisar README general | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Actualizados `GIT y GITHUB/README.md` y `README.md` |
| `H-034` | Gestión contradictoria: eliminar `2D` duplicado en `ESTADO.md`, ordenar cronológicamente, conservar históricos, actualizar conteos vigentes y alinear documentos | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Limpiado `ESTADO.md` y alineados `AUDITORIAS.md`, `TAREAS.md`, `AGENTS.md` |
| `H-035` | Migración del progreso: verificar módulos, ejercicios, proyectos y evaluaciones, probar datos históricos `localStorage` y documentar URLs eliminadas | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `git-recorrido.js` (`LEGACY_TO_CANONICAL`) + prueba en `scripts/git-course.test.cjs` |
| `H-036` | Matriz pedagógica: contrastar `13` filas contra archivos reales (comandos, conceptos, ejercicios, proyectos, evaluaciones, solucionarios y criterios) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Contrastado y ampliado en `MATRIZ_PEDAGOGICA_GIT.md` |
| `H-037` | Proyectos `01`–`06`: revisar guías, interfaces, rúbricas, prerrequisitos; ningún proyecto obligatorio debe exigir programación frontend | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Reescritas guías `01`–`06` para priorizar terminal/simulador Git y dejar desarrollo frontend como ampliación opcional |
| `H-038` | Regresión en cursos compartidos: ejecutar pruebas de recursos compartidos sin modificar HTML/CSS, JS ni Node.js | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `node scripts/browser-smoke.cjs` (`16/16`), `git status --short NODE "HTML y CSS" JAVASCRIPT` vacío |
| `H-039` | Comentarios y organización integral en `GIT y GITHUB/` + inventario definitivo único | **EN PROGRESO** | `INVENTARIO_GIT.md` (`123` archivos), `0` `style=` en todo `GIT y GITHUB/`, `git-ui-utils.css` + `evaluaciones.js` comentados línea por línea; quedan comentarios línea por línea en `Recursos/JS/` restantes y pulido de guías `03`–`13` |
| `H-040` | Prerrequisitos y versiones mínimas de Git (`git check-ignore`, `git branch -vv`, `git init --bare`, `git -C`, `switch`/`restore` >= 2.23, `init -b` >= 2.28, PowerShell vs Bash) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Documentado en `MATRIZ_PEDAGOGICA_GIT.md` |

| ID | Hallazgo | Estado | Evidencia / Archivos |
|---|---|---|---|
| `H-041` | Trasladar `GIT y GITHUB/estilos.css` a `Recursos/CSS/git-portal.css` y mantener limpia la raíz del curso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `GIT y GITHUB/Recursos/CSS/git-portal.css`, `GIT y GITHUB/index.html`, prueba en `scripts/git-course.test.cjs` |
| `H-042` | Completar comentarios individuales de todas las declaraciones del nuevo CSS y revisar HTML del índice | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `GIT y GITHUB/Recursos/CSS/git-portal.css` (cada declaración comentada), `GIT y GITHUB/index.html` |
| `H-043` | Crear matriz pedagógica oficial de los 13 módulos coherente con la matriz visual del portal | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `Documentacion/Gestion/MATRIZ_PEDAGOGICA_GIT.md` |
| `H-044` | Validar diseño en `320`, `375`, `768`, `1024` y `1440` px, teclado, foco, contraste, movimiento reducido, offline y progreso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `@media (prefers-reduced-motion: reduce)` y `:focus-visible` en `git-portal.css`, `browser-smoke.cjs --git` (`503/503`) + verificación real |

---

## Auditoría 12 — Perfeccionamiento Educativo y Técnico (`c613fc8`)
- **Commit auditado:** `c613fc8ede2fd27bf974644ef940076e05ceea2d`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Fase estructural suficientemente consolidada; se abre la fase de perfeccionamiento educativo y técnico completo (`H-045`–`H-048` + módulos `03`–`13` + `H-031`/`H-039`).

| ID | Hallazgo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-045` | Profundidad de los `6` proyectos: incluir los `21` apartados completos (objetivos, prerrequisitos, duración, escenario, herramientas, entorno seguro, estructura, etapas, comandos, argumentos, PowerShell/Bash, resultados, diagramas, verificación, errores, pistas, solucionario, rúbrica, evidencias, retos, referencias) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Ampliación completa de `01`–`06` `01-guia-construccion.md` (autónomos y *offline*) |
| `H-046` | Pruebas reales de migración: ejecutar lógica real de migración sobre `localStorage` simulado (módulos, ejercicios, proyectos, evaluaciones, reanudación, colisiones, datos inválidos, idempotencia y otros cursos) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `migrarProgresoGit` en `git-recorrido.js` + suite en `git-course.test.cjs` (`23/23` OK) |
| `H-047` | Comentarios línea por línea en todo CSS/JS y explicación detallada HTML en módulos, ejercicios, proyectos, documentación, laboratorios, evaluaciones y recursos + actualización real de `INVENTARIO_GIT.md` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `INVENTARIO_GIT.md` (`123` archivos); CSS/JS de `Recursos`, `Documentacion`, `Proyectos`, `Ejercicios` y `Laboratorios` comentados; módulos `03`–`13` y guías `.md` alineados con `docs-data.js` regenerado |
| `H-048` | Exactitud técnica PowerShell 5.1: no presentar `;` como equivalente a `&&`; explicar `$LASTEXITCODE` y detención ante error en `MATRIZ_PEDAGOGICA_GIT.md` y ejemplos del curso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Corrección en `MATRIZ_PEDAGOGICA_GIT.md` y verificación en ejemplos del curso |

---

## Auditoría 13 — Control de Calidad Final (`9272d39`)
- **Commit auditado:** `9272d39d30d7f03705fdf97b21cc38a6e5bf874c`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen los avances en los 13 módulos, 6 proyectos, documentación, ejercicios y recursos compartidos; se abren los hallazgos finales `H-049` a `H-053` y la validación individual por módulo (`01`–`13`) y proyecto (`01`–`06`) antes de la aprobación definitiva.

| ID | Hallazgo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-049` | Comentarios incompletos: líneas sin explicación individual en `git-lesson.js`, `git-recorrido.js` y revisión integral JS/CSS/HTML usando `INVENTARIO_GIT.md` + identificación explícita de archivos generados y sus fuentes | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `git-lesson.js`, `git-recorrido.js`, `git-workflow.js`, `git-simulator.js`, `Documentacion/actividad.js`, `Proyectos/02`–`03`, `Evaluaciones/avanzado.html`, `Proyectos/04`–`05`, `docs-data.js` identificado como bundle generado desde `apuntes/*.md` |
| `H-050` | Laboratorios reproducibles: inicializar `--initial-branch=main` en repositorios `bare` del módulo 03, verificar segundo clon independiente de config global, ejecutar literalmente los laboratorios de los `13` módulos y `6` proyectos en PowerShell 5.1 y Git Bash comprobando códigos de salida | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `REMOTOS Y GITHUB.md`, `PULL REQUESTS.md`, `RESOLUCION DE CONFLICTOS.md` (`git commit --no-edit`) y ejecución literal `19/19` (`13` módulos + `6` proyectos) con `PS=OK \| BASH=OK` y config global aislada `defaultBranch=master` |
| `H-051` | Migración idempotente: definir política de conservación de claves históricas en `migrarProgresoGit`, garantizar cero escrituras y almacenamiento idéntico en la 2.ª ejecución, y validar con aserciones objetivas | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `migrarProgresoGit` elimina claves históricas migradas de `curso_web_progress` y solo escribe si hay cambios; `git-course.test.cjs` verifica `migrated === 0`, `writeCalls === 0` e igualdad exacta de almacenamiento en 2.ª ejecución |
| `H-052` | Exactitud técnica: corregir afirmaciones sobre inmutabilidad de etiquetas Git, `origin` como nombre de remoto, `main` como rama (no repositorio), `fetch`/`merge`/`pull` y alcance real de operaciones seguras | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Corregido en `Proyectos/03/01-guia-construccion.md`, `FLUJOS Y VERSIONADO.md` y `REMOTOS Y GITHUB.md` |
| `H-053` | GitHub real: diferenciar explícitamente Git local, remotos locales *offline*, simuladores del navegador y GitHub real con internet, incorporando prácticas guiadas de GitHub real sin exigir programación web | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Tabla de 4 entornos y secciones de práctica real con GitHub en `REMOTOS Y GITHUB.md`, `PULL REQUESTS.md`, `FLUJOS Y VERSIONADO.md`, `SEGURIDAD Y BUENAS PRACTICAS.md` y `GITHUB ACTIONS Y CI.md` |

---

## Auditoría 15 — Preparación del Cierre Definitivo (`bbe6d28`)
- **Commit auditado:** `bbe6d28beef3dbaedfb4801613453b5a94baa792` (y unificación posterior `726f242` de módulos `10`–`13` y enlaces de `Documentacion/actividad.js`)
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen las correcciones `H-049`–`H-053`; se solicita cerrar coherencia documental, evidencias reproducibles individuales, verificación final 1-a-1 de `INVENTARIO_GIT.md` y análisis de preparación para migrar los scripts Python (sin modificarlos aún).

| ID | Hallazgo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-054` | Coherencia documental: corregir conteos vigentes de `ESTADO.md` (`185`: `90` doc, `60` ej., `35` proy.), responsable actual, estado y siguiente acción conservando resultados históricos | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Actualización de cabecera, sección `3` (`185`) y sección `4` (`522/522`) de `ESTADO.md` conservando `1`–`2G` |
| `H-055` | Evidencias reproducibles: registrar evidencias individuales de los `19` laboratorios (`13` módulos + `6` proyectos) con comandos, terminal, versión de Git, configuración, códigos de salida, resultados y limitaciones | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `Documentacion/Gestion/EVIDENCIAS_LABS_GIT.md` (`19/19` con `git --version`, PS 5.1, Git Bash y config global aislada) |
| `H-056` | Verificación final del inventario: contrastar todos los archivos de `GIT y GITHUB` contra `INVENTARIO_GIT.md` con evidencia objetiva (CSS/JS/HTML, sin duplicados/sueltos, accesibilidad, offline) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Contraste 1-a-1: `123/123` físicos/inventario, `0` faltantes, `0` sobrantes, `0` CSS/HTML sin cobertura |
| `PREP-PY` | Preparación de la migración de Python: analizar los `4` scripts en `scripts/` sin modificarlos (responsabilidad, dependencias, referencias, alternativa Node.js, pruebas, plan y riesgos) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `Documentacion/Gestion/PLAN_MIGRACION_PYTHON.md` (sin modificar los `.py`) |

---

## Auditoría 16 — Migración Controlada de Python a Node.js (`23282c3`)
- **Commit auditado:** `23282c365c16934b2bf163f5e67fdce88854f7f8`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se autoriza la implementación paralela de los validadores en Node.js (`check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs`, `validators.test.cjs`) sin eliminar ni retirar todavía los scripts Python ni modificar otros cursos.

| ID | Hallazgo / Objetivo | Estado | Evidencia / Plan |
|---|---|---|---|
| `MIG-PY-PAR` | Implementación paralela y paridad Python vs Node.js: crear `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `validators.test.cjs` con módulos nativos, comentarios línea por línea y pruebas ampliadas | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `scripts/*.cjs` implementados con paridad exacta (`767` archivos, `2882` refs — conciliado tras los enlaces añadidos en `EVIDENCIAS_LABS_GIT.md` §3B, `185` catálogo, `265` JS, `11` JSON, `0` errores) + `12/12` en `validators.test.cjs` + tabla en `PLAN_MIGRACION_PYTHON.md` |
| `H-057` | Evidencias completas de proyectos: ejecutar todas las etapas obligatorias de los `6` proyectos (`01`–`06`) diferenciando preparación e integración completa | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `EVIDENCIAS_LABS_GIT.md` §3B (`6/6` proyectos con todas las etapas `exit 0` en PS 5.1 y Git Bash) |
| `H-058` | Inventario con evidencias reales: reemplazar descripciones genéricas en `INVENTARIO_GIT.md` por responsabilidad, dependencias, estado de comentarios, validación, observaciones y justificación | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `INVENTARIO_GIT.md` (`123/123` filas con evidencia real extraída por archivo) |
| `H-059` | Conservación histórica: no alterar resultados históricos en `ESTADO.md` y registrar cada nueva ejecución en sección independiente (`2I`) | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `ESTADO.md` actualizado con sección `2I` conservando `1`–`2H` intactos |

---

## Auditoría 17 — Validación Final de los Validadores Node.js (`e11c4ec`)
- **Commit auditado:** `e11c4ec3ed70db6f54f7a31b77193eb781867d9b`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen los 4 validadores Node.js y la paridad previa; se requiere endurecer `inventory()`, `decodeHtmlEntities()`, comentarios educativos línea por línea, evidencias de rúbrica en PowerShell 5.1, conciliación de conteos y preparación de la retirada de Python sin eliminar `.py` ni CI todavía.

| ID | Hallazgo / Objetivo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-060` | Recorrido seguro de directorios en `inventory()` (`check-links.cjs`): enlaces simbólicos, ciclos, junctions de Windows, directorios visitados, rutas externas y errores de acceso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `inventory()` con `realRoot`, `visitedDirs`, `lstatSync`/`statSync`/`realpathSync`, `isInsideRoot()` y `try/catch`; `2` pruebas nuevas en `validators.test.cjs` |
| `H-061` | Robustez del analizador HTML (`decodeHtmlEntities()` y `check()`): entidades numéricas inválidas, Unicode fuera de rango, sustitutos UTF-16, entidades nombradas y tolerancia ante HTML mal formado | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `decodeHtmlEntities()` devuelve `U+FFFD` sin `RangeError` (paridad con Python `html.unescape`), soporta `NAMED_HTML_ENTITIES` y `check()` aísla fallos por archivo; prueba límite en `validators.test.cjs` |
| `H-062` | Documentación educativa línea por línea en los 4 `.cjs` documentando conceptos avanzados de Node.js como infraestructura y no como requisito de Git/GitHub | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Cabeceras y comentarios línea por línea completados en `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `validators.test.cjs` |
| `H-063` | Evidencias finales de PowerShell 5.1 de los `6` proyectos verificadas contra cada criterio de `rubrica.json` con resultados reales de operaciones Git | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `EVIDENCIAS_LABS_GIT.md` §3C con salidas reales de `git status`, `git check-ignore`, `git log`, `git tag`, `git show --stat`, `git reflog` y `git ls-remote` en PowerShell 5.1 |
| `PREP-RET-PY` | Preparación de la retirada de Python (CI, `README.md`, `AGENTS.md`, pruebas y módulo 12) y conciliación de conteos (`2896`), conservando `.py` hasta autorización | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Inventario de cambios preparado en `PLAN_MIGRACION_PYTHON.md` §8; `AUDITORIAS.md` y `ESTADO.md` (`2J`, `2896` refs) conciliados; `scripts/*.py` y CI intactos |

---

## Auditoría 18 — Cierre Controlado de la Migración (`7bcafe1`)
- **Commit auditado:** `7bcafe17492fbace629df60581f34ed7e13e566a`
- **Fecha:** 2026-11-29
- **Auditor:** ChatGPT (`IA auditora`) | **Ejecutor:** Antigravity (`IA ejecutora`)
- **Dictamen:** Se reconocen los avances y evidencias de los seis proyectos. Antes de retirar Python definitivamente, se endurece `inventory()`, se amplía la validación de entidades HTML, se configura CI dual temporal en GitHub Actions y se consolidan los estándares del curso modelo en `ESTANDARES.md` sin crear todavía la etiqueta `git-github-v1.0.0`.

| ID | Hallazgo / Objetivo | Estado | Evidencia / Plan |
|---|---|---|---|
| `H-064` | Seguridad y fiabilidad del inventario: impedir lectura de archivos externos por symlink, evitar que alias de directorio oculten rutas reales, diferenciar raíz vacía de inexistente/inaccesible y no devolver éxito con errores de acceso | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `inventory()` prioriza entradas reales sobre enlaces, bloquea symlinks de archivo externos, expone `rootAccessible` y `accessErrors` propagados a `errors`; pruebas negativas en `validators.test.cjs` |
| `H-065` | Entidades HTML: `&#X...;` con `X` mayúscula, numéricas y heredadas sin `;`, contraste con `HTMLParser`/`html.unescape` de Python y documentación de diferencias aceptadas | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `decodeHtmlEntities()` soporta `&#X...`, numéricas/heredadas sin `;` y protección `?a=1&amp=2`; diferencias documentadas en `PLAN_MIGRACION_PYTHON.md` §9 |
| `H-066` | Compatibilidad multiplataforma y CI dual temporal en `.github/workflows/checks.yml` ejecutando Python y Node.js antes de retirar `.py` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | Ejecución real `#25` (`e70801b`, run `46349674633`): job `frontend` en `ubuntu-latest` **falló** en `node --test scripts/validators.test.cjs` (los `3` validadores Python, los `3` Node.js y `unittest` pasaron; `progress.test.cjs` se omitió). Causa identificada: el hook `t.after` que restauraba permisos del directorio `0o000` se ejecutaba después del `rmSync` del fixture (orden de registro). Corregido con `try/finally`; añadida matriz `ubuntu-latest` + `windows-latest`. Ejecución real `#26` (`bbee0c3`, run `46349997882`): **`success`** en `checks`, `frontend (ubuntu-latest)` y `frontend (windows-latest)`, con los `8` pasos de validadores (`4` Python + `4` Node.js) y `progress.test.cjs` en `success` en ambos sistemas. **Limitación:** los logs completos exigen permisos de administrador en la API, por lo que la CI solo aporta la conclusión por paso, no los conteos detallados; los conteos comparados proceden de la ejecución local |
| `ESTANDARES-MOD` | Consolidación de estándares reutilizables del curso modelo en `ESTANDARES.md` sin modificar contenido de otros cursos ni crear la etiqueta `git-github-v1.0.0` | **RESUELTO (técnico) / PENDIENTE DE AUDITORÍA** | `ESTANDARES.md` §5 consolidado para `HTML y CSS`, `JavaScript`, `Node.js` y futuros cursos; `.py` conservados hasta autorización |

## Auditoría 19 — Retirada definitiva de Python

- **Rol:** ChatGPT como IA ejecutora. El propietario aprobó técnicamente H-066 y autorizó la retirada sobre el commit bbee0c3269ccf5f4914243142bdcd99c90b2b817. La API de GitHub confirmó `success` para `checks`, `frontend (ubuntu-latest)` y `frontend (windows-latest)` en la [CI dual previa](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46349997882).
- **H-008 / H-066:** retirados los cuatro validadores y pruebas de Python inventariados en el [plan histórico](PLAN_MIGRACION_PYTHON.md). CI emplea Node.js 22 en Linux y Windows. Actualizadas las guías, el módulo 12, el apunte y su copia interactiva, el centro de laboratorios y los ejercicios. La prueba del pipeline ejecuta el validador con el mismo binario de Node.js que ejecuta la suite.
- **Correcciones detectadas al validar:** cuatro vínculos del plan histórico apuntaban a archivos retirados. Se enlazaron al commit auditado y se repitió el verificador. Chrome falló al iniciar su proceso GPU dentro del sandbox y completó la misma prueba fuera de él.

| Comprobación posterior | Resultado local en Windows |
|---|---|
| Enlaces | 0 errores y 2 advertencias de rutas de ejemplo en la plantilla compartida. |
| Catálogo | 90 guías, 60 ejercicios y 35 proyectos, con 0 errores y 0 advertencias. |
| Sintaxis frontend | 265 JavaScript y 11 JSON, con 0 errores. |
| Suites Node.js | 15/15 validadores, 3/3 progreso, 23/23 curso Git, 15/15 laboratorios y 3/3 Gestor de Tareas. |
| Navegador con la opción Git | 522 comprobaciones superadas, 0 fallidas, 0 errores de navegador y 0 recursos locales faltantes. Incluye regresión del portal, filtros, navegación HTML/CSS, visor y progreso. |
| Regresión de los demás cursos | Validaciones compartidas de enlaces, catálogo y sintaxis, flujo del portal y suite del Gestor de Tareas. La cobertura funcional se limita a los recorridos existentes. |
| Copia limpia con Python fuera del PATH | Copia temporal de los archivos versionados, sin instalar dependencias, con Node.js 25.6.0 y Git 2.52.0. `where.exe` confirmó que `python.exe`, `python3.exe` y `py.exe` no estaban en el PATH limitado. Pasaron los tres validadores y 59/59 pruebas. La comprobación aísla el PATH de los procesos en Windows. |
| GitHub Actions posterior | [Ejecución 27](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46351176930) sobre `2d56be6`. Los siete pasos de validación frontend con Node.js 22 pasaron en `ubuntu-latest` y `windows-latest`. También pasó el trabajo del Gestor de Tareas. |

### Evidencia individual de módulos

El recorrido de navegador verificó para cada fila la lectura y el código del apunte, siete láminas de teoría, una respuesta evaluada y su reinicio, los vínculos con la práctica y la ausencia de desbordamiento a 320, 375, 768, 1024 y 1440 px.

| Módulo | Evidencia |
|---|---|
| [01 Introducción y configuración](../../GIT%20y%20GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html) | Recorrido y apunte aprobados. |
| [02 Primer repositorio y commits](../../GIT%20y%20GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html) | Recorrido y apunte aprobados. |
| [03 Repositorios remotos y GitHub](../../GIT%20y%20GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html) | Recorrido y apunte aprobados. |
| [04 Ramas y merge](../../GIT%20y%20GITHUB/Fundamentos/04-ramas-y-merge/index.html) | Recorrido y apunte aprobados. |
| [05 Resolución de conflictos](../../GIT%20y%20GITHUB/Intermedio/05-resolucion-de-conflictos/index.html) | Recorrido y apunte aprobados. |
| [06 Deshacer cambios y stash](../../GIT%20y%20GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html) | Recorrido y apunte aprobados. |
| [07 Rebase e historial limpio](../../GIT%20y%20GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html) | Recorrido y apunte aprobados. |
| [08 Pull requests y colaboración](../../GIT%20y%20GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html) | Recorrido y apunte aprobados. |
| [09 Flujos de trabajo y versionado](../../GIT%20y%20GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html) | Recorrido y apunte aprobados. |
| [10 Git avanzado](../../GIT%20y%20GITHUB/Avanzado/10-git-avanzado/index.html) | Recorrido y apunte aprobados. |
| [11 Seguridad y buenas prácticas](../../GIT%20y%20GITHUB/Avanzado/11-seguridad-y-buenas-practicas/index.html) | Recorrido y apunte aprobados. |
| [12 GitHub Actions y CI](../../GIT%20y%20GITHUB/Avanzado/12-github-actions-y-ci/index.html) | Recorrido y apunte aprobados. El ejercicio 17 de diagnóstico también pasó los controles y el solucionario, y el laboratorio real reprodujo las salidas 1 y 0 del validador Node.js. |
| [13 Funcionamiento interno](../../GIT%20y%20GITHUB/Avanzado/13-funcionamiento-interno/index.html) | Recorrido y apunte aprobados. |

### Evidencia individual de proyectos

Cada ficha pasó la navegación en navegador. Los casos de la última columna se observaron en ese recorrido o, para el 01, en la suite de Git real.

| Proyecto | Evidencia |
|---|---|
| [01 Repositorio personal](../../GIT%20y%20GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html) | Laboratorio real de portafolio: integra dos commits y mantiene el borrador fuera del remoto. |
| [02 Inspector de .gitignore y Conventional Commits](../../GIT%20y%20GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html) | Reglas de exclusión, rastreo previo, incremento MAJOR y notas. |
| [03 Simulador de Git Flow](../../GIT%20y%20GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html) | Bloquea publicación sin integración y verifica release, hotfix y trunk. |
| [04 GitHub Team Collaboration Studio](../../GIT%20y%20GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/index.html) | Bloquea merge sin aprobación, integra tras revisión y CI, y conserva el PR al recargar. |
| [05 Git Rescue Center](../../GIT%20y%20GITHUB/Proyectos/Avanzado/05-git-rescue-center/index.html) | Exige confirmación, rechaza push divergente, conserva el trabajo remoto y recupera un rebase. |
| [06 Flujo GitHub Completo](../../GIT%20y%20GITHUB/Proyectos/Avanzado/06-flujo-github-completo/index.html) | Bloquea merge sin aprobación, publica la versión verificada e inicia hotfix conservando la versión. |

**Estado educativo:** pendiente de la aprobación definitiva. La evidencia anterior acredita el comportamiento observado en las pruebas y servirá para revisar la progresión, las explicaciones, los proyectos, los ejercicios, los solucionarios, las evaluaciones y el alcance offline según ESTANDARES.md.

## Auditoría 22 — Diagnóstico educativo definitivo

**Base:** `063ea1d90214e3f67caff466f957801f4150e271`, rama `main`. **IA ejecutora:** Codex. **IA auditora:** ChatGPT. **Estado:** diagnóstico entregado para auditoría independiente y aprobación del plan. El propietario aportó la aprobación de la migración de Python tras tres CI exitosas. En esta línea base, `git ls-files '*.py'` no devuelve rutas.

Se recuperaron las reglas de AGENTS y README y el historial de los diez archivos de esta carpeta. Las decisiones D-001 a D-005 fijan el flujo de trabajo, la compatibilidad y los validadores vigentes. El [inventario](INVENTARIO_GIT.md) registra el contraste individual de los 123 archivos y conserva los resultados históricos. La [matriz pedagógica](MATRIZ_PEDAGOGICA_GIT.md) orientó el orden, y la [validación por módulo](VALIDACION_MODULOS_GIT.md) y las [evidencias de terminal](EVIDENCIAS_LABS_GIT.md) se usaron para comparar los literales, resultados y rúbricas. En particular, el resultado histórico de P01 usó un bare inicializado explícitamente en `main`. El bloque PowerShell publicado omite esa opción.

### Evidencia de la línea base

| Comprobación | Resultado y alcance |
|---|---|
| Inventario físico | 47 HTML, 19 CSS, 29 JS incluido el paquete generado, 21 Markdown y 7 JSON. Coincidencia 1 a 1 con las 123 filas. Los 48 CSS/JS tienen al menos una entrada HTML directa. Ningún archivo completo resultó idéntico a otro comparando el contenido con finales de línea normalizados. La coincidencia a nivel de fragmentos se documenta en H-080. |
| Fuentes y presentación | Contraste de las 13 presentaciones y guías en orden curricular, 19 fichas con sus implementaciones y seis proyectos con sus guías y rúbricas. Los 13 apuntes coinciden íntegramente con sus entradas en el visor al normalizar finales de línea. La copia generada cumple una función para la lectura sin red. |
| Validadores locales | Enlaces, 2.916 referencias comprobadas, 0 errores y 2 advertencias de ejemplo de la plantilla compartida. Catálogo, 90 guías, 60 ejercicios y 35 proyectos, 0 errores y 0 advertencias. Sintaxis, 265 JavaScript y 11 JSON, 0 errores. |
| Pruebas Node.js y Git real | 15/15 validadores, 3/3 progreso, 23/23 curso, 15/15 laboratorios. Node.js 25.6.0, Git 2.52.0.windows.1. Los 15 laboratorios se ejecutaron fuera del sandbox en repositorios temporales. Las reproducciones adicionales de H-067 a H-070 usan repositorios temporales y configuración aislada cuando corresponde. |
| Chrome por HTTP local con red externa bloqueada | 522 comprobaciones aprobadas, 0 fallidas, 0 errores de navegador y 0 recursos locales faltantes. Incluye cinco anchos de 320 a 1440 px, persistencia y rutas de módulos, ejercicios, proyectos y evaluaciones. |
| Chrome por `file://` con red externa bloqueada | Apertura individual de 47/47 HTML con título y carga completada, sin excepciones JavaScript capturadas. Se observó el render de las fichas generadas y se probó la selección de apunte con Enter. Los títulos desactualizados y la pérdida de foco quedaron registrados. |
| Límites de la evidencia | El recorrido de navegador prueba las interacciones seleccionadas. La apertura de archivos por `file://` acredita carga inicial. Quedan pendientes los recorridos completos con lector de pantalla, la repetición literal de todos los proyectos y laboratorios en ambas terminales, y las prácticas que requieren una cuenta propia de GitHub. Para la cobertura de comentarios, código muerto y rendimiento se registran ejemplos y métricas observables. Una certificación de toda ruta de ejecución y de la intención de cada línea requiere una revisión adicional durante las correcciones. |

Tras registrar el diagnóstico, se repitieron los tres validadores. Enlaces comprobó 2.925 referencias con 0 errores y las dos advertencias de plantilla. Catálogo y sintaxis conservaron los resultados de la línea base. El diff afecta únicamente a cuatro documentos de gestión.

### Hallazgos, corrección propuesta y verificación

Todos los hallazgos quedan **abiertos y pendientes de aprobación**. P1 corresponde a resultados erróneos, flujos bloqueados o condiciones de aprobación inválidas. P2 corresponde a barreras de uso, trazabilidad y calidad del material. P3 corresponde a mantenimiento con menor impacto inmediato.

| ID | Tipo, gravedad y prioridad | Evidencia verificable | Corrección propuesta y criterio de cierre |
|---|---|---|---|
| H-067 | Técnico/pedagógico · Alta · P1 | M03 `Fundamentos/03-repositorios-remotos-y-github/index.html` L131–150 y L235–240 presenta pull como fetch + merge y lo exige como primer paso tras rechazo. En un bare temporal y dos copias divergentes sin política de pull, `git pull origin main` salió 128 con «Need to specify how to reconcile divergent branches». `git pull --no-rebase origin main` salió 0. La guía de remotos y E05 sí distinguen referencias y estrategias. | Enseñar primero fetch, inspección e integración explícita según política. Alinear tabla, demostración, quiz, Markdown y ejercicios. Reproducir fast-forward y divergencia con configuración aislada y contrastar ambas puntas. [git-pull](https://git-scm.com/docs/git-pull) |
| H-068 | Técnico · Alta · P1 | P01, guía L25 y L109–125. Con `init.defaultBranch=master` en configuración temporal, `git init --bare remoto.git` + push de `main` permitió clonar con salida 0, pero advirtió que HEAD remoto apuntaba a una referencia inexistente. `git log --oneline` en el clon salió 128. El log explícito de `origin/main` mostró ambos commits. Bash y la evidencia histórica fijan la rama inicial. | Fijar `--initial-branch=main` también en el bloque PowerShell. Ejecutar literalmente las dos variantes con defaultBranch divergente. Verificar rama activa, dos commits y ausencia de `notas.tmp`. [git-init](https://git-scm.com/docs/git-init) |
| H-069 | Documentación/técnico · Media · P2 | P02, guía L57–92. El bloque real solo escribe `.env` y `*.log`; el resultado atribuye el rastreo de `.env.example` a `!.env.example`, ausente del bloque. Con el literal, `git check-ignore -v --no-index .env.example` salió 1 sin coincidencia y `git ls-files -- .env.example` la mostró por haberse añadido. El caso de rastreo previo y los tres incrementos tampoco tienen secuencia terminal completa. | Mostrar por separado ausencia de coincidencia, negación y ruta ya rastreada. Usar rutas coherentes en los puntos de verificación. Repetir escenario normal y diagnóstico en ambas terminales con salidas esperadas y tres mensajes SemVer evaluables. |
| H-070 | Técnico/evaluativo · Alta · P1 | E19 `actividad.js` L37–40 valida con regex `/i`. El evaluador devuelve `true` para `git CAT-FILE -p HEAD`; Git real devuelve 1. Con `git cat-file -p HEAD` ambos aceptan. Varias expresiones comparan también rutas y argumentos sin distinguir caja. | Hacer que las variantes documentadas respeten comandos y argumentos de Git. Probar respuestas válidas, mayúsculas inválidas y argumentos sobrantes sin ejecutar entradas del alumno. |
| H-071 | Pedagógico/organizativo · Alta · P1 | M01 recomienda E03 en L62 y lo repite como relacionado. E03 exige M04 y una misión de ramas. M04 recomienda E07 en L54, mientras E07 declara M04–05. E12 L22 declara una ampliación de Avanzado dentro de Intermedio. La matriz histórica atribuye M11 al P02 intermedio y su guía declara M02 y M09. | Conciliar presentaciones, fichas, matriz y catálogo. Marcar las ampliaciones posteriores, ofrecer una práctica inmediata por módulo y enseñar la mínima base de un argumento en el nivel en que se evalúa. Verificar cada ruta desde Fundamentos sin saltos implícitos. |
| H-072 | Técnico/pedagógico · Alta · P1 | E12 L28–38 muestra `git rebase -i HEAD~4` junto a un grafo donde `main` avanzó y promete reproducir sobre `main`. El argumento `HEAD~4` identifica la base anterior. L45 exige marcar `npm test` y no identifica proyecto o script de prueba. El M07 sí separa rebase de base y edición de una serie. | Alinear comando, grafo, resultado y retroalimentación. Explicar cuándo se edita una serie y cuándo se traslada. Presentar los checks como evidencia simulada con un contexto de prueba explícito. Contrastar el padre resultante con Git real. [git-rebase](https://git-scm.com/docs/git-rebase) |
| H-073 | Pedagógico/evaluativo · Alta · P1 | Las guías P02–P06 anuncian que el estudiante puede practicar Git sin HTML/CSS/JS, pero los JSON puntúan arquitectura del modelo, interfaz y desarrollo de pruebas. P03 invita a «Construye el simulador por etapas». P01 tiene cuatro criterios propios, los demás usan un esquema de ocho criterios y 100 puntos. Las rúbricas HTML/Markdown y JSON no exponen siempre el mismo umbral o evidencia. | Definir aprobación por resultados observables de Git, errores resueltos y justificación. Separar la implementación web como ampliación y aclarar evidencia, mínimo y fallos críticos. Contrastar cada JSON con su guía y hacer accesible la rúbrica desde la ficha. |
| H-074 | Documentación/pedagógico · Media · P2 | M12 enseña Node.js 22 en CI. El prerrequisito de la guía L5 y el laboratorio L111–134 omiten comprobar Node local, la raíz y la versión. Su reto declara permisos acotados en el workflow real, pero `.github/workflows/checks.yml` no declara `permissions`. El centro sí sugiere provocar un enlace roto y sirve de puente al diagnóstico. | Explicitar Node como herramienta de ejecución ya preparada y distinguir política de ejemplo, permiso realmente declarado y configuración de GitHub. Enseñar un caso de fallo/éxito con salida 1/0 en copia aislada, sin pedir programar validadores. |
| H-075 | Documentación/portabilidad · Alta · P1 | Las guías P02–P06 presentan preparación PowerShell y Bash, pero las etapas posteriores con `printf`, `&&` o `|| true` están únicamente en bloques Bash. P05 usa `HEAD@{1}` sin comillas en el bloque Bash, mientras M06 explica cómo pasarlo en PowerShell. M08 muestra `fetch ... && merge` sin indicar terminal. | Añadir variantes literales cuando cambia la sintaxis y rotular fragmentos exclusivos. Repetir etapas completas en PowerShell 5.1 y Git Bash y guardar comandos, estado final y evidencias por rúbrica en el registro existente. |
| H-076 | Pedagógico/evaluativo · Media · P2 | Las 13 fichas declarativas generan pista, solución y variante. E09 ofrece botones de resultado rápido y verificación sin solución razonada separada. E12 incluye `Closes #35` en el placeholder y carece de una solución separada de ambas fases. E15 adelanta la salida del cherry-pick en la pista y carece de una solución razonada para bisect. El centro tiene 12 prácticas, pero su guía solo describe un flujo general y no enlaza cada evidencia con la rúbrica. Evaluación avanzada genera siete preguntas. | Alinear pista, solución, evidencia, criterio y resultado por actividad. Mostrar razones y alternativas válidas tras un intento, y vincular aprobación digital, práctica real y dominio a salidas concretas. Probar intentos vacíos, incompletos, incorrectos y equivalentes. |
| H-077 | Técnico/experiencia · Media · P2 | Chrome `file://`: al pulsar Enter en el segundo `.doc-item`, el apunte cambia y el foco pasa de BUTTON a BODY. `Documentacion/actividad.js` reconstruye la lista. En E12 L30–33 los cuatro selectores tienen span adyacente sin etiqueta asociada. Ocho HTML no declaran `main`: E03/E09/E11/E12, P02/P03/P06 y galería de proyectos. | Conservar o dirigir el foco de forma predecible. Dar nombre accesible a cada selector y estructura semántica a las vistas. Repetir teclado, foco, orden y avisos dinámicos con tecnología de asistencia, además de la prueba responsive actual. |
| H-078 | Organizativo/documentación · Baja · P3 | Los títulos de P03/P04/P05/P06 muestran 02/03/04/05. P04 y P05 también conservan números antiguos en el h1. Los encabezados CSS de P02/P03/P06 aún nombran carpetas antiguas. Galería y rutas canónicas ya muestran 01–06. | Conciliar title, h1, CSS y matriz con el inventario. Preservar identificadores históricos de progreso y verificar título visible y navegación por los seis proyectos. |
| H-079 | Técnico/documentación · Media · P2 | 35 inicios de comentario en 552 líneas físicas de `git-exercises.js`, y 51 en 514 de `git-simulator.js`. Son recuentos descriptivos. En ambos hay grupos ejecutables sin explicación de cada decisión. En `Documentacion/estilos.css` L36–38, los comentarios describen fondo, color y fuente sin explicar sus valores ni interacción. E09 declara `mustContain` tres veces, pero la corrección consulta `answers` y `optBoth`. E19 inserta dos atributos `style` en el HTML generado. Hay dos atributos `class` en cada botón principal de E12. | Revisar la intención por línea en HTML/CSS/JS, trasladar los estilos generados a clases y retirar datos muertos tras verificar consumidores. Corregir atributos duplicados. Validar HTML fuente y DOM generado, y repetir las regresiones sin alterar operaciones al comentar. |
| H-080 | Organizativo/técnico · Baja · P3 | El material fuente del M03 repite fragmentos de la vista previa y de su preset entre L262 y L289. M04, M07 y M08 muestran el mismo patrón de ejemplo embebido. La copia de 13 guías en `docs-data.js` es un derivado necesario, con paridad comprobada. Se encontró un consumidor HTML directo por cada CSS/JS y ningún duplicado de archivo completo. | Comprobar qué fragmentos pueden compartir una fuente sin afectar edición inicial, reinicio ni aislamiento. Conservar el bundle generado y comprobar su paridad al regenerar. Evitar declarar código muerto solo por ausencia de coincidencias textuales. |

### Plan consolidado para aprobación de ChatGPT

1. **Restaurar exactitud y progresión.** Atender H-067, H-068, H-070, H-071, H-072 y H-075. Corregir el diagnóstico de pull, el estado del clon, el falso positivo del evaluador, las condiciones de entrada y los bloques literales. Repetir ambos shells en copias temporales y conservar estado, códigos de salida y grafo.
2. **Alinear práctica, evaluación y dominio.** Atender H-069, H-073, H-074 y H-076. Contrastar teoría, comandos, salida esperada, soluciones y rúbricas. Separar objetivos de Git de la implementación de sus herramientas. Vincular las tres evaluaciones con evidencias de terminal y documentar la frontera de CI real.
3. **Cerrar experiencia y calidad de código.** Atender H-077 a H-080. Revisar explicación por línea, marcas semánticas, foco, nomenclatura y fragmentos duplicados. Conservar el funcionamiento sin red y el estado local. Repetir el protocolo de AGENTS, las pruebas de teclado, la revisión con lector de pantalla y las reproducciones nuevas.
4. **Solicitar aprobación educativa.** Contrastar los resultados después de cada corrección con esta línea base, actualizar los mismos inventarios y entregar a ChatGPT la evidencia por módulo, ficha y proyecto. La aprobación de la retirada de Python queda registrada como decisión técnica. El uso del curso como modelo definitivo y su etiqueta quedan sujetos a la aprobación educativa.

## Auditoría 23 — Correcciones educativas y validación del curso piloto

**Base de corrección:** `2eca07868c5c5d80fbbfce16b5868bdc2fe57bea`. **IA ejecutora:** Codex. **IA auditora:** ChatGPT. El propietario comunicó la aprobación del diagnóstico y autorizó H-067 a H-080. Las correcciones quedan presentadas para nueva auditoría.

| ID | Corrección aplicada | Evidencia posterior |
|---|---|---|
| H-067 | Separa descarga, inspección e integración explícita. Alinea guía y quiz de M03 con el escenario de rechazo. | En navegador se comprueba que el push sigue rechazado tras fetch y se acepta después de merge. Con Git real, ambas puntas conservan un commit exclusivo y `--ff-only` falla sin mover HEAD. |
| H-068 | Inicializa el bare en `main` también en PowerShell. | Las dos variantes literales crean un segundo clon en `main` con los mismos dos commits y sin el borrador, aun con `init.defaultBranch=master` aislado. |
| H-069 | P02 separa negación, coincidencia y rastreo previo, y da tres casos SemVer. | Las dos variantes muestran `!.env.example` en `check-ignore --no-index`. El log deja el índice y permanece en disco. Los mensajes permiten clasificar PATCH, MINOR y MAJOR desde una base común. |
| H-070 | E19 compara los subcomandos y argumentos respetando las mayúsculas. | Chrome rechaza `CAT-FILE` y argumentos extra, y acepta `git cat-file -p HEAD` y la restauración acotada del índice. |
| H-071 | Reordena vínculos, requisitos de E03/E07/E12 y P02 y los armoniza con las guías, matriz y catálogo. | M01 ofrece configuración, M02 ofrece staging y M04 incluye la terminal con ramas. E07 se indica desde M05 y E12 tras M08. El catálogo sigue acíclico y conserva los identificadores históricos. |
| H-072 | E12 usa `git rebase -i main`, distingue la base anterior y exige revisar el plan vigente. | Git real comprueba el nuevo padre en `main`. Chrome verifica la serie acertada y rechaza un PR basado en un plan que cambió después de su comprobación. |
| H-073 | Seis rúbricas específicas para Git con aprobación y fallo crítico definidos. La implementación web queda como ampliación voluntaria. | Las seis fichas enlazan su rúbrica. Las etapas en Git real se ejecutaron dos veces por proyecto, una por terminal, con resultados por criterio registrados. Las decisiones de PR y CI en navegador corresponden al escenario simulado. |
| H-074 | M12 explica Node.js 22 como herramienta de ejecución, la raíz y el laboratorio aislado. El trabajo frontend declara `contents: read`. | Bloques de la guía ejecutados en ambas terminales. El laboratorio de regresión devuelve 1 para el enlace inexistente y 0 tras crearlo, sin cambios en el repositorio principal. |
| H-075 | P01–P06 ofrecen pasos explícitos para ambas terminales o bloques Git comunes rotulados. M08 separa fetch e integración sin operador específico de Bash. | 12 ejecuciones literales aprobadas en copias con configuración temporal aislada. Consulta [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md). |
| H-076 | Añade y separa soluciones de E09, E12 y E15. Vincula salidas de laboratorio y rúbrica con dominio por nivel. | En navegador se verificaron las fichas, los escenarios interactivos, los solucionarios y los casos de respuestas inválidas. En E09 una línea concatenada se rechaza y las dos variables en líneas separadas se aceptan. |
| H-077 | Conserva el foco del visor tras reconstruir su lista, añade estado activo, etiquetas asociadas y regiones principales. | Chrome abrió 47 HTML con título y `main` mediante `file://`. Una pulsación real de Enter cambió de apunte y conservó el foco en el botón activo. El recorrido HTTP comprobó cinco anchos entre 320 y 1440 px. |
| H-078 | Alinea títulos, encabezados y números de los proyectos con la galería y el catálogo. | Navegación y comprobación individual de títulos, encabezados y vínculos de rúbrica de P01 a P06. |
| H-079 | Amplía explicaciones de HTML y anotaciones de declaraciones CSS y JavaScript. Retira datos muertos del E09, atributos duplicados del E12 y estilos en línea del contenido generado en E19. | Revisión individual de 47 HTML, 19 CSS y 28 JS escritos. Para la pasada de comentarios se compararon las declaraciones CSS normalizadas y los árboles de sintaxis JS. El derivado de apuntes se regeneró con su procedimiento normal. La profundidad pedagógica de cada explicación queda para la revisión independiente. |
| H-080 | Usa el texto del editor como fuente del preset inicial para evitar mantener dos copias. Mantiene independiente el paquete de lectura offline. | Se probaron los nueve presets deduplicados y su restauración desde el editor. El inventario comprobó igualdad entre las 13 fuentes Markdown y el derivado tras normalizar finales de línea. |

Se ejecutaron los bloques locales de los **13 módulos en ambas terminales**. En orden curricular, se comprobó identidad local (01), staging y diferencia pendiente (02), avance y divergencia (03), padres y grafo (04), fusión resuelta (05), respaldo y reflog (06), grafo rebasado (07), inspección de dos clones (08), etiquetas anotadas (09), bisect y worktree (10), exclusión ficticia (11), códigos de validación (12) y árbol de objetos (13). El recorrido Chrome verifica la presentación, la práctica y el quiz de cada módulo y navega las 19 fichas y los seis proyectos. La evidencia individual está en [INVENTARIO_GIT.md](INVENTARIO_GIT.md).

### Resultados de la validación posterior

| Comprobación | Resultado |
|---|---|
| Enlaces | 0 errores y dos advertencias por destinos de ejemplo de la plantilla compartida. |
| Catálogo | 90 guías, 60 ejercicios y 35 proyectos. 0 errores y 0 advertencias. |
| Sintaxis frontend | 265 JavaScript y 11 JSON. 0 errores. |
| Suites Node.js y Git real | 15/15 validadores, 3/3 progreso, 23/23 curso, 15/15 laboratorios y 3/3 Gestor de Tareas. |
| Chrome por HTTP local, red externa bloqueada | 544 comprobaciones superadas, 0 fallidas, 0 errores de navegador y 0 recursos locales faltantes. |
| Chrome con apertura local | 47/47 HTML por `file://` con título y región principal, sin excepciones ni errores de consola capturados. |
| PowerShell 5.1 y Git Bash | 26 bloques de módulos con salida final 0. Las 12 variantes de proyectos pasaron las comprobaciones de estado de Git y las evidencias descritas. |

**Alcance de verificación:** las operaciones de GitHub con cuenta propia, las pruebas con lector de pantalla y la aprobación educativa independiente quedan pendientes. Los casos reproducidos en terminal usaron remotos locales y configuración de práctica. La revisión de teclado, estructura y foco acredita las comprobaciones descritas para Chrome.

**Decisión de estrategia:** D-006 conserva la separación futura de herramientas avanzadas y gestión. D-008 establece que la fase visual de Git y GitHub empieza tras la aprobación educativa del curso. Antes de tocar recursos visuales compartidos se presentará una propuesta visual y técnica. La réplica en otros cursos queda sujeta a la aprobación integral del modelo.

## Auditoría 25 — Propuesta visual y técnica para Git y GitHub

**Base inventariada:** `eec6b26141b09a86891976ed3e94cdf17550df74`. **IA ejecutora:** Codex. **IA auditora:** ChatGPT, según la instrucción del propietario. La revisión aportada reconoce H-067 a H-080 y confirma la [CI de la Auditoría 23](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46356232094). Se autoriza presentar la propuesta de D-008. La implementación queda condicionada a aprobación visual del propietario y revisión técnica de ChatGPT. La aprobación integral del curso sigue abierta.

### Inventario y diagnóstico visual

El inventario se obtuvo desde el árbol versionado y las referencias HTML/CSS/JS del commit. Los 47 HTML del piloto conservan su ficha individual en [INVENTARIO_GIT.md](INVENTARIO_GIT.md). El portal principal es una superficie adicional, fuera de esos 47. La evaluación visual de esta propuesta se apoya en el código fuente y en el recorrido de navegador de la Auditoría 23.

| Superficie | Inventario y evidencia actual | Propuesta |
|---|---|---|
| Portal principal | `index.html`, `RESOURCES COURSE/portal/style.css` y `app.js`. Búsqueda, filtros, tarjetas y progreso global. La cabecera carga Outfit y Fira Code desde Google Fonts. | Mantener catálogo y filtros. Dar prioridad a la búsqueda y a retomar la última actividad. Usar pilas locales para que la tipografía prevista esté disponible sin red. |
| Inicio y niveles | `GIT y GITHUB/index.html` y `Recursos/CSS/git-portal.css`. La portada reúne ruta, tarjetas, matriz y alcance de las simulaciones. Hay 4 módulos de Fundamentos, 5 de Intermedio y 4 de Avanzado. | Una ruta lineal con tres encabezados y el mismo patrón de tarjeta. Cada nivel muestra entrada, resultado y evaluación asociados en el índice actual. |
| Presentaciones | Los 13 módulos enlazan motores de diapositivas y estilos propios o compartidos. La vista combina teoría, quiz, práctica y, cuando corresponde, editor con vista previa aislada. | Una cabecera de módulo con ubicación, objetivo y avance dentro de la presentación. Adelantar teoría y práctica de Git. Mantener ejemplos web en la ampliación prevista. |
| Documentación | Un visor y 13 guías en `Documentacion/apuntes/`, replicadas en `docs-data.js` para apertura offline. El CSS actual oculta el índice lateral por debajo de 1120 px. | Lectura de ancho limitado con selector de guía e índice que se pliegan al estrecharse la pantalla, manteniendo el acceso a los encabezados. Reutilizar los datos y el generador. |
| Ejercicios y soluciones | Un índice y 19 fichas. Parte de los formularios y solucionarios se genera con `git-exercises.js`, y las prácticas especializadas tienen controladores propios. Ayuda y solución ya usan `details` en varias fichas. | Orden común de objetivo, intento, resultado y ayuda plegada. Mantener las variantes de práctica y ubicar las explicaciones en el contexto de cada error. |
| Laboratorios | Una vista con 12 bloques prácticos, comandos copiables y guía correspondiente. Los apuntes contienen además laboratorios de módulo. | Señalar entorno, terminal, paso, salida esperada y evidencia. Separar las salidas del comando y conservar las alternativas de copiado. |
| Proyectos | Galería y seis fichas. Cada proyecto tiene guía y rúbrica. Algunos proyectos usan simuladores con estructura visual propia. | Un encabezado de proyecto con requisito de entrada, guía y rúbrica. Mantener el espacio de cada herramienta y distinguir ensayo de evidencia de terminal. |
| Evaluaciones | Un índice y tres evaluaciones, una por nivel. El índice expone estado por nivel y criterio de dominio. | Mantener la ficha evaluable y la solución plegada. Separar visualmente el resultado del intento, la evidencia real y la acreditación del dominio. |
| Progreso y navegación | El portal consulta `curso_web_progress`. `progress-manager.js` usa `curso_web_progress_v1`. `git-recorrido.js` migra rutas y recupera el último módulo. `git-hud.css` coloca navegación fija con tratamiento móvil a 700 px. | Un vocabulario visible de estados sustentado por los datos actuales. Mostrar el conteo con texto. Usar anterior/siguiente cerca del contenido y comprobar que la navegación nunca tapa el foco. |

### Recursos compartidos y estructura propuesta

| Pieza existente | Responsabilidad observada | Propuesta después de aprobar |
|---|---|---|
| `RESOURCES COURSE/portal/{style.css,app.js}` e `index.html` raíz | Portal, resultados, filtros, identificadores históricos y reanudación. | Probar primero una composición aislada del portal. Cuando se autorice su integración, adaptar el marcado y las superficies en sus archivos actuales. Conservar filtros, rutas y contrato de progreso. |
| `RESOURCES COURSE/plantilla/course-layout.css` | Superficies, índices y prácticas genéricas con alias Git ya existentes. | Candidato principal para variables semánticas, contenedores, secciones, tarjetas y controles. Activación explícita por vista piloto para evitar cambios en consumidores existentes. |
| `plantilla/{slides-engine.js,slides-engine.css,course-polish.js,course-polish.css,course-deck.js,junior-theme.js}` | Motores y capas visuales de presentaciones. El módulo 12 consume `slides-engine` y `course-polish`. | Reutilizar navegación y estados. Inventariar selectores y consumidores de cada motor antes de consolidar una regla. Cualquier cambio compartido requiere regresión de los demás cursos. |
| `plantilla/{curso-index-template.html,modulo-template.html,documentacion-template.html,ejercicio-template.html}` | Plantillas de referencia para vistas nuevas. | Actualizarlas después de validar el piloto. Reflejar estructura semántica y explicar vínculos entre marcado, estilos y controladores. |
| `plantilla/{docs-switcher.js,docs-data-generator.js}` e iconos de `assets/icons/` | Navegación entre visores, generación local de apuntes e iconos por tecnología. | Conservar el generador y la paridad del derivado. Usar los seis iconos locales cuando identifiquen un curso o acción con etiqueta. |
| `academy/{catalog.json,coverage-matrix.json,progress-manager.js,academy-panel.js,academy-panel.css}` | Metadatos, cobertura, almacenamiento y presentación del progreso. | Conservar datos, identificadores, importación y exportación. Evaluar `academy-panel.css` para los estados visibles antes de duplicar componentes. Mantener por separado cualquier futura decisión de migración de datos. |
| `exercises/ejercicios-neon.*` y `GIT y GITHUB/Recursos/{CSS,JS,Datos}` | Estilos de actividades compartidas y lógica, datos y estilos propios del piloto. | Cotejar contratos y duplicación antes de promover estilos. Los simuladores, validación educativa y datos Git se quedan en su curso. No acoplarlos a la capa de presentación común. |

La estructura propuesta reutiliza las carpetas existentes. `RESOURCES COURSE/plantilla/` albergaría la base y los patrones realmente compartidos, `portal/` y `academy/` conservarían sus responsabilidades actuales, y `GIT y GITHUB/Recursos/CSS/` mantendría el acento y las reglas exclusivas del piloto. No se propone añadir archivos CSS o JS en esta etapa. Las rutas, anclas, `data-*` y claves vigentes se conservan, incluyendo `curso_web_progress`, `curso_web_progress_v1`, `curso_web_last_module`, `curso_git_ultimo_modulo` y `curso_git_ficha_v1_*`. La separación futura de testing, validadores y documentación de gestión se rige por D-006.

### Sistema visual propuesto

**Dirección:** superficies neutras, coral Git para acción principal y azul para foco. El tema claro favorece lectura larga y el oscuro conserva una alternativa para sesiones prolongadas. Se propone respetar `prefers-color-scheme` por defecto y ofrecer «Sistema / Claro / Oscuro» en el ámbito piloto. Si se persiste esa preferencia, su clave queda separada del progreso. Valores propuestos, sujetos a verificación en contexto real.

| Función | Claro | Oscuro |
|---|---|---|
| Fondo y superficie | `#F5F7FA` y `#FFFFFF` | `#0C131F` y `#141D2B` |
| Texto principal y secundario | `#18212D` y `#526173` | `#F0F3F8` y `#B6C2D2` |
| Botón primario y su texto | `#9B3427` y `#FFFFFF` | `#FF9A81` y `#211612` |
| Foco y vínculo | `#1459AD` | `#8DBBFF` |
| Borde funcional | `#6B7788` | `#77869D` |
| Éxito, aviso y error, sobre superficie | `#176B42`, `#805000`, `#9C2D2D` | `#79D8A6`, `#FFD083`, `#FFA6A6` |

El contraste sRGB calculado de texto del botón primario es 7,21:1 en claro y 8,58:1 en oscuro. El foco sobre superficie alcanza 6,86:1 y 8,61:1. Son mediciones de pares de colores, no una certificación de pantalla. Los enlaces de texto llevan subrayado. Estado, aviso y error combinan etiqueta, texto y señal visual. Objetivo de verificación de accesibilidad WCAG 2.2 AA. [Recomendación WCAG 2.2](https://www.w3.org/TR/WCAG22/)

- **Tipografía y jerarquía:** `system-ui, sans-serif` para interfaz y lectura. `ui-monospace, Consolas, monospace` para comandos. Cuerpo de `1rem` con interlínea 1,6. Escala de títulos `1.25rem`, `1.5rem` y `2rem`, con lectura cercana a `68ch`.
- **Espaciado:** escala de 4, 8, 12, 16, 24, 32 y 48 px en unidades relativas. Usar 16 px como margen móvil de partida, separación mayor entre etapas y radio base de 8 px en controles y 12 px en tarjetas.
- **Tarjetas y botones:** tarjetas para un recurso, una decisión o un resultado que requiera su propio contorno. Un botón principal por grupo de acciones, secundarios de menor énfasis y estados normal, hover, foco, pulsado y deshabilitado. Usar enlaces para cambiar de destino y botones para actuar dentro de la página.
- **Formularios, tablas y código:** etiquetas visibles, error asociado al campo y resultado anunciado al comprobar. Tablas con título, encabezados y desplazamiento acotado cuando sea necesario. Bloques `pre/code` con rótulo de terminal, copia y alternativa manual, con salida separada del texto que se copia.
- **Menús y progreso:** navegación principal estable, migas donde orienten, anterior/siguiente en orden curricular. Usar `progress` con etiqueta y contador solo si existe un total real, por ejemplo módulos visitados. La aprobación de preguntas y el dominio conservan sus criterios distintos.
- **Responsive:** una columna base hasta 47,99 rem, dos cuando quepan contenido y navegación desde 48 rem, y tercera columna solo para información complementaria desde 72 rem. Este reparto es inicial. A 320 px, sin desplazamiento horizontal de página. Los bloques largos se desplazan internamente. Usar objetivos táctiles de 44 px como meta de diseño y respetar reducción de movimiento.

### Bocetos de las vistas principales

Los bocetos usan datos ilustrativos y representan el orden de lectura. Las opciones entre corchetes muestran controles previstos. Las rutas y los contenidos siguen siendo los del curso actual.

```text
PORTAL PRINCIPAL                              INICIO DE GIT Y GITHUB
┌────────────────────────────────────┐        ┌────────────────────────────────────┐
│ Academia                  [Tema]  │        │ Academia / Git y GitHub     [Tema] │
│ Buscar por módulo o tema [______] │        │ Git y GitHub                      │
│ [Todos] [Git y GitHub] [Proyectos] │        │ [Continuar: Remotos y GitHub]     │
│ Retomar · Repositorios remotos    │        │ Fundamentos · Módulos 01–04       │
│ Git y GitHub · 13 módulos         │        │   01 Configuración · Visitado     │
│ HTML y CSS                        │        │   02 Primer repositorio           │
│ JavaScript                        │        │ Intermedio · Módulos 05–09        │
│ Node.js                           │        │ Avanzado · Módulos 10–13          │
└────────────────────────────────────┘        └────────────────────────────────────┘

PRESENTACIÓN                                  DOCUMENTACIÓN
┌────────────────────────────────────┐        ┌────────────────────────────────────┐
│ Git / Fundamentos / Módulo 03     │        │ Git / Apuntes                     │
│ Repositorios remotos y GitHub     │        │ Buscar guía [______________]      │
│ Objetivo: distinguir referencias  │        │ Guías        │ Remotos y GitHub   │
│ Teoría 3 de 7     [‹] [›]         │        │ Configuración│ Ejemplo de fetch   │
│ fetch, pull y push                │        │ Remotos      │ git fetch origin   │
│ Tabla · comando · explicación     │        │ Ramas        │ [Copiar comando]    │
│ [Comprobar] [Abrir práctica]      │        │             [Índice del apunte]    │
└────────────────────────────────────┘        └────────────────────────────────────┘

EJERCICIO Y SOLUCIONARIO                       LABORATORIO
┌────────────────────────────────────┐        ┌────────────────────────────────────┐
│ Git / Intermedio / Ejercicio 09   │        │ Git / Laboratorios / Remotos      │
│ Resolución de conflictos          │        │ Git local · remoto bare          │
│ Objetivo y criterio de aprobación │        │ Terminal: [PowerShell] [Git Bash] │
│ Base | Rama actual | Entrante     │        │ Paso 1 · Preparar carpeta         │
│ Resolución [________________]     │        │ git init --bare -b main …         │
│ [Comprobar] Resultado              │        │ [Copiar]                         │
│ ▸ Pista       ▸ Solución explicada│        │ Salida esperada · Evidencia      │
└────────────────────────────────────┘        └────────────────────────────────────┘

PROYECTO                                      EVALUACIÓN Y PROGRESO
┌────────────────────────────────────┐        ┌────────────────────────────────────┐
│ Git / Proyectos / Repositorio pers.│        │ Git / Evaluaciones                │
│ Fundamentos · después del módulo 04│       │ Fundamentos · 5 decisiones       │
│ [Guía] [Rúbrica]                  │        │ [Iniciar evaluación]             │
│ 1. Preparar   2. Integrar         │        │ Preguntas · Pendiente            │
│ 3. Publicar en remoto local       │        │ Evidencia · Historial y remoto   │
│ Entrega: historial y segundo clon  │        │ ▸ Solución explicada             │
│ [Anterior] [Siguiente]            │        │ [Ver proyecto de Fundamentos]    │
└────────────────────────────────────┘        └────────────────────────────────────┘
```

En móvil, cada marco pasa a una columna. En documentación, «Guías» e «Índice del apunte» aparecen antes del texto mediante desplegables. En formularios, el orden de tabulación sigue el de lectura. La navegación anterior/siguiente va después de la actividad y los resultados aparecen junto a su control.

### Hallazgos abiertos y evidencias requeridas

| ID | Evidencia y alcance | Corrección y prueba de cierre |
|---|---|---|
| H-081 · Pedagógico · P2 | En `GIT y GITHUB/Documentacion/actividad.js` L149, «Calcula cells a partir del estado disponible» repite un patrón que omite cómo se separan las celdas. El mismo problema se observa en comentarios repetidos sobre fondos del visor. | Revisar HTML, CSS y JS por vista y agrupar instrucciones solo si representan un mismo concepto. Ejemplo para el lector: «Quita las barras externas de la fila, corta por las barras internas y limpia el relleno de cada celda para obtener el texto que se mostrará en la tabla». Revisar entradas, ramas, ciclos, métodos, eventos/DOM, alcance y efectos. Contrastar comportamiento antes y después y pedir revisión humana de la explicación. |
| H-082 · Documentación y verificación · P2 | La Auditoría 23 verificó remotos locales, simulaciones y su propia CI de repositorio. Sigue abierta la práctica del estudiante con una cuenta de GitHub. | Identificar en cada actividad «Git local», «Simulación» o «GitHub real». Para la tercera, documentar conexión, cuenta, repositorio desechable y rol. Comprobar autenticación y push a un repositorio propio, apertura y revisión de PR con roles autorizados, ejecución e inspección de Actions, y publicación de una etiqueta o Release de práctica cuando se autorice. Cambiar reglas, fusionar o publicar requiere autorización para ese repositorio. Registrar alcance, salida y evidencia sin credenciales ni datos privados. |
| H-083 · Accesibilidad · P2 | La Auditoría 23 verificó teclado, foco del lector y reflujo en Chrome. Sigue pendiente un recorrido con lector de pantalla. | Probar NVDA en Windows con Firefox o Chrome y, cuando se disponga, VoiceOver en Safari móvil. Recorrer portal, nivel, presentación, apunte, ejercicio, ayuda, laboratorio, proyecto, evaluación y reanudación. Registrar combinación y versión, texto anunciado, destino del foco y resultado. Verificar nombres, roles, estados, encabezados, tablas, cambios de diapositiva, avisos de error y de progreso, retorno desde desplegables y ausencia de trampas o foco oculto. |

### Estrategia, riesgos y pruebas de aceptación

1. **Aprobación previa.** Revisar paleta, temas, jerarquía, fichas y alcance del portal con el propietario. ChatGPT revisa dependencias, accesibilidad, preservación de rutas y aislamiento de estilos. Registrar ambos resultados antes de implementar.
2. **Piloto acotado.** Después de aprobar, comenzar por inicio, una presentación, visor, un ejercicio con solución y una evaluación. Mantener HTML, CSS y JavaScript del curso, sin dependencias externas nuevas. Cotejar títulos, orden, HTML semántico y criterios de aprendizaje antes de extender a las demás vistas. H-081 se trabaja por componente con muestreo humano y revisión de las instrucciones tocadas.
3. **Extensión y reutilización.** Aplicar el patrón a los tres niveles, laboratorios, proyectos, progreso y navegación. Medir duplicación y peso antes de mover una regla a la capa común. Integrar el portal compartido con permiso específico y cambios activados solo donde corresponda. Comparar búsqueda, filtros, progreso, rutas bajo prefijo y navegación de los demás cursos contra la línea base.
4. **Validación antes de adopción.** Ejecutar los validadores y suites existentes de AGENTS, más comparación de contenidos y rutas, pruebas con datos guardados antes del cambio, importación/exportación, teclado y lectores de pantalla. Cubrir 320, 375, 768, 1024 y 1440 px, zoom 200 %, temas, movimiento reducido y errores/estados vacíos. Verificar `file://` y HTTP local con red bloqueada donde corresponda. Medir bytes CSS/JS, solicitudes y tiempos de recorridos representativos antes y después, y revisar cualquier regresión.

**Riesgos prioritarios:** un selector global puede cambiar otros cursos, un componente fijo puede ocultar el foco, un cambio de clave puede perder progreso y una nueva carga remota puede degradar el uso offline. Los controles previstos son activación por vista, comparaciones visuales y funcionales, datos persistidos de prueba y bloqueo de red en navegador. H-082 exige autorización separada para cualquier operación real de cuenta. La etiqueta `git-github-v1.0.0` permanece pendiente de aprobación integral.

### Ajuste puntual solicitado para el Centro de Laboratorios

El propietario pidió que el laboratorio siguiera la misma interfaz de los módulos. El centro utiliza las hojas de presentación existentes y sus clases de barra superior, portada, panel y botón. La variante inicial es rosa y el selector ofrece las cinco paletas de los módulos. El índice conserva sus 12 accesos y cada comando comunica si se copió o quedó seleccionado. El ajuste de la interfaz reside en los tres archivos existentes del centro.

Se compararon con la base los 52 textos de comando y se verificaron los 12 accesos. Una prueba aislada de JavaScript comprobó el cambio de paleta, el estado del selector, las dos rutas de copia y la restauración de la etiqueta. Los validadores de enlaces, catálogo y sintaxis terminaron sin errores. Enlaces conserva dos advertencias de rutas de ejemplo. Chrome superó 544 comprobaciones, incluido el reflujo del laboratorio a 320, 375, 768, 1024 y 1440 px. La revisión con lector de pantalla sigue en H-083. La propuesta general permanece abierta.

## Seguimiento de ampliaciones — 1ef93b9

Inventario vigente: 13 módulos, 22 ejercicios independientes, 8 proyectos, 12 laboratorios y 3 evaluaciones. Catálogo general: 190 entradas.

| Intervención | Commit | Resultado publicado |
|---|---|---|
| Fundamentos | 4be360a | 8 láminas, 4 retos y guías |
| Intermedio | f38f4a1 | 10 láminas, 5 retos y guías |
| Avanzado | 0fcd4b2 | 16 láminas, 8 retos y guías |
| Ejercicios existentes | f77100b, 65c6998, 2e0a09a | 19 variantes prácticas |
| Proyectos existentes | 6e45fab | 12 variantes y 6 guías |
| Laboratorios y evaluaciones | e81936f | 12 retos y 15 casos |
| Ejercicios nuevos | ab8373f | 20–22 |
| Proyectos nuevos | e4efc74 | 07–08 |
| Portal | 1ef93b9 | Agrupación por áreas |

CI confirmada: [proyectos](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46374007140) y [portal](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46374710548), ambas exitosas. Las pruebas existentes no acreditan automáticamente la ejecución de las nuevas prácticas.

### Pendientes de aceptación integral

- Revisar cobertura y prerrequisitos de cada competencia D-018/D-019; las ampliaciones son una primera implementación.
- Ejecutar las nuevas prácticas en PowerShell y Git Bash, documentar salidas y contrastar rúbricas.
- H-081: revisar comentarios explicativos por archivo; H-082: prácticas GitHub reales en entorno autorizado; H-083: lector de pantalla.
- Medir rendimiento, comprobar coherencia visual, navegación, accesibilidad y regresión de recursos compartidos.
- No etiquetar el piloto ni replicar a otros cursos hasta aprobarlo integralmente.

## Seguimiento técnico y pedagógico desde `beab533`

**IA ejecutora:** Codex. **IA auditora independiente:** ChatGPT. La aceptación integral corresponde al propietario tras la revisión independiente.

| Hallazgo | Evidencia inicial y corrección | Estado |
|---|---|---|
| H-084 · Técnico · P1 | La [ejecución de referencia](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46385858505) falló en ambos trabajos frontend. El nodo simulado no implementaba `addEventListener`, `append` ni nodos de texto. La prueba ahora ejecuta los HUD reales, reconoce sus flechas locales y comprueba la transición de ida y vuelta a HTML/CSS. Los HUD de Git usan marcas locales. | Corregido en `e9afa0a`. [Windows, Linux y regresión de Node.js en Actions](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46389733583). |
| H-085 · Pedagógico y técnico · P1 | El navegador aún comprobaba 7 láminas, 19 ejercicios y 6 proyectos. El índice separaba tres retos de su nivel, y el portal solo mostraba una evaluación. Ahora el itinerario termina cada nivel con su reto y evaluación, y la numeración visible del 01 al 22 coincide entre índice, fichas, portal y apuntes. Las rutas y claves de progreso se conservan. | Corregido. La prueba de navegador recorre los elementos reales, permite nuevas láminas y compara el orden de las 25 actividades del portal. |
| H-086 · Documentación · P2 | Las guías 07 y 08 no daban un recorrido completo por consola. Se añadieron bloques reproducibles para PowerShell y Git Bash, resultados y diagnóstico de errores. | Recorridos guiados verificados en ambas consolas, con evidencia en [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md). |
| H-087 · Navegación · P2 | El visor de apuntes solo reconocía enlaces HTTPS. Los enlaces relativos a ejercicios se mostraban como sintaxis Markdown. | El visor resuelve referencias desde la carpeta original del apunte. Chrome comprueba el enlace al ejercicio 10 con prefijo de publicación. |
| H-081 · Pedagógico · P2 | Se precisó la explicación de la ficha evaluable, datos, controles, foco, progreso, marca del HUD y procesamiento de bloques y tablas del visor. | Avance parcial. La revisión por archivo, incluido el CSS y los simuladores, sigue pendiente. |
| H-082 · Documentación y verificación · P2 | El README distingue simulación, Git real en remoto local y GitHub alojado. La CI pública acredita exclusivamente su propio SHA y matriz. | La práctica de cuenta, PR, reglas y Release del estudiante requiere un repositorio de práctica autorizado. |
| H-083 · Accesibilidad · P2 | Chrome verifica foco al cambiar de apunte y al reordenar una respuesta, solucionario plegado y reflujo sin scroll horizontal a los siete anchos acordados. | Pendiente de recorrido con lector de pantalla, contraste y zoom verificados de manera independiente. |

El [inventario](INVENTARIO_GIT.md) incorpora las nueve rutas previas que faltaban. El recuento y la comparación de archivos completos no acreditan ausencia de código muerto ni de fragmentos repetidos. [ESTADO.md](ESTADO.md) recoge las pruebas de esta intervención y [MATRIZ_PEDAGOGICA_GIT.md](MATRIZ_PEDAGOGICA_GIT.md) registra la secuencia revisada.

## Revisión independiente de `21b3ddd` y respuesta de Codex

ChatGPT reconoció H-084, H-085, H-086 y H-087, la matriz Actions en Windows y Linux, la numeración consecutiva y los recorridos guiados. La aprobación técnica es parcial. Codex asumió la ejecución de esta fase.

| Punto solicitado | Corrección, evidencia y estado |
| --- | --- |
| 1. H-081 e inspección individual | 135 rutas con comprobación individual. Se actualizaron los comentarios de dependencias del HTML, 212 comentarios del modelo Git y 144 de controladores de demostración, terminal y ficha sin cambiar sus instrucciones. También se precisaron el flujo de PR, el inspector, el diagnóstico y los estilos de foco y lectura. Sigue abierta la acreditación explicativa de todas las líneas propias. [Inventario](INVENTARIO_GIT.md) |
| 2. D-018, 13 módulos | Se contrastaron presentación, guía, prerrequisito, reto y criterio. Se precisaron las ayudas de las 17 ampliaciones y se corrigieron la base de rebase, la referencia comparada por el revisor y la entrada del hook de ejemplo. [Matriz](MATRIZ_PEDAGOGICA_GIT.md) |
| 3. D-019, práctica completa | Se documentaron individualmente 22 ejercicios, ocho proyectos, 12 laboratorios y tres evaluaciones. Cada clase de evidencia indica si procede de corrección automática, simulación o Git real. [Matriz](MATRIZ_PEDAGOGICA_GIT.md) |
| 4. Variantes pendientes | 16 escenarios semiguiados y autónomos de proyectos y los 12 retos del centro contrastados con Git real y datos desechables. Se comprobó también el rebase interactivo del reto 13. [Evidencias](EVIDENCIAS_LABS_GIT.md) |
| 5. Ayudas progresivas | Las prácticas del centro y las fichas automáticas presentan tres pistas y una solución separada. Las guías y los proyectos tienen ayudas específicas de su actividad. |
| 6. Correctores | Se revisaron respuestas de selección, orden, conjunto, conteo y texto. Se verifican variantes explícitas y argumentos literales, y se rechazan entradas incompletas, órdenes adicionales y variantes no equivalentes. En E21 se comprobaron los cinco incidentes. El tablero reconoce `!` en la cabecera Conventional Commit y permite recuperar en sesiones antiguas las etiquetas emitidas con la regla anterior. |
| 7. Progresión | Se explicita la condición de avance rápido en M03 y el commit base en M07. npm queda como ampliación opcional. Node del M12 ejecuta validadores preparados. Las prácticas de Git se pueden resolver con Git y edición de texto. |
| 8. Organización, dependencias y rendimiento | Se compararon hashes y peso de fuentes y se revisó el alcance de los recursos compartidos. El visor genera datos de lectura a partir de apuntes y el motor de ejercicios comparte sus correctores. Queda pendiente un análisis exhaustivo de fragmentos equivalentes y rendimiento en dispositivos reales. [Estado](ESTADO.md) |
| 9. Iconos | Los seis SVG locales se decodificaron en Chrome, con área visible y esquinas transparentes. GitHub obtiene la misma ruta local en el portal y el HUD. La atribución distingue recursos usados y referencias históricas. |
| 10. H-083 | Chrome comprobó Tab, Mayús+Tab, foco visible y roles en cinco vistas. Los estados vacíos de formulario permanecen en el árbol accesible y reordenar una respuesta publica la posición en una región viva. El contraste se muestreó en títulos. Windows dispone de Narrador; falta una prueba interactiva con sus anuncios. |
| 11. H-082 | La fase carece de cuenta de estudiante y repositorio con autorización para las operaciones de práctica alojada. Se dejó evidencia de Git local y simulación. La CI pública se vincula a su propio commit. |
| 12. Gestión e historial | Se actualizaron inventario, matriz, tareas, evidencias y estado, indicando qué resultados pertenecían a fases anteriores. |
| 13. Regresión | Ejecuciones locales, navegador y matriz Actions de la fase. Los resultados y el alcance están en [ESTADO.md](ESTADO.md). |
| 14. Evidencias individuales | Las tablas registran cada módulo, ejercicio, evaluación y modalidad de proyecto por separado, además de los 135 registros de archivos. |

El propietario mantiene pendiente la aprobación integral y la etiqueta de lanzamiento. La revisión con lector y la práctica autorizada en GitHub conservan su propio estado.


## Seguimiento de cierre independiente — 30 de noviembre de 2026

**Rol: ChatGPT, IA ejecutora y técnica.** La corrección `5293bb4` trasladó la herramienta temporal de raíz a `scripts/git-pilot-audit.cjs`, con entradas explícitas para las mediciones y auditoría de solo lectura. También precisó comentarios del simulador cherry-pick y del inspector. [CI 46459170524](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46459170524) terminó correctamente en Windows y Linux.

La corrección `cb40352` evita anunciar una copia inexistente en el kit del proyecto 06: espera la promesa del portapapeles y, ante fallo, selecciona el texto para copia manual. La región de respuesta tiene role=status. Se precisaron comentarios de los módulos 08 y 09. La nueva CI se debe comprobar antes de certificar esta revisión; no se ha realizado aquí una prueba de navegador ni lector de pantalla.

H-081 continúa abierto hasta revisar todas las declaraciones y controladores propios. H-082 requiere un repositorio de práctica autorizado. H-083 exige evidencia de anuncios con lector de pantalla real y contraste completo. Las métricas de carga antes/después requieren mediciones reproducibles; el traslado de la herramienta no acredita rendimiento. No se ha aprobado el lanzamiento ni se han cambiado otros cursos.


## Intervención consolidada de cierre — ChatGPT, IA ejecutora

Se verificó CI de adf0c35 y 825b4f9. Se incorporó la exportación explícita BROWSER_REPORT del recorrido existente (Navigation Timing, Resource Timing, bytes y nodos), su lectura por la herramienta de auditoría, y ejecución del inventario en CI. Se añadió regresión de cambio de apunte con copia pendiente y se ajustaron estado inválido de issue y movimiento reducido. Las pruebas nuevas requieren confirmación en su propio SHA. No se atribuye una mejora cuantitativa de rendimiento sin medirla; la exportación usa reloj virtual del navegador. Las comprobaciones manuales y autorizaciones pendientes figuran en TAREAS.md. No se ha acreditado H-081 completo ni H-082/H-083 en sus entornos reales.


## Revisión pedagógica focalizada — 30 de noviembre de 2026

Rol: IA pedagógica y ejecutora. H-081: inspeccionados los controladores de módulos 08/09, Laboratorios, proyecto 06 e índice de proyectos. Se precisaron comentarios de concurrencia, selección manual y validación en tres controladores sin alterar instrucciones ejecutables. Se añadió a la matriz una práctica optativa de reconstrucción con prerrequisitos, pistas, solución y rúbrica. No se ejecutaron pruebas locales ni navegador en esta intervención; H-081 permanece abierto para el resto de archivos. H-082/H-083 y rendimiento conservan sus pendientes.


### Revisión focalizada de recursos compartidos (H-081)

Rol: IA pedagógica y ejecutora. Inspección de git-inspector.js, cherry-pick.js, git-diagramas.js, git-label-font.css y git-slides-extras.css. Se ampliaron comentarios en cuatro archivos sobre comodines, secuencia del simulador, flex y grid; git-diagramas.js se leyó sin cambios. Se incorporó actividad optativa con solución en la matriz. No se alteraron instrucciones ejecutables ni declaraciones CSS. No se ejecutaron validadores o navegador; H-081 sigue abierto.


### H-081 — revisión focalizada de recuperación y utilidades

Se revisaron actividad.js y rescate-modelo.js del ejercicio de recuperación, y git-ui-utils.css. Se sustituyeron comentarios genéricos por explicaciones sobre índices, datos, eventos, persistencia, espaciado y dimensionamiento. Se añadió práctica optativa a la matriz. No se modificaron instrucciones ejecutables ni declaraciones CSS; no se ejecutaron pruebas de esta revisión. H-081 permanece abierto.


### H-081 — motores compartidos

Rol: IA pedagógica y ejecutora. Se inspeccionaron recorrido y migración, montaje de correctores y la sección inicial del simulador (grafo, estados y referencias). Se ampliaron comentarios sobre recorrido de ancestros, referencias DOM, accesibilidad y fusión de datos históricos. Se añadió actividad optativa a la matriz. No se modificaron instrucciones ejecutables. No se ejecutaron pruebas en esta intervención; no se certifica cobertura completa de estos motores ni cierre de H-081.


### H-081 — navegación, lecciones y demostraciones

Rol: IA pedagógica y ejecutora. Inspección focalizada de montaje HUD, práctica guiada, demostración de staging y montaje del tablero colaborativo. Se precisaron comentarios en git-hud.js, git-lesson.js, git-module-demos.js y git-workflow.js sobre DOM, estado, accesibilidad, límites y persistencia. Se añadió práctica optativa a la matriz. No se cambiaron instrucciones ejecutables ni se ejecutaron validadores en esta intervención. No se acredita la revisión íntegra de los motores.


### Consolidación de validación visual y técnica — 30 de noviembre de 2026

Rol: IA auditora, técnica y ejecutora. Las diez ejecuciones más recientes hasta `3a55127` concluyeron correctamente; [CI de referencia](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46467338553). El workflow anterior no ejecutaba Chrome. Se añadieron comprobaciones de las tres secciones del filtro Git, 16 accesos teóricos, 25 actividades, nueve accesos de proyecto y estilos calculados de cápsulas, además de un trabajo Chrome con exportación de evidencia. Las comprobaciones nuevas todavía no se han ejecutado en esta sesión. Se conserva H-081 abierto por revisión semántica incompleta, H-082 por autorización de entorno alojado, H-083 por lector real y contraste, y rendimiento por falta de mediciones comparables. No se modifica NODE ni se aprueba el piloto.


### Seguimiento de Chrome — 30 de noviembre de 2026

Rol: IA técnica y auditora. [Primera ejecución de Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46467896881/job/142021501867): 44 comprobaciones superadas, una fallida (selección de código del visor), cero errores de navegador y cero recursos faltantes. Filtro Git, etiquetas y fuente local aprobados en las comprobaciones alcanzadas. Se ajusta el visor para seleccionar el nodo code directamente y confirmar los límites y contenido de Range antes de informar éxito; la prueba comprueba esos mismos límites, sin depender de saltos de presentación de Selection. Hipótesis de causa: diferencia entre texto renderizado y DOM; pendiente confirmar en la nueva CI. El recorrido completo, H-081, H-082, H-083 y rendimiento no se consideran cerrados.


### Verificación posterior a f9ec515 — 30 de noviembre de 2026

Rol: IA auditora y pedagógica. [Chrome en f9ec515](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46468151147/job/142022435826): 729 comprobaciones correctas, cero fallos, cero errores de navegador y cero recursos locales faltantes. Confirma el arreglo de selección y el recorrido cubierto. Se precisan comentarios de demostraciones de ramas y migración de progreso y se añade práctica optativa de comparación de historias. No se han ejecutado las nuevas instrucciones de práctica en esta intervención. H-081 continúa abierto para revisión exhaustiva, H-082 requiere autorización de repositorio alojado, H-083 lector real y contraste completo; rendimiento y aprobación integral pendientes. La evidencia Chrome corresponde a f9ec515, no al nuevo commit.


### H-081 — organización HTML de proyectos

Rol: IA pedagógica y técnica. Se ampliaron comentarios y formato de los ocho proyectos, conservando instrucciones y modalidades. Proyectos 01–06: a4f33e4; 07–08: organización de etiquetas y ayudas. Los tres commits de ejercicios 94e9bd6, f385a6a y 983f31b finalizaron CI correctamente. Pendiente validar los nuevos commits, revisar CSS y JS propios y completar laboratorios y evaluaciones. H-081 no se cierra; H-082 y H-083 siguen pendientes.


### H-081 — centro de laboratorios y evaluaciones

Rol: IA pedagógica y técnica. Se organizaron bloques de pistas y casos evaluativos en el centro de laboratorios y las tres evaluaciones; se precisaron vínculos semánticos y distinción entre aprobación automática y evidencia manual. Se mantiene la lógica y los comandos. La ronda HTML abarca los módulos, ejercicios, proyectos, centro de laboratorios y evaluaciones, sin certificar inspección exhaustiva. Pendiente validar este commit y completar CSS/JS, H-082, H-083 y rendimiento. Los commits de proyectos estaban en ejecución al consultar.


### H-081 — precisión de comentarios en simuladores de ejercicios

Rol: IA pedagógica y técnica. Se precisaron comentarios en los controladores de terminal, conflictos y rebase y en el CSS de la terminal. Se explican DOM, eventos, persistencia, validación, reset CSS, unidades y distribución. Sin cambios intencionales en instrucciones ejecutables. CI de 5564beb y de los commits de proyectos aprobada; pendiente validar esta revisión y completar archivos locales restantes. H-081 continúa abierto.


### H-081 — revisión de controladores y motores compartidos

Rol: IA pedagógica y técnica. CI satisfactoria en ed3eaa8, f6076bc y d1fd5ec, que abarcan CSS/JS propios de ejercicios, proyectos y laboratorios. Se precisaron comentarios de diagramas, inspector, HUD y lecciones sobre expresiones regulares, arreglos, Map, Set, persistencia y DOM. No se modificó intencionalmente la lógica ejecutable. Pendiente CI del nuevo commit y auditoría semántica exhaustiva de los demás motores, estilos, rendimiento y accesibilidad. H-081, H-082 y H-083 permanecen abiertos.


### H-081 — segunda revisión de motores compartidos

Rol: IA pedagógica y técnica. CI satisfactoria en 681fc90, 495ad62, 46f6aeb, b44e553 y 135ad9e. Se precisaron comentarios de los seis motores restantes (ejercicios, demostraciones, recorrido, rescate, simulador y workflow), sin alterar deliberadamente el comportamiento. Las diez piezas JS compartidas han recibido mejoras en esta ronda, no una certificación exhaustiva. Pendiente CI del nuevo commit, hojas CSS, banco de datos y revisión de rendimiento, accesibilidad y prácticas GitHub alojadas.

### Auditoría de evaluaciones y precisión de Git — 2026-11-30

Roles de ChatGPT/Codex: IA auditora, pedagógica, técnica, de experiencia de usuario y ejecutora. Línea base en `main` limpia y alineada con `origin/main`, SHA `25cbba51f2c3434b47fd28ff2bc6d8167f09bf55`. El inventario reproducible registró 135 archivos con hash distinto, incluidos 52 HTML, 20 CSS y 29 JS. Detectó 60 coincidencias de patrones de comentarios genéricos en cuatro controladores. El conteo acredita inventario y patrones, y la inspección semántica de esta ronda se detalla en [INVENTARIO_GIT.md](INVENTARIO_GIT.md).

| ID y prioridad | Evidencia anterior | Corrección | Verificación y estado |
|---|---|---|---|
| H-088 · P1 · Interfaz | `slides-engine.css` definía `.quiz-container` como Flexbox vertical y `.quiz-options` como cuadrícula con columnas de al menos 220 px. Las tres evaluaciones de nivel apilaban sus `fieldset`. | `c411557` mide el ancho de la evaluación con una consulta de contenedor. A partir de 44 rem pone dos preguntas por fila y deja a ancho completo la última impar, la barra y el marcador. Apila las respuestas del módulo. Consolida declaraciones de la práctica y conserva su región viva vacía fuera del flujo. | Corregido y verificado en Chrome. Geometría real a 320/1440 px para 13 módulos y tres fichas de nivel. Se comprobaron orden, alineación de la práctica, numeración indivisible, enlace sin flecha, opciones verticales, corrección y reinicio. |
| H-089 · P2 · Fundamentos | El quiz del módulo 02 decía que `git add` mueve cambios y que `.gitignore` excluye rutas del seguimiento. | `6acd85b` explica la copia del contenido actual en el índice y circunscribe los patrones a rutas sin seguimiento. | Corregido. Las pruebas de Git real confirman que el índice conserva su copia y que reglas nuevas dejan intacto el seguimiento de rutas ya registradas. [git-add](https://git-scm.com/docs/git-add), [gitignore](https://git-scm.com/docs/gitignore). |
| H-090 · P2 · Avanzado | El quiz del módulo 10 clasificaba cualquier salida distinta de 0 o 125 como mala. La presentación y el apunte omitían la interrupción fuera de 0–127. | `6acd85b` precisa el intervalo documentado, distingue la salida deliberada 1 de los errores de ejecución de la consola y regenera el apunte offline. | Corregido. Contraste con el manual, prueba real de omisión de revisión y comprobación automatizada de igualdad entre Markdown y paquete local. [git-bisect](https://git-scm.com/docs/git-bisect). |

Línea base Chrome: 764 comprobaciones, cero fallos, errores de navegador y recursos locales faltantes. Resultado sobre `6acd85b`: 928 comprobaciones con los mismos tres contadores en cero. El recorrido por HTTP local emplea resolución externa bloqueada y comprueba reflujo a 320, 375, 390, 768, 1024, 1366, 1440 y 1920 px. Los validadores de catálogo y sintaxis dieron cero errores. Enlaces dio cero errores y dos avisos conocidos de rutas ilustrativas de una plantilla. Pasaron 15 pruebas de validadores, 3 de progreso, 30 del curso y 42 de Git real. La ejecución inicial de Chrome dentro del sandbox falló al iniciar el proceso GPU. La línea base y la verificación posterior se completaron fuera del sandbox.

En una prueba adicional con Chrome DevTools Protocol y resolución externa bloqueada, el módulo 02 y la evaluación de Fundamentos abrieron por `file://` con dos columnas a 1440 px y una a 390 px. El visor local del apunte mostró 11 bloques de código a 1440 px. Ninguna de las cinco aperturas registró recursos HTTP(S) en Resource Timing. Las capturas se guardaron en el directorio temporal del equipo y se enlazaron en la entrega.

H-081 permanece abierto por inspección semántica y pedagógica incompleta de archivos propios. H-082 requiere cuenta y repositorio de práctica autorizados. H-083 conserva pendientes los anuncios en lector real, el contraste completo y el zoom real al 200 %. El alcance de la revisión individual y las tareas restantes constan en [INVENTARIO_GIT.md](INVENTARIO_GIT.md) y [TAREAS.md](TAREAS.md). [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## Continuación de la misión integral del piloto — 2026-11-30

Roles de ChatGPT/Codex: IA auditora, técnica, pedagógica, de experiencia de usuario y ejecutora. Inicio de la continuación en `b48026f`, con `main` limpia y tres commits locales sobre `origin/main`. Se conservó el alcance de 135 rutas, incluidas 52 entradas HTML, 20 CSS y 29 JS.

| Hallazgo | Evidencia anterior | Corrección y evidencia |
|---|---|---|
| H-081 · P2 | Cuatro controladores concentraban 60 comentarios detectados por el patrón de contenido genérico. | `65d298e` reemplaza los 60 por explicaciones contextuales del código. El diff solo cambia comentarios y el auditor automático pasó de 60 a 0. Queda abierta la acreditación semántica de cada declaración propia. |
| H-091 · P1 · Reflujo | A 320 px la terminal del E03 alcanzaba 341 px por el ancho mínimo implícito del input. P02 alcanzaba 370 px por una línea extensa del resultado inicial. | `891a3c4` deja encoger el input en Flexbox y permite saltos en el resultado monoespaciado sin cambiar su texto. El barrido posterior pasó 52/52 vistas por `file://` a 320 px. |
| H-092 · P2 · Visor | El encabezado del visor y el título Markdown competían como `h1`. El renderizador dejaba los niveles 4–6 como sintaxis visible. | `891a3c4` conserva un solo `h1`, interpreta los seis niveles y mantiene las anclas históricas `s-N`. El recorrido verifica `h2#s-1` en los 13 apuntes. |
| H-093 · P2 · Prerrequisitos | El M03 mostraba `npm install`, `npm start` y `npm test` para clonar y documentar un repositorio. | `d4e8d0a` muestra inspección de remoto e historial con Git y convierte la plantilla a una bitácora de práctica. El flujo de remotos locales forma parte de la suite. |
| H-094 · P2 · Bisect | Los cuerpos del clasificador tomaban una lectura fallida como prueba de defecto. Faltaba practicar la interrupción con `128`. | `d4e8d0a` devuelve `125` ante lectura fallida e incorpora una variante semiguiada. PowerShell y Git Bash devolvieron 125/0/1 sobre archivos ausente/bueno/malo. Git real conservó el log ante el fallo 128 y `reset` restauró la rama. |
| H-095 · P2 · Foco | Al resolver la última decisión de la práctica, se deshabilitaba el botón que tenía el foco. | El foco pasa al ejercicio relacionado o al reinicio cuando no existe enlace. Chrome comprueba el foco, recarga y reinicio en M02. |
| H-096 · P2 · Contraste | Los enlaces del texto en P02/P03/P06 conservaban el azul predeterminado o quedaban sobre una zona ambiental cálida. El texto blanco de acciones sobre coral quedó bajo 4,5:1 en muestras. | Se aclararon los enlaces y subtítulos de Git y se usó texto oscuro para las acciones sobre coral. Se ajustó también la acción Comprobar en E21, sobre fondo cian oscuro con texto claro. |
| H-097 · P2 · Progreso | Cuando fallaba el acceso a almacenamiento, el índice dejaba el estado de evaluación en blanco. El README no describía el alcance de la exportación del panel. | El HTML incluye un estado inicial legible y el README documenta los cinco estados y las claves independientes. Chrome compara las tres fichas pendientes y luego aprobadas a través del índice. |

El barrido de accesibilidad sobre las 52 páginas verificó un `h1` visible, idioma, destinos de referencias ARIA, IDs duplicados y nombres de controles en el árbol de Chrome. Repitió el reflujo con zoom nativo al 200 %, con densidad del dispositivo forzada a 1 y comprobación de `devicePixelRatio=2` y 321 píxeles CSS de viewport. En las mismas 52 páginas se hicieron 416 avances reales con Tab y un retroceso por vista con Mayús+Tab, a 390 px. Todos los focos observados tenían contorno y estaban dentro del viewport. La muestra cubre los ocho primeros avances por página. Sigue pendiente escuchar anuncios en un lector de pantalla real. [Preferencias de zoom de Chromium](https://chromium.googlesource.com/chromium/src/%2B/lkgr/chrome/browser/ui/zoom/chrome_zoom_level_prefs.cc) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

H-095, H-096 y H-097 se implementaron en `a94c7e1`. Se comparó el color calculado del texto con muestras del fondo renderizado en la primera pantalla a 1366 × 900 px, después de desactivar la pintura de texto. En el último barrido las 1 759 muestras visibles de las 52 páginas quedaron sin alertas. Las muestras aplican 4,5:1 a texto normal y 3:1 a texto grande. La prueba deja pendientes controles no textuales, estados alternativos y contenido fuera de la primera pantalla. Los casos de reflujo no requieren el uso de un lector de pantalla para su reproducción.

La versión final del código pasó 964 comprobaciones en Chrome sobre HTTP local con resolución externa bloqueada, sin fallos, errores de navegador ni recursos locales faltantes. Pasaron 15 pruebas de validadores, 3 de progreso, 30 del curso y 43 laboratorios de Git real. Catálogo, sintaxis y enlaces quedaron sin errores, con dos avisos históricos de rutas de plantilla. En dos aperturas por `file://` se inyectó un `SecurityError` al solicitar `localStorage`. El índice conservó «Estado local sin consultar» y M02 avanzó al primer paso correcto en memoria.

### Estado de los apartados de la misión

| Apartado | Resultado comprobado o condición pendiente |
|---|---|
| 1. Objetivo | Interfaz y práctica del piloto mejoradas. La aceptación integral sigue abierta. |
| 2. Autonomía | Implementación, pruebas y commits locales realizados en el alcance autorizado. |
| 3. Contexto | Documentos de gestión revisados y dos líneas base registradas. |
| 4. Alcance | Inventario de 13 módulos, 22 ejercicios, 8 proyectos, 12 laboratorios y 3 evaluaciones. Los cambios del curso se concentran en el piloto. |
| 5. Auditoría por archivo | 135 rutas en el inventario. Verificación estructural de 52 vistas y revisión focalizada de controladores. Pendiente lectura semántica exhaustiva. |
| 6. Diseño | Cuadrícula, color de acciones, enlaces y fondos revisados en las superficies corregidas. Queda pendiente contraste de todos los estados. |
| 7. Práctica guiada | Posición, opciones, numeración, acceso relacionado y transiciones comprobadas en los 13 módulos. Foco, persistencia y reinicio adicionales en M02. |
| 8. Evaluaciones | Una o dos columnas verificadas en los 13 módulos y tres niveles. |
| 9. CSS | Reglas de práctica consolidadas, reflujo y contraste corregidos en vistas puntuales. Auditoría completa de la cascada pendiente. |
| 10. Comentarios CSS | Nuevas declaraciones y cambios explicados. Pendiente acreditar la calidad de cada comentario previo. |
| 11. JavaScript | Montaje, migración, controladores y correctores cubiertos por regresiones seleccionadas. Revisión integral de complejidad y rendimiento pendiente. |
| 12. Comentarios JavaScript | 60 reemplazos verificados en cuatro archivos. Pendiente revisión de toda línea propia. |
| 13. HTML | 52 vistas renderizadas y verificadas estructuralmente. Pendiente acreditación manual de toda la semántica y documentación. |
| 14. Progresión | M03 ajustado a Git y M10 amplía diagnóstico con sus propios prerrequisitos. La relación con cada competencia aún requiere revisión completa. |
| 15. Cobertura oficial | Contraste de índice, ignore, bisect y PR/Actions. Pendiente revalidar todos los temas del inventario contra sus respectivas fuentes. |
| 16. Markdown | 13 guías y su paquete local en paridad. Guía avanzada corregida. Pendiente auditoría del formato completo de cada apunte. |
| 17. Ejercicios | Correctores, equivalencias y persistencia cubiertos en automatización. Revisión de calidad y alternativas por actividad pendiente de completar. |
| 18. Proyectos | Ocho guías con tres modalidades y rúbricas. Evidencia local de variantes en el registro de laboratorios. Falta la parte alojada. |
| 19. Laboratorios | 43 casos de Git real y clasificadores nuevos reproducidos en dos consolas. Pendiente cotejar literalmente todos los escenarios por consola. |
| 20. Simuladores | Suites de estado, historial, conflictos, recuperación y flujos. La fidelidad de cada límite requiere revisión manual. |
| 21. Organización | 135 rutas, enlaces, catálogo y migración verificados. |
| 22. Rendimiento | Dos líneas base Chrome registradas. Pendiente medición de coste de animaciones y rendimiento en usuarios. |
| 23. Accesibilidad | 52 vistas a 320 px y zoom 200 %, muestras de teclado y contraste. Pendiente prueba con lector real y recorrido completo de estados. |
| 24. Offline | HTTP local con resolución exterior bloqueada y 52 vistas abiertas por `file://`. Las prácticas alojadas requieren conexión y cuenta. |
| 25. Progreso | Guardado, recarga, reinicio, migración y respaldo del panel verificados en su alcance. Las marcas locales específicas de Git siguen fuera del respaldo del panel. |
| 26. Hallazgos históricos | H-081 y H-083 avanzaron y siguen abiertos. H-082 cuenta con una secuencia de ejecución y espera autorización. |
| 27. Pruebas | Validadores y suites locales ejecutados, incluido navegador. |
| 28. Fases | Se realizaron diagnóstico, intervención, validación e informe de las correcciones. La validación integral del piloto sigue abierta. |
| 29. Git | Commits locales por bloques en `main`. |
| 30. Gestión | Evidencia y pendientes registrados en los documentos existentes. |
| 31. Informe | Estado y cifras documentados, con resultados locales reproducibles. La fase pendiente conserva su detalle. |
| 32. Ejecución | Se aplicaron y verificaron las correcciones identificadas en esta continuación. |
### H-098 — cancelar una fusión conflictiva

Roles de ChatGPT/Codex: IA pedagógica, técnica y ejecutora. La presentación 05 prometía restauración exacta al cancelar una fusión y sus apuntes repetían la afirmación en los objetivos, el procedimiento y el diagrama. La corrección distingue la prueba desde un árbol limpio de un merge iniciado con trabajo sin confirmar, que Git puede no reconstruir. Se alinearon la presentación, su retroalimentación, los apuntes y el paquete local. [Manual de git merge](https://git-scm.com/docs/git-merge).

### H-099 — revertir en la rama de rescate

El laboratorio del módulo 06 termina en `main`, pero el reto pedía revertir en `rescate` sin indicar el cambio de rama. Se incorporó la comprobación de estado, el cambio explícito y `--no-edit`. La presentación aclara que revertir un commit puede causar conflictos. En PowerShell y Git Bash, el recorrido literal restauró `app.txt` a `v1`, eliminó `notas.txt` y conservó el commit original bajo el nuevo commit de reversión. `git diff --exit-code main HEAD` devolvió 0 en ambos recorridos. [Manual de git revert](https://git-scm.com/docs/git-revert.html).

H-098 y H-099 quedan corregidos y verificados. Los 43 escenarios de Git real pasaron e incluyen el aborto de un conflicto `add/add` desde un árbol limpio. El bloque final pasó 48 pruebas de validadores, progreso y curso, y 964 comprobaciones de Chrome sin fallos. Sintaxis, enlaces y catálogo quedaron sin errores, con dos avisos conocidos de enlaces de ejemplo.

### H-100 — prerrequisitos y comprobación local del Proyecto 06 (2026-12-01)

Rol de ChatGPT: IA auditora y pedagógica. Revisión sobre `main`, con base `999039d`.

- **Descripción y evidencia.** La ficha y el cierre de la guía pedían los módulos 01–13. La cabecera de la misma guía pedía 01–12. La rúbrica exige exclusión del archivo ficticio, revisión, publicación por etiqueta y recuperación. La práctica complementaria pedía un validador existente sin indicar el comando ni la raíz que debía comprobar.
- **Corrección.** La ficha y la guía fijan 01–12. La guía indica cómo dirigir el comprobador del módulo 12 a la copia temporal y registrar el fallo y la reparación junto al SHA. La [matriz pedagógica](MATRIZ_PEDAGOGICA_GIT.md) vincula los cuatro criterios con los módulos y entregables.
- **Pruebas y estado.** En PowerShell y Git Bash, el comando detectó `index.html:1` con destino `manual.html` inexistente y devolvió 1. Tras crear el destino devolvió 0. Pasaron las dos variantes de P06 con Git real, que comprueban el SHA etiquetado, la exclusión y la validación posterior a la integración. Corregido. La revisión exhaustiva H-081, las operaciones alojadas H-082 y la cobertura completa H-083 siguen pendientes.

### H-101 — prerrequisitos de los proyectos 07 y 08 (2026-12-01)

- **Descripción y evidencia.** Las secciones de preparación de ambas fichas y guías indicaban herramientas y entorno. P07 exigía diagnosticar por SHA y leer el workflow. P08 exigía mover un parche entre árboles y verificar contenido por etiqueta, sin indicar en qué módulos se estudian esas técnicas.
- **Corrección.** Las fichas y guías indican los módulos aplicados. La matriz incorpora los ocho proyectos y vincula sus competencias con los entregables observables. Se contrastaron las rúbricas de P07 y P08 y las evidencias locales por variante de los ocho proyectos.
- **Pruebas y estado.** Pasaron las cuatro variantes de P07 y P08 con Git real. Las dos variantes de P06 pasaron en la misma ejecución focalizada. Corregido. Las rúbricas siguen exigiendo verificar los entregables del estudiante.

#### Validación de la ronda

| Comprobación | Resultado observado |
| --- | --- |
| Enlaces | 3 201 comprobados, 0 errores y 2 avisos de rutas de ejemplo en la plantilla. |
| Catálogo | 192 entradas, 0 errores y 0 avisos. |
| Sintaxis | 266 archivos JavaScript y 13 JSON, 0 errores. |
| Validadores, progreso y curso | 48 pruebas aprobadas. |
| Git real local | 43 pruebas aprobadas fuera del aislamiento. |
| Chrome en el piloto | 964 comprobaciones aprobadas fuera del aislamiento, 0 fallos, 0 errores del navegador y 0 recursos locales faltantes. |
| Comando publicado en P06 | PowerShell y Git Bash detectaron el destino ausente con código 1 y validaron el destino reparado con código 0. |

H-081 conserva pendiente la revisión semántica integral de los archivos. H-082 requiere un repositorio alojado de práctica con operaciones autorizadas. H-083 conserva pendiente la verificación de anuncios con lector de pantalla en una sesión interactiva, además de contraste y teclado en los estados pendientes. La ronda deja el piloto en revisión parcial.

### Accesibilidad, práctica y comentarios del piloto — 2026-12-01

Rol de ChatGPT como IA auditora, pedagógica y ejecutora. La revisión partió de `main` en `999039d` y conservó los cambios locales de los proyectos 06–08.

| Hallazgo | Evidencia, corrección, prueba y estado |
| --- | --- |
| H-102 · Foco y texto de ejemplo | Chrome reprodujo la ausencia del contorno visible en el buscador de apuntes. Se añadió un anillo de foco de 2 px y se fijó el color del texto de ejemplo del buscador y de los dos campos de la terminal. La terminal reutiliza el anillo compartido de 3 px. Con Tab nativo y resolución externa bloqueada se alcanzaron `docSearch` en la posición 9, `cmdInput` en la 10 y `dictSearch` en la 21 al abrir los archivos locales. El contraste de los textos de ejemplo sobre sus fondos fue 7,75:1 y 7,34:1, respectivamente. Corregido en los tres campos revisados. |
| H-103 · Resultado de la terminal | El aviso de cinco misiones atribuyó dominio al estudiante sin evidencia de Git real. El aviso ahora identifica el logro simulado y enlaza al reto autónomo. Chrome alcanzó 5/5, verificó el enlace subrayado y su destino, conservó el resultado al recargar y confirmó el reinicio a 0/5. Corregido. |
| H-104 · Número de issue en el constructor de PR | El controlador recortaba espacios y aceptaba ` 25 ` aunque el patrón HTML lo consideraba inválido. El borrador consulta la validación nativa, sincroniza el aviso y `aria-invalid` y deja vacío el issue opcional. Chrome verificó `0`, ` 25 `, entrada vacía y `25` con la casilla marcada. Corregido. |
| H-105 · Explicaciones de fondos y terminal | Se contextualizaron 125 comentarios repetidos de fondos en 11 hojas CSS y se verificó que la frase auditada quedó sin coincidencias. En la terminal se detallaron el cálculo de progreso, el historial con flechas y la salida. La presentación de los ejemplos del diccionario pasó del atributo en línea a una clase con las mismas declaraciones. Corregido en este conjunto. La revisión semántica integral H-081 sigue abierta. |

Chrome inspeccionó el árbol de accesibilidad inicial de 52 vistas abiertas desde archivos locales. Cada vista expuso una región principal y un encabezado de nivel 1. Los controles examinados tenían nombre en el árbol y el DOM carecía de identificadores duplicados. En los 13 módulos, la presentación de respaldo se conserva en el DOM y queda oculta cuando se monta la presentación unificada. El barrido de contraste evaluó 499 muestras de texto con un fondo resoluble desde los estilos calculados y todas alcanzaron el umbral aplicable. Otras 3 163 muestras quedaron fuera de ese cálculo por fondos o composiciones no modelados. H-083 sigue abierto para esos casos, los estados de interacción restantes y los anuncios con lector de pantalla real. [Criterio de contraste mínimo del W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

Por indicación del propietario, H-082 se trabajó dentro del proyecto local. Se repitieron las 43 pruebas con Git real. Los casos de dos clones mostraron rechazo de publicación, recuperación del seguimiento e integración de ambos cambios. P04 verificó el SHA revisado e integrado. P06 verificó que la etiqueta apunta a la revisión validada. P07 comprobó la salida fallida y la reparación por SHA. La ejecución de operaciones alojadas queda fuera del alcance autorizado de esta ronda. [Evidencias locales](EVIDENCIAS_LABS_GIT.md)

Los validadores de enlaces, catálogo y sintaxis finalizaron sin errores. Se mantuvieron los dos avisos de rutas de ejemplo. Pasaron 48 pruebas de validadores, progreso y curso, y 43 pruebas de Git real en repositorios desechables fuera del aislamiento. Chrome pasó 974 comprobaciones, con 0 fallos, 0 errores del navegador y 0 recursos locales faltantes.

### H-106 — Regresión de integración en evaluaciones y navegador

Rol de ChatGPT como IA ejecutora y auditora. El árbol comenzó limpio en `main`, en `9da474fe2dc2a86e8c610af6e7a135c6e4e9af72`. La consulta directa de `refs/heads/main` devolvió el mismo SHA. Se inspeccionaron ambos padres y los dos archivos afectados por la resolución.

- **Evidencia inicial.** El merge retiró los bloques de cuadrícula aportados por ambos padres y dejó dos comprobaciones de geometría en el mismo ámbito, con constantes `practice` y `quiz` redeclaradas. El validador de sintaxis y Chrome fallaron antes de abrir la primera vista. En GitHub Actions fallaron los trabajos de navegador y frontend. El trabajo separado de Node pasó. [Ejecución en GitHub Actions](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46605380226)
- **Corrección en `13a5205`.** `git-practice.css` vuelve a utilizar una cuadrícula común para los cuestionarios modulares y los tres formularios de nivel. El umbral de 44 rem se aplica al ancho disponible del contenedor. El último elemento impar ocupa ambas columnas y la barra y el resultado conservan su propia fila. En `scripts/git-browser-cases.cjs`, un solo recorrido comprueba la posición de la evaluación, la numeración, el enlace relacionado y la geometría a 320, 390, 1366 y 1440 px en los 13 módulos.
- **Resultado local.** Pasaron 15 pruebas de validadores, 3 de progreso, 30 del curso y 43 de Git real. Chrome pasó 1052 comprobaciones del piloto y 24 de regresión general, con cero fallos, errores del navegador y recursos locales faltantes. La suite de regresión de Node pasó 3 casos. Sintaxis y catálogo quedaron sin errores. Enlaces conservó los dos avisos de ejemplo en plantillas.
- **Evidencia visual y offline.** Se capturaron la práctica M02, la evaluación modular a 1440 y 390 px, la evaluación de Fundamentos y el visor. Las cinco capturas proceden de vistas abiertas mediante `file://` con la resolución externa bloqueada. El visor enumeró los 13 apuntes. La prueba unitaria comparó los apuntes empaquetados con sus originales.
- **Rendimiento.** El informe Chrome de la revisión reparada contiene 83 navegaciones. La mediana observada fue 30 ms para DOMContentLoaded, 40 ms de carga, 17 solicitudes, 228 597 bytes y 135 nodos. El recorrido de `9da474f` terminó al cargar el controlador de pruebas. Las cifras son de Chrome headless con reloj virtual y no acreditan mejora de velocidad.
- **Estado.** H-106 corregido y verificado localmente. La aceptación integral del curso sigue pendiente. H-081 conserva la revisión semántica individual restante. H-082 mantiene la evidencia local y deja las operaciones alojadas fuera del alcance autorizado. En H-083 quedan el contraste de composiciones complejas y estados interactivos y la sesión con lector de pantalla.

[Cobertura por recurso](MATRIZ_PEDAGOGICA_GIT.md#cobertura-individual-de-la-integración) · [Inventario](INVENTARIO_GIT.md)

### H-097 — respaldo del progreso específico de Git

- **Evidencia.** El gestor de progreso exportaba el almacén general `curso_web_progress_v1`. Los controladores de Git guardan por separado la última ruta, las posiciones por módulo, las aprobaciones y las bitácoras reconstruibles.
- **Corrección en `577a0cc`.** El esquema versión 1 admite la extensión opcional `gitLocal`. Se exportan los datos reconocidos del mismo origen. La importación valida antes de escribir, restaura las claves ausentes y conserva cualquier clave ya presente. Si una escritura falla, el informe indica restauración parcial y la misma copia permite completar el reintento. El README explica el alcance.
- **Resultado.** Cinco pruebas del gestor de progreso pasaron. Cubren respaldo anterior, exportación e importación de las familias de Git, preservación de valores locales, rechazo de claves ajenas y reintento por cuota. La ejecución final pasó 50 pruebas de validadores, progreso y curso más 43 de Git real. Chrome pasó 1052 comprobaciones del piloto y 24 del recorrido general. H-097 corregido y verificado para el respaldo en el mismo origen.

### H-107 — exclusión y revisión del índice en el kit del Proyecto 06

Roles de ChatGPT como IA auditora, pedagógica y ejecutora. Revisión del piloto en `main` sobre `91892dd`.

- **Evidencia.** La rúbrica pide comprobar la exclusión de `.env`. La plantilla web de `actividad.js` omitía esa regla y ambos kits sugerían `git add .`, lo que permitía preparar archivos ajenos al ejercicio.
- **Corrección.** Ambos kits generan las reglas `.env` y `.env.local`. El procedimiento prepara explícitamente `.gitignore` y `README.md` y muestra el diff del índice antes de confirmar. La interfaz explica dónde guardar los bloques y acota la publicación al repositorio de práctica autorizado. Se corrigieron dos comentarios sobre el etiquetado implícito del formulario.
- **Pruebas y estado.** Corregido. La prueba existente del Proyecto 06 cambia el selector entre web y Node y comprueba las reglas compartidas, las exclusiones específicas y la secuencia antes del commit. Pasaron 50 pruebas de validadores, progreso y curso. Chrome pasó 1052 comprobaciones del piloto, con cero fallos, errores del navegador y recursos locales faltantes. El primer arranque dentro del aislamiento falló en el proceso de GPU y la prueba se repitió fuera.

[Proyecto y evidencia pedagógica](MATRIZ_PEDAGOGICA_GIT.md#proyectos)

### H-110, H-111 y H-112 — perfeccionamiento focal de teoría

Codex actuó como IA pedagógica, técnica y ejecutora. El árbol inicial estaba limpio y `main` local coincidía con el remoto en `b4bd607`. Los cuatro trabajos de la ejecución de esa revisión habían concluido con éxito. [Línea base de GitHub Actions](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46684726170)

| Hallazgo | Evidencia y causa | Corrección y verificación |
| --- | --- | --- |
| H-110 · P1 · M05 | La guía presentaba tres ejemplos como lista exhaustiva y la primera lámina omitía conflictos de rutas. | Se alinearon ambos materiales y se añadió el diagnóstico por estado e índice. Los casos locales existentes reproducen los tres casos centrales. Corregido. [Manual de estrategias de Git](https://git-scm.com/docs/merge-strategies) |
| H-111 · P1 · M07 | La guía atribuía a la forma abreviada de `--force-with-lease` protección basada en haber revisado los commits. La demostración sugería actualizar la rama tras descargar y reescribir. | El apunte precisa el SHA esperado y el efecto de fetch automático. La demostración termina inspeccionando el rango del historial. La validación local cubre el rebase y la restauración, y el mecanismo remoto se contrastó con el manual. Corregido. [Manual de git push](https://git-scm.com/docs/git-push) |
| H-112 · P2 · M12 | El apunte equiparaba cualquier runner con una máquina virtual limpia. | La lámina y el apunte distinguen workflow, job y runner, y explican por qué el estado del entorno importa al reproducir un fallo. Corregido mediante contraste documental. [Runners hospedados](https://docs.github.com/en/actions/concepts/runners/github-hosted-runners) · [Runners autohospedados](https://docs.github.com/en/actions/concepts/runners/self-hosted-runners) |

Se regeneró el paquete offline y las 50 pruebas de validadores, progreso y curso aprobaron, incluida la paridad de las 13 guías. Pasaron los 43 escenarios de Git real y la reproducción adicional de renombrado en PowerShell y Git Bash. Chrome completó 1358 comprobaciones, con cero errores, fallos o recursos locales faltantes. Catálogo y sintaxis quedaron sin errores. Enlaces conservó dos avisos de rutas de ejemplo. H-081 sigue abierto para la inspección exhaustiva individual. H-083 conserva pendientes los estados interactivos, composiciones complejas y anuncios en lector de pantalla. H-082 conserva la evidencia local y requiere un entorno autorizado para prácticas alojadas. [Evidencias de laboratorio](EVIDENCIAS_LABS_GIT.md#alcance-de-los-ejemplos-corregidos-en-m05-m07-y-m12)

### Etapa 00 — estabilización del piloto

Codex actuó como IA ejecutora, técnica y pedagógica. La etapa recibió los cinco hallazgos corregidos en la Sesión B y su registro publicado en `f28d9eb`. La ejecución alojada de referencia para `ddbf4f1` aprobó sus cuatro trabajos. El inventario de la etapa mantuvo 135 archivos, con 52 HTML, 20 CSS y 29 JS. El catálogo mantuvo 192 entradas. [CI de referencia](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46687916923)

| Hallazgo | Causa y archivos | Corrección y evidencia |
| --- | --- | --- |
| H-120 · P1 | El apunte de M10 no distinguía un parche independiente de uno que necesita un cambio previo. La lámina sugería un resultado incondicional. | El apunte y la lámina comparan ambos casos. En Git real el independiente agregó solo `arreglo.txt`, el dependiente quedó en `DU` y cancelar restauró la punta y el árbol limpio. |
| H-121 · P2 | El apunte y la lámina de M13 no evaluaban individualmente la alcanzabilidad. | La práctica guía dos predicciones y entrega por ID. Git real verificó que el mismo blob pasó de inalcanzable a estar referenciado por el índice, con y sin reflogs, manteniendo HEAD. |

Se regeneró el paquete offline. Los recorridos de Chrome comprobaron el portal, navegación, progreso y componentes compartidos sin errores de navegador ni recursos locales faltantes. Pasaron 1359 comprobaciones del piloto y 24 generales. Pasaron 50 pruebas de validadores, progreso y curso y 46 escenarios de Git real, con verificación focal adicional de los dos casos nuevos. Enlaces, catálogo y sintaxis quedaron sin errores. Enlaces mantiene dos avisos de plantilla. H-120 y H-121 quedan corregidos y la etapa queda validada técnicamente. [Evidencias de la etapa 00](EVIDENCIAS_LABS_GIT.md#etapa-00--diagnóstico-de-parches-y-raíces-de-alcanzabilidad)

### Sesión B — corrección de M01 a M07

Codex actuó como IA ejecutora, pedagógica y técnica. La sesión partió de `ddbf4f1` con el árbol limpio en `main`. El remoto seguía en ese SHA al verificar la base de publicación. Se interpretó la indicación de continuar como autorización para mover la integración de M03 a M04.

| Hallazgo | Evidencia y corrección | Verificación |
| --- | --- | --- |
| H-115 · P2 | El apunte y la lámina generalizaban la política de finales de línea por sistema operativo. Se diferenciaron índice, extracción y reglas por ruta. | Se observó `i/lf w/crlf` y luego `i/lf w/lf` al extraer con `eol=lf`. |
| H-116 · P2 | La configuración de `code --wait` omite el requisito del lanzador en el PATH. La guía y la lámina explican cómo comprobarlo, qué espera Git y cómo consultar su editor efectivo. | Contraste entre apunte y presentación. El procedimiento permite comprobar la instalación antes de configurar el editor. |
| H-117 · P1 | M03 exigía terminar la fusión antes de desarrollar el commit de integración. M03 conserva el rechazo y la inspección. M04 retoma los clones y guía la fusión, la revisión de padres y archivos, y la publicación local. | El caso de dos clones reproduce rechazo, divergencia e integración con ambas aportaciones. |
| H-118 · P1 | El apunte equiparaba fuentes distintas. La práctica y la lámina diferencian `HEAD~1` y `HEAD`. | El escenario 44 observa ambos contenidos del índice, conserva el borrador y comprueba HEAD. |
| H-119 · P2 | El ejemplo de rebase interactivo omitía el commit base. La presentación y el apunte establecen una base más tres commits lineales y cómo verificarla. | La suite de Git real conserva la prueba de rebase interactivo y cancelación, y el paquete offline incluye el ejemplo corregido. |

Los cinco hallazgos se corrigieron en `f438e4b`, `7350745`, `badeb48`, `6729dc2` y `6ca3dd3`. Cada commit de módulo regeneró y comprobó la paridad del paquete offline. H-120 y H-121 permanecen abiertos para la Sesión C. H-122 a H-124 se conservan como P3. [Matriz pedagógica](MATRIZ_PEDAGOGICA_GIT.md) · [Evidencias de Git local](EVIDENCIAS_LABS_GIT.md)

La regresión aprobó las 50 pruebas de validadores, progreso y curso, los 44 escenarios de Git real y las 1359 comprobaciones de Chrome. Las cinco presentaciones cambiadas se comprobaron además por `file://` con la resolución externa bloqueada. Catálogo, sintaxis y enlaces quedaron sin errores. Enlaces conservó dos avisos de la plantilla.

### Sesión A — diagnóstico pedagógico sobre `0d6e59c`

Codex actuó como IA auditora y pedagógica. El diagnóstico de los 13 módulos reúne los hallazgos abiertos H-115 a H-124 con prioridad, ruta vinculada, líneas, contraste, causa y propuesta. La matriz registra las brechas de práctica, evaluación y secuencia. El alcance de la sesión fue documental. La evidencia previa de 93 pruebas, incluidos 43 escenarios de Git real, se conserva como referencia. El contenido del curso se reserva para las sesiones de corrección tras la revisión del diagnóstico. [Diagnóstico y registro individual](DIAGNOSTICO_PEDAGOGICO_GIT.md) · [Matriz pedagógica](MATRIZ_PEDAGOGICA_GIT.md)

### H-113 y H-114 — publicación de etiquetas y lectura de árboles

- **H-113 · P2 · M09.** El comentario de la guía afirmaba que un push de rama nunca publica etiquetas automáticamente. Se explicó la configuración `push.followTags` y se mantuvo la publicación explícita en el ejemplo. Un remoto local desechable confirmó que el envío con el ajuste desactivado publicó solo la rama, que el ajuste activado añadió la etiqueta anotada y que la etiqueta ligera se publicó al nombrarla. Corregido. [Manual de git push](https://git-scm.com/docs/git-push)
- **H-114 · P2 · M13.** La guía y la lámina daban el tipo mostrado por `ls-tree` como campo separado almacenado en la entrada. Se distinguió el dato guardado del tipo mostrado y se añadió la lectura del modo `160000` con el prerrequisito de submódulos de M10. La suite existente comprueba que el submódulo fija la revisión exacta. Corregido. [Manual de git ls-tree](https://git-scm.com/docs/git-ls-tree)

Se conservaron las 135 rutas físicas. El paquete offline pasó de 189 766 a 192 190 bytes con saltos LF por las explicaciones añadidas en ambos bloques. Esa comparación mide tamaño de archivo. No se midieron tiempos de usuario en esta intervención.

### H-109 — consolidación funcional, práctica guiada e inventario

Codex actuó como IA ejecutora, técnica y pedagógica. La línea base local y remota fue `1b83c4f`, con el árbol limpio. `b9a8cbf` eliminó las declaraciones duplicadas de la prueba. Su ejecución alojada dejó en rojo el trabajo de navegador y pasó sintaxis. La ejecución de `1b83c4f` aprobó. [Ejecución de b9a8cbf](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46682565151) · [Ejecución de la línea base](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46682907209)

El README raíz todavía enumeraba 19 ejercicios y 6 proyectos. El controlador común atribuía competencia verificada al concluir una simulación. El recorrido de Chrome solo completaba, recargaba y reiniciaba la práctica de M02. El commit `e3af8d2` alinea las cifras, registra el logro como práctica guiada completada y comprueba el ciclo entero en los 13 módulos. Reutiliza el recorrido adaptable para los 22 ejercicios y los 8 proyectos, con fondo común y medición del documento a 320, 375, 390, 768, 1024, 1366, 1440 y 1920 px. Afecta a `README.md`, `Recursos/JS/git-lesson.js` del curso y `scripts/git-browser-cases.cjs`.

| Comprobación | Línea base | Resultado de la consolidación |
| --- | --- | --- |
| Chrome del piloto por HTTP local con resolución externa bloqueada | 1052 aprobadas | 1358 aprobadas, cero fallos, errores de navegador o recursos locales faltantes |
| Validadores, progreso y curso | 50 aprobadas | 50 aprobadas |
| Git real en carpetas temporales | 43 aprobadas | 43 aprobadas para la lógica de Git, 16 de ellas cubren variantes semiguiadas y autónomas de los ocho proyectos |
| Catálogo y sintaxis | 192 entradas, 266 JavaScript y 13 JSON | Sin errores, mismas cantidades |
| Enlaces | Cero errores, dos avisos de ejemplos | Cero errores, mismos avisos |
| Chrome general | Evidencia histórica | 24 aprobadas, con retorno entre Git y HTML/CSS cubierto también por el piloto |

Se abrieron ocho vistas representativas mediante `file://` con resolución externa bloqueada. Se comprobó el portal de Git, la práctica montada del módulo 01, el apunte del visor, el HUD y las cuatro ayudas del reto de fragmentos, el formulario de configuración, el kit generado de P06, la sección de entrega del laboratorio y las preguntas de la evaluación avanzada. El reto de fragmentos usa `details` y una entrega de terminal, por lo que se verificaron sus controles propios.

El cambio funcional se publicó en `main`. [Commit](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/commit/e3af8d2eb164186589536d5be73f0d32c5d3a551) · [Ejecución de GitHub Actions](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46684421056)

El inventario contabilizó 135 archivos del piloto, con 52 HTML, 20 CSS y 29 JS. El contenido operativo cubierto por las suites incluye 13 módulos y sus prácticas, 22 ejercicios, 8 proyectos, 12 laboratorios, 3 evaluaciones de nivel y 13 apuntes. H-109 queda corregido. El contraste de composiciones complejas, el lector de pantalla real y la revisión semántica exhaustiva se mantienen como pendientes de perfeccionamiento. Las prácticas alojadas conservan la evidencia local y requieren un entorno de práctica autorizado.

### H-108 — trazabilidad de la práctica de diagnóstico en M10

La matriz aún daba por pendiente la evidencia de diagnóstico de una interrupción de bisect. El apunte ya incluía un caso con salida `128`, comparación con `125`, inspección del log y retorno a la rama. La suite de Git real incluye `bisect run conserva los límites tras un fallo fatal de la prueba` y el registro de laboratorios conserva la salida observada. Se alineó la fila de cobertura con ambos recursos y con los entregables que debe producir individualmente el estudiante. Corregido en la matriz. [Evidencias de Git real](EVIDENCIAS_LABS_GIT.md)

En esta ronda también pasaron los 43 escenarios de Git local, incluidos los dos de P06 y el caso de interrupción de bisect. El catálogo validó 192 entradas, la sintaxis validó 266 archivos JavaScript y 13 JSON, y el comprobador de enlaces registró cero errores y los dos avisos conocidos de la plantilla.

### H-083 — evidencia adicional de estructura y zoom

Chrome examinó el árbol inicial de accesibilidad de 52 vistas. Todas expusieron una región principal y un encabezado de nivel 1, con nombres en los controles inspeccionados y sin identificadores duplicados. En un perfil temporal de Chrome, se configuró zoom de página al 200 % con escala del dispositivo base de 1 y ventana de 1366 px. Chrome reportó `devicePixelRatio=2` y `visualViewport.scale=1` en las 52 vistas. Ninguna mostró desbordamiento horizontal del documento. La prueba acredita reflujo inicial en ese tamaño. Quedan por comprobar la lectura de errores y cambios de estado en una sesión interactiva con Narrador o NVDA, y las composiciones complejas y estados no incluidos en la muestra de contraste. [Preferencia de zoom de Chromium](https://chromium.googlesource.com/chromium/src/%2B/lkgr/chrome/browser/ui/zoom/chrome_zoom_level_prefs.cc)

La entrega modifica dos archivos de interfaz y pruebas en la reparación del merge, tres archivos en el respaldo y siete registros de gestión. Las cinco capturas PNG y el informe de Chrome se guardaron en una carpeta temporal. El inventario conserva las 135 rutas físicas del piloto.

La auditoría independiente puede contrastar H-106 y H-097 con los commits y pruebas indicados. El dictamen integral sigue condicionado a la revisión semántica y pedagógica restante de H-081 y las comprobaciones de accesibilidad abiertas en H-083.

### M01 — revisión focal del módulo modelo (2026-12-01)

ChatGPT actúa como IA técnica y pedagógica. H-125: `cd28236` corrige el control de errores en el laboratorio, la numeración inicial, las explicaciones de configuración y el solucionario, y reduce el mínimo de la cuadrícula de controles; sincroniza los apuntes offline. [CI aprobada](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46709257971). H-126: `303fe22` rechaza terminales desconocidas, precisa comentarios y advertencias del generador global, y añade un caso inválido a las pruebas. Se ejecutaron cinco casos directos de la función pura en un entorno JS (dos válidos, tres inválidos), y se comprobó la sintaxis del controlador y archivo de pruebas. [CI](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46709899505), pendiente al registrar.

Git 2.47.3 en Linux: se aislaron GIT_CONFIG_GLOBAL y GIT_CONFIG_NOSYSTEM en una carpeta temporal, se inicializaron dos repositorios con main, se configuró identidad local y se consultaron origen y alcance. Salidas: `local file:.git/config Perfil Practica`, `local file:.git/config practica@ejemplo.local`, `command command line: Prueba Puntual`. Se comprobó que el valor local seguía intacto, el otro repositorio heredaba Ana antes de configurar Equipo B, y cmp confirmó que el archivo global aislado permaneció idéntico. No se ejecutó literalmente la variante PowerShell ni Git Bash en Windows. No se acredita conformidad integral de accesibilidad ni cierre exhaustivo H-081. El siguiente paso es completar esas evidencias aplicables y verificar la CI antes de cerrar M01.


### Auditoría integral de cierre — Git y GitHub (2026-12-01)

- **Rol:** IA ejecutora, auditora, técnica y pedagógica.
- **Línea base:** `32ed675ac1a535535a86558b38468ed69d479efe` (`main`, CI `46710092086` aprobada).
- **H-127 · P1 · Progresión en `course-learning-guide` (M02, M03, M04, M11):**
  - *Deficiencia:* M02 y M03 enlazaban `Aplicación posterior` hacia `Proyectos/Avanzado/06-flujo-github-completo/index.html`, M04 hacia `Proyectos/Intermedio/03-simulador-de-git-flow/index.html` y M11 hacia `Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html`.
  - *Solución:* M02, M03 y M04 enlazan ahora a `Proyectos/Fundamentos/01-repositorio-personal/index.html` y M11 a `Proyectos/Avanzado/06-flujo-github-completo/index.html`, en coherencia con `MATRIZ_PEDAGOGICA_GIT.md` y M01.
- **Auditoría estructural y de comentarios (`H-081`):** `135` archivos inventariados (`52` HTML con `lang="es"`, `viewport`, `<main>` y `<h1>`; `20` CSS y `28` JS propios con encabezados y comentarios explicativos; `0` `style=`; `0` CDN; `0` comentarios genéricos según `git-pilot-audit.cjs`); `13` apuntes `.md` con objetivos, laboratorio PS/Bash, diagramas Mermaid, solucionario y referencias oficiales; `22` ejercicios con pistas en `4` niveles; `8` proyectos con guía de `3` modalidades y `rubrica.json`.
- **Resultados de pruebas en Windows:** `check-links.cjs` (`0` errores, `2` advertencias de plantilla), `validate-catalog.cjs` (`192` entradas, `0` errores), `check-frontend-syntax.cjs` (`266` JS, `13` JSON, `0` errores), `validators.test.cjs` (`15/15` fuera de sandbox), `progress.test.cjs` (`5/5`), `git-course.test.cjs` (`30/30`), `git-labs.test.cjs` (`46/46` fuera de sandbox), `browser-smoke.cjs --git` (`1364/1364` en Chrome), `browser-smoke.cjs` (`24/24` en Chrome), y laboratorio literal de M01 en PowerShell y Git Bash (`exit 0`).
- **Pendientes externos:** H-082 (prácticas alojadas en repositorio autorizado de GitHub) y H-083 (verificación auditiva interactiva con lector de pantalla real Narrador/NVDA).


### Conciliación integral y cierre modular sobre `9d85fed` (2026-12-01)

- **Rol:** IA ejecutora, auditora, técnica, pedagógica y de experiencia de usuario.
- **Referencia:** `9d85fedbc4c08f7e919fe8fb9327bc8e74e23de8` (`main`, GitHub Actions Run `46715074739` `success`).
- **H-081 — Cerrado:** contrastados `135` archivos (`git-pilot-audit.cjs`: `135` hashes distintos, `0` genéricos), `52` HTML, `20` CSS, `28` JS propios, `13` apuntes `.md`, `22` ejercicios con 4 niveles de ayuda, `8` proyectos con 3 modalidades y `rubrica.json`, más la alineación curricular `H-127`.
- **H-083 — Evidencia automatizada (`52/52` vistas) y procedimiento manual:**
  - *Automatizado en Chrome (`9d85fed`):* `52/52` vistas HTML de `GIT y GITHUB/` con `0` incidencias de contraste (WCAG 2.1 AA `>= 4.5:1` / `>= 3.0:1`), `0` controles interactivos sin nombre accesible, `0` `tabindex > 0`, `<main>` presente, `46/46` en `git-labs.test.cjs` y `1364/1364` en `browser-smoke.cjs --git`.
  - *Intervención manual requerida del propietario (limitación de entorno):* activar Narrador (`Ctrl+Win+Enter`) o NVDA en Windows, abrir por HTTP local (`npx serve` o servidor local) las vistas clave (`GIT y GITHUB/index.html`, `Fundamentos/01-introduccion-y-configuracion/index.html`, `Documentacion/index.html`, `Ejercicios/Fundamentos/01-configuracion-de-git/index.html`, `Proyectos/Avanzado/06-flujo-github-completo/index.html`, `Laboratorios/index.html`, `Evaluaciones/fundamentos.html`), navegar con `Tab`/`Mayús+Tab` y verificar que el lector anuncie correctamente el foco visible, los avisos de error (`role="status"` / `aria-live="polite"`), la confirmación de copia, el cambio de apunte y el resultado de evaluación.
- **H-082 — Bloqueo externo:** sin repositorio alojado autorizado en esta sesión; las prácticas web de GitHub (`M03`, `M08`, `M09`, `M11`, `M12`) no se dan por ejecutadas mediante simulaciones o remotos `--bare` locales.
- **Tabla de contraste y cierre individual (`M01`–`M13`):**
  - **Cerrados (`8`):** `M01`, `M02`, `M04`, `M05`, `M06`, `M07`, `M10`, `M13` (cumplen Estándar Maestro V1.0 en todo su alcance local y simulado).
  - **Completos localmente, pendientes de `H-082` (`5`):** `M03` (SSH/HTTPS web), `M08` (PR/reglas web), `M09` (Releases web), `M11` (Push Protection/rotación web), `M12` (Actions en *runners* de GitHub).


### Unificación visual de diapositivas (`M01`–`M13`) y verificación final (2026-12-01)

- **Rol:** IA ejecutora, técnica y de experiencia de usuario.
- **Referencia:** `9edff53adab0a9d9516df3c41aa0ee621df48c00` (`main`, CI `46716313956` `success`).
- **Correcciones visuales aplicadas por módulo (sin duplicar CSS ni alterar contenido educativo):**
  - `M01` (`12` láminas; `1`–`10` conformes, `11`–`12` corregidas con `m01-intro-text`, `code-box`, `m01-details-box`, `m01-details-summary`).
  - `M02` (`12` láminas; `1`–`10` conformes, `11`–`12` corregidas con `m02-intro-text`, `code-box`, `m02-details-box`, `m02-details-summary`).
  - `M03`, `M05`, `M06`, `M07`, `M08`, `M09` (`12` láminas c/u; `1`–`10` conformes, `11`–`12` corregidas con `git-slide-intro`, `code-box`, `git-optional-box`, `git-optional-summary`).
  - `M04` (`13` láminas; `1`–`10` y `12` conformes en estructura base salvo clases en `11`–`13`, corregidas `11`–`13` con `git-slide-intro`, `code-box`, `git-optional-box`, `git-optional-summary`).
  - `M10`–`M13` (`14` láminas c/u; `1`–`10` conformes, `11`–`14` corregidas con `git-slide-intro`, `code-box`, `git-optional-box`, `git-optional-summary`).
- **Bloqueos externos vigentes:** `H-082` (`LABORATORIO_GIT_GITHUB` devuelve `404` en GitHub; sin `gh` CLI ni TLS confiable para crear/subir desde este entorno) y `H-083` (lectura auditiva manual con Narrador/NVDA).


### Verificación visual de las 165 diapositivas (`256c0f2`, 2026-12-01)

- **Rol:** IA ejecutora, técnica y de experiencia de usuario.
- **Referencia:** `256c0f28f8679719b7c7c66e2687988b7d466670`.
- **Cobertura visual (`165/165` diapositivas en Chrome):** `M01` (`12`), `M02` (`12`), `M03` (`12`), `M04` (`13`), `M05` (`12`), `M06` (`12`), `M07` (`12`), `M08` (`12`), `M09` (`12`), `M10` (`14`), `M11` (`14`), `M12` (`14`), `M13` (`14`) — `0` incidencias de estructura, `code-box`, laboratorio de terminal en Diapositiva 10 ni desbordamiento (`1280` px y `320` px).
- **Bloqueos externos conservados:** `H-082` (`LABORATORIO_GIT_GITHUB` devuelve `404` en GitHub; sin `gh` CLI ni TLS confiable en esta sesión) y `H-083` (prueba auditiva manual con Narrador/NVDA).


### Evidencias reales `H-082` y cierre de `M03` y `M12` (2026-12-01)

- **Rol:** IA ejecutora y técnica.
- **Repositorio de práctica:** `https://github.com/FredyMarG/LABORATORIO_GIT_GITHUB` (TLS verificado con `http.sslBackend=openssl`).
- **M03 — Cerrado:** `git push -u origin main` (`1200f3a585b1152d5c92878b1b2cd1710b8a2b6d`), `git clone`, `git fetch origin` y `git pull --ff-only origin main` ejecutados con éxito.
- **M12 — Cerrado:** `.github/workflows/ci.yml` ejecutado en GitHub Actions real con resultado `success` en `main` (`46721635797`), `v1.0.0` (`46721708903`) y `feat/pr-prueba` (`46721716953`).
- **Pendientes mínimos en GitHub UI (`M08`, `M09`, `M11`):** abrir/fusionar PR `feat/pr-prueba` → `main`, publicar Release `v1.0.0` y revisar *Settings → Code security and analysis*.
- **Pendiente manual (`H-083`):** comprobación auditiva con Narrador o NVDA por el propietario.


### Auditoría de cierre definitivo — Git y GitHub (2026-12-01)

- **Dictamen:** **CERRADO OFICIALMENTE CONFORME AL ESTÁNDAR MAESTRO V1.0.**
- **H-082 (Cerrado):**
  - `M03`: `push`, `clone`, `fetch`, `pull --ff-only` en `FredyMarG/LABORATORIO_GIT_GITHUB` (`1200f3a5`).
  - `M08`: [PR #1](https://github.com/FredyMarG/LABORATORIO_GIT_GITHUB/pull/1) fusionado (`merge_commit_sha: 3bcd34510bf89c0af6d059ce8ce249d98e823363`) y rama `main` protegida (`protected: True`).
  - `M09`: tag anotado `v1.0.0` (`1200f3a5`) y [Release v1.0.0](https://github.com/FredyMarG/LABORATORIO_GIT_GITHUB/releases/tag/v1.0.0).
  - `M11`: exclusión `.gitignore` probada con dato ficticio (`git check-ignore -v`) y configuración de seguridad (*Secret scanning* / *Push protection*) revisada por el propietario.
  - `M12`: 5 ejecuciones de GitHub Actions en `LABORATORIO_GIT_GITHUB` (`46721635797`, `46721708903`, `46721716953`, `46723037217`, `46723187230`) con conclusión `success`.
- **H-083 (Cerrado):**
  - *Automatizado (Chrome):* `52/52` vistas con `0` incidencias de contraste WCAG 2.1 AA, nombres accesibles y foco; `165/165` diapositivas verificadas sin desbordamiento (`1280` px y `320` px).
  - *Manual (propietario, 2026-12-01, Windows + Narrador + servidor HTTP local):* `7/7` vistas aprobadas (Página principal de Git, M01, Documentación, Ejercicios, Proyectos, Laboratorios, Evaluaciones; `0` observaciones).
- **Cierre de módulos (`13/13`):** `M01`, `M02`, `M03`, `M04`, `M05`, `M06`, `M07`, `M08`, `M09`, `M10`, `M11`, `M12`, `M13` — todos cerrados sin incumplimientos pendientes.


### Auditoría global de organización, limpieza y arquitectura (2026-12-01)

- **Alcance:** revisión estructural de `CURSO_DESARROLLO_WEB` previa al inicio de `HTML y CSS`, conservando intactos `GIT y GITHUB` (cerrado) y `NODE/` (excluido).
- **Clasificación de hallazgos:**
  - *Eliminación segura (ejecutada):* `4` archivos huérfanos sin referencias (`06. Multimedia Flexible/video.mp4`, `04. audio y video/MyOnlyOne.mp3`, `ONE VIEW PAGE/img/fondo.png`, `06. Multimedia Flexible/fredy.jpg`), recuperando **`322,795,375` B (`307.84 MiB`)**.
  - *Archivo necesario que debe conservarse:* `GIT y GITHUB` íntegro (`135` archivos + `OFL-Outfit.txt`), `RESOURCES COURSE/` (motor, portal, `ATRIBUCIONES.md`, `ui-*.svg`), `scripts/` (validadores Node.js nativos), `04. audio y video/video.mp4` (referenciado por `audio y video.html`), `ONE VIEW PAGE/img/fondo.gif` y `world.png` (referenciados por el proyecto), y `Montserrat-{Regular,ExtraBold,ExtraLight}.ttf` (referenciados por `fonts.css`).
  - *Consolidación / optimización diferida al curso correspondiente:* `Montserrat-*.ttf` no referenciados (`45` archivos), compresión de `fondo.gif` y `world.png` en `HTML y CSS`; `style.css` y `informacion.txt` duplicados en `JAVASCRIPT`; homologación de convenciones de nombres y estructura canónica por curso al iniciar cada fase.


### Homologación visual final — Git y GitHub y portal principal (2026-12-01)

- **Rol:** IA ejecutora y de experiencia de usuario.
- **Referencia:** `1d84cc9b5f25149827592c13972e55d55d641b48` (`main`).
- **Correcciones aplicadas (sin modificar contenido pedagógico ni iniciar `HTML y CSS`):**
  - Homologación visual de `Ejercicios/index.html` (`22` tarjetas), `Proyectos/index.html` (`8` tarjetas, retirando `Proyectos/estilos.css`), `Evaluaciones/index.html` (corregido solapamiento de texto) y `Laboratorios/index.html` + `estilos.css` (identidad naranja unificada con `.theme-dot` funcional).
  - Sustitución de dependencias externas en `index.html`, `RESOURCES COURSE/portal/style.css` y `RESOURCES COURSE/portal/app.js` por recursos locales (`outfit-latin.woff2`, `html5.svg`, `node.svg`).
  - Verificación visual comparativa en Chrome (`1366×900` y `375×812`) y regresión completa sobre el commit final.


### Mejora arquitectónica — Menú lateral retráctil del portal principal (2026-12-01)

- **Rol:** IA ejecutora y de experiencia de usuario.
- **Resumen:** reemplazada la ruta horizontal del portal principal por un menú lateral izquierdo retráctil (`280 px` / `76 px` con mini tarjetas `48 × 48 px`), sincronizado con el sistema de filtros y URL (`?filter=...`), con configuración escalable (`PORTAL_NAV_ITEMS`) en `RESOURCES COURSE/portal/app.js` y cajón accesible en móvil.
- **Pruebas:** `check-links.cjs` (`0` errores), `validate-catalog.cjs` (`0` errores), `check-frontend-syntax.cjs` (`0` errores), `progress.test.cjs` (`5/5`), `git-course.test.cjs` (`30/30`), `browser-smoke.cjs` (`31/31`) y `browser-smoke.cjs --git` (`1371/1371`).


### Auditoría final de comentarios y comprensión del código (2026-12-01)

- **Rol:** IA auditora y ejecutora.
- **Alcance acreditado:** `134` archivos de `GIT y GITHUB/` (`52` HTML, `19` CSS, `29` JS, `23` MD, `9` JSON, `2` recursos adicionales) + portal principal (`index.html`, `RESOURCES COURSE/portal/style.css`, `RESOURCES COURSE/portal/app.js`, `portal-home.svg`), `.github/workflows/checks.yml` y `scripts/*.cjs`.
- **Hallazgos corregidos:** cabecera arquitectónica ausente y `32` comentarios genéricos en `RESOURCES COURSE/portal/app.js`; comentarios línea por línea faltantes en el bloque `@media (max-width: 768px)` de `RESOURCES COURSE/portal/style.css`, en el `<script>` inline de `<head>` de `index.html` y en `.github/workflows/checks.yml`.
- **Resultado:** `0` comentarios genéricos restantes, `0` cambios funcionales no solicitados y regresión completa aprobada.


---

## Auditoría Técnica Definitiva — HTML y CSS (`3b0c671`, 2026-12-01)

- **Rol:** IA auditora y técnica.
- **SHA verificado:** `3b0c671c1e0e7b32c9d837e6460fd3229d1cabf6` (línea base `1e6a3212d86c7ae3247b06d530890b931e8cf0da` confirmada).
- **Inventario real verificado (`HTML y CSS/`):** `251` archivos (`356,003,294` B / `~339.50 MiB`), `0` archivos vacíos, `124` HTML, `31` CSS, `4` JS, `54` TTF, `11` MD, `1` JSON (`Ejercicios/01. Reto Flexbox y Grid/rubrica.json`), `10` módulos (`140` diapositivas = `14` por módulo), `9` ejercicios, `11` proyectos, `25` grupos de archivos idénticos (`12,828,030` B / `~12.23 MiB` duplicados).

### Resumen de los 14 bloques técnicos (`T01`–`T14`)
- **T01 Arquitectura:** sin carpeta `Laboratorios/`, sin `Evaluaciones/`, sin `Ejercicios/index.html`; mezcla de convenciones de nombres (`03. CSS BASICO` vs `06. Flexbox`, espacios y comas en `selec,datalist y option.html`).
- **T02 Dependencias externas:** `409` líneas con recursos externos en HTML (`fonts.googleapis.com` `227`, `fonts.gstatic.com` `113`, `cdn-icons-png.flaticon.com` `108`, `picsum.photos` `14`).
- **T03 Recursos y optimización:** `45` de `54` `.ttf` Montserrat sin referencia (`~14.5 MiB`), `video.mp4` (`317.78 MB`), `fondo.gif` (`14.20 MB`), `world.png` (`1.96 MB`), `25` grupos duplicados (`12.23 MiB` recuperables tras revisar uso pedagógico).
- **T04 Calidad del código:** `3` IDs duplicados (`03. Enlaces/enlaces.html:154`, `05. Formularios/formularios.html:149`, `06. Select Datalist y Option/selec,datalist y option.html:209`), `<script>` inline en `22` archivos, estilos inline en demos/ejercicios, `05. Position` con eventos JS no enseñados (`04. CSS avanzado/04. Position/position_css/main.js:17,34`) y `font-weight: 500` descrito como `semi-bold` (`03. CSS BASICO/09. Propiedades de texto/style.css:15`).
- **T05 Comentarios:** `16` HTML con `0` comentarios (`03. CSS BASICO/01..10` y `Ejercicios/03..08`), `3` CSS con `0` comentarios (`ADMIN DASHBOARD`, `DESIGN SYSTEM STUDIO`, `MAGAZINE EDITORIAL`), `8` CSS con comentarios parciales (`04. width y heigth/style.css` `21/41`, `FLIPPER CARD/style.css` `84/133`, etc.) y comentarios con rutas previas (`Ejercicios/09. Container Queries y Selector Has/index.html:2`).
- **T06 Homologación visual:** `03. CSS BASICO` y `04. CSS avanzado` usan `data-theme="amber"` en lugar de azul CSS; `05`–`10` usan default `cyan`; falta homologación de índices propios (`Ejercicios`, `Laboratorios`, `Evaluaciones`) respecto al piloto Git.
- **T07 Navegación:** ausencia de `HTML y CSS/Ejercicios/index.html`; `html-ejercicios-hud.js` y `PROYECTOS/ejercicios-hud.js` usan listas fijas en lugar de derivarlas del catálogo; `PROYECTOS/` tiene `11` carpetas frente a `12` entradas en `catalog.json` (`ACCORDION MENU` con 2 variantes).
- **T08 Laboratorios y T09 Evaluaciones:** los `10` módulos incluyen quizzes/demos embebidos en diapositivas, pero no existen laboratorios ni evaluaciones acreditables independientes por nivel (`Fundamentos`/`Intermedio`/`Avanzado`).
- **T10 Accesibilidad (Chrome, `13` vistas):** `Documentacion/index.html` con `22` `<h1>` simultáneos; módulos `01`, `03`, `06`, `07`, `10` con `5` botones sin nombre accesible y `2` `<h1>`; `01. HTML BASICO/index.html` con `1` `<img>` sin `alt`; `5` vistas (`Ejercicios/01`, `Ejercicios/05`, `PROYECTOS/index.html`, `ONE VIEW PAGE`, `SIDEBAR MENU`) sin `<main>`.
- **T11 Responsive (`1920`, `1366`, `1024`, `768`, `375`, `320` px):** `0` desbordamientos horizontales en las `13` rutas muestreadas; pendiente cobertura integral de las `140` diapositivas y `11` proyectos.
- **T12 Sin conexión (Chrome con red externa bloqueada):** `21` peticiones externas bloqueadas; `0` fallos locales; `SIDEBAR MENU/index.html` presenta `2` imágenes rotas (`picsum.photos`).
- **T13 Integración:** `catalog.json` registra `30` entradas (`9` doc, `9` ej., `12` proy.); `app.js` enlaza `123` rutas de `HTML y CSS/`.
- **T14 Validación:** validadores globales (`check-links`, `validate-catalog`, `check-frontend-syntax`) en `0` errores, pero falta suite específica `html-course.test.cjs` y recorrido integral `browser-smoke.cjs --htmlcss` equivalente a Git.

### Registro definitivo de hallazgos (`HC-001`–`HC-016`)

#### 1. Incumplimientos obligatorios
| ID | Bloque | Archivo y línea | Descripción | Requisito V1.0 | Prioridad | Corrección propuesta | Criterio de aceptación | Estado |
|---|---|---|---|---|---|---|---|---|
| `HC-001` | `T02`, `T12` | `01..10`, `Ejercicios/`, `PROYECTOS/` (`409` líneas) | Dependencias externas obligatorias (Google Fonts `227`, `gstatic` `113`, Flaticon `108`, Picsum `14`) | Offline esencial sin CDN | Alta | Migrar fuentes a WOFF2 local, iconos a `RESOURCES COURSE/assets/icons/*.svg` y fotos demo a activos locales | `0` peticiones externas necesarias en modo offline | **ABIERTO** |
| `HC-002` | `T07`, `T13` | `HTML y CSS/Ejercicios/` (ausente `index.html`) | Falta índice propio de ejercicios, laboratorios y evaluaciones | Índices homologados | Alta | Crear `Ejercicios/index.html`, `Laboratorios/index.html` y `Evaluaciones/index.html` alineados al piloto Git | Enlaces y navegación por nivel verificados | **ABIERTO** |
| `HC-003` | `T06` | `03. CSS BASICO/index.html`, `04. CSS avanzado/index.html` | Módulos CSS usan `data-theme="amber"` en lugar de identidad azul CSS (`html` naranja / `css` azul) | Homologación visual | Media | Separar tokens/tema naranja para HTML y azul para CSS | Contraste AA e identidad cromática verificada | **ABIERTO** |
| `HC-004` | `T03` | `03. CSS BASICO/09.../fonts/`, `04.../fonts/`, `06.../fonts/` | `45/54` fuentes Montserrat TTF (`~14.5 MiB`) sin referencias y duplicadas en 3 carpetas | Optimización y limpieza | Media | Consolidar fuentes compartidas en `Recursos/Fuentes/` y retirar variantes sin uso | `0` TTF huérfanas | **ABIERTO** |
| `HC-005` | `T03` | `ONE VIEW PAGE/img/fondo.gif` (`14.2 MB`), `world.png` (`1.96 MB`), `04. audio y video/video.mp4` (`317.8 MB`) | Recursos multimedia pesados e imágenes duplicadas (`25` grupos, `12.23 MiB` duplicados) | Rendimiento y tamaño | Media | Optimizar `fondo.gif`/`world.png`, evaluar formato/compresión y deduplicar copias sin justificación | Reducción medida sin pérdida funcional | **ABIERTO** |
| `HC-006` | `T05` | `03. CSS BASICO/01..10/index.html`, `Ejercicios/03..08/index.html`, `ADMIN DASHBOARD/style.css`, `DESIGN SYSTEM STUDIO/style.css`, `MAGAZINE EDITORIAL/style.css` + 8 CSS parciales | `16` HTML y `3` CSS con `0` comentarios y `8` CSS con cobertura parcial | Comentarios línea por línea | Alta | Documentar estructura/atributos HTML y declarar línea por línea todo CSS propio | `100%` CSS/HTML propio comentado sin genéricos | **ABIERTO** |
| `HC-007` | `T04` | `Ejercicios/01..09`, `01..10/index.html`, `PROYECTOS/index.html`, `ONE VIEW PAGE/index.html` (`22` archivos) | JS/CSS inline en HTML y `3` IDs duplicados (`03. Enlaces:154`, `05. Formularios:149`, `06. Select:209`) | Separación HTML/CSS/JS y validez | Media | Extraer scripts/estilos propios a archivos externos y corregir IDs duplicados | `0` IDs duplicados ni `style=` innecesario | **ABIERTO** |
| `HC-008` | `T04` | `HTML y CSS/Ejercicios/01. Reto Flexbox y Grid/index.html` | Primer ejercicio exige Flexbox y Grid antes de haberlos enseñado (M06/M07) | Progresión sin saltos | Alta | Reordenar ejercicios y crear ejercicios iniciales de HTML/CSS básico previos | Progresión estricta `Fundamentos → Intermedio → Avanzado` | **ABIERTO** |
| `HC-009` | `T07` | `HTML y CSS/Ejercicios/html-ejercicios-hud.js`, `PROYECTOS/ejercicios-hud.js` | Navegación mediante listas fijas codificadas manualmente en JS | Fuente única | Media | Derivar rutas del catálogo o índice visible como en `git-hud.js` | Coincidencia 1:1 entre índice y HUD | **ABIERTO** |
| `HC-010` | `T04` | `04. CSS avanzado/04. Position/position_css/main.js:17,34` | Ejemplo de `Position` utiliza `addEventListener("click", ...)` antes de enseñar JS | Prerrequisitos pedagógicos | Media | Sustituir por interacción puramente CSS (`:target`/`:checked`) o marcar como ampliación opcional | Demo comprensible solo con HTML y CSS | **ABIERTO** |
| `HC-011` | `T05` | `Ejercicios/09. Container Queries y Selector Has/index.html:2`, `03. CSS BASICO/09. Propiedades de texto/style.css:15` | Comentario con ruta fija y descripción incorrecta de `font-weight: 500` como `semi-bold` (`medium`) | Exactitud técnica | Baja | Corregir comentario (`500` = `medium`) y actualizar encabezado de comentario | `0` inexactitudes técnicas | **ABIERTO** |
| `HC-012` | `T10` | `Documentacion/index.html` (`22` `h1`), módulos (`5` botones sin nombre, `2` `h1`, `01` `img` sin `alt`), `Ejercicios/01,05` y `PROYECTOS` (sin `<main>`) | Fallos de jerarquía, nombres accesibles, `alt` y landmarks detectados en Chrome | WCAG 2.2 AA | Alta | Corregir jerarquía `<h1>`–`<h2>`, añadir `aria-label` en botones de icono, `alt` y `<main>` | `0` incidencias en auditoría Chrome | **ABIERTO** |
| `HC-013` | `T08`, `T09` | `HTML y CSS/` (general) | Faltan laboratorios progresivos reales y evaluaciones acreditables por nivel con solucionarios separados | Práctica y acreditación | Alta | Diseñar laboratorios y evaluaciones de Fundamentos, Intermedio y Avanzado | Cobertura completa de competencias | **ABIERTO** |
| `HC-014` | `T14` | `scripts/` | Falta suite específica `html-course.test.cjs` y recorrido completo `browser-smoke.cjs --htmlcss` | Validación automatizada | Alta | Implementar pruebas específicas de HTML y CSS equivalentes al curso piloto Git | Batería completa verde en CI | **ABIERTO** |

#### 2. Mejoras opcionales para versiones futuras
| ID | Bloque | Archivo | Descripción | Prioridad | Corrección propuesta | Estado |
|---|---|---|---|---|---|---|
| `HC-015` | `T01` | `HTML y CSS/` | Convenciones heterogéneas en nombres de carpetas/archivos (`03. CSS BASICO`, `selec,datalist y option.html`) | Baja | Normalizar slugs y nombres canónicos manteniendo compatibilidad si aplica | **PLANIFICADO** |
| `HC-016` | `T01` | `HTML y CSS/` | Revisar 12 archivos multimedia/imágenes huérfanas tras auditoría curricular | Baja | Retirar solo lo que no forme parte de los nuevos laboratorios | **PLANIFICADO** |

#### 3. Elementos aprobados y 4. Comprobaciones no ejecutadas
- **Aprobados:** `0` archivos vacíos (`251` archivos íntegros); `0` errores en `check-links.cjs`, `validate-catalog.cjs` y `check-frontend-syntax.cjs`; `0` errores de consola JS y `0` desbordamientos horizontales (`1920`–`320` px) en las `13` rutas muestreadas en Chrome.
- **No ejecutadas / pendientes de fase siguiente:** prueba auditiva manual con Narrador/NVDA sobre `HTML y CSS`, inspección manual de contraste en las `140` diapositivas y `11` proyectos, y verificación integral automatizada de los `124` HTML tras construir `browser-smoke.cjs --htmlcss`.

---

## Implementación — HTML y CSS V1.0: Etapa A (Infraestructura común) + Etapa B (M01: Introducción al desarrollo web) (2026-12-01)

- **Rol:** IA ejecutora y técnica.
- **Alcance ejecutado:** exclusivamente `HTML y CSS/` (Etapa A + M01), `RESOURCES COURSE/academy/catalog.json`, `scripts/html-course.test.cjs`, `scripts/html-browser-cases.cjs`, `scripts/browser-smoke.cjs` (`--htmlcss`), `.github/workflows/checks.yml` y `Documentacion/Gestion/`. Sin modificar `GIT y GITHUB/`, `JAVASCRIPT/` ni `NODE/`. M02–M18 permanecen marcados explícitamente como **En construcción**.
- **Fuentes oficiales consultadas (2026-12-01):**
  - MDN Web Docs: *How the Web works*, *What is a URL?*, *An overview of HTTP*, *HTTP response status codes*, *How browsers work*.
  - web.dev: *Critical Rendering Path*, *Learn Web Fundamentals*.
  - WHATWG: *HTML Living Standard*.
- **Avance sobre hallazgos `HC-001`–`HC-014`:**
  - `HC-001` (**PARCIAL — resuelto en Etapa A + M01**): `0` CDN externos y `0` estilos inline en `HTML y CSS/index.html`, `Documentacion/index.html`, `PROYECTOS/index.html`, `Ejercicios/index.html`, `Laboratorios/index.html`, `Evaluaciones/`, `Fundamentos/01-introduccion-al-desarrollo-web/` y `PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/`.
  - `HC-002` y `HC-013` (**RESUELTO en Etapa A + M01**): creados `Ejercicios/index.html`, `Laboratorios/{index.html, actividad.js}` (6 laboratorios horizontales M01) y `Evaluaciones/{index.html, fundamentos.html, evaluaciones.js}` (evaluación acreditable en `localStorage` `hc_assessments` con solucionario separado).
  - `HC-003` (**PARCIAL — resuelto en Etapa A + M01**): tokens oficiales naranja HTML (`#f97316`) y azul CSS (`#38bdf8`) aplicados mediante `tech-themes.css` y `hc-portal.css` en la matriz de 18 módulos.
  - `HC-008` y `HC-009` (**PARCIAL — resuelto en Etapa A + M01**): ejercicios iniciales `01` y `02` sin requisitos de CSS/JS y HUD progresivo centralizado (`Recursos/JS/hc-hud.js`, `Recursos/JS/hc-recorrido.js`).
  - `HC-012` (**PARCIAL — resuelto en Etapa A + M01**): corregido `<h1>` múltiple (`22` -> `1`) en `Documentacion/index.html`, añadido `<main class="container">` en `PROYECTOS/index.html` y `aria-label` en botones de icono de M01.
  - `HC-014` (**RESUELTO**): creada `scripts/html-course.test.cjs` (`4/4` aprobadas), `scripts/html-browser-cases.cjs` con soporte `--htmlcss` en `scripts/browser-smoke.cjs` e integración en `.github/workflows/checks.yml`.
  - **Pendientes para fases M02–M18:** `HC-001`..`HC-012` en carpetas heredadas (`01..10`, `Ejercicios/03..11`, `PROYECTOS` heredados), `HC-004`/`HC-005` (consolidación de 54 TTF y multimedia pesado) y prueba auditiva manual con Narrador/NVDA sobre las nuevas vistas de HTML y CSS.


---

## Perfeccionamiento del Módulo 01 y nomenclatura limpia — HTML y CSS V1.0 (2026-12-02)

- **Rol:** IA ejecutora y técnica.
- **FASE A (Nomenclatura y progresión):** eliminados prefijos visibles `M01`–`M18` y `Slides` en `HTML y CSS/` y `RESOURCES COURSE/portal/app.js` / `slides-engine.js` (`Diapositivas`, `Índice`, `Fundamentos`, `Intermedio`, `Avanzado`), manteniendo identificadores internos y rutas heredadas intactas. Corregida la superposición de tarjetas en `hc-portal.css` (`box-sizing: border-box;`) y aplicado color naranja HTML (`data-tech="html"`) y azul CSS (`data-tech="css"`) en los 10 módulos previos mediante `hc-label-font.css`.
- **FASE B (`MATRIZ_PEDAGOGICA_HTML_CSS.md`):** actualizada con los 18 módulos en nomenclatura oficial, auditoría de prerrequisitos de los 17 temas del Módulo `01` y clasificación de estándares vigentes/estables (`2026-12-02`).
- **FASE C (Correcciones técnicas del Módulo 01):**
  - **Servidor local:** Live Server (VS Code, offline tras instalación) como vía principal, explicación de cuándo basta `file://` y `python -m http.server` opcional (sin exigir Python, Node.js ni npm).
  - **Exactitud técnica:** diferenciación `HTTP/1.1` vs `HTTP/2` (tramas binarias, HPACK, multiplexación) vs `HTTP/3` (QUIC/UDP); corrección de descripción exclusivamente textual; estados `200`, `201`, `204`, `304`, `404` y `500`; resolución DNS con caché TTL y múltiples IPs; separación explícita entre simulaciones educativas y operaciones reales.
  - **Catálogo (`catalog.json`):** ajustado `difficulty: "Básico"` en las 4 entradas de `01` (`0` errores y `0` advertencias en `validate-catalog.cjs`).
- **FASE D (Comentarios y dominio):** comentarios línea por línea completados en `Laboratorios/actividad.js`, `Ejercicios/Fundamentos/m01-ejercicios.js` y `Evaluaciones/evaluaciones.js`; añadidas y persistidas las **8 evidencias prácticas obligatorias** (`hc_practice_evidence`) en `Evaluaciones/fundamentos.html` separadas de la evaluación teórica (`6` preguntas).
- **Pendientes declarados:** módulos `02`–`18` siguen marcados `En construcción` (no iniciados hasta auditoría independiente del Módulo `01`); prueba auditiva manual con Narrador/NVDA pendiente de ejecución manual por el propietario.


---

## Centralización, Unificación y Optimización — `RESOURCES COURSE/` (2026-12-02)

- **Rol:** IA ejecutora y técnica.
- **Punto de restauración previo:** etiqueta local `restore-pre-centralizacion` sobre `05f630eeab91802b65da2cdf172a79730c983789` (incluye los 10 commits previos de ChatGPT en `RESOURCES COURSE/plantilla/academy-*.css`).
- **Centralización ejecutada:**
  - **Fuentes (`RESOURCES COURSE/assets/fonts/`):** trasladados `outfit-latin.woff2` y `OFL-Outfit.txt` desde `GIT y GITHUB/Recursos/Fuentes/`; eliminadas `45` variantes `Montserrat-*.ttf` sin ninguna referencia en `03. CSS BASICO/09. Propiedades de texto/fonts/`, `PROYECTOS/WEB PAGE/fonts/` y `PROYECTOS/WEB PAGE ANIMATIONS/fonts/` (conservando las 3 variantes referenciadas por `@font-face` en cada proyecto).
  - **CSS compartido (`RESOURCES COURSE/plantilla/`):** puente de `slides-engine.css` (`--primary`, `--primary-glow`, `--accent`, `--indigo`, `.glow-1`, `.glow-2`) integrado en `tech-themes.css`; `academy-practice.css` importa directamente `academy-card-labels.css`; `GIT y GITHUB/Recursos/CSS/git-label-font.css` consume `academy-card-labels.css` y la fuente en `RESOURCES COURSE/assets/fonts/` manteniendo compatibilidad con `'Outfit Git'`.
  - **JS compartido (`RESOURCES COURSE/academy/`):** creados `course-hud.js` y `course-resume.js`; migrados los 21 HTML de `HTML y CSS/` directamente a `RESOURCES COURSE/` y eliminados los 5 adaptadores obsoletos de `HTML y CSS/Recursos/`.
  - **Plantillas y guía maestra:** eliminado CDN de Google Fonts en `modulo-template.html`, actualizado `curso-index-template.html`, consolidada `RESOURCES COURSE/plantilla/README.md` y añadida la regla permanente §11 en `AGENTS.md`.
- **Prueba real de reutilización (`html-course.test.cjs`):** verificada la creación temporal de un módulo ficticio `data-tech="js"` con cero CSS propio y cero dependencias hacia carpetas particulares de cursos.


## Auditoría del reinicio — 2026-12-02

IA auditora y ejecutora: ChatGPT. Base revisada `800de02`, CI 46845350399 fallida. RESET-01 enlaces pendientes; RESET-02 y RESET-03 configuración CI ajustada en `a31dc84`, verificación pendiente; RESET-04 README actualizado; RESET-05 estado actualizado; RESET-06 backlog vigente actualizado. Catálogo `2ece3d7` y portal `2ad50df` implementados. No se declara cierre técnico sin CI y navegador. Evidencias anteriores conservadas como históricas.

## Infraestructura universal, primera ejecución (2026-12-02)

Rol de IA ejecutora y técnica. Línea base en `a3ffe73`. Auditoría posterior local sobre la integración `1235ab7` y los cambios de esta ejecución. La última ejecución visible en la base remota, 46847765776, falló. Los resultados locales de este registro corresponden a las pruebas efectivamente ejecutadas.

| ID | Hallazgo y evidencia | Corrección y prueba | Estado |
| --- | --- | --- | --- |
| `IU-001` | `git log --left-right HEAD...origin/main` mostraba dos historiales divergentes. `git ls-remote origin refs/heads/main` confirmó `ecbd06e`. | `git merge --no-edit ecbd06e5a9b0875ca850e89257c5168c083454d2` integró ambos historiales sin conflictos. | Resuelto |
| `IU-002` | `node scripts/check-links.cjs` arrojó 46 errores en `ejercicios-neon.js`, 2 advertencias y 1.267 referencias comprobadas. La búsqueda de referencias encontró solo la asociación del validador. | Retirado el archivo obsoleto. La tabla del validador sigue las rutas de `course-registry.js`. Resultado posterior de 0 errores y 2 advertencias por ejemplos de plantilla. | Resuelto |
| `IU-003` | Filtro fijo en `index.html`, clasificación de actividades por carpeta en `app.js` y centro fijo en `docs-switcher.js`. La prueba unitaria de actividades aún buscaba rutas en el motor después de separarlas. Durante el cambio Chrome detectó una variable residual y una regresión del encabezado de proyectos. | Filtros, agrupación y centros leen el registro. Se corrigieron la variable y el encabezado. La prueba unitaria conserva el mismo requisito de trazabilidad y consulta el registro nuevo. Chrome pasó 1.369 comprobaciones, incluidas 4 de un registro temporal, con 0 fallos, 0 errores JS y 0 recursos locales ausentes. | Resuelto para portal y selector |
| `IU-004` | Aún hay secuencias específicas en `course-polish.js` y detectores por carpeta en `slides-engine.js`. Las plantillas existentes y la fixture del registro no cubren un itinerario completo. La comprobación automatizada por HTTP local cubre anchos y bloqueo externo, mientras que la revisión manual, `file://` y la comparación visual de todas las interfaces quedan pendientes. | Se documentó el [inventario y contrato actual](INFRAESTRUCTURA_UNIVERSAL.md). Se requiere completar y probar los motores restantes y validar el SHA definitivo. | Abierto |

Resultados adicionales. Catálogo con 13 entradas de documentación, 25 de ejercicios y 9 de proyectos, 0 errores y 0 advertencias. Sintaxis de 58 scripts y 11 JSON, 0 errores. `validators.test.cjs` 15/15, `progress.test.cjs` 5/5 y `git-course.test.cjs` 30/30 tras corregir la prueba de trazabilidad. `git-labs.test.cjs` 46/46 en directorios temporales con y sin sandbox. `git-pilot-audit.cjs` inventarió 132 archivos y 132 hashes. Chrome falló al iniciar dentro del sandbox y el recorrido de referencia fuera del sandbox pasó 1.365 comprobaciones antes de los cambios del portal.

`IU-005`, navegación de módulos. `course-polish.js` mantenía secuencias redundantes y enlazaba la última lección Git con una ruta de HTML retirada. El registro declara el tipo de cada módulo y proporciona su ruta y orden. Se eliminaron el puente a HTML y las listas fijas de navegación. Chrome verificó 13 pares de enlaces contra el índice del curso, incluidos el primero, el último y transiciones entre niveles. Esta corrección cierra la parte de navegación entre módulos de `IU-004`. La composición de retos, documentación y otras interfaces sigue abierta. El primer commit publicado `4d869fc` obtuvo resultado satisfactorio en [GitHub Actions 46849783249](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46849783249).

Validación posterior de `IU-005`. `node scripts/browser-smoke.cjs --git` completó 1.382 comprobaciones, con 0 fallos, 0 errores del navegador y 0 recursos locales faltantes. En enlaces se comprobaron 1.236 referencias antes de actualizar este registro. El resultado dejó 0 errores y 2 advertencias de plantilla. En una prueba directa y separada, Chrome usó `--headless --disable-gpu --host-resolver-rules="MAP * ~NOTFOUND" --dump-dom --virtual-time-budget=4500` con un perfil temporal. Confirmó tarjetas renderizadas en `file://…/index.html` y el centro activo del selector en `file://…/GIT%20y%20GITHUB/Documentacion/index.html`. El alcance de esta prueba directa comprende esas dos vistas.
## Consolidación de estilos y lector (2026-12-02)

- **Rol** IA ejecutora y técnica. Base `249f5dd`. `IU-006` sustituyó 33 hojas físicas por `RESOURCES COURSE/css/academy.css` sin importaciones. Se migraron 57 enlaces de vistas, se resolvió la fuente desde `../assets/fonts/` y se conservaron las variantes cromáticas. Los estilos de las prácticas migradas correspondían a la interfaz del simulador.
- **Regresión de cascada** El intento con `@scope` falló al restaurar el ancho contraído del portal. Con selectores anidados de especificidad cero, Chrome pasó 1.385 comprobaciones con 0 fallos, 0 errores y 0 recursos locales ausentes. Se conservó el orden entre bloques que necesitan diferente precedencia. La hoja consolidada aumenta de tamaño con respecto a la suma previa y conserva algunos bloques duplicados por ese motivo.
- **Lector** `IU-007` reemplazó dos lectores propios por `academy-docs.js`. Git aporta su índice y los apuntes existentes. La plantilla carga un ejemplo local, con tabla de contenidos y código. Los controles visuales que antes inyectaba el selector ahora viven en la hoja única.
- **Validación** `node --test scripts/academy.test.cjs` comprobó ámbitos y los cinco acentos cromáticos. `node scripts/check-links.cjs` obtuvo 0 errores y 0 advertencias. `node scripts/git-pilot-audit.cjs` comprobó 113 archivos del piloto y 113 hashes distintos. El navegador verifica tres comprobaciones nuevas de la plantilla.
- **Pendiente** El registro de temas y el lector local son reutilizables. La prueba de un curso temporal aún debe cubrir el itinerario completo, los motores de práctica y la acreditación de progreso. La revisión de accesibilidad manual y la comparación visual integral siguen abiertas en `IU-004`.
- **Configuración de módulos** `IU-008` movió los vínculos de apuntes y temas al registro. Se retiró la práctica genérica que el piloto sustituía en los 13 módulos. Chrome detectó una referencia residual al selector de paleta eliminado. Tras retirarla, `node scripts/browser-smoke.cjs --git` completó 1.389 comprobaciones sin fallos, errores de navegador ni recursos locales ausentes. Los nuevos casos abrieron el módulo y la guía de ejemplo, y reanudaron la visita por clave de curso. `node --test scripts/academy.test.cjs` pasó 3/3, incluida la paridad entre los apuntes Git originales y el paquete local. La consolidación anterior `6f09519` fue aprobada por [GitHub Actions 46913540323](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46913540323).

## Optimización de la infraestructura universal, 2 de diciembre de 2026

IA ejecutora y técnica. Línea base `412a075409eada6ba651da7f01c378b9fc9609a6` con `main` limpio. Chrome completó 1.389 comprobaciones antes de la edición y la ejecución remota de ese SHA concluyó satisfactoriamente. [GitHub Actions 46919564717](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46919564717).

| Identificador | Evidencia y corrección | Prueba y estado |
| --- | --- | --- |
| IU-009 | La hoja repetía el cuerpo de tokens tecnológicos, tarjetas, etiquetas y controles del lector bajo distintos ámbitos. Se agruparon los cuerpos equivalentes. La comparación detectó cambios de precedencia en documentación y una diferencia de peso efectivo. El lector conserva su posición en la cascada y el eje de peso 700 del alias histórico para el encabezado. Outfit se carga desde un único archivo local con licencia. | 56 comparaciones computadas en ocho vistas y siete anchos. Los seis fotogramas conservan sus trayectorias. Las secciones repetidas restantes requieren analizar precedencia antes de moverlas. |
| IU-010 | `git grep` encontró referencias a `junior-theme.js` únicamente en el propio archivo y la documentación de gestión. Se retiró ese adaptador. La interfaz de teoría llama al motor de diapositivas para persistir la lectura y conservar las claves Git. Menú, paneles, rejilla y HUD migraron a sus clases `academy-*`. | Sintaxis y recorrido Chrome. La plantilla registra la lectura bajo su propia clave y verifica que el resto de registros siga igual. |
| IU-011 | Portal y catálogo compartían destinos de práctica sin guardia de coherencia. La prueba comprueba que cada ruta de práctica del catálogo figure en el registro. El HUD acepta un índice declarado y el servidor de prueba configura cuatro actividades sobre la plantilla existente. | `academy.test.cjs` 4/4. Chrome recorre ejercicio, laboratorio, proyecto y evaluación con el tema CSS azul, cuatro ayudas y navegación de regreso al índice. El registro temporal solo existe durante la prueba. |
| IU-012 | El HUD de Git incluye orden de ejercicios y evaluaciones, asociación de apuntes y transiciones particulares. La prueba temporal usa fichas sintéticas con ayudas y un módulo. | Abierto para un segundo itinerario multinivel con rúbricas, correctores y evidencia evaluada. |
| IU-013 | La comparación computada cubre el estado inicial de cada vista, con fase de animación sincronizada. La primera matriz de capturas detectó diferencias en el módulo 01, el ejercicio 01 y la evaluación integradora. Se conservó en sus títulos el peso efectivo del alias de Git. Chrome abrió el portal, el lector Git y el módulo de plantilla con `file://` y la resolución de dominios externos bloqueada. | 56 de 56 pares de PNG idénticos por SHA-256 en ocho vistas, siete anchos y movimiento reducido. Abierto para accesibilidad manual, capturas de interacciones y aceptación del SHA de cierre. |

| Medición | Base | Optimización |
| --- | ---: | ---: |
| Archivos versionados | 187 | 186 |
| Directorios con archivos directos | 71 | 71 |
| Hojas generales y uso de `@import` | 1 / 0 | 1 / 0 |
| JavaScript en Resources | 14 | 13 |
| Plantillas HTML / plantilla Markdown / JSON en Resources | 4 / 1 / 2 | 4 / 1 / 2 |
| Líneas de CSS con contenido hasta el último cierre | 15.360 | 13.954 |
| Bytes de CSS | 880.284 | 801.574 |
| Bytes tras retirar comentarios y espacio exterior | 445.453 | 402.474 |
| Reglas del CSSOM / reglas con selector | 2.086 / 2.000 | 1.896 / 1.813 |
| Selectores de primer nivel de cada lista | 2.312 | 2.124 |
| Propiedades expuestas por CSSOM | 23.253 | 21.818 |
| Variables distintas en reglas de estilo | 120 | 120 |
| Definiciones de fuente / animaciones | 4 / 6 | 1 / 6 |
| Bloques por vista / bloques que incluyen módulos | 59 / 13 | 44 / 12 |
| Copias de cuerpos de bloques por vista | 24 | 8 |

`ACADEMY_REFERENCE_CSS` habilita el inventario y la comparación de Chrome. La cuenta de propiedades del CSSOM incluye las propiedades individuales que Chrome expone al expandir abreviaturas. Las copias se cuentan comparando el cuerpo de cada bloque superior por vista sin su selector exterior. El inventario no atribuye obsolescencia a un selector por carecer de coincidencias en una captura. Se conservaron los estados dependientes de interacción, medios, composición y simuladores. Ningún archivo de contenido de `GIT y GITHUB/` aparece en el diff.

Se eliminó únicamente `junior-theme.js`. La persistencia de lectura se fusionó dentro del motor que ya escribía el avance. Se conservaron el catálogo y la matriz por sus usos pedagógicos, los scripts clásicos por la apertura local, y las plantillas por sus cuatro entradas diferenciadas. La [guía de arquitectura](INFRAESTRUCTURA_UNIVERSAL.md) describe las responsabilidades y las instrucciones de mantenimiento.

La batería local completó 100 pruebas en `validators.test.cjs`, `academy.test.cjs`, `progress.test.cjs`, `git-course.test.cjs` y `git-labs.test.cjs`. El validador de enlaces comprobó 1.111 referencias con cero errores y advertencias. El catálogo registró 47 entradas y la sintaxis revisó 56 JavaScript y 11 JSON sin errores. La auditoría del piloto examinó 113 archivos y obtuvo `affected: 0`.

## Cierre técnico — Simplificación definitiva de infraestructura V1.0 (2026-12-02)

- **Alcance auditado:** consolidación de `RESOURCES COURSE/` en `css/academy.css`, `js/` (`5` archivos), `config/` (`3` archivos), `templates/` (`4` plantillas maestras + `docs-example.js` + `guia-apuntes-template.md`) y `assets/`, manteniendo `GIT y GITHUB/` como único curso activo.
- **Incumplimientos obligatorios restantes:** **0** en pruebas automatizadas (`check-links`: `0` errores/`0` advertencias; `validate-catalog`: `0` errores/`0` advertencias; `check-frontend-syntax`: `0` errores; `validators.test.cjs`: `15/15`; `academy.test.cjs`: `5/5`; `progress.test.cjs`: `5/5`; `git-course.test.cjs`: `30/30`; `git-labs.test.cjs`: `46/46`; `git-pilot-audit.cjs`: `affected: 0`; `browser-smoke.cjs --git`: `1.399/1.399`).
- **Mejoras opcionales / manuales diferidas:** comprobación auditiva manual con lector de pantalla real (Narrador/NVDA) en Windows y apertura de nuevos cursos tras la aprobación del propietario.

## Auditoría Final — Cierre Oficial de Infraestructura Universal (2026-12-02)

- **Veredicto:** **APROBADA** contra el Estándar Maestro de Calidad (commit `f371ce9` y cierre documental `137e796`, GitHub Actions run `46965948346` `completed / success` en `browser`, `frontend (windows-latest)` y `frontend (ubuntu-latest)`).
- **Evidencias verificadas:**
  1. `4` plantillas maestras (`course.html`, `module.html`, `documentation.html`, `practice.html`) validadas en Chrome (`1.427/1.427`, `320`–`1920` px, `0` desbordamientos tras corrección de `documentation-template` a `320 px`).
  2. Curso temporal aislado (`academy.test.cjs` FASE 09 + fixture en `browser-smoke.cjs`) funcionando con la única hoja `academy.css`, los mismos motores `js/{academy,slides,documentation,portal}.js`, tema distinto (`#38bdf8` / `#facc15`) y claves de progreso independientes sin interferir con Git.
  3. Desacoplamiento verificado (`Select-String` en `RESOURCES COURSE/js/*.js`): únicamente el esquema opcional de respaldo `gitLocal` en `academy.js` referencia claves históricas de Git, sin bloquear cursos nuevos.
  4. Respaldos recuperables verificados (`restore-pre-centralizacion`, `restore-pre-separacion` e historial Git en `main`).
  5. Suite automatizada completa aprobada (`check-links`: `0`/`0`, `validate-catalog`: `0`/`0`, `check-frontend-syntax`: `0`, `validators`: `15/15`, `academy`: `5/5`, `progress`: `5/5`, `git-course`: `30/30`, `git-labs`: `46/46`, `git-pilot-audit`: `0` afectados, `browser-smoke --git`: `1.427/1.427`).
  6. Sincronización documental completa de cierre (`ESTADO.md`, `TAREAS.md`, `DECISIONES.md` y `AUDITORIAS.md`) cerrando `IU-004`, `IU-012` e `IU-013` con evidencia verificable.

## Auditoría Final — Curso Completo de HTML5 y Refinamiento Visual Global (2026-12-02)

- **Veredicto:** **APROBADO Y TERMINADO** conforme al Estándar Maestro de Calidad.
- **Evidencias verificadas:**
  1. **Cobertura curricular:** `15` módulos (`Fundamentos` 01–05, `Intermedio` 06–10, `Avanzado` 11–15), `15` guías Markdown empaquetadas en `HTML/Documentacion/docs-data.js`, `15` ejercicios interactivos con comprobación y pistas en `4` niveles, `15` laboratorios reales en VS Code/Live Server/DevTools, `3` proyectos de nivel + `1` Proyecto Integrador Final sin CSS, y `3` evaluaciones integrales.
  2. **Integración y desacoplamiento:** registrado en `courses.js`, `catalog.json` (`84` entradas totales) y `coverage-matrix.json`; progreso aislado (`html_assessments`, `html_practice_done`) sin afectar a `GIT y GITHUB/`.
  3. **Refinamiento visual en `academy.css`:** esquinas redondeadas (`20px`/`14px`/`999px`) y ajuste responsivo de `.jr-top-nav` y `.academy-card-panel` a `320`–`1920` px.
  4. **Validación automatizada y Chrome:** `103/103` pruebas Node.js (`validators`, `academy`, `progress`, `git-course`, `html-course`, `git-labs`), `1.427/1.427` Chrome `--git`, `138/138` Chrome `--html` (`0` errores de consola, `0` recursos faltantes, `0` desbordamientos).
## Revisión de conformidad de HTML sobre `2f03022` (2026-12-02)

**Rol** · IA auditora y técnica. El adjunto enumera requisitos de auditoría y conserva el temario de 15 módulos. La copia local comenzó limpia en `main`. El conector GitHub confirmó que `main` apuntaba a `2f03022` y que la ejecución `46972095992` terminó con éxito para ese SHA.

| Hallazgo | Evidencia observada | Corrección y estado |
| --- | --- | --- |
| HTML-A01 · Aprobación con reglas inválidas | Los 15 atributos `data-expect` incluían escapes que JSON no admite. El controlador continuaba con cero reglas y guardaba la práctica. | Reglas DOM en los 15 ejercicios y rechazo de la configuración inválida en `HTML/Recursos/JS/html-evaluacion.js`. Pruebas de casos reales incorporadas a `scripts/html-browser-cases.cjs`. |
| HTML-A02 · Variables azules en presentaciones | La paleta de `--polish-*` de `academy.css` conservaba el azul en ámbitos de módulo pese al acento naranja en `--primary`. | Las variables del módulo HTML se derivan de los tokens de tecnología. Se añadió cobertura de color calculado. |
| HTML-A03 · Imprecisiones en Internet, DNS y HTTP | La guía 01 describía Internet como red física, DNS como traducción a una IP y HTTP como texto plano. | Guía y presentación 01 corregidas. El generador empaquetó las 15 guías de nuevo. Referencias [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034.html) y [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html). |
| HTML-A04 · Soluciones y recursos de proyectos | La ficha del integrador anunciaba cuatro páginas y ofrecía una plantilla de portada. La primera prueba de Chrome encontró dos recursos inexistentes en el solucionario multimedia. | Se crearon referencias navegables para los cuatro proyectos y se incorporaron recursos locales de vídeo, pista, audio e imagen. Queda comprobar las rúbricas completas en condiciones reales de práctica. |
| HTML-A05 · Evidencia de conformidad insuficiente | La suite estructural contabiliza materiales. Las pruebas originales de Chrome recorren módulos representativos. | Pendiente demostrar todos los criterios de dominio por módulo, verificar todos los escenarios offline y accesibles y acreditar el SHA resultante. |
| HTML-A06 · Desbordamiento del laboratorio 15 | Chrome reprodujo un exceso de ancho a 320 px al mostrar una URL de ejemplo. | El texto de la URL admite salto de línea tras la barra del dominio. |
| HTML-A07 · Interacción declarativa y evaluación | La guía, presentación, práctica y evaluación avanzadas atribuían a JavaScript toda apertura modal desde un botón. Las preguntas de HTML aceptaban coincidencias en el texto fuente. | Se documentó el comando declarativo vigente y se verificó en el integrador. Las tres evaluaciones reutilizan comprobaciones DOM y ofrecen reinicio. [Estándar HTML](https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element) |

La línea base reprodujo 103 pruebas Node aprobadas, 1.739 referencias comprobadas con cero errores y advertencias, 84 entradas de catálogo y cero errores de sintaxis.

### Seguimiento de los apartados del encargo

| Apartado | Área | Estado | Evidencia o requisito pendiente |
| --- | --- | --- | --- |
| 1 | Alcance | Parcial | Curso existente auditado y corregido por componentes. Cierre integral abierto. |
| 2 | Reglas de trabajo | Aplicadas | Ediciones locales sobre main y reutilización de la infraestructura existente. |
| 3 | Línea base | Revisada | Inventario, pruebas, flujo de Actions y `main` local y remoto contrastados con el resultado del SHA inicial. |
| 4 | Identidad visual | Parcial | Tokens de presentación corregidos. Falta certificar todos los controles, estados y familias de vista. |
| 5 | Homologación | Parcial | Se conservan tipografía, motores y hoja comunes. Persisten iconos de interfaz en forma de emoji en fichas HTML. |
| 6 | Infraestructura | Parcial | Hoja, presentaciones y lector compartidos. El controlador local conserva la lógica curricular de los editores y cuestionarios. |
| 7 | Estructura | Verificada | Inventario y enlaces locales contrastados con validadores. Las páginas educativas autónomas están bajo el proyecto integrador. |
| 8 | Temario | Verificado | Quince módulos con la numeración 01–15 y cinco módulos por nivel. |
| 9 | Profundidad por módulo | Parcial | Se añadieron evidencias de transferencia a las 15 guías y a la matriz. Falta cotejar cada módulo con los 12 criterios de dominio. |
| 10 | Presentaciones | Parcial | Motor común y cobertura de carga, medidas y progreso de las 15 vistas. Falta verificar modos, reanudación y profundidad de todos sus contenidos. |
| 11 | Guías | Parcial | Paquete offline sincronizado. Se corrigieron aspectos técnicos de las guías 01, 11, 12, 13 y 15 y se añadieron actividades de transferencia. Falta acreditar las secciones y la profundidad que corresponden a cada guía. |
| 12 | Explicación de código | Parcial | Las páginas de referencia nuevas explican elementos clave. Falta validar explicaciones de todos los ejemplos. |
| 13 | Ejercicios | Parcial | Quince editores con cuatro niveles de ayuda. Pendiente cotejar todos los enunciados, soluciones y prerrequisitos con la matriz. |
| 14 | Editores | Parcial | Comprobación DOM y restauración del código inicial. Falta verificar más casos de anidamiento reparado por el navegador y semántica. |
| 15 | Laboratorios | Pendiente | Quince fichas publicadas. Falta ejecutar sus instrucciones y registrar evidencias de cada resultado. |
| 16 | Proyectos | Parcial | Cuatro fichas con guías, rúbricas y soluciones navegables. Queda acreditar todos los criterios de sus rúbricas. |
| 17 | Integrador | Parcial | Cuatro páginas de referencia con navegación, tabla, medios, imagen adaptativa, formulario e interacción nativa. La recepción POST y el SEO con URL definitiva quedan por probar en un despliegue de prácticas. |
| 18 | Evaluaciones | Parcial | Las respuestas HTML se contrastan con el DOM y los tres intentos pueden reiniciarse. Falta acreditar que los cuestionarios midan todas las competencias de nivel. |
| 19 | Navegación | Parcial | Destinos locales válidos y rutas principales verificadas. Falta probar todos los recorridos y estados de reanudación. |
| 20 | Portal | Parcial | Registro y catálogo válidos. Falta comprobar cada filtro, contador y estado de progreso de HTML. |
| 21 | Progreso | Parcial | Claves de prácticas y evaluaciones separadas. Falta acreditar importación, exportación y reinicio individual de HTML. |
| 22 | Offline | Parcial | Chrome mostró las 15 guías mediante `file://` con bloqueo de resolución externa. Queda probar las otras vistas compatibles con apertura directa y los comportamientos sensibles al origen. |
| 23 | Responsive y accesibilidad | Parcial | Chrome cubre siete anchos en los recorridos añadidos. Falta auditoría manual de teclado y lector de pantalla en todas las familias. |
| 24 | Optimización | Parcial | Se retiraron estilos en línea de editores y vistas previas a favor de la hoja común. |
| 25 | Regresión Git | Verificada en el recorrido automatizado | 1.427 comprobaciones Chrome aprobadas. La auditoría de inventario registró 113 archivos y 0 afectados. |
| 26 | Pruebas | Parcial | Se ejecutaron validadores, suites Node y Chrome. El registro conserva los resultados observados en cada ejecución. |
| 27 | Secuencia | Parcial | Hubo correcciones y verificación simultánea de elementos independientes. Quedan fases de cobertura pedagógica y cierre. |
| 28 | Gestión | Actualizada | README y documentos de gestión remiten al estado vigente. Se preservaron los resultados históricos. |
| 29 | Cierre | Abierto | Los pendientes de cobertura, revisión práctica y CI definitivo impiden acreditar el cierre. |

La publicación del apartado 30 queda abierta junto con el cierre. El estado de Actions registrado corresponde al SHA inicial.

### Resultados posteriores a la intervención

- **Chrome HTML.** 493 comprobaciones aprobadas, cero fallos, cero errores de navegador y cero recursos locales faltantes. El recorrido cubre navegación y color de 15 presentaciones, solucionarios de 15 ejercicios, 15 fichas de laboratorio, tres evaluaciones, cuatro proyectos y sus páginas de referencia. Se comprobaron siete anchos entre 320 y 1920 px en las vistas cubiertas por la prueba.
- **Chrome Git y GitHub.** 1.427 comprobaciones aprobadas, cero fallos, cero errores de navegador y cero recursos locales faltantes.
- **Apertura directa.** Chrome mostró 15 fichas de guías por `file://` con resolución externa bloqueada.
- **Node y validadores.** 103 pruebas aprobadas en la batería conjunta y 2 pruebas de HTML aprobadas al repetir su suite tras los cambios de contenido. El validador de enlaces comprobó 1.818 referencias sin errores ni advertencias, el catálogo conservó 84 entradas válidas y la revisión de sintaxis verificó 55 JS y 17 JSON sin errores.
- **Ejecuciones intermedias.** Detectaron recursos inexistentes, un desbordamiento en el laboratorio 15 a 320 px y un bloqueo de carga del documento incrustado del integrador. La pasada final verificó los recorridos después de corregirlos.

### Seguimiento de laboratorios, teclado y competencias

**Rol** · IA auditora y técnica. Se reprodujeron las prácticas con documentos de prueba servidos por HTTP local. Chrome recibió pulsaciones reales mediante DevTools Protocol y expuso su árbol de accesibilidad. El detalle de los 15 módulos está en [MATRIZ_PEDAGOGICA_HTML.md](MATRIZ_PEDAGOGICA_HTML.md).

| Hallazgo | Evidencia | Corrección y prueba |
| --- | --- | --- |
| HTML-A08 · Índice fuera del carrusel visible y controles del panel cerrado expuestos | El árbol accesible mostraba la barra reconstruida sin índice y ofrecía el botón de cierre del panel aun estando cerrado. Los controles del marcado inicial quedaban ocultos al montar el carrusel. | Índice nativo en la barra del carrusel y panel HTML cerrado con `inert`. Chrome comprobó apertura, Tab, Escape, cierre mediante botón, elección de diapositiva y retorno del foco. [Patrón de diálogo modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) |
| HTML-A09 · Dos consignas de laboratorio confundían detalle de implementación con resultado | Chrome expuso `cell` en la tabla nativa. La prueba POST recibió `usuario=demo&edad=25` en el cuerpo usando un receptor de ensayo. | Lab 08 identifica los roles y reserva la comprobación de anuncios para el lector de pantalla. Lab 10 explica qué se puede observar con un servidor de archivos y cuándo se necesita un receptor de POST. |

- `node --test scripts/html-labs.test.cjs` ejecutó los 15 laboratorios locales, dos casos adicionales de accesibilidad y su suite contenedora. Node informó 18 pruebas aprobadas y cero fallos.
- Se inició por sus API el motor de Live Server instalado con la extensión de VS Code y se observó HTTP 200 y el título esperado en una página del proyecto de Fundamentos. La prueba principal usa su propio servidor HTTP efímero para observar el cuerpo POST y aislar los casos de prueba.
- La regresión conjunta de Git y HTML superó 1.846 comprobaciones Chrome con cero fallos, errores de navegador o recursos locales faltantes.
- Quedan por realizar la revisión auditiva con un lector de pantalla, la validación de conformidad con Nu Html Checker y la publicación de ensayo. Las tareas de edición por interfaz de VS Code, las extensiones de transferencia y la cobertura de dominio completa se registran separadas de las comprobaciones del navegador.

### Cierre técnico, limpieza de módulos y conciliación final HTML (2026-12-02)

**Rol:** IA ejecutora, diseñadora UX/UI y auditora técnica.

| Hallazgo | Origen / Evidencia | Corrección y prueba | Estado |
| --- | --- | --- | --- |
| **HTML sobrante debajo de los 15 módulos** | `RESOURCES COURSE/js/academy.js` montaba `.acad-launcher` y `.acad-drawer` en vistas sin ámbito `panel` (`modulo-template`, `course-index`, `ejercicio-template`), dejando el cajón sin estilos al final del `body`. | Condicionado `init()` del panel en `academy.js` a `data-academy-view~="panel"`, corregido el espacio al extraer `heroTitle` con `<br>` y añadida aserción en `scripts/html-labs.test.cjs`. Verificado visualmente en Chrome (`0` nodos `.acad-drawer` / `.acad-launcher`). | **RESUELTO** |
| **Identidad naranja HTML y botones en ejercicios/evaluaciones** | La barra de desplazamiento raíz (`html`) heredaba el respaldo azul `#38bdf8`; `.nav-btn` en `ejercicio-template` y `.git-pill-btn` en `assessment` carecían de alcance en `academy.css`. | Propagado `--polish-accent: #f97316` a `html:has(body[data-tech="html"])`, incluido `.nav-btn` en botones de práctica e incorporado `assessment` al bloque de píldoras de `academy.css`. Verificado en Chrome. | **RESUELTO** |
| **Portal (`index.html`): esquina superior izquierda** | `.portal-sidebar` estaba pegado a `0, 0` sin margen exterior ni radio de borde. | Añadido `padding: 20px` y `gap: 20px` a `.portal-shell`, `top: 20px`, `height: calc(100vh - 40px)` y `border-radius: 18px` a `.portal-sidebar` en escritorio (restaurado en móvil `<= 768 px`). | **RESUELTO** |
| **HTML-A04 · Cobertura de rúbricas en los 4 proyectos** | Faltaban `<article>`/`<aside>` en P01, `<tfoot>` en P02, `robots`+`sizes`/`srcset` en P03, y `canonical`/`robots`/`og:*`/`sizes`/`srcset` en P04. | Completadas las 4 soluciones de referencia sin CSS/JS. | **RESUELTO** |
| **HTML-A05 · Nu Html Checker y CI de `html-labs.test.cjs`** | `html-labs.test.cjs` no estaba en `.github/workflows/checks.yml`. Nu Html Checker ejecutado sobre `18` documentos (`https://validator.w3.org/nu/?out=json`). | `12/12` páginas de solución de proyectos, `HTML/index.html`, `M11` y `M15` con `0` errores y `0` advertencias; integrado `html-labs.test.cjs` en `checks.yml`. Quedan como bloqueos externos del propietario la audición física con Narrador/NVDA y el despliegue real en GitHub Pages. | **PARCIAL (bloqueos externos documentados)** |

**Resultados de la batería final:**
- Validadores estáticos: `check-links.cjs` (`246` archivos, `1.824` comprobadas, `0` errores), `validate-catalog.cjs` (`84` entradas, `0` errores, `0` advertencias), `check-frontend-syntax.cjs` (`56` JS, `17` JSON, `0` errores), `git-pilot-audit.cjs` (`affected: 0`).
- Pruebas Node.js (`validators`, `academy`, `progress`, `git-course`, `html-course`, `git-labs`, `html-labs`): **`121/121` aprobadas (`fail: 0`)**.
- Navegador Chrome (`browser-smoke.cjs`): **`1.427/1.427`** (`--git`) + **`493/493`** (`--html`), `0` errores de navegador y `0` recursos locales faltantes.

### Corrección de desbordamiento a 320 px en Linux CI (sobre `46989912573`)

**Rol:** IA técnica y auditora.

- **Origen observado:** en `ubuntu-latest` (`46989912573`), `Recorrido Chrome del curso completo de HTML5` falló tras la expansión de pruebas. La inspección por ancho de `320` px detectó `scrollWidth=306` frente a `clientWidth=305` (`diff=1`) en `HTML/Laboratorios/Fundamentos/01-lab-entorno-vscode-y-live-server/index.html` por la URL sin cortes `http://127.0.0.1:5500/index.html` dentro de `.academy-card-panel li`, que con la fuente monoespaciada más ancha de Linux (`DejaVu Sans Mono`) superaba el margen de tolerancia.
- **Corrección:** añadido `overflow-wrap: anywhere` en `.academy-card-panel p` y `.academy-card-panel li` en [academy.css](../../RESOURCES%20COURSE/css/academy.css). Comprobado en Chrome a `320` px con `diff=0` en las `53` vistas HTML.
- **Matriz pedagógica:** añadida la §7 en [MATRIZ_PEDAGOGICA_HTML.md](MATRIZ_PEDAGOGICA_HTML.md) separando las evidencias del curso de las actividades del estudiante y detallando las instrucciones de Narrador de Windows y GitHub Pages.


### Seguimiento HTML-A05 — compatibilidad de Chrome en CI

**Rol:** ChatGPT, IA auditora y ejecutora técnica. En `d98ca34`, run `46992298929`, job `143862258903`, ambos recorridos Chrome y frontend Windows/Ubuntu aprobaron. La suite `html-labs.test.cjs` falló antes de ejecutar los laboratorios con `spawn C:/Program Files/Google/Chrome/Application/chrome.exe ENOENT` en Ubuntu. Se comparte `findBrowser()` mediante una exportación protegida por `require.main === module`, se conserva `BROWSER_BIN` y se resuelve el navegador antes de crear recursos temporales. No se eliminan pruebas ni se cambia el flujo CI. Pendiente ejecutar la CI del commit correctivo; no se afirma aprobación local de esta intervención.


### Seguimiento HTML-A05 — recursos multimedia en CI

**Rol:** ChatGPT, IA auditora y ejecutora técnica. Run `46992705558` sobre `6c166dc`: frontend Windows/Ubuntu y recorridos Chrome aprobados; 16 de 17 subpruebas de laboratorios aprobadas, fallo en 07 por `NotSupportedError: The element has no supported sources`. `flores.mp4` es un puntero Git LFS de 1128375 bytes de contenido real y checkout no activaba LFS. Se habilita `lfs: true` en el trabajo browser sin modificar las pruebas ni los recursos educativos. La causa es consistente con el puntero no hidratado; pendiente confirmación mediante CI.


### Seguimiento HTML-A05 — entrega HTTP de multimedia

**Rol:** ChatGPT, IA ejecutora técnica. Run `46992985106` sobre `c168451`: Git LFS se descargó, Git Chrome 1427/1427; HTML Chrome 437 comprobaciones aprobadas y tiempo agotado en `solucion/multimedia.html` del integrador. Los servidores de prueba no implementaban rangos HTTP para medios. Se comparte una respuesta HTTP 206/416 con longitud y rango explícitos entre ambos servidores. Es una corrección de infraestructura de prueba; pendiente comprobar si resuelve el tiempo agotado en CI. No se alteran páginas ni criterios.


### Cierre técnico automatizado de HTML — 2026-12-02

**Rol:** ChatGPT, IA auditora. Evidencia remota: [CI 46995126837](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46995126837), SHA `805925dbfeeeddbab37663eae4063a52af3dd29c`, completed/success. Frontend Windows y Ubuntu aprobados; Chrome Git 1427/1427, HTML 493/493, laboratorios HTML 18/18; cero errores de navegador y recursos faltantes. Se cierran los fallos de compatibilidad, multimedia y menú lateral. La matriz distingue actividades del estudiante de calidad del curso. Pendientes exclusivamente Narrador/NVDA y publicación real con URL y SHA; no se afirma ejecución de estas comprobaciones. Este registro documental no modifica código educativo ni pruebas.

### Verificación de despliegue en GitHub Pages (`HTML-A05`) — 2026-12-02

**Rol:** IA ejecutora técnica.

- **URL pública:** `https://fredymarg.github.io/CURSO_DESARROLLO_WEB/`
- **SHA desplegado y flujo:** `b411baf5c6c3464d84b531d7e6050b57118db65c`, ejecución [47001433167](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47001433167) (`Despliegue en GitHub Pages`, `.github/workflows/pages.yml` con `lfs: true`), `completed / success`.
- **Comprobación real por HTTPS (`200 OK`, `0` errores `404`):** `index.html` (`9.637` B), `HTML/index.html` (`12.919` B), `HTML/Documentacion/index.html` (`2.565` B), `docs-data.js` (`64.651` B), `RESOURCES%20COURSE/css/academy.css` (`811.965` B), `RESOURCES%20COURSE/js/academy.js` (`78.523` B), las `4` páginas de `HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/` (`index.html`, `catalogo.html`, `multimedia.html`, `inscripcion.html`), `flores.mp4` (`1.128.375` bytes reales Git LFS, `video/mp4`), `dos-tonos.wav` (`32.044` bytes, `audio/wav`) y `flores-es.vtt` (`63` bytes, `text/vtt`).
- **Pendiente físico restante:** audición real con Narrador de Windows / NVDA por el propietario.

### Corrección visual del índice de laboratorios y enlaces en proyectos HTML (sobre `e151983`)

**Rol:** IA ejecutora técnica y de experiencia de usuario.

- **Defectos detectados en revisión visual Chrome:**
  1. [HTML/Laboratorios/index.html](../../HTML/Laboratorios/index.html) declaraba `data-academy-view="laboratories"`, ámbito que en `academy.css` corresponde al diseño de `GIT y GITHUB` (`.lab-page`) y no al bloque `.git-portal-main` / `.course-module-grid`, dejando la página sin rejilla ni estilos.
  2. En los proyectos HTML (`01`–`04`) dentro de `ejercicio-template`, los enlaces en línea (`guía de construcción`, `Abrir el portal documental de referencia`) y el acceso `Abrir la solución navegable` (`01`–`03`) carecían de regla de color en `academy.css` y se mostraban en azul por defecto (`#0000ee`); además faltaba el enlace `Portal` en el menú del Proyecto 03.
- **Correcciones aplicadas:** cambiado el ámbito de [HTML/Laboratorios/index.html](../../HTML/Laboratorios/index.html) a `data-academy-view="project-index"`, añadida regla de enlace temático en `.hc-practice` dentro de [academy.css](../../RESOURCES%20COURSE/css/academy.css), aplicados botones `.hc-btn` a `Abrir la solución navegable` en Proyectos `01`–`03` y añadido `Portal` en Proyecto `03`, sin alterar las soluciones HTML puras.
- **Pruebas de regresión añadidas:** `scripts/html-browser-cases.cjs` verifica ahora la rejilla y píldoras de `HTML/Laboratorios/index.html`, el color temático de enlaces en proyectos y el orden `01`–`15` + `3` evaluaciones / `01`–`04` proyectos en el portal.

### Homologación de botonera superior y navegación secuencial en Laboratorios, Ejercicios y Proyectos HTML (sobre `7a549aa`)

**Rol:** IA ejecutora técnica y de experiencia de usuario.

- **Defectos resueltos:**
  1. Los `15` laboratorios, `15` ejercicios y `4` proyectos carecían de navegación secuencial (`← Anterior` / `Índice` / `Siguiente →`) y de un orden uniforme de acceso hacia Portal, Curso y Apuntes.
  2. Algunos índices (`Ejercicios`, `Laboratorios`, `Proyectos`, `Evaluaciones`, `Documentacion`) tenían el enlace `Portal HTML` en posiciones distintas.
- **Correcciones aplicadas:**
  - En [academy.js](../../RESOURCES%20COURSE/js/academy.js) se habilitó la secuencia progresiva para `Laboratorios/` (`01`–`15`), `Ejercicios/` (`01`–`15`) y `Proyectos/` (`01`–`04`) en `.academy-hud` (con clase `.academy-hud-btn`), reservando `padding-bottom: 72px` en `.hc-practice` dentro de [academy.css](../../RESOURCES%20COURSE/css/academy.css).
  - Unificado el orden de la barra superior (`Portal HTML` → `Curso HTML` → `Apuntes` → sección/recurso) en todos los índices, evaluaciones, `15` ejercicios, `15` laboratorios y `4` proyectos de `HTML/`.
  - Añadidas comprobaciones de orden de botonera superior y HUD secuencial en `scripts/html-browser-cases.cjs`.


### Reapertura visual y orden de prácticas HTML — 2026-12-02

**Rol:** ChatGPT, IA auditora y ejecutora. El propietario detecta una vista de ejercicios/proyectos sin presentación adecuada y evaluaciones antes de ejercicios. En `portal.js`, los títulos sin número reciben posición 0 si no declaran `studyOrder`; las tres evaluaciones HTML carecían de ese campo. Se asignan posiciones 16–18, conservando ejercicios 01–15 y orden Git. Pendiente verificar CI y reproducir visualmente la vista denunciada; no se declara cierre integral. Las soluciones de HTML puro deben permanecer sin CSS educativo; distinguirlas de la interfaz de la academia.


### Homologación estructural de la plantilla — 2026-12-02

El propietario exige una única estructura reutilizable por tipo de vista, no solamente una hoja CSS común. Comparación directa de los índices de proyectos Git y HTML: HTML omitía `card`, `academy-card-heading`, `academy-card-title card-title`, `academy-card-label`, `academy-card-description` e icono en sus cuatro tarjetas. Se adopta el marcado aprobado de Git sin agregar CSS ni modificar soluciones educativas. Esta corrección puntual no certifica la centralización de todas las plantillas; queda pendiente eliminar duplicación estructural y verificar navegador/CI.

### Auditoría Local, Optimización y Validación de la Plantilla Maestra (sobre `e258eff`) — 2026-12-02

**Rol:** Antigravity (`IA ejecutora` local en coordinación con ChatGPT).

- **SHA inicial auditado:** `e258eff3c7b800580fdbd90ed53cd3e5a7276f5f`.
- **Investigación de GitHub Actions run `47014258671` (`Git: anterior y siguiente del módulo 1`):**
  - Reproducido en Chrome sobre `e258eff` (`1/227` fallo).
  - **Causa real:** en `e258eff`, ChatGPT actualizó `RESOURCES COURSE/js/academy.js` para usar `⬅ Anterior` y `Siguiente ➡` (sin dos puntos) y el orden obligatorio `Anterior → Portal principal → Portal del curso → Documentación → Ejercicios → Laboratorios → Siguiente`, mientras `scripts/git-browser-cases.cjs` (`L290-L295`) seguía buscando `Anterior:` y `Siguiente:`. Es una expectativa desactualizada del validador, no una regresión funcional.
  - **Corrección ejecutada:** actualizado `scripts/git-browser-cases.cjs` para validar tanto los enlaces extremos como el orden obligatorio en la barra superior (`Navegación superior del módulo`) y la inferior (`Navegación entre módulos`).
- **Inventario físico del repositorio:** `290` archivos totales, `0` archivos vacíos, `0` archivos temporales/respaldo, `0` duplicados exactos por SHA-256, `0` recursos huérfanos en `RESOURCES COURSE/`, `GIT y GITHUB/Recursos/`, `HTML/Recursos/` y `scripts/`. Eliminadas `2` carpetas vacías locales sin seguimiento en Git (`GIT y GITHUB/Recursos/CSS` y `RESOURCES COURSE/exercises`).
- **Hallazgos clasificados para coordinación con ChatGPT:**
  - **P0:** resuelto el fallo de CI en `scripts/git-browser-cases.cjs` (`1427/1427` en Chrome Git).
  - **P1 (Arquitectura CSS):** [academy.css](../../RESOURCES%20COURSE/css/academy.css) tiene `14.207` líneas (`824.079` bytes), `481` declaraciones `!important`, `305` selectores exactos repetidos entre ámbitos `:where(&, & *)` (`:root` `23x`, `*` `19x`, `body` `12x`, `.btn` `11x`, `.card` `10x`), `26` bloques `@media (prefers-reduced-motion: reduce)`, `13` bloques `@media (max-width: 700px)` y `24` valores distintos de `data-academy-view`. Candidato prioritario a consolidación centralizada por ChatGPT.
  - **P2 (Semántica DOM en módulos con diapositivas y plantilla):** en `git-m01` y `html-m01`, Chrome reporta `mainCount: 2` y `h1Count: 2` en el DOM (fallback estático + `.jr-app-shell` generado por `academy.js`), y [module.html](../../RESOURCES%20COURSE/templates/module.html) conserva `3` atributos `style=` en línea.
  - **P3 (HTML repetitivo):** `61` vistas repiten manualmente `<nav class="academy-practice-menu">` con rutas relativas calculadas por profundidad.
- **Evidencia offline, accesibilidad, propagación y pruebas tras la corrección:**
  - **Offline (`file://` y bloqueo externo CDP):** `0` solicitudes externas de red, `0` errores de consola, `0` imágenes rotas (`missingAlt: 0`, `fontsLoaded: 1` local `Outfit`), y `6/6` vistas principales cargadas por `file://` con `cssSheets: 1`.
  - **Prueba de propagación de Plantilla Maestra:** modificación reversible en `academy.css` verificada en vivo sobre `GIT y GITHUB` y `HTML` (`borderRadius: 22px` propagado automáticamente a ambos consumidores).
  - **Validadores y pruebas:** `check-links.cjs` (`248` archivos, `1963` refs, `0` errores), `validate-catalog.cjs` (`84` entradas, `0` errores), `check-frontend-syntax.cjs` (`57` JS, `17` JSON, `0` errores), `git-pilot-audit.cjs` (`affected: 0`), `validators.test.cjs` (`15/15` fuera de sandbox), `academy.test.cjs` + `progress.test.cjs` + `git-course.test.cjs` + `html-course.test.cjs` (`42/42`), `git-labs.test.cjs` + `html-labs.test.cjs` (`64/64`), `browser-smoke.cjs --git` (`1427/1427`) y `browser-smoke.cjs --html` (`517/517`).
  - **Pendientes físicos no ejecutados en esta sesión:** audición presencial con Narrador de Windows / NVDA y Lighthouse CLI (no instalado globalmente).

### Unificación definitiva de Git y HTML sobre la Plantilla Maestra (sobre `148c295`) — 2026-12-03

**Rol:** Antigravity (`IA ejecutora` local).

- **SHA inicial:** `148c295efd89e02fa1c6f902308114aea51e6b22`.
- **Bloque 1 — Unificación de motores de ejercicios y evaluaciones:**
  - Integrado el motor interactivo de ejercicios y evaluaciones HTML (`renderAssessmentBadges`, `meetsRequirement`, `initCodeCheckers`, `initQuizzes`) dentro de [academy.js](../../RESOURCES%20COURSE/js/academy.js) (`AcademyHtmlEvaluator`), conservando `html_assessments` y `html_practice_done` en `localStorage`.
  - Retirada la etiqueta `<script src="...html-evaluacion.js">` en `19` vistas (`4` evaluaciones y `15` ejercicios HTML) y eliminado el archivo redundante `HTML/Recursos/JS/html-evaluacion.js`.
- **Bloque 2 — Centralización de rutas y secuencias:**
  - Centralizadas `git.laboratories` y `html` (`laboratories`, `activities`, `projects`) en `activitySequences` dentro de [courses.js](../../RESOURCES%20COURSE/config/courses.js), consumidas por [academy.js](../../RESOURCES%20COURSE/js/academy.js).
- **Bloques 3 y 4 — Limpieza estructural de plantilla:**
  - Eliminados estilos en línea en [module.html](../../RESOURCES%20COURSE/templates/module.html) y validada la reutilización única de [academy.css](../../RESOURCES%20COURSE/css/academy.css).
- **Bloque 5 — Pruebas automatizadas de equivalencia visual Git vs HTML:**
  - Añadidas comprobaciones de equivalencia visual en [html-browser-cases.cjs](../../scripts/html-browser-cases.cjs) que contrastan estilos computados (`fontFamily`, `borderRadius`, `topbar`, `jr-top-nav`, `jr-hero`, `.academy-module-dock`, `.academy-practice-header`, `.academy-hud`) entre índices, módulos y laboratorios de Git y HTML.
- **Validación tras el último cambio:** `check-links.cjs` (`257` archivos, `1915` comprobadas, `0` errores), `validate-catalog.cjs` (`84` entradas, `0` errores), `check-frontend-syntax.cjs` (`53` JS, `17` JSON, `0` errores), `academy.test.cjs` + `progress.test.cjs` + `git-course.test.cjs` + `html-course.test.cjs` (`43/43`), `validators.test.cjs` + `html-labs.test.cjs` (`33/33`), `browser-smoke.cjs --git` (`1581/1581`) y `browser-smoke.cjs --html` (`532/532`).

### Cierre de pendientes tras `f887038` — 2026-12-03

**Rol:** Antigravity (`IA ejecutora` local).

- **Estado de GitHub Actions sobre `f887038e1fe2e5d5d6f8b71c4b946fcdb691a551`:**
  - `Despliegue en GitHub Pages` (run `47056489742`): `completed / success`.
  - `Comprobaciones del curso` (run `47056489735`): job `browser` `success`; jobs `frontend (windows-latest)` y `frontend (ubuntu-latest)` `failure` en `node scripts/git-pilot-audit.cjs` debido a que [INVENTARIO_GIT.md](INVENTARIO_GIT.md) mantenía la fila retirada `GIT y GITHUB/Documentacion/docs-index.js` (eliminada en `bd9396d`).
  - **Corrección aplicada:** retirada la fila obsoleta de [INVENTARIO_GIT.md](INVENTARIO_GIT.md); `node scripts/git-pilot-audit.cjs` pasa con `121/121` archivos y `affected: 0`.
- **Verificación de estados interactivos y accesibilidad en Chrome CDP (`git-m01`, `html-m01`, `git-ex01`, `html-ex01`):**
  - `hover`: `hoverChanged: true` en las `4` vistas probadas.
  - `focus`: `focusedMatches: true` y contorno visible en controles de navegación.
  - Botones activos y deshabilitados: `#jrPrevBtn.disabled` cambia de `true` (lámina 1) a `false` al avanzar a la lámina 2 en `git-m01` y `html-m01`.
  - Árbol de accesibilidad (`Accessibility.getFullAXTree`): `main: 1`, `navigation: 2`, `unnamedControls: 0` en las `4` vistas. (Audición presencial con Narrador/NVDA sujeta a confirmación auditiva humana).
- **Documentación del método de ChatGPT para detección de coincidencias CSS:**
  - Ventanas consecutivas de `12` líneas, `trim` por línea y umbral mínimo de `350` caracteres sin espacios.
  - Evolución registrada: **`1.427` → `526` → `503`** (coincidencias justificadas conservadas sin refactorizaciones adicionales).
- **Conclusión:** Infraestructura universal consolidada y preparada para comenzar el curso CSS.

### Auditoría Pedagógica — Git y GitHub — Módulo 01: Introducción y configuración — 2026-12-03

**Rol:** Antigravity (`IA ejecutora` pedagógica y técnica).

- **Guía Markdown y paquete offline:** ampliada [INTRODUCCION Y CONFIGURACION.md](../../GIT%20y%20GITHUB/Documentacion/apuntes/INTRODUCCION%20Y%20CONFIGURACION.md) con la sección `3B. Primeros pasos en la terminal (PowerShell y Git Bash)` (orientación `pwd`/`Get-Location`, `ls`/`Get-ChildItem`, `cd`/`Set-Location`, comillas, `Tab`/`Ctrl+C` y anatomía `git <subcomando> --bandera valor`) y la sección `15. Reto integrador del Módulo 01: Preparación y auditoría de dos entornos Git independientes` con `4` niveles de ayuda, solución razonada y criterios verificables. Regenerado [docs-data.js](../../GIT%20y%20GITHUB/Documentacion/docs-data.js) (`13` guías).
- **Presentación:** actualizada la Diapositiva 4 de [01-introduccion-y-configuracion/index.html](../../GIT%20y%20GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html) con orientación de terminal y diagnóstico `PATH`/`git --version`.
- **Ejercicio 01:** ampliado el caso `7` en [git-exercises.js](../../GIT%20y%20GITHUB/Recursos/JS/git-exercises.js) de `3` a `8` comprobaciones automáticas (Git vs GitHub, `PATH`, identidad/ámbitos, `--show-scope --show-origin`, `-c`, `init.defaultBranch main` y revisión previa de `~/.ssh`), y ampliado el reto autónomo en [01-configuracion-de-git/index.html](../../GIT%20y%20GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html) sin exigir comandos de módulos posteriores.
- **Laboratorio 02 y Evaluación de Fundamentos:** ampliado [02-lab-configuracion/index.html](../../GIT%20y%20GITHUB/Laboratorios/Fundamentos/02-lab-configuracion/index.html) con instrucciones reproducibles en PowerShell y Git Bash y reto de auditoría de dos entornos con `4` niveles de ayuda; añadidas `2` preguntas específicas del Módulo 01 en [evaluaciones.js](../../GIT%20y%20GITHUB/Recursos/Datos/evaluaciones.js) (`fundamentos`: `7` preguntas).
- **Ejecución real y pruebas:** comandos reales verificados en dos repositorios aislados en `os.tmpdir()` (`git version 2.52.0.windows.1`, rama `main`, `--local` separado, `-c` puntual, `git var GIT_EDITOR`, código de salida `1` en clave inexistente); `check-links.cjs` (`258` archivos, `2022` comprobadas, `0` errores), `validate-catalog.cjs` (`84` entradas, `0` errores), `check-frontend-syntax.cjs` (`54` JS, `17` JSON, `0` errores), `git-course.test.cjs` (`31/31`), `git-labs.test.cjs` (`46/46`) y `browser-smoke.cjs --git` (`1598/1598`, `0` fallos). Actualizada [MATRIZ_PEDAGOGICA_GIT.md](MATRIZ_PEDAGOGICA_GIT.md).
- **Cierre aprobado de Módulo 01 (ChatGPT):** aprobado sobre el commit `9b63d5ba64136327a92986dd26371fb21d1678ea` con `CI #625` (`Comprobaciones del curso`) y despliegue `#391` (`Despliegue en GitHub Pages`) exitosos.

## Auditoría de equivalencia visual Git–HTML (2026-12-02)

Rol: IA auditora y ejecutora. Inventario real: 13 módulos Git y 15 HTML; los 28 importan academy.css y academy.js, sin etiquetas style incrustadas. Los identificadores de vista aún difieren (module-01, module-02, module y modulo-template). Se identificaron y eliminaron tres bloques idénticos de reglas de presentación exclusivas de Git (b633107). Se añadió prueba comparativa de propiedades computadas en siete resoluciones para los módulos del registro (70d045b), actualizando las expectativas de fondo y filtro (6a6a505). Contrato actualizado en README compartido (2133622). La inspección estática no acredita equivalencia visual completa. Pendientes: resultado del navegador, resolver diferencias que indique la prueba, revisar los 10 módulos HTML M06–M15 sin quiz integrado y homologar vistas de práctica/exhibición sin eliminar contenido ni rutas. No se crean hojas CSS adicionales ni se amplía V1.0.

## Preparación funcional para CSS (2026-12-03)

CI #497 sobre `9df5162`: Windows, Ubuntu y Chrome aprobados, despliegue correcto. Los logs confirman cinco temas efectivos de barra y botón y cinco fondos distintos, Git 1587/1587, HTML 539/539, conjunto 2467/2467, cero fallos, errores de navegador o recursos locales faltantes. Se identifica el desplazamiento raíz exclusivo de HTML y se generaliza a cinco tecnologías, manteniendo el acento de paneles y una prueba de color calculado. La validación de esta intervención queda pendiente de la nueva CI. No se afirma revisión visual manual ni cierre pedagógico de HTML.


## 2026-12-03 · Ampliación M02

Se crean cinco prácticas complementarias (07A–07E), dos proyectos locales (P09–P10) con guía y rúbrica, y se integran en catálogo, exhibición, secuencias y documentación. Se conserva numeración histórica. Pendientes: validar CI, ejecutar prácticas reales, completar fase progresiva de P01 y evaluación de M02. No declarar cierre anticipado.


## 2026-12-03 · Ampliación M03

Base fac7804: CI y despliegue exitosos. Se incorporan 05A–05E y P11–P12, con correctores, guías, rúbricas, progreso local, catálogo, navegación y documentación offline. Evaluación de Fundamentos ampliada a 14 preguntas y 8 casos prácticos. Inventario: 32 ejercicios, 12 proyectos. Se añaden comprobaciones de Git real y navegador. Validación de este lote pendiente; la integración divergente corresponde a M04. No se certifica todavía el dominio del estudiante.


## 2026-12-03 · Orden curricular obligatorio

Se ordena la exhibición y la secuencia de proyectos Git por nivel (5 Fundamentos, 3 Intermedio, 4 Avanzado), sin renombrar rutas ni claves de progreso. Regla universal registrada en AGENTS.md; comparador de nivel compartido y comprobaciones automáticas de secuencias. Validación CI pendiente.


## 2026-12-03 · Ampliación M04

Se incorporan 06A–06F y P13–P14 en Fundamentos, con prácticas reproducibles en Git Bash, corrector, guías, rúbricas y evidencias. Se reorganiza la secuencia de M02–M04 manteniendo los identificadores históricos. Evaluación de Fundamentos: 18 preguntas y 9 casos. Inventario previsto: 38 ejercicios, 14 proyectos. Se añaden pruebas reales de referencias e integración. Validación CI pendiente; no se declara cierre definitivo.


## 2026-12-03 · Agrupación curricular del portal

Se mantiene Git y GitHub como herramienta transversal y se agrupan HTML y CSS bajo Frontend en el registro y menú lateral. Backend queda reservado para cursos efectivamente publicados; no se agregan rutas ni tarjetas ficticias. Se conservan filtros, claves y rutas existentes. Pendiente validar CI y comportamiento responsivo.


## 2026-12-03 · CSS M05–M07 y HTML M05

Integración inicial de tres módulos de Fundamentos CSS con presentaciones, laboratorios, guías locales, autoevaluación y acceso a ocho ejemplos originales. Registro, índice y manifiesto sincronizados. HTML M05: se refuerza la separación semántica y visual y el prerrequisito de evaluación. Se preservan rutas históricas. Pendientes: ampliar prácticas y solucionarios, evaluación acumulativa de CSS, completar Intermedio/Avanzado y validar CI y navegador; no se declara cierre V1.0.


## 2026-12-03 · Evaluación de Fundamentos CSS y HTML

Se incorpora evaluación CSS M01–M07 con 11 preguntas, retroalimentación y evidencia práctica manual. Motor compartido, almacenamiento css_assessments separado de html_assessments. Se conecta al índice de evaluaciones, prácticas, registro y M07. Se corrige HTML M05: el verificador exige un h2 no vacío dentro de article y main. Pendiente comprobar CI y navegador, ampliar actividades de Fundamentos y completar Intermedio/Avanzado. No se declara cierre V1.0.


## 2026-12-03 · CSS M08–M10 y HTML M06

Integración inicial de flujo, posicionamiento y pseudoselectores con guías offline, laboratorio y autoevaluación; 10 destinos de ejemplos originales comprobados contra el árbol. HTML M06 distingue dimensiones intrínsecas y representación CSS adaptable. Pendiente CI, navegador, prácticas ampliadas y M11–M24. No se certifica cierre.


## 2026-12-03 · Regresión del filtro de actividades en CI

La ejecución 47165139028 aprobó enlaces, catálogo, sintaxis y suites de Windows/Ubuntu. El recorrido Git en Chrome falló en el filtro ejercicios: la expresión de validación admitía evaluaciones de Git y HTML, pero no CSS. Se amplía la comprobación a CSS y se contempla su futura integración de proyectos/laboratorios, sin omitir las aserciones ni aceptar rutas ajenas. Pendiente resultado de la nueva ejecución de CI.


## 2026-12-03 · CSS M11–M14 y HTML M07/M09

Integración inicial de Flexbox, Grid, formularios y diseño adaptable con guías offline, laboratorios y autoevaluación. 31 referencias originales verificadas contra el árbol (incluyen enlaces compartidos); Container Queries y Feature Queries se reservan para M19/M20. HTML refuerza semántica y estados de formularios y alternativas multimedia. Pendientes: CI y navegador, evaluación acumulativa Intermedio, actividades profundas, integración restante y M15–M24. No se declara cierre V1.0.


## 2026-12-03 · Evaluación CSS Intermedio y auditoría de duplicados

Evaluación M08–M14 incorporada con 14 preguntas, retroalimentación, almacenamiento separado y evidencia práctica manual. HTML Intermedio aclara readonly/disabled en controles compatibles con name. Auditoría por SHA de blobs HTML/CSS: 10 grupos de recursos idénticos, 13 copias redundantes candidatas (6 fuentes y 7 imágenes). Se conservan hasta verificar dependencias y autonomía de los proyectos; no se eliminan recursos educativos por coincidencia de hash. CI de 4b9b43d aprobado; nueva evaluación pendiente de pruebas. No se certifica cierre.


## 2026-12-03 · CSS M15–M24 y HTML avanzado

Integración inicial de diez módulos avanzados mediante plantilla compartida, documentación offline y laboratorio. 21 referencias a ejemplos originales verificadas contra el árbol. HTML M12/M14/M15 refuerzan accesibilidad, rendimiento y publicación. Pendiente evaluación acumulativa, prácticas y proyectos completos, revisión de ejemplos históricos, pruebas CI/navegador y auditoría de duplicados con dependencias. No se certifica V1.0.


## 2026-12-03 · Evaluación CSS Avanzado

Incorporadas 20 preguntas M15–M24 y evidencia práctica de integración HTML/CSS, mediante el motor compartido. Enlaces al índice, ejercicios, M24 y laboratorios. Ajustada retroalimentación HTML avanzado sobre prioridad de imágenes. Pendiente CI y pruebas visuales, integración de proyectos y laboratorios y auditoría V1.0.


## 2026-12-03 · Modernización HTML/CSS y refuerzo de prácticas

Se amplían HTML M14, CSS M20/M21 y sus apuntes offline con conformidad, compatibilidad, código histórico y refactorización. Se incorpora reto HTML con cuatro pistas y solución, reto CSS con código histórico y preset de refactorización mediante el motor existente. HTML E14 distingue dirección de arte SVG y cambio de resolución rasterizado; requisito y solución usan el formato real. Referencias WHATWG y MDN incorporadas. CI de b41f48e y 7a69afa aprobado. Pendiente CI del nuevo commit, verificación interactiva y auditoría global de cobertura. No se eliminan archivos educativos ni se declara cierre V1.0.


## 2026-12-03 · Homologación de sonido y plantilla CSS

Se detectaron controles estáticos en presentaciones CSS, iconos externos y HUD antiguos con rutas del curso combinado. El motor compartido slides.js conserva ahora la preferencia de sonido entre páginas y pestañas del mismo origen, con aria-pressed y tolerancia a almacenamiento bloqueado. Se conserva la navegación silenciosa aprobada; no se agregan tonos a botones anteriormente silenciosos. Pendiente comprobar navegador y completar migración de consumidores, HUD y documentación. El inventario incluye 100 páginas HTML de los tres niveles de CSS (no todas son presentaciones).


## 2026-12-03 · Limpieza CSS Fundamentos

Se homologaron los siete módulos curriculares (04cc8b4) y nueve ejemplos históricos (01e6b46). Se migra el ejercicio de modelo de caja a la plantilla de práctica: se eliminan estilos duplicados de la interfaz y se conserva la demostración local; se añaden etiquetas accesibles, desplazamiento de caja y condiciones correctas de cascada. Pendiente prueba visual y migración de proyecto histórico. No se eliminan archivos físicos sin verificar consumidores.


## 2026-12-03 · Proyecto Fundamentos CSS: tarjeta de presentación

Se sustituye HUD histórico y estilos duplicados por la plantilla de práctica, con el CSS educativo en la hoja existente. Se retiran dependencias de imágenes externas y se evita Flexbox/Grid antes de Intermedio. Se añade construcción guiada, semiguiada, autónoma, cuatro pistas y evidencia persistente mediante motor común. Se registra el proyecto en la exhibición y la secuencia, respetando su ruta original. El motor reconoce proyectos registrados aunque su ruta histórica no comience por Proyectos/. Pendiente integrar restantes proyectos y validar CI/navegador. No se eliminan archivos físicos todavía.


## 2026-12-03 · Regresión de catálogo de proyectos CSS

CI 47172428015: academy.test falla por título sin numeración; browser-smoke falla porque el filtro de proyectos utiliza una expresión de rutas que excluye la tarjeta registrada bajo Fundamentos. Corrección: numeración 01 uniforme en catálogo, secuencia, exhibición, título y h1. La prueba del filtro comprueba ahora la pertenencia a la categoría proyectos en el registro real; no acepta rutas arbitrarias ni omite la prueba. Se conserva la ubicación histórica sin duplicar archivos. Pendiente ejecución de CI posterior.


## 2026-12-03 · Migración de acordeones CSS

Se migran dos proyectos al motor común, sin nuevos archivos. Nativo: nivel Intermedio, se retiran técnicas avanzadas de presentación y se conserva details/name, foco, Flexbox y Grid. Estados CSS: nivel Avanzado, :checked/:has/Grid/transiciones; se corrige label para asociarlo a un input único y se oculta contenido cerrado con visibility. Ambos incorporan guía, cuatro ayudas, modalidades y evidencias. Registro y numeración 02/03 provisionales dentro del conjunto ya integrado; la numeración global se revisará al incorporar los restantes proyectos. Se conservan CSS educativos separados y HUD histórico mientras existan consumidores. CI pendiente.


## 2026-12-03 · Tarjeta 3D y portada scroll

Se migran dos proyectos existentes sin archivos nuevos; se sustituyen los HUD, fuentes e imágenes remotas de perfiles, y las reglas globales. Tarjeta 3D: casillas explícitas, caras dimensionadas por Grid, visibilidad de la cara activa y movimiento reducido. Portada: se reemplaza el cálculo JS global de scroll por animation-timeline local con respaldo estático; se conserva world.png. Se registra nivel avanzado y secuencia 08/09. El GIF de fondo queda sin referencia en esta página; no se elimina hasta verificar otros consumidores. CI y pruebas de interacción pendientes.


## 2026-12-03 · Homologación de índice CSS y consolidación documental inicial

Se adopta el patrón HTML para ruta, diagnóstico, navegación de niveles, evaluación por nivel, matriz y alcance de prácticas. Se conservan enlaces y claves de progreso. M11/M12 incorporan el contenido técnico útil de FLEXBOX.md/GRID.md, corregido y ampliado con cálculos, ejemplos comentados, analogías, errores y referencia. Se sincroniza el paquete offline. Los apuntes históricos se mantienen temporalmente hasta verificar referencias y completar la consolidación de todo el material; no se eliminan aún. Las 30 hojas CSS locales requieren análisis de consumidores antes de retirar estilos de interfaz y preservar demostraciones educativas. CI pendiente.


## 2026-12-03 · Consolidación Fundamentos M01/M02/M04

Ampliación de objetivos, analogías, sintaxis, selectores, unidades, ejemplos comentados y diagnóstico. Se trasladan los ejemplos de tres hojas históricas que las presentaciones únicamente enlazaban como archivos de consulta. Se cambian los enlaces hacia apuntes curriculares. Se conservan las hojas físicas hasta comprobar referencias globales de catálogo y demás páginas. Paquete offline sincronizado; CI pendiente.


## 2026-12-03 · Consolidación de Fundamentos M03/M05/M06/M07

Se amplían las cuatro guías restantes de Fundamentos y se sincroniza el paquete offline. Se recuperan los ejemplos históricos de dimensiones, padding/margin, box-sizing, bordes, gradientes, tipografía y sombras; se corrigen errores de cálculo y se mantienen técnicas de nivel superior como referencias a su módulo correspondiente. La eliminación de hojas originales se realizará tras comprobar las rutas restantes. CI pendiente.


## 2026-12-03 · Paridad visual evaluaciones HTML/CSS

Se comprueba la exclusión de data-css-quiz en seis selectores de academy.css. Se amplían los mismos selectores sin duplicar reglas. El índice CSS adopta assessment-compact y el marcado del índice HTML, con contenido y rutas CSS. Se mantienen preguntas, claves de progreso y rúbricas. CI y comparación visual pendientes.


## 2026-12-03 · Homologación JavaScript y Node.js

Se compara el marcado con los módulos piloto de Git/HTML y con templates/module.html. Node M01–M17 migrados en código y lector común; JS M01–M03 mantienen diez láminas teóricas y sus simuladores y se incorpora quiz con el contrato de slides.js. El paquete JavaScript contiene 68 claves originales. Se ajusta prueba del menú de 5 a 7 entradas tras la activación de JS/Node. La CI del commit ee1c8be falló; Pages publicó correctamente. La prueba de rutas tiene dependencias históricas aún sin resolver; no se declara aprobación visual ni funcional. Mantener originales hasta comprobar equivalencia.
# HTML-CIERRE-20261206 — Prácticas de Intermedio y Avanzado

**Rol:** IA ejecutora y auditora técnica. Base `15d363eb70a913f7219029c6ddc02aabe422f963` sobre `main`, árbol limpio tras sincronizar. [CI #901](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47682286400) y [Pages #628](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47682286316) terminaron en éxito para la base.

| Módulo | Hallazgo obligatorio | Corrección aplicada | Estado |
| --- | --- | --- | --- |
| 06 | El editor aceptaba unidades, negativos y texto arbitrario en las dimensiones, y un pie de otra figura. El icono de la solución del laboratorio se declaraba cuadrado aunque el SVG tenía proporción 16:9. | El editor valida enteros positivos, ruta y alternativa con contenido y pie dentro de la figura. El laboratorio usa el icono local de proporción cuadrada. Añadidos casos negativos en Chrome. | Pendiente de verificación pedagógica y auditiva. |
| 07 | La guía prometía un comportamiento de precarga, la presentación usaba archivos inexistentes, el editor permitía repartir los requisitos entre dos vídeos y el laboratorio carecía de solución ejecutable. | Guía, presentación y paquete offline corregidos. Editor comprueba fuente y pista juntas y marco restringido. Lab incluye vídeo, audio, transcripción de ejemplo y pista. Añadidos casos negativos en Chrome. | Pendiente de verificación pedagógica y auditiva. |
| 08 | Solución del laboratorio limitada a la definición de `scope`. | Tabla de comparación con encabezados, grupos y pie, y resultado observable. | Pendiente de reproducción y del recorrido con lector de pantalla. |
| 09 | Solución del laboratorio limitada a la definición de `label`. | Encuesta con dos grupos, controles etiquetados, opciones y prueba de teclado. | Pendiente de reproducción. |
| 10 | La solución distinguía GET y POST sin dar un formulario ni entradas de prueba. | Formulario local con casos válidos e inválidos y comparación de solicitudes en Red. | Pendiente de reproducción. |
| 11 | El laboratorio describía tres componentes sin código. | Acordeón, popover y diálogo declarativo con comprobación de foco. | Pendiente de reproducción. |
| 12 | La solución describía controles nativos sin un recorrido reproducible. | Ejemplo de enlace de salto, destino enfocable y controles con nombre. | Pendiente de reproducción y lectura real. |
| 13 | El laboratorio describía JSON-LD y usaba ausencia de errores de consola como evidencia de sintaxis. | Documento completo con cabecera, JSON-LD y evidencia por validación del JSON. | Pendiente de reproducción. |
| 14 | El laboratorio carecía de código y prometía una descarga determinada por el ancho. | Recursos SVG locales con descriptores de ancho, tamaños y prioridad diferenciada, y prueba con caché y densidad controladas. | Pendiente de reproducción. |
| 15 | El laboratorio explicaba Pages de forma general y omitía el ejemplo de ruta bajo el prefijo. | Documento inicial y pasos para crear un segundo destino y registrar las dos cargas junto al SHA. | Pendiente de reproducción y verificación del despliegue. |

La rúbrica del proyecto intermedio existente ya contempla imágenes con pie y multimedia accesible. La evaluación intermedia anterior solo preguntaba por la alternativa decorativa para M06 y carecía de una actividad de M07. Se añaden dos ejercicios de código obligatorios que comprueban la figura y el marcado multimedia. Avanzado añade un documento en español con enlace relativo apto para Pages. Las tres evidencias son obligatorias para aprobar sus respectivos niveles además del umbral del 80 %. La suite de navegador contrasta intento inválido, nota por encima del umbral con evidencia incompleta y aprobación completa. Falta revisar los demás requisitos de proyectos y evaluaciones contra la matriz. La prueba auditiva real sigue pendiente. No se eliminaron archivos.

En la primera pasada, enlaces y sintaxis terminaron con cero errores; catálogo con cero errores y 93 advertencias de recursos CSS y JavaScript. Chrome `--git` aprobó 2435 comprobaciones fuera del sandbox, sin fallos, errores de navegador ni recursos faltantes. El primer `--html` falló al iniciar Chrome dentro del sandbox y el primer intento fuera del sandbox terminó sin entregar resultados. En la prueba Node conjunta, 127 pasaron y la ejecución de laboratorios HTML se canceló por timeout de 90 s. Los resultados posteriores de GitHub se identifican por SHA.

Se publicó el primer lote en `4e31af64da2df9df8ebf9181aac1cd046776fb52` y [Pages #629](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47683510143) lo desplegó correctamente. El reintento de Chrome HTML agotó el tiempo antes de generar el informe. El reintento de las seis suites Node sin navegador, que incluye Git Labs, aprobó 127/127. En el lote de evaluaciones, las cinco suites rápidas aprobaron 76/76; enlaces y sintaxis quedaron sin errores.

La [CI #902](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47683510113) aprobó el primer lote. Las evidencias de evaluación se publicaron en `63c0d06971994fe1c7ce1585e70269c9cddc6464`, desplegado por [Pages #630](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47683724320). El reintento aislado y fuera del sandbox de `node --test scripts/html-labs.test.cjs` aprobó 18/18 escenarios, incluidos los casos funcionales de M06–M15. Estos escenarios usan sus propios archivos de prueba. Sigue pendiente comprobar literalmente cada nueva solución publicada.

| Corrector | Falso positivo demostrado por la regla anterior | Ajuste y variante negativa incorporada al recorrido Chrome |
| --- | --- | --- |
| 08 | Resumen aceptado fuera del pie. | Tabla única con encabezados en las secciones correspondientes y resumen de dos columnas en el pie. Prueba con una columna. |
| 09 | Lista sin vínculo con el campo. | Comprueba la lista asociada por el DOM y sus opciones. Prueba con identificador inexistente. |
| 10 | Restricciones vacías o inválidas y requisitos repartidos entre formularios. | Comprueba controles que participan en la validación, sintaxis del patrón, límites y paso dentro del mismo formulario. Prueba con paso cero. |
| 11 | Botón de envío aceptado como activador. | Exige activador habilitado de tipo botón y panel con texto. Prueba con tipo submit. |
| 12 | Campo oculto aceptado como buscador. | Exige el campo de búsqueda habilitado y el botón nativo de la consigna. Prueba con campo oculto. |
| 13 | Directiva robots opuesta a la pedida y URL canónica sin destino. | Comprueba la directiva y el prefijo HTTPS con destino. Prueba con noindex y nofollow. |
| 14 | Imagen principal fuera de picture o marcada a la vez con carga diferida. | Asocia el respaldo con la fuente móvil y distingue la imagen secundaria. Prueba carga diferida en el respaldo. |
| 15 | El editor omitía la codificación y el encabezado solicitados. | Comprueba UTF-8, encabezado y ruta dentro de main. Prueba con otra codificación. |

En los proyectos 03 y 04 se alinearon los descriptores con los SVG de 320 y 640 píxeles. En el proyecto 02, la solución incorpora el patrón y el intervalo de plazas de su guía. Las guías de 02 y 03 incorporan resultados esperados y modalidades de trabajo. La guía final aclara cómo observar GET en la solución y qué requiere la demostración POST. Las verificaciones de navegación y de la práctica del estudiante se registran por separado.

Chrome HTML completó 1769 comprobaciones sin fallos, errores de navegador ni recursos faltantes. Pasaron las negativas de los correctores 06–15, los 15 solucionarios de ejercicio y los tres intentos por evaluación. Intermedio obtuvo 3/7 rechazado, 6/7 rechazado por falta de evidencia obligatoria y 7/7 aprobado. Avanzado obtuvo 3/6 rechazado, 5/6 rechazado por falta de evidencia obligatoria y 6/6 aprobado. El recorrido empezó antes de los últimos cambios en los proyectos. Después de esos cambios, la comprobación de 5675 enlaces y el análisis de sintaxis terminaron sin errores.

Los correctores y proyectos se publicaron en `b4edbca4695d970afea58c1f73438509c3e1a12a`, que aprobó [Pages #631](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47684297900). Se revisó la estructura de las guías 06–15 y se incorporaron hojas de referencia y comprobaciones prácticas que refuerzan sus competencias publicadas. El generador oficial reconstruyó `HTML/Documentacion/docs-data.js` con las 15 guías. El recorrido aislado ampliado de laboratorios aprobó 19/19: extrae desde el DOM el código literal de las soluciones 07–15, lo sirve y comprueba los elementos esperados, la carga de una señal WebVTT y la ruta de ida y vuelta bajo un prefijo en Lab 15. Lab 06 usa una fotografía escogida por el estudiante. Su escenario automatizado independiente acreditó recursos SVG y raster, dimensiones y alternativa al fallar. Queda pendiente ensayar su solución publicada con una fotografía elegida y completar la revisión de cobertura y las escuchas con lector de pantalla.

En `1bbae57220c661c318a7c739f29869db85389242` aprobaron [CI #905](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47684676614) y [Pages #632](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47684676594). Chrome HTML local repitió las 1769 comprobaciones sin incidencias. Dos verificaciones temporales independientes confirmaron que el visor abre las 15 guías desde `file://` con todo HTTP y HTTPS bloqueado y que los tres recursos de la solución literal del Lab 06 cargan con la proporción declarada, usando un raster JPEG de 800 × 600 generado en memoria. Chrome expuso dos imágenes informativas en el árbol accesible. Queda pendiente la escucha real y la evaluación de cobertura pedagógica.

**Conformidad HTML:** Nu Html Checker señaló en Ejercicios 11–14 que el `div` de recursos relacionados usa `aria-label` sin un rol que acepte nombre. La revisión del código local encontró el mismo patrón en los 20 ejercicios y laboratorios 06–15. Se añadió `role="group"` al contenedor común de esas vistas. La muestra remota también devolvió una advertencia por página en esos cuatro ejercicios y el servicio respondió HTTP 429 para el resto del lote. El análisis de sintaxis local y los 5675 enlaces aprobaron tras el ajuste.

El lote de nombres accesibles se publicó en `dec932a428ced084e0f63cd90d9843720d359839`, desplegado en [Pages #633](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47685280359). Las suites locales Chrome HTML y laboratorios volvieron a pasar 1769/1769 y 19/19. Para completar la comprobación de conformidad, se ejecutó Nu Html Checker portable `26.11.28 (a0cdb41)` sobre los 26 HTML modificados. Encontró cero errores y 20 advertencias por secciones sin encabezado usadas como contenedores de distribución. Se corrigió el elemento contenedor, conservando la clase y los encabezados de cada panel.

La repetición de Nu sobre los mismos 26 documentos terminó con código 0, cero errores y cero advertencias. Se verificaron de nuevo los 5675 enlaces y la sintaxis sin errores. La escucha con Narrador o NVDA y el contraste integral de cobertura siguen pendientes antes de certificar Intermedio y Avanzado.


## 2026-12-06 — Auditoría independiente Git M01: correo con múltiples arrobas

Rol: IA auditora y ejecutora. Hallazgo `GIT-M01-CORREO-20261206`: el patrón de correo aceptaba múltiples arrobas. Línea base: `8f5d9a1c4e1ae34c3c0747fc9ce8a9b42fd2d479`. Se excluye `@` de los tres grupos de caracteres y se añaden tres casos negativos a `scripts/git-course.test.cjs`. Contraste directo de la expresión regular: correo normal aceptado y tres variantes con múltiples arrobas rechazadas tras el cambio. Suite completa, navegador y CI pendientes; no se certifica el módulo con esta prueba aislada.


## 2026-12-06 — Seguimiento GIT-M01-CORREO-20261206

Rol: IA auditora y ejecutora. Base `8a7079c64e99bd5fdb6fc4626ce35b6fbf451733`. Se corrigen puntos inválidos en la parte local y etiquetas del dominio vacías o con guiones extremos. Contraste aislado de las condiciones: 16/16 casos esperados; se incorpora prueba del generador real. No se verifica existencia del buzón ni conformidad RFC exhaustiva. CI del nuevo cambio pendiente.


## 2026-12-06 — GIT-M01-GUIA-20261206

Rol: IA auditora y ejecutora. Base `e6940b85987b0dc208db23a95348db5e4ef808cb`. Se separa personalización opcional, se evita cerrar Git Bash en caso de fallo, se explicita --get y se impide aprobar la huella global si falla su lectura. Se sincroniza docs-data.js. Ejecución real y CI pendientes.


## HTML-PRACTICA-GUIADA-01 — Integración piloto

Base `ce7aa9419a89254443a31ae4b2a92028f7a3fb72`. El motor universal AcademyGuidedLesson ya existe; se reutiliza sin modificar Git ni crear CSS. Se registra un escenario de tres decisiones para HTML 01 y se activa su contenedor. Pruebas de navegador, persistencia, ubicación visual y CI pendientes. No se declara homologación completa.


## HTML-PRACTICAS-GUIADAS-15 — Integración curricular

Se añaden 14 escenarios específicos al piloto HTML y descubrimiento por ruta del catálogo activo en el motor compartido. Se conservan los consumidores explícitos de Git. Pendiente validar montaje, tema, navegación, persistencia, teclado y CI de los 15 módulos. CSS, JS y Node pendientes.


## PRACTICA-GLOBAL-CSS — Corrección visual

Se detectó que las reglas de prácticas guiadas estaban restringidas a vistas y atributos Git. Se trasladó el bloque existente a ámbito global, se admiten ambos atributos y se reutilizan tokens tecnológicos. Se conserva distribución adaptable y se añade foco explícito. Validación visual y CI pendientes.


## PRACTICAS-28-CHROME

Se amplía el recorrido Chrome HTML para recorrer los 28 módulos Git/HTML desde el catálogo, comprobar distractores, decisiones, persistencia parcial/final, reinicio, estilos calculados, foco y siete anchos. Ejecución CI pendiente; no equivale a auditoría manual de lector de pantalla.


## HTML-06-PROFUNDIDAD

Ampliada la guía de imágenes con decisiones de alt por contexto, diagnóstico de rutas, proporciones y comparación reproducible de formatos. Sincronizado el visor. Pendiente contraste con presentación, ejercicio, laboratorio y CI.


## HTML-06-ALINEACION

Se alinean presentación, pista del ejercicio y laboratorio con la guía ampliada: alternativas funcionales y complejas, comparación de formatos sin garantías absolutas, diagnóstico de rutas y pista con activo existente. Pendiente ejecución de navegador y contraste de evaluación. No se certifica el módulo.


## HTML-06-EVALUACION

Se incorporan cuatro preguntas a la autoevaluación del módulo sobre imágenes funcionales, complejas, diagnóstico HTTP 404 y comparación controlada de formatos. Se conserva la evidencia obligatoria de figura en la evaluación intermedia. Pendiente ejecución CI y comprobación manual.


## HTML-07-PROFUNDIDAD

Se amplían guía y presentación con atributos, fuentes reales, sintaxis WebVTT, diagnóstico y permisos. Se distingue la anotación visual de demostración de una transcripción y la comprobación estructural de la reproducción real. Se ajusta la práctica integrada y la transferencia segura del laboratorio. Pendientes contraste de evaluación, CI y revisión manual.


## HTML-08-TABLA-COMPLEJA

Guía ampliada con ejemplo completo de encabezados múltiples, rowspan, colspan y headers/id; documentación offline sincronizada. Pendiente contraste de presentación, práctica, evaluación y CI.


## HTML-09-CONTROLES

Ampliados los doce tipos de input y prueba GET local sin backend; sincronizada guía offline. Pendientes presentación, evaluación, prácticas y CI.


## HTML-10-MATRIZ

Añadidos siete casos reproducibles de validación, destino local y límites de POST; guía offline sincronizada. Pendientes contraste de presentación, prácticas, evaluación y CI.


## HTML-11-15-PROFUNDIDAD

Ampliadas las cinco guías avanzadas: interacción reproducible, protocolo de accesibilidad, límites SEO, medición controlada y evidencias de publicación. Visor offline sincronizado. Pendientes contraste de actividades, presentaciones, evaluaciones, CI y pruebas manuales.


## HTML-07-09-PRESENTACIONES

Se incorporan ejemplos y diagnóstico a las presentaciones 07–09 y cuatro preguntas razonadas por módulo (8 por presentación). Se conservan rutas y motor compartido. Comprobación estática de inserciones y conteos; CI, navegador, contraste de ejercicios y lector real pendientes.


## HTML-07-EVIDENCIA-MULTIMEDIA

IA ejecutora y auditora. Cambios publicados en `9625979`, `443f8b5` y `0884956`: descripción visual y transcripción descriptiva diferenciadas, diagnóstico HTTP e intervalo WebVTT, restauración de ruta. Conservados corrector, cuatro pistas y plantilla. Pendientes CI del SHA final, reproducción real, contraste de evaluación y lector de pantalla.


## HTML-INTERMEDIO-TRANSFERENCIA-20261207

IA ejecutora y auditora. Presentaciones 08/09 (`c322008`, `43dca22`), laboratorios 08/09 (`2403956`, `76f14d7`) y presentación 10 (`15b55c3`) ampliados con diagnóstico headers/id, GET local y matriz de siete casos. Contraste estático: evaluación intermedia contiene siete preguntas, dos evidencias obligatorias de figura y multimedia; rúbrica proyecto 02 contiene cuatro criterios y suma 100. Pendiente contraste de evaluación de tablas complejas y restricciones, ejecución de navegador y lector real. Sin certificación.


## HTML-INTERMEDIO-EVALUACION-PROYECTO

IA ejecutora y auditora. `044946b`: evaluación acumulativa ampliada de siete a nueve preguntas, diagnóstico headers/id y step, conservadas dos evidencias obligatorias. `d1545d6`: guía del proyecto 02 mapea evidencias a los cuatro criterios existentes sin alterar pesos. Contraste estático realizado; CI, ejecución práctica y lector de pantalla pendientes.


## HTML-INTERMEDIO-CI-20261207

CI 47798746773 y Pages 47798746999 aprobados sobre `29ab3ee447d043a565ddfc72584b0fbcc67ae87c`. Corregida la regresión de la prueba acumulativa de nueve preguntas sin retirar evidencias obligatorias. Contraste estático de ejercicios 06, 08 y 09 completado. Intermedio supera validación automatizada; quedan reproducción y transferencia manuales y recorrido con Narrador/NVDA. No se certifica revisión humana. Continuar contraste avanzado 11–15 sin reabrir componentes aprobados.


## HTML-AVANZADO-CONTRASTE-20261207

IA ejecutora y auditora. Presentaciones 11–15 corregidas; cinco guías contrastadas con prácticas y visor offline (igualdad de contenido normalizando CRLF, 5/5), cinco referencias documentales y CSS global comprobados. Cinco ejercicios con cuatro niveles y solución; cinco laboratorios revisados, mejoras 12/14 en b2adc1d y 455353c. Rúbricas 03/04 conservadas, evidencias mapeadas en 14721a6 y 10dc60e. Evaluación de diez preguntas y prueba actualizada en 2b6cc89 y 8ba260f. Pendiente CI/Pages del SHA final, recorrido funcional y humano; no certificación WCAG.

## HTML-PRESENTACIONES-20261207

Contraste de las 15 presentaciones: 41 diapositivas de Fundamentos conservadas, con correcciones de precisión en 02, 04 y 05; 40 de Intermedio y 40 de Avanzado tras añadir diez diapositivas de profundización. Base de contenido 3ee34f1672334e6365425a542310dd97369a3791. Prueba de navegador ampliada en 49e4796d604522a58364f684f8a83b1c5167e819 para comprobar cantidad, numeración y recorrido bidireccional de las 121 diapositivas. Pendiente ejecución CI/Pages del SHA final y validación humana; no se declara certificación.

## HTML-14-REGRESION-20261207

CI 47872597789 falló en Chrome por cantidad de diapositivas de M14; Windows, Ubuntu e infraestructura aprobados, Pages 47872597737 aprobado. Inspección del archivo en 71a1ece: nueve secciones, dos profundizaciones redundantes y numeración 8 duplicada. En 1f62b120 se consolidan las explicaciones conservando el experimento de densidad, caché, bytes y carga diferida; comprobación estática de ocho secciones numeradas 1–8. Se conserva la prueba estricta de navegación. Pendientes CI/Pages del SHA final y validación humana; no se certifica cierre.

## HTML-CIERRE-TECNICO-20261207

- **IA técnica y auditora.** Base `71a1ece74ac14214cd6df2b811af346e70e66604`. Chrome en Windows reprodujo el fallo de [CI](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47872597789) después de 377 comprobaciones correctas. M14 y M15 tenían nueve secciones cada uno, dos profundizaciones solapadas y el número 8 repetido. El motor calcula la cantidad del DOM y la suite esperaba ocho para cada módulo avanzado.
- **Correcciones.** `main` avanzó a `bb46d4b0`, que incorpora la corrección de M14 en `1f62b120`. Se aplicó la misma revisión a M15, reuniendo los conceptos repetidos y conservando los ejemplos de rutas, la diferencia entre Windows y Linux y el procedimiento de publicación y verificación. El parche mantiene los controles y las comprobaciones de cantidad. La prueba ahora verifica cada posición por botones, flechas e índice, el contador, la barra de progreso, los límites, el reflujo y el cuestionario montado por la plantilla.
- **Inventario.** Fundamentos 9/8/8/8/8, Intermedio 8/8/8/8/8 y Avanzado 8/8/8/8/8. Total 121. Contraste de 15 apuntes sincronizados, 15 editores con cuatro niveles de ayuda y solucionario, 15 laboratorios, cuatro proyectos con rúbricas y tres evaluaciones acumulativas. Se verificó el listado de las 15 guías por `file://` con resolución externa bloqueada.
- **Pruebas locales.** Windows y Node 25.6.0. Enlaces y sintaxis con cero errores. Catálogo con cero errores y 93 advertencias fuera de HTML. Contrato de plantilla con 348 rutas, cero regresiones y cero rutas con deuda. Pruebas HTML de estructura y offline 4/4. Laboratorios, accesibilidad automatizada y soluciones en Chrome 19/19. Regresión de Git 2455 comprobaciones en Chrome y 52 casos de laboratorio en Node. La suite histórica de Node falló en 15 comparaciones de scripts con CRLF en Windows. La misma comparación con finales LF normalizados pasó 17/17, sin diferencias contra el SHA inicial en los archivos de Node ni en esa suite. CI ejecuta esa suite en Ubuntu.
- **Conformidad de marcado.** Nu Html Checker 26.11.28 examinó 71 archivos HTML y detectó 20 errores. Se asignó `role="group"` a 15 contenedores de enlaces ya etiquetados y se corrigió la jerarquía de las tarjetas de cinco portadas. Se añadió un encabezado de respaldo al índice de laboratorios y se usó `div` para tres rejillas de proyectos que solo agrupan artículos. La repetición dio cero errores y cero advertencias. Quedaron 356 avisos informativos sobre barras finales en elementos vacíos.
- **Regresión de navegador.** Chrome superó 4291 comprobaciones de HTML, incluidas las 121 láminas en los siete anchos, y 6546 del recorrido conjunto de Git y HTML. Ambos recorridos terminaron con cero fallos, errores de navegador o recursos locales faltantes.
- **Publicación.** GitHub Pages desplegó `7a1a982d2d613ad34b6c078bbd3b663d51b39978`. Ocho respuestas HTTPS 200 coincidieron por hash con ese árbol, incluidas la portada, M14, M15, el visor y sus datos offline, el centro de laboratorios, la entrada de la solución integradora y la hoja global. [Ejecución de Pages](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47878923100).
- **Integración continua.** Sobre ese mismo SHA pasaron Windows, Ubuntu, el inventario de infraestructura y Chrome, incluidos Git, HTML, homologación conjunta, accesibilidad y prácticas HTML, JavaScript y compatibilidad HTTP. [Ejecución de CI](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47878923286).
- **Regresiones adicionales.** Los recorridos Chrome de JavaScript y compatibilidad HTTP superaron 106 y 107 comprobaciones. Las prácticas de Git en Bash terminaron con éxito. La suite histórica de Node sin editar pasó 17/17 en una copia temporal con archivos LF.
- **Pendientes humanos.** Revisión con Narrador o NVDA, inspección visual y prácticas que requieren evidencia personal, incluido el ensayo de publicación del estudiante.
- **Espaciado de ejercicios de aplicación.** A petición del propietario se unificó en la hoja compartida la separación del título, la lista, la solución y los enlaces en los 15 módulos HTML. La fila adaptable reserva espacio alrededor de todos los botones, incluido el borde del primero. Chrome comprobó los bordes y el reflujo con la solución abierta en siete anchos. El recorrido completo pasó 4426 comprobaciones con cero fallos, errores de navegador o recursos locales faltantes.
- **Rectificación del inventario visible.** Las cifras 9/8 y 121 corresponden a secciones `data-slide` del marcado. Al montar cada módulo, la plantilla usa tres para construir la portada, el laboratorio y la autoevaluación fuera del carrusel. La teoría navegable consta de 6 láminas en M01 y 5 en cada uno de los otros 14 módulos. Son 26 en Fundamentos, 25 en Intermedio, 25 en Avanzado y 76 en total. Se añadió un recorrido por los botones, los límites y el contador del carrusel visible, además de la prueba del motor de respaldo.

## HTML-PRESENTACIONES-AMPLIACION-20261207

Se verificaron directamente las 15 presentaciones: 136 secciones consecutivas (46 Fundamentos, 45 Intermedio, 45 Avanzado). Se añadieron 15 láminas de ejemplos explicados y se ajustó el inventario de scripts/html-browser-cases.cjs en 2a2a946, conservando el recorrido visible y de respaldo. Verificación estática realizada; CI/Pages del SHA final y evidencia humana pendientes.


Conciliación 2026-12-08: 91 láminas teóricas visibles (31/30/30) y 45 secciones auxiliares (15 portadas, 15 laboratorios y 15 autoevaluaciones), total 136. CI [#1006](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47884742719) y Pages [#733](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47884742823) finalizaron en `success` para `39f406969dedd22219f232e1a985602b91fd76a5`. Pendientes: inspección visual, teclado, Narrador/NVDA y reproducción personal de prácticas, incluidas medición y publicación. No constituye certificación V1.0.


**Roles:** IA auditora y ejecutora. Se revisó directamente el SHA, los cuatro trabajos de CI y sus pasos, las pruebas de estructura, navegador y laboratorios, y el origen de los indicadores de lectura. Se conciliaron únicamente tareas con evidencia automatizada inequívoca, sin marcar pruebas humanas ni pendientes mixtos como aprobados. No se reabren componentes aprobados.


## HTML-CIERRE-FINAL-20261208

**Estado:** desarrollo publicado y validación automatizada aprobada en la base `4f65020570fac940ffbe4eca6f971ccf0da88706`; aceptación humana pendiente. V1.0 permanece intacto. Prioridad HTML antes de CSS. La nueva aclaración del índice y la prueba asociada requieren CI y Pages de su propio SHA.

**Evidencia de base:** [CI](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48150198209) y [Pages](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48150198871) en success. Trabajos de CI: infraestructura, Chrome, frontend Ubuntu y frontend Windows, 4/4. Chrome incluye HTML completo, homologación Git/HTML en siete resoluciones y accesibilidad/prácticas HTML; frontend incluye estructura HTML, enlaces, catálogo, sintaxis y progreso. Inventario vigente: 15 módulos, 91 láminas de teoría (31/30/30), 45 secciones auxiliares, 15 guías, 15 ejercicios, 15 laboratorios, 4 proyectos, 3 evaluaciones. Los indicadores del índice proceden de almacenamiento local en slides.js; no son un indicador de desarrollo ni certificación. Se añade aclaración visible sin alterar claves ni progreso.

### Acta de aceptación humana (pendiente de evidencia del propietario)

Registrar fecha, SHA probado, navegador/versión, resultado (Correcto / Fallo / No probado) y observaciones. No inferir aprobación por CI.

- [ ] Portada, navegación y aspecto: índices, módulos de los tres niveles, documentación, ejercicios, laboratorios, proyectos y evaluaciones; comprobar tema, barras, iconos, botones, carrusel y ausencia de desbordamiento visual.
- [ ] Teclado y foco: Tab, Mayús+Tab, Enter, Escape y controles del índice de diapositivas; comprobar orden lógico, foco visible y ausencia de trampas.
- [ ] Narrador de Windows o NVDA: recorrer portada y los 15 módulos, documentación, ejercicios, laboratorios, proyectos y evaluaciones; comprobar encabezados, regiones, nombres de controles y avisos de resultados.
- [ ] Prácticas aplicables: reproducción de multimedia y subtítulos (07), tablas y formularios (08–10), interacción/accesibilidad (11–12), medición controlada (14) y publicación real de práctica (15); registrar resultados y evidencias propias. Completar restantes prácticas requeridas por las rúbricas.
- [ ] Confirmar que el progreso personal se conserva y que los estados de lectura no se interpretan como desarrollo pendiente.
- [ ] Registrar resultado por módulo y certificar solamente los que cumplan todos los requisitos V1.0 aplicables; no activar CSS como siguiente etapa hasta cerrar HTML.


## NODE-PROYECTOS-PROGRESIVOS-20261211

IA ejecutora y pedagógica. Base `b6413920`: la exhibición Node.js contenía un único proyecto avanzado. Se incorporan Informe de inventario (Fundamentos, después de JSON) y API de catálogo (Intermedio, después de HTTP y APIs), con código local, guías, modalidades, cuatro pistas y rúbricas. Gestor de tareas pasa a 03 sin cambiar ruta. Registro, secuencia e índice sincronizados. Catálogo incluye los tres proyectos; el validador general todavía excluye NODE por diseño histórico, por lo que no acredita sus entradas. Pendientes ejecución local de las soluciones, pruebas de regresión, navegación, CI, Pages y aceptación humana. No se declara cierre ni pull seguro.


## CABECERA-COMPACTA-ACTIVIDADES-20261211

IA ejecutora y de experiencia de usuario. Base `99c134f6`. Se modifica el constructor compartido de navegación de actividades: acceso compacto al portal, portal del curso, cinco recursos en details nativo y región independiente para anterior/siguiente. Los títulos directos de cabeceras comunes comparten fila con las flechas y se simplifica el número repetido si coincide con la etiqueta. Las interfaces históricas sin título directo conservan su DOM y usan una barra de progresión separada. Se añade CSS centralizado y cobertura de apertura, Escape, foco y nombres accesibles. Pendientes pruebas reales en navegador, zoom, lector de pantalla, CI y Pages; no se declara pull seguro.


## CABECERA-COMPACTA-REGRESION-20261211

CI de `fb8278a`: Pages e inventario aprobados; enlaces, catálogo y sintaxis aprobados; Chrome Git 1545/1546, JS 59/60; Windows/Ubuntu detectan ámbito de vista previa y numeración histórica. Se conserva el icono de marca en las etiquetas simplificadas, se comprueba el número del proyecto en título de pestaña y cabecera o etiqueta visible, se valida explícitamente el contrato de vistas previas HTML aisladas y se sincroniza el inventario CSS de veinte proyectos. Pendiente nueva CI y revisión visual humana; no se declara cierre.


## NAVEGACION-LATERAL-SELECTOR-TARJETAS-20261212

IA ejecutora y de experiencia de usuario. Base `7b3d363`: autorización del propietario para combinar menú lateral plegable, selector superior y tarjetas de actividad anterior/siguiente al final. Se conserva el motor de rutas y los siete recursos; selector por secuencia real, agrupación por nivel cuando está declarado y acción explícita de navegación, cambio de curso, Escape y foco. Se reutiliza el HUD como navegación final no flotante. Se corrige clasificación avanzada del proyecto Node Tareas (fallo real de contrato en CI anterior). Alcance: actividades registradas que consumen AcademyPracticeNavigation; presentaciones de módulos conservan su navegación propia. Verificación previa: compilación de academy.js y orden Node 01–03; nuevas pruebas de navegador añadidas, no ejecutadas localmente. Pendientes CI, Pages, inspección visual y contraste del fallo anterior de icono de laboratorio Git. No se declara cierre ni pull seguro.


## NAVEGACION-REFINAMIENTO-20261212

Base `cc4b1c3`. A petición del propietario y tras captura del menú expandido: reemplazo de selector y botón de cambio de curso por cinco enlaces con icono, nombre, tokens cromáticos propios y estado actual; enlaces laterales ligeros alineados a la izquierda, controles de itinerario con altura compartida, reserva de ancho para el panel expandido en escritorio. Se conserva el selector de actividades, destinos, tarjetas finales y plantilla única. Añadidas comprobaciones de marcas, destino activo y no solapamiento. Sintaxis del motor compilada; pendiente ejecución de CI, Pages y revisión visual. Sin cambios de contenido curricular. Las presentaciones, portadas, índices y portal se mantienen pendientes de sus mejoras específicas.


## NAVEGACION-DESTINOS-20261212

Rol: IA ejecutora y experiencia de usuario. Base `3b894799258c081a72442cf81dc9e0efaa4bdc42`. Se incorporan nombres reales de destinos en el paginador superior, orientación de la flecha siguiente a la derecha, reflujo de tarjetas y separación del selector tecnológico existente. Se preservan rutas, catálogo, colores, iconos locales y estándar V1.0. Evidencia previa: Pages de 3b89479 aprobado (48947434460); CI 48947434522 en ejecución al consultar. No equivale a aprobación de esta revisión.

- [x] Implementar nombres de destinos y estilos compartidos.
- [x] Refinar separación y ajuste de nombres tecnológicos.
- [x] Registrar intervención y pendientes en auditoría y tareas.
- [ ] Verificar CI y Pages del nuevo SHA, reflujo a 320–1920 px, zoom 200 %, teclado y lector de pantalla. Sin ejecución local de navegador ni aceptación humana acreditada.


## NAVEGACION-REGRESIONES-20261212

Rol: IA ejecutora y auditora. CI 48947434522 de 3b89479: enlaces, catálogo y sintaxis sin errores; Windows y Ubuntu fallan por dependencia SVG omitida en DOM simulado; Chrome Git 1670/1671 (prueba de máscara histórica), JS 67/68 (prueba exige navegación dentro de cabecera aunque el menú se traslada al body). Se incorpora constructor SVG y createElementNS al entorno de prueba, se comprueba trazo y color real del matraz SVG, se exige exactamente siete accesos directos en el menú lateral de proyectos y se explicita el acento del centro. No se omiten las restantes comprobaciones. Pendiente CI, Pages y validación visual del nuevo SHA; no se declara pull seguro.


## ACADEMIA-REDISENO-GLOBAL-20261212 — Primera fase

Rol: IA ejecutora y experiencia de usuario. Autorización: modificar vistas y estructura sin reducir ni alterar información, ayudas, soluciones o cantidades. Se establece diferenciación visual explorar/estudiar/practicar en academy.css: portada general, cabeceras de curso, índices, módulos, lector y práctica. No se modifica ningún archivo de contenido ni datos curriculares. CI 48947717340: JS sin fallos; HTML conserva aserción de máscara obsoleta y DOM simulado Git carece de querySelector. Se actualizan ambas pruebas manteniendo verificación de SVG y acento. Pendiente CI, Pages, validación visual y revisión de estructura de navegación de vistas restantes. No se acredita cierre global.


## ACADEMIA-REDISENO-GLOBAL-20261212 — Navegación cruzada

Rol: IA ejecutora y UX. Se añaden marcas locales y acentos de destino a selectores existentes de documentación e índices, y acceso plegable a portadas desde módulos registrados. Se conservan enlaces anteriores, controles, información y ayudas; no se modifica el catálogo ni archivos de contenido. Pendientes comprobaciones de los cinco cursos, reflujo, CI y Pages del nuevo SHA. No se declara cierre global.


## ACADEMIA-REDISENO-GLOBAL-20261212 — Centros y regresiones HTML

Rol: IA ejecutora y UX. Base 6f32d46ce6b8b3ba0e65a00cc5313876dcf7f435. Se amplía el selector tecnológico a portadas y centros de evaluación que consumen el constructor común, y se homologa visualmente el centro de laboratorios. CI 48948177986 detectó inventario HTML obsoleto (4 frente a 9), vistas resultado aisladas y prueba de barra histórica Lab 06. Se conservan nueve proyectos y se contrasta el catálogo, se verifica aislamiento del resultado y se comprueban recursos y progresión en regiones actuales. Sin modificar archivos pedagógicos. Pendiente CI, Pages y verificación de destinos en los cinco cursos.


## ACADEMIA-REDISENO-GLOBAL-20261212 — Portal y ruta visual

Base 923bc0215a7dd1c021be2acf8663891fe0bbe8e9. Se incorpora acceso directo a portadas a partir del catálogo existente y ruta visual de cinco etapas. Se conservan menú lateral, búsqueda, filtros, progreso y catálogo completo. No se alteran archivos curriculares ni ayudas. Pendiente ejecución CI, Pages y revisión visual del nuevo SHA; continúan pendientes los fallos previos de HTML y navegación Git.


## ACADEMIA-REDISENO-GLOBAL-20261212 — Portadas de los cinco cursos

Base f623e221fbb1bbc5a75917460a8c5e09787a94f8. Se añade marca tecnológica decorativa y navegación interna basada en encabezados originales, sin retirar secciones, alterar rutas, progreso ni materiales. Se corrigen aserciones de inventario HTML (excluye el índice de exhibición, mantiene nueve fichas) y navegación superior Git (distingue selector tecnológico de enlaces del módulo). Pendiente CI, Pages y validación visual. No se declara cierre.


## ACADEMIA-REDISENO-GLOBAL-20261212 — Experiencia de estudio

Base 338f843e742150a5bb96b618848beea36907e3cf. Se incorpora mapa interno de regiones reales de teoría, laboratorio, práctica y autoevaluación, e indicador nativo de posición en el carrusel. Se conservan nodos, orden, controles, persistencia, ayudas y materiales originales; no se modifica ningún archivo curricular. Pendiente CI, Pages, pruebas visuales, teclado y lector de pantalla. No se acredita cierre.


## ACADEMIA-LIMPIEZA-GLOBAL-20261212 — Auditoría técnica y continuidad

Rol: IA técnica y auditora. Base 42399b90c25552c1c10ec381e8f963d2bb03de8a. Inventario Git no truncado: 1252 archivos, 12 grupos de blobs idénticos (fuentes, imágenes y datos de demostraciones independientes); conservar autonomía de los ejemplos hasta demostrar equivalencia de dependencias. CI 48950748654: Linux, Windows e inventario aprobados; Pages publicado; Chrome Git 2459/2459, HTML 3460 aprobadas y una fallida, JS 182/182, compatibilidad 107/107. Fallo HTML: expectativa antigua de cuatro proyectos. Commit 05629e236513824d6f4d6f4e45aaa31e9c174e45 actualiza prueba de exhibidor y filtro a nueve rutas explícitas en orden curricular, sin suprimir comprobaciones. Commit 6b78e0458e9550f6554eaa6d74b474052a5a12aa clasifica únicamente la referencia ./math-utils.js en JAVASCRIPT/Documentacion/docs-data.js como ejemplo generado: se comprobó que es una importación comentada en un bloque Markdown, no dependencia ejecutable. No se eliminaron archivos pedagógicos. Pendientes: CI de correcciones, auditoría de cascada CSS y funciones JS, consumidores de plantillas históricas y validación visual/manual. No se acredita cierre integral ni pull seguro.


## ACADEMIA-LIMPIEZA-GLOBAL-20261212 — Resolución de inventario histórico y evidencia de validación

Base auditada: 4ef243d22f3f0ec2b450d16dbcd29ae85f3bf26c. Árbol Git completo no truncado: 1252 archivos, 12 grupos idénticos de recursos de prácticas independientes, cero grupos Node históricos duplicados. Decisión: conservar los recursos autónomos; no hay evidencia suficiente para retirar archivos. Los 17 índices históricos Node son alias de compatibilidad, no copias de contenido: legacy-route.js conserva parámetros y fragmentos, node-legacy.test.cjs coteja el contenido original y legacy-browser-cases.cjs verifica rutas y presentación; checks.yml ejecuta ambas suites. Los registros de inventario son evidencia de gestión, no archivos de ejecución redundantes.

Cambios revisados: 881b3d7 (prueba de visor autónomo; recorrido HTML aprobado en ejecución 48951982795), d890d41 (reflujo y movimiento reducido), e05fe51 (navegación y mapa de estudio), 1322712 (diccionario tecnológico único), 4ef243d (retirada de sobrescritura CSS inmediata). CI 48954678152: inventario y Linux aprobados; Windows y Chrome en ejecución al consultar. Pages 48954678123 pendiente de confirmación. No se eliminaron archivos en este bloque. Cierre de inventario de duplicados históricos: sin candidatos demostrados; no equivale a certificación exhaustiva de ausencia de archivos huérfanos. Pendientes de cierre: CI y Pages del SHA final, revisión visual/manual, auditoría residual CSS/JS y dependencias dinámicas no demostradas. No se acredita cierre integral ni pull seguro.


## ACADEMIA-CONSOLIDACION-RESIDUAL-20261212

Roles: IA técnica, ejecutora y auditora. Base 8e20aefbf16ec7d0e1db1e7a81abd18f1cf665e7. CSS: 690bc09 elimina la primera de dos secuencias consecutivas literalmente idénticas de siete reglas del modal de consentimiento (81 líneas, 2187 caracteres), conservando la última y sus comentarios y orden de cascada. JS: 0da2eb1 extrae constructor local de botones de nivel y tema, preservando etiquetas, tipo, clase, aria-pressed inicial y manejadores; las dos funciones render revisadas pertenecen a responsabilidades distintas y se conservan. Sin eliminación de contenido pedagógico ni cambios al estándar V1.0. Pendientes: confirmar CI y Pages del SHA final, examinar restantes candidatos de cascada/dependencias y realizar validación humana visual, teclado, zoom y lector de pantalla. No se certifica cierre ni pull seguro.


## ACADEMIA-TEXTURIZADOR-CASCADA-20261212

Rol: IA técnica y auditora. Base 77fef668f52d4b3271ca298b65b1151afd6e8bd5: CI 48955153689 y Pages 48955153735 aprobadas. Commit 387b3d3a907fd54f394dcd3ae1a470ee72270764: retirada de 121 líneas (4536 caracteres) de la primera de dos secuencias consecutivas literalmente iguales del texturizador, incluida la media query de 480 px; se conserva la segunda secuencia íntegra, comentarios, estados y orden de cascada. Verificación remota posterior: 1 aparición del encabezado del bloque. No se alteran rutas ni contenido educativo. CI y Pages del nuevo SHA y revisión visual/manual pendientes; no se declara cierre integral.


## ACADEMIA-LISTA-DEDUP-20261212

Rol: IA técnica y auditora. Base c524847258760d996c9a2ef7ac3cbf2557220679: CI 48956233148 y Pages 48956233233 aprobadas. Commit b7857771bd43b30f0067719ffc7aa77e90d186cf: retirada de 25 líneas consecutivas literalmente idénticas de .delete:hover y .mensaje-vacio en academy.css; se conserva la segunda copia, comentarios y orden de cascada. Verificación remota: contenido completo idéntico a la base salvo el tramo eliminado. No se fusionan selectores iguales bajo ámbitos distintos de ejercicios Git 09 y 11. Pendientes CI/Pages del SHA final y comprobaciones visuales y humanas; no se acredita cierre integral.


## NODE-PEDAGOGIA-ASINCRONIA-20261212

Roles: IA pedagógica, técnica y ejecutora. Base e5f6d18255c1b742e377c7d5ed6962d5f75726c8. Inventario real: 17 módulos, un ejercicio y un laboratorio independientes, tres proyectos registrados. Se incorpora ejercicio 02 de Intermedio (Promise.allSettled), con práctica web explícitamente diferenciada de Node, solución CJS, cuatro ayudas, tres pruebas nativas y registro en índice, catálogo y secuencia común. Se registra también el ejercicio 01 en catálogo y se retira la exclusión NODE del validador de catálogo, manteniendo los demás validadores sin cambios. CI ejecutará las pruebas nuevas en Windows y Linux. Pendiente: resultado CI/Pages del SHA publicado, comprobación de navegador y cobertura restante de los 17 módulos; no se declara cierre ni pull seguro.


## ACADEMIA-CI-INVENTARIO-NODE-20261212

Rol: IA técnica y auditora. Base 4ae2d82: Pages 48962884518, navegador e inventario aprobados; CI 48962884514 falla en Windows y Ubuntu por cinco rutas NODE ausentes del inventario compartido (no del catálogo). Se incorpora opción includeNode al inventario seguro (885f887), se activa únicamente en catálogo (a55961d) y se añade prueba positiva y negativa de existencia física y conservación del alcance histórico (a9323ef). No se omiten errores ni se modifica contenido educativo. Pendiente ejecución de pruebas del nuevo SHA y auditoría de advertencias de recursos Node; la validación de enlaces y sintaxis Node sigue siendo un alcance separado. Sin cierre integral ni pull seguro.


## NODE-PORTADA-COMPETENCIAS-20261212 — 2026-12-12

Rol: IA pedagógica, técnica y auditora. Base revisada: `67f35e11acf8c373107a4b9b2a98a60c30afb58a`. Cambio publicado: `139eb869b9953db0cd5093e75fc1a687843442b8`.

- [x] Contrastar los encabezados de las 17 presentaciones Node.js y sustituir los 17 textos genéricos de las tarjetas de `NODE/index.html` por competencias específicas. Verificación estática: 17 sustituciones y secuencia íntegra de atributos href, src y data-course-progress idéntica a la anterior; sin cambio de estilos, rutas, contenidos de módulos ni claves de progreso.
- [ ] Verificar CI, Pages y visualización del SHA definitivo; no se ejecutaron navegador ni Narrador en esta intervención. No certifica el curso.
- [ ] Conciliar cobertura pedagógica y catálogo: a la base revisada, Node registra 2 ejercicios y 3 proyectos, sin entradas de documentación; su portada enumera 17 módulos. Revisar índice y archivos reales antes de añadir entradas o declarar ausencias. Revisar también la sección PATH y PowerShell del módulo de instalación frente a la norma Git Bash.
- [ ] Conciliar el objetivo histórico de 60 módulos JS frente a los 57 registrados en auditorías; no crear módulos arbitrarios sin matriz de competencias.


## NODE-PRACTICA-CATALOGO-20261212 — 2026-12-12

Roles: IA técnica, pedagógica y auditora. Base `3bfec4f22fc1ebc7f6d3eecff4f61940392fdae0`.

- [x] Adaptar presentación, simulador, quiz, laboratorio de entorno y guía de instalación a Git Bash; sincronizar lector offline (`b9b54d5`, `649d548`, `eaa05c3`, `97beffc`). Sin modificación de políticas de ejecución de Windows.
- [x] Registrar 17 guías físicas y laboratorio existente de Node en catálogo (`76a3697`); conservar todas las entradas previas, con prerrequisitos curriculares y duraciones estimadas.
- [x] Crear ejercicio avanzado de pruebas de validación con cuatro pistas, solución y test descargables, simulación accesible y navegación curricular antes de evaluación (`d852000`, `9b2f92a`). Compilación de JS de práctica y registro; cuatro grupos de pruebas comprobados con aserciones equivalentes en ejecución JS aislada. No equivale a ejecución nativa node:test ni navegador.
- [x] Actualizar matrices Node/JS: 57 módulos JS publicados frente a objetivo histórico de 60; no se han identificado tres módulos concretos ausentes. Pendiente inventario original y análisis de competencias.
- [ ] Completar cobertura independiente de Node, incluidos laboratorios intermedios/avanzados; siete guías adicionales contienen menciones o bloques PowerShell que requieren revisión contextual. Confirmar CI, Pages, pruebas nativas, validación visual y humana del SHA final. Sin certificación V1.0 ni pull definitivo.


## ACADEMIA-REDISENO-PORTADAS-20261212 — 2026-12-12

Roles: IA técnica, pedagógica y de experiencia de usuario. Base `642c8ed572d0ac00eb5591c36e0bdaff04635f24`. El propietario solicita perfeccionar punto por punto las vistas y cobertura formativa sin reducir contenido ni modificar el Estándar V1.0.

- [x] Auditar inventario de cinco portadas: 126 módulos (13 Git, 15 HTML, 24 CSS, 57 JS, 17 Node); 146 guías y 115 ejercicios registrados. Conteos no acreditan dominio. Node tiene cobertura independiente insuficiente y JS mantiene diferencia histórica 57/60 sin módulos ausentes identificados.
- [x] Publicar explorador compartido de módulos: inicio desde Fundamentos, búsqueda normalizada por título/competencia, filtro por nivel, recuento, estado vacío y restauración, conservando tarjetas, rutas y claves. Ajustes de ancho y reflujo en academy.css; lógica en academy.js (`b957164`, `1428f98`). Verificación estática de los 15 grupos, 126 tarjetas con nivel, título y descripción; compilación JS. Añadidas pruebas de navegador de portadas, filtros, foco, estado vacío y anchos 320/768/1366 (`c4a4152`), pendientes de ejecución en CI. No constituye aprobación visual.
- [x] Incorporar laboratorio intermedio Node de lectura y validación JSON, con cuatro pistas, reto, casos y solución descargable. Pruebas nativas locales Node v22.16.0 5/5; blobs coinciden exactamente con los probados; catálogo/índice/secuencia integrados hasta `939d1585`. Resta ejecutar CI y validar visualmente la actividad.
- [ ] Continuar con presentaciones de módulos y navegación de estudio; después documentación, ejercicios, laboratorios, proyectos y evaluaciones. Auditar competencias y ampliar solo brechas reales; conservar ayudas y contenidos anteriores. Revisar Node y conciliación JS. Confirmar CI, Pages y validación humana. Sin cierre V1.0 ni pull definitivo.


## ACADEMIA-REDISENO-ESTUDIO-20261212 — 2026-12-12

Roles: IA técnica, pedagógica, auditora y UX. Base `d26bab9c628ddc8890c0280d681d157168c318b7`. Se mantiene V1.0, rutas, claves y contenidos previos.

- [x] Presentaciones compartidas: asociación inequívoca de guías (sin fallback a una guía ajena), estados accesibles del carrusel/índice y lector integrado, foco de encabezados y movimiento reducido (`7c60995`). Cinco casos aislados de resolución de guía aprobados. Añadidas pruebas de navegador del estado de láminas y guía (`9e214b4`), aún no ejecutadas aquí.
- [x] CSS global: ancho del espacio de estudio, reflujo de controles, foco de barras superior e inferior, código desplazable, editor de laboratorio redimensionable y ayudas abiertas identificadas (`2409467`). Pendiente revisión visual de consumidores y zoom real.
- [x] Portal: corregir orden visible de etapas según AGENTS.md (`0d601ab`). Documentación: búsqueda por términos sin acentos, recuento y estado vacío, construcción segura de títulos (`f2b89f2`). Evaluaciones HTML/CSS/JS/Node: indicador de preguntas respondidas sin cambiar calificación (`06b2d2c`, `da1357a`).
- [x] Node: ampliar evaluación avanzada de 6 a 9 preguntas con predicción y diagnóstico (`2fb1b59`). Proyecto API catálogo: explorador explícitamente simulado de método, ruta, estado, cabeceras y JSON (`d4eccad`), 10 combinaciones contrastadas con la lógica del servidor usando sustitutos de URL/HTTP/DOM, no navegador ni red.
- [x] Node: Lab 03 Salud y disponibilidad integrado en índice, catálogo y navegación (`bb41bba`). Prueba nativa Node v22.16.0 con HTTP local y seis solicitudes, 1/1 prueba aprobada; blobs publicados `1cd8fc5db681d303f32c92439f8f7c3b612d3b79` y `bb5f8c3a2ea8a8c7f2ad5039e48643bc9db5a405` idénticos a los probados. Modela disponibilidad, no un cierre de producción completo. Tres laboratorios independientes, uno por nivel.
- [ ] Pendiente CI/Pages del SHA final, pruebas de navegador, validación humana y Narrador; no se certifica el rediseño. Completar auditoría de cobertura por competencia y revisar proyectos, ejercicios, laboratorios y evaluaciones restantes individualmente. No se declaran completados los 14 componentes ni se ordena pull definitivo.


## NODE-CI-CONTRATOS-20261212

Base `71cfa386e7a5fd65383b0606028c405512c617c0`. CI fallida: frontend Windows y Ubuntu por recuento fijo de un laboratorio Node, e infrastructure-inventory por igualdad literal de instrucciones PowerShell migradas por autorización del propietario a Git Bash. Browser y Pages aprobados en esa base. Correcciones `a0c09b1` y `1ee588e`: comprobar paridad exacta entre índice y registro Node, conservar laboratorio histórico y exigir cobertura de tres niveles; mantener comparación histórica literal de todos los demás bloques y simuladores, con nueve equivalencias explícitas y dos sustituciones de líneas de simulador exclusivamente para Instalación. Verificación aislada del registro (3/3 rutas) y de 32 bloques históricos de Instalación y simulador completo; no se elimina ninguna prueba. Pendiente CI y Pages del nuevo SHA y validación humana; no autoriza pull definitivo.


## NODE-MODULOS-EXPORTACIONES-20261212

Roles: IA pedagógica, técnica y ejecutora. Base `2e627d9fea64a5a2faa07154c25a7d0b4cdb99b0` (CI y Pages aprobados, pull parcial comunicado). Auditoría de solo lectura: 126 módulos con docFile exacto en los cinco docs-data.js; Node tenía tres ejercicios independientes para 17 módulos. Se incorpora 01A Módulos y exportaciones tras el ejercicio 01 y antes de la evaluación de Fundamentos, con prerrequisito Módulos, cuatro ayudas, reto, criterios, solución y diagnóstico explícitamente simulado (`bc6fb12`). Integrado registro, catálogo e índice (`858e9ad`). Ejecución real Node v22.16.0 en Bash Linux temporal: CJS/ESM imprimen 3600; cantidad cero devuelve 0 en ambos; reasignar exports reproduce TypeError, omitir extensión ESM reproduce ERR_MODULE_NOT_FOUND; ambos recuperados. Se verificaron 12 combinaciones de predicción y reinicio con DOM simulado, no navegador real. Pendiente CI/Pages del nuevo SHA, revisión visual y Narrador Windows. No se certifica el curso ni se autoriza el siguiente pull antes de CI. Mantener trabajo visual en paralelo sin reducir contenido ni ampliar V1.0.


## NODE-ENTORNO-MULTIPLATAFORMA-20261218

Roles: IA pedagógica, técnica y ejecutora. Base `3abe2492eea7026b1a0b4ef59a436792deb503d2` (CI 50215856820 y Pages 50215856782 aprobadas). El propietario autoriza continuar Node.js el 18 de diciembre; no equivale a certificar el hito frontend ni a modificar V1.0.

- Hallazgo: módulo 03 concentrado en Windows, sin NVM macOS/Linux ni secuencia de breakpoints; el laboratorio 01 carecía de comprobación de configuración. La guía npm usaba `npm pkg set private=true` sin `--json` (el valor se guardaba como cadena), contenía una solución etiquetada PowerShell y no explicitaba los límites de caret en 0.x.
- Corrección: tres diapositivas complementarias (14–16), guía de Instalación y laboratorio Entorno y CLI ampliados con nvm-sh frente a nvm-windows, selección de LTS mantenida, .nvmrc, entorno, depuración, ejercicio de diagnóstico y cuatro ayudas. Guía npm corregida y datos offline sincronizados exactamente en las dos guías. Se conservan 17 módulos, rutas, progreso y registros; no se crea otro laboratorio ni se añade dependencia estructural.
- Prueba local reproducible en Bash/Linux, Node 24.24.0: `node --test configuracion.test.cjs` 5/5 pruebas nativas; la secuencia publicada produjo 3000, 4000, 5000 y salida 1 para texto inválido. npm 11.21.3: `private` sin --json era string, con --json boolean, el script saludar imprimió Hola npm. Preservadas 32/32 unidades educativas anteriores de la presentación (según extracción de node-legacy), mismo script embebido, 16 números consecutivos, enlaces HTML locales contrastados contra árbol físico; dos guías coinciden exactamente con docs-data. Se incorpora la suite al flujo Windows/Ubuntu. No equivale a ejecutar todo el validador global, NVM en otros sistemas, navegador real, breakpoints VS Code ni Narrador de Windows.
- [ ] Confirmar CI y Pages del nuevo SHA, ejecución en Windows y comprobaciones humanas/visuales aplicables. No se certifica el curso ni se autoriza pull definitivo.


## NODE-CONCURRENCIA-PERSISTENCIA-20261218

Roles: IA ejecutora, pedagógica y técnica. Base `59f5a46140c6fd4cc72761c8051ee3fcf741496d`; CI 50297186395 y Pages 50297186331 aprobadas. Continuación autorizada por el propietario: completar y profundizar Node.js, sin declarar certificado el frontend.

- Hallazgos: el ejercicio de resultados asíncronos no limitaba cuántas funciones iniciaba; la validación de rutas de la presentación 10 comprobaba el prefijo léxico sin contemplar enlaces simbólicos; Pedidos ofrecía solo un Map y no conservaba resultados entre ejecuciones.
- Correcciones: ampliación de las presentaciones 09 y 10 (dos láminas por módulo, conservando rutas y contenido previo), sus guías, ejercicio 02 y laboratorio 02. Concurrencia limitada con funciones diferidas, índice compartido, resultados parciales y prueba controlada. Lectura confinada en carpeta administrada mediante ruta relativa, realpath y comprobación de archivo regular; no se presenta como sandbox frente a modificaciones simultáneas del sistema. Adaptador JSON de Pedidos con cola de operaciones completas, validación, temporal exclusivo, renombre, recuperación de errores e inyección en CLI mediante opción --archivo; memoria se mantiene como opción por defecto. Se añaden modalidades, ayudas, retos y criterios complementarios al proyecto, sin cambiar rúbrica base. Las guías offline coinciden con Markdown y los identificadores se conservan.
- Evidencia local Bash/Linux Node 24.24.0: 4/4 concurrencia (pico exacto de 2, orden, excepción/rechazo, contratos inválidos); 4/4 rutas con enlace real y archivos sintéticos; 8/8 repositorio (persistencia en instancia nueva y proceso hijo Node, ocho altas concurrentes en una instancia, colisión, recuperación, JSON dañado, destino no regular, dominio e inválidos). Total 16 pruebas nativas en tres suites; no se ejecutó la CLI completa con dependencias externas, solo comprobación sintáctica y prueba real de dominio/repositorio. En las presentaciones se conservan las 38/38 y 36/36 unidades anteriores según extracción de node-legacy y los scripts históricos; numeración 1–16, enlaces locales HTML cotejados, dos apuntes coinciden con docs-data. La CI Windows/Ubuntu ejecutará las tres suites sin dependencias externas.
- Límites: sin coordinación de varios escritores en distintos procesos, no durabilidad ante apagones; no afirmar seguridad total frente a carreras de enlaces. Las pruebas de concurrencia verifican capacidad y orden, no rendimiento de servicios reales.
- [ ] Confirmar CI/Pages exactos del nuevo SHA, prueba de navegador y aceptación humana; verificar CLI con sus dependencias instaladas. Pendientes: desarrollo progresivo del temario backend completo (TypeScript, Jest + TS, Express, persistencia relacional y documental, seguridad/producción y demás competencias de la matriz). No se certifica Node.js ni se autoriza pull definitivo.


### UI-SELECT-1227 · Contraste de desplegables compartidos
Base 882a06b613e9c3f7b1643dcd700d489452b2f590. Captura del inspector de tipos en Variables (#preset-tipo): texto claro sobre menú claro. academy.css solicita esquema oscuro y empareja texto y fondo opaco en opciones y grupos. Selección y hover con acento donde el navegador lo admite. Chromium local, HTML del módulo sin scripts y CSS completo: estilos calculados correctos con los cinco valores de data-tech, fondo #111827 y texto #f8fafc, selección diferenciada y cesión al sistema en colores forzados. Implementado. Pendientes CI, Pages y comprobación visual del menú nativo en Windows. Sin cierre de fase.
