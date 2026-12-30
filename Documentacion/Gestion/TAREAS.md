# BACKLOG Y TAREAS POR FASES — GIT Y GITHUB

## NODE-M09-ASINCRONIA-CONTRATO-01 · 2026-12-29

Roles: IA ejecutora, pedagógica, técnica y auditora. Base exacta `d4a18e66721538d6163fe483a5d6d51f856340cf`. M03 conciliado: [CI 52641201546](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52641201546) y [Pages 52641201476](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52641201476) exitosos para ese mismo SHA. Windows 162903169771 y Ubuntu 162903169919: 8213 enlaces locales (659 Node), cero errores/advertencias; 146 guías, 116 ejercicios, 102 proyectos, 335 JS/83 JSON; JS 215/215, Node nativo 31/31, histórico 25/25. Chrome 162903169522: 2893 Git, 5597 HTML, 7852 homologación, 2054 JS incluidas las 60 presentaciones, 524 Node, 19 gestor, sin fallos/errores de navegador/recursos faltantes en las suites.

- M09 [presentación](../../NODE/Intermedio/09.%20Asincronia/index.html) y [guía](../../NODE/Documentacion/apuntes/ARQUITECTURA%20INTERNA%20ASINCRONIA.md): reproducido el aborto síncrono del lote por una tarea nula, que podía dejar un rechazo sin manejar y terminar el proceso; un hueco se contaba como éxito indefinido. Se corrige el contrato por posición, tipos, intervalo de demora y errores independientes. Se precisan V8/libuv, microtareas, fases, simultaneidad de esperas, combinadores, cancelación cooperativa; se reemplazan fragmentos incompletos por programas literales con preparación y salida reproducible. HTTP/fetch externo se conserva como transferencia opcional después de M14, con estado HTTP y plazo, no requisito del bloque nativo. Se explicitan modos guiado, semiguiado y autónomo, actividades de predicción, pistas y casos límite; pruebas preparadas como apoyo, no prerrequisito de M15.
- [Ejercicio E02](../../NODE/Ejercicios/Intermedio/02-resultados-asincronos/index.html): reproducidos éxitos falsos para elementos no invocables/huecos y pérdida de una tarea admitida al mutar la lista original durante await. Solución principal valida toda la lista antes de iniciar y conserva excepciones síncronas/rechazos en orden; concurrencia limitada toma una copia del lote. Demostración en navegador distingue cuatro escenarios, no afirma ejecutar Node. Se conservan actividad, ampliación, descargas y ayudas.
- Evidencia local Node 24.24.0 en Linux, fixture de las fuentes y dependencias de prueba: suite nativa 34/34 (incluye 17 guías idénticas al lector offline, cinco pruebas literales del proyecto M09 y escenarios de errores/cancelación); tras ajustar una ruta temporal detectada por el validador de enlaces, 3/3 focalizadas M09/E02 finales y 3/3 con CRLF; E02 10/10 pruebas directas, dos CLI; ruta histórica focal 1/1 contra blob histórico exacto, diez equivalencias explícitas y hash del simulador corregido. Sintaxis de archivos modificados y scripts inline correcta; validador de enlaces de scripts modificados 0 errores/advertencias; enlaces, rutas, claves de progreso y 16 diapositivas M09 conservados. No se ejecutó fetch externo. La suite global final, responsive/teclado/accesibilidad/Chrome real, Windows/Ubuntu en CI y Pages del nuevo commit quedan por confirmar en GitHub, no se extrapolan resultados de la base.
- Alcance: corrección obligatoria localizada, no cierre integral por inventario ni certificación del alumno. Mantiene Node 8/6/3, JS 60, plantilla global y cierres administrativos Git/HTML/CSS y confirmaciones humanas JS. Narrador en Windows, depurador y dominio Node siguen sujetos a evidencia humana propia. Continuar auditoría de contenido/actividades restantes sin ampliar V1.0.

## NODE-M03-ENTORNO-REPRODUCIBLE-01 · 2026-12-29

Roles: IA ejecutora, pedagógica, técnica y auditora. Base exacta `fbec84e00657638bf65e689beaa898931fe9b181`. Confirmados [CI 52639882258](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52639882258) y [Pages 52639882229](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52639882229) exitosos para M01, incluida regresión Windows 162898758019 y Ubuntu 162898758025 (29/29 suite Node, 25/25 histórico, 215/215 JS; 8201 referencias locales, 647 con origen/destino Node, 0 errores/advertencias; 146 guías, 116 ejercicios, 102 proyectos y 335 JS/83 JSON sin errores). Chrome 162898758071: 2893 Git, 5597 HTML, 7852 homologación, 2054 JS incluidas 60 presentaciones, 524 Node, 19 gestor; cero fallos/errores de navegador/recursos faltantes en las suites. Se concilia CI de M01, sin transferir aprobación humana.

- M03 [presentación](../../NODE/Principiante/03.%20Instalacion/index.html) y [guía](../../NODE/Documentacion/apuntes/INSTALACION.md): reproducido el fallo de JSON.parse por encabezado con comentario dentro del manifiesto; npm start literalmente falla MODULE_NOT_FOUND porque la guía no creaba index.js. Simulador mostraba un servidor que no existe, enseñaba asignación POSIX incompatible con shell de npm predeterminada en Windows y recomendaba rama 20 histórica. Ejemplos src/index.js sin carpeta creada.
- Corrección: manifiestos JSON válidos, pasos y código idéntico ejecutable index.js, argumentos CLI sobre entorno/.env sobre respaldo, validación decimal 1–65535, códigos de salida y errores; comandos npm portables, reinicio real --watch y Ctrl+C, sin servidor ni paquetes. NVM con LTS vigente e instalada, entorno Windows frente a nvm-sh, simulación identificada y sin afirmar servidor activo. Prerrequisitos M01/M02 y JS, proyecto guiado/semiguiado/autónomo con solución literal, cuatro ayudas, ejercicios de tres niveles, evaluación, resultados, advertencias Git y lector offline. Se conservan numeración 1–16, rutas, enlaces, claves y estructura 8/6/3; ninguna nueva dependencia ni curso.
- Evidencia Linux Node 24.24.0: 31/31 suite nativa antes de añadir solución autónoma; 2/2 pruebas M03 finales (también CRLF 2/2) con ejecución literal, manifiestos, precedencia y entradas inválidas, solución autónoma, ambas modalidades de módulos, presets. npm start real imprime 3000, npm start -- 4500 imprime 4500, .env imprime 4000; npm run dev -- 4500 reinicia al guardar y confirma nueva salida. Histórico M03 1/1 (seis equivalencias concretas, SHA-256 exacto del simulador), enlaces/rutas HTML y Markdown sin cambios y validador específico acotado a dos suites 0 errores/advertencias; sintaxis JS y paridad 17 guías offline. CI y navegador del nuevo SHA pendientes; no se simuló validación manual de NVM, VS Code, Narrador, ni dominio.
- [ ] Confirmar CI/Pages del nuevo SHA, regresiones y aceptación humana Node en Windows (Narrador, depurador, evidencia de dominio). Mantener cierres Git/HTML/CSS y confirmaciones humanas JS; continuar revisión sustantiva obligatoria. No se certifica V1.0 ni se autoriza pull definitivo.

## NODE-M01-INTRODUCCION-NATIVA-01 · 2026-12-29

Roles: IA pedagógica, técnica, ejecutora y auditora. Base exacta `50b34163e651dab9c432330cd4b7106b5fca3909`, árbol `f31eb8933dd88b9fc966ccdcee4944645e680e54` (2010 entradas, sin truncar); recuperadas 50 rutas de AGENTS, V1.0, gestión, matrices, contrato, catálogos, inventarios, workflows y 17 guías Node. [CI 52611655836](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52611655836) y [Pages 52611655895](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52611655895) concluidos con éxito para esa base, incluida la corrección de enlaces del harness M05: Ubuntu 162803164986 y Windows 162803165049, Node 22; 8189 referencias locales, 635 de origen/destino Node, 0 errores/advertencias; catálogo 146 guías, 116 ejercicios, 102 proyectos; 335 JS/83 JSON sin errores; 215/215 JS, 26/26 Node (cuatro M05), 25/25 histórico. Chrome 162803164539: 2893 Git, 5597 HTML, 7852 homologación, 2054 JS (60 recorridos distintos 01–60 comprobados, etiqueta CI actual de 60), 524 Node, 19 gestor, siete resoluciones 320/375/390/768/1024/1366/1920, cero fallos/errores de navegador/recursos faltantes. Se concilia corrección técnica M05, no validación humana.

- M01 [presentación](../../NODE/Principiante/01.%20Introduccion/index.html) y [guía](../../NODE/Documentacion/apuntes/INTRODUCCION.md): base reproducida literalmente con Node 24.24.0, PORT=abc produce RangeError y salida 1 sin diagnóstico pedagógico; PORT vacío/0 escucha puerto efímero pero anuncia :0; POST /api/cursos da 405 sin Allow; objetivo HTTP absoluto malformado provoca TypeError de URL, desconexión y salida 1. Tabla confunde método con ruta. Presentación indica 8 módulos, omite M16/M17 en mapa, enseña PowerShell contrario al estándar y atribuye localStorage exclusivamente al navegador; simulación confunde cadena vacía y ausencia.
- Corrección: 17 módulos (8/6/3), mapa y cinco usos reales, Git Bash, permisos y APIs de Node frente a navegador, ruta absoluta de argv, diferencia argumento vacío de ausencia y simulación frente a terminal. Prerrequisitos M03/M06/M07/M08/M14, ejemplos y soluciones de tres retos, ayudas graduadas, modalidades guiada, semiguiada y autónoma, referencias oficiales; Node nativo antes de frameworks y herramientas complementarias, sin exigir instalación de Express/TypeScript/SQL/NoSQL. Laboratorio y proyecto HTTP local: contrato de objetivo de origen y rechazo 400 sin caída; method antes de ruta con 405 y Allow GET, 404 GET desconocido, salud tras error; puerto decimal [0,65535], ausencia usa 3000, vacío inválido, puerto 0 imprime el asignado, límite explícito. HEAD sin cuerpo y parser nativo diferenciado. Se preservan rutas, claves, distribución y plantilla; no se borra contenido.
- Evidencia local: cinco bases exactas cotejadas con árbol y blobs de destino; Node 24.24.0/Linux/Bash, suite nativa 29/29 (tres oráculos M01: proyecto ESM literal con puertos inválidos, objetivos y respuestas HTTP reales; laboratorio literal; CLI/simulador/presentación 17 módulos), paridad offline 17/17, CRLF focal 8/8 incluidas pruebas M05, sintaxis del lector y suites correcta y validador de enlaces exacto sobre las dos suites 0 errores/advertencias; histórico M01 1/1 con fixture blob a1e52fab7c4ee8f9c850c058ee45022efb2318a0 de 609a631690f818c673513ae08b2484189994746b, siete equivalencias exactas de texto e IIFE (330864e4091e22fbb6258a38e6799447522221d48f2ceaba0a27d37cb144216f → 464238ba13e3ec0c003fbeb6770501e79e10ec9f473be6886615e335169f825f); fixture no sustituye CI completa. Proyecto usa datos ficticios y HTTP loopback, no entorno de producción.
- [ ] Confirmar CI/Pages, Windows/Ubuntu y Chrome del SHA resultante y continuar contraste de competencias y actividades restantes según V1.0. Sin transferir evidencias humanas de JS a Node; conservar cierres administrativos Git/HTML/CSS. Narrador Windows, depurador y dominio Node requieren confirmación independiente cuando se agote lo técnico. V1.0 y pull definitivo siguen pendientes.

## NODE-M05-ENLACES-HARNESS-01 · 2026-12-29

Base exacta `7b53abde76815481631b3a3d731a88c3bb733946` (árbol `1718f9600701758c6f84dabf04cf9d6683c04d47`). [CI 52610638642](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52610638642): los jobs Windows 162799658718 y Ubuntu 162799658759 fallaron en check-links.cjs, línea 817 de scripts/node-native-activities.test.cjs: el import estático de una cadena que se escribe como archivo temporal se interpretó como enlace a scripts/src/catalogo.js, inexistente. [Pages 52610638718](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52610638718) completado correctamente; Chrome aún en ejecución al registrar el hallazgo. No se marca CI verde ni se omite el validador.
 
Corrección acotada del harness: import dinámico con URL relativa al import.meta.url del archivo temporal, que referencia la misma implementación literal; no añade archivos ficticios ni cambia el validador. Reproducción Linux local con check-links.cjs exacto (blob 5c71a38c5ee6f748cb6179279a8d775273484c36) sobre fixture de la suite: base 1 error, corregida 0 errores/advertencias con y sin --include-node. Oráculos M05 y paridad offline 5/5, sintaxis correcta. Queda por confirmar la ejecución completa de CI/Pages del SHA corregido. El cierre V1.0 y pull definitivo no están acreditados.

## NODE-M05-JS-MODERNO-NATIVO-01 · 2026-12-29

Roles: IA pedagógica, técnica, ejecutora y auditora. Base exacta `e7973400a81d688e3b35f993b98408b0ca69d259`, árbol `9ffcfcda943d840c202cc9760bdb81c73ea75cf9` (2010 entradas, sin truncar); recuperadas 49 rutas de AGENTS, V1.0, gestión, matrices, contrato, catálogos, inventarios y 17 guías Node. [CI 52600007380](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52600007380) y [Pages 52600007310](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52600007310) concluidos con éxito en esa base. Windows 162763154126 y Ubuntu 162763154088: 8177 referencias locales, 623 de origen/destino Node; catálogo 146 guías, 116 ejercicios, 102 proyectos sin errores ni advertencias; 335 JS/83 JSON sin errores; 215/215 JS, 22/22 Node (cuatro M04), 25/25 histórico. Chrome 162763153549: 2893 Git, 5597 HTML, 7852 homologación, 2054 JS (60 recorridos distintos 01–60), 524 Node, 19 gestor; siete anchos (320/375/390/768/1024/1366/1920), teclado y accesibilidad automatizada, cero fallos o recursos locales faltantes. Conciliado el pendiente técnico de M04; no se afirma dominio humano.

- M05 [presentación](../../NODE/Principiante/05.%20JavaScriptModerno/index.html) y [guía](../../NODE/Documentacion/apuntes/JAVASCRIPT%20MODERNO.md): se reproducen promedio de array disperso [,80] = 40, promedio de dos MAX_VALUE = Infinity, categoría objeto compartida en copia, desbordamiento del total y TypeError de desestructuración al agregar null. Ejemplos de productos sin datos de entrada, explicación incorrecta del coste de deduplicación con Set y carga de configuración que oculta errores de permisos/JSON.
- Correcciones: datos y resultados reproducibles; var sigue vigente, map/Set/Map y copias con límites explícitos; ?? conserva cero, find ausente, ESM guiado y .mjs; configuración distingue ENOENT del resto de errores, puertos 0–65535 y diagnóstico de JSON inválido; promedio denso/finito y porcentaje acotado; catálogo normaliza campos escalares, copias independientes, rechazo sin mutación ni consumo de ID y total finito. Laboratorio, cuatro pistas, retos con soluciones, proyecto guiado/semiguiado/autónomo; M06–M10 y M15 se anticipan con apoyo, HTTP nativo M14 antes de frameworks. Simulaciones de navegador identificadas como tales. Conservadas rutas, contenido, claves, lector offline, distribución 8/6/3, JS60 y acta humana JS.
- Evidencia local: cinco bases y cinco blobs de destino cotejados, Node 24.24.0/Linux/Bash; suite nativa 26/26 (cuatro oráculos M05: presentación/configuración, guía/ESM/catálogo, promedio/porcentaje/retos y simulador/presets), paridad 17/17, CRLF focal 5/5, sintaxis de lector y suites correcta. Proyecto literal npm start (3 cursos, 36 horas y validación) y npm test 3/3. Histórico M05 1/1 con fixture exacto blob ac35295d6021ff7f1359547aa7130cb1740f681b de base 609a631690f818c673513ae08b2484189994746b, 12 equivalencias de bloque e IIFE explícitas; no sustituye CI completa.
- Siguiente incumplimiento probado M01: proyecto literal presenta RangeError sin diagnóstico con PORT=abc, puerto anunciado :0 con PORT vacío/0, 405 sin Allow y objetivo absoluto HTTP malformado provoca TypeError de URL y salida del proceso. La tabla de rutas confunde 404 con método no permitido. Pendiente corrección y pruebas reales nativas, sin herramientas añadidas.
- [ ] Confirmar CI, Pages, Windows/Ubuntu y Chrome del SHA resultante y continuar contraste individual de los pendientes obligatorios. Mantener cierres administrativos Git/HTML/CSS y confirmaciones humanas JS. Narrador de Windows, depurador y dominio Node son validaciones humanas independientes. V1.0 y pull definitivo siguen pendientes.

## NODE-M04-REPL-NATIVO-01 · 2026-12-29

Roles: IA pedagógica, técnica, ejecutora y auditora. Base exacta `d53294b4c14cf2f62f60ecdd30a99de75b7ff6fb`, árbol `d45fb74c3d579f455347db4446f2c67cc7934ea6` (2010 entradas, sin truncar). Recuperadas y cotejadas 49 rutas de AGENTS, V1.0, gestión, matrices, contrato, catálogos, inventarios y 17 guías Node. [CI 52589247548](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52589247548) y [Pages 52589247565](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52589247565) completados con éxito en ese SHA. Windows y Ubuntu: 8165 referencias locales, 611 de origen/destino Node, catálogo 146 guías, 116 ejercicios y 102 proyectos sin errores ni advertencias; 335 JS/83 JSON sin errores, 215/215 JS, 18/18 Node (incluidas cuatro pruebas M08), 25/25 histórico. Chrome: 2893 Git, 5597 HTML, 7852 homologación, 2054 JS (60 recorridos distintos del 01 al 60), 524 Node, 19 del gestor nativo, sin fallos ni recursos faltantes; siete anchos 320/375/390/768/1024/1366/1920 y comprobaciones de teclado, foco y accesibilidad. Conciliado el pendiente técnico CI/Pages de M08, no el dominio humano.

- M04 [presentación](../../NODE/Principiante/04.%20REPL/index.html) y [guía](../../NODE/Documentacion/apuntes/REPL.md): `.clear` se trataba como reinicio de variables; en REPL estándar `const x = 10; .clear; x` (entradas independientes) mantiene 10 y redeclarar resulta en SyntaxError. Se distinguían insuficientemente las entradas que guarda `.save`, el riesgo de sobrescribir código y la ejecución de `.load`. Simulación mostraba 26/20 módulos obsoletos y admitía cantidades no enteras; el catálogo no controlaba rangos/alias ni distinguía sufijo CJS. Instrucción de terminal no alineada a Git Bash.
- Correcciones: explicar `.clear` frente a `.break`, contexto global frente a personalizado, sesión nueva con `.exit` y `node`, transcripción real, guardar entradas en destino nuevo y cargar solo código confiable. Ejemplo didáctico de avance 17/60 con 8 de 17 (47 %) y 60 de 60, sin alterar progreso real. Rechazo de entradas inválidas, IDs y estadísticas fuera de rango; persistencia JSON con campos escalares conocidos, copias independientes, cupos cero válidos, error sin mutación. Laboratorio real con tres cursos, Git 14 cupos, 250000 y archivo `catalogo.json`; proyecto `catalogo.cjs` con dos sesiones, guía anticipatoria M06/M08/M10 sin exigir SQL, ejemplos, cuatro niveles de ayuda, modalidades guiada, semiguiada y autónoma y criterios. Separar simulación del terminal real. Se mantienen las unidades anteriores, rutas, claves, plantilla, 8/6/3, JS 60 y acta humana JS.
- Evidencia: cinco bases exactas cotejadas con árbol remoto. Node 24.24.0/Linux/Bash: suite nativa 22/22, cuatro nuevos oráculos M04 (REPL real: .clear/.save/.load/reinicio; catálogo literal con dos sesiones, recuperación, errores y límites; simulador y preset; laboratorio literal con cupos, suma y JSON). Paridad 17/17 guías; prueba focal CRLF 5/5; sintaxis de suites y lector correcta. Histórico M04 1/1 con fixture exacto 96044932a960f7e660f06ed485cd55ee0c986b5c de base 609a631690f818c673513ae08b2484189994746b; siete bloques y equivalencia de IIFE explícitos, no es la prueba completa de Git. No se afirma aprobación manual.
- Siguiente incumplimiento probado M05: `promedio([,80])` devuelve 40 en vez de rechazar un hueco, `promedio([Number.MAX_VALUE,Number.MAX_VALUE])` devuelve Infinity; categoría objeto comparte referencia y permite mutación externa del catálogo, resumen de horas desborda, `agregarCurso(null)` falla con un TypeError de desestructuración. Presentación usa productos sin declararlos en dos ejemplos y oculta permisos/JSON inválido al devolver [] ante cualquier error. Pendiente corrección y pruebas literales. No es una ampliación de V1.0.
- [ ] Confirmar CI, Pages, Windows/Ubuntu y Chrome del SHA resultante; continuar contraste pedagógico y actividades restantes. Conservar cierres administrativos Git/HTML/CSS y las confirmaciones humanas JS. Narrador Windows, depurador y dominio Node requieren evidencia humana exclusiva cuando se agote trabajo técnico. V1.0 y pull definitivo siguen pendientes.

## NODE-M08-JSON-NATIVO-01 · 2026-12-29

Roles: IA pedagógica, técnica, ejecutora y auditora. Base exacta `ab2501e2d59b5f07722e236e636b57460534f7bc`, árbol `54e54c8f8a1f10653053eb4ea457382bdde18380` (2010 entradas, sin truncar); recuperadas 49 rutas de gestión, AGENTS, V1.0, matrices, contrato, catálogos, inventarios y 17 guías Node. [CI 52578495890](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52578495890) y [Pages 52578495989](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52578495989) concluidos con éxito en ese SHA. Windows y Ubuntu: 8153 referencias locales, 599 de origen/destino Node; 0 errores/advertencias; 146 guías, 116 ejercicios, 102 proyectos; 335 JS/83 JSON sin errores; 215/215 JS, 14/14 Node (incluidos los tres oráculos M02), 25/25 histórico. Chrome real: 2893 Git, 5597 HTML, 7852 homologación, 2054 JS (60 recorridos distintos, del 01 al 60), 524 Node y 19 comprobaciones del gestor; cero fallos, errores de navegador o recursos faltantes, siete anchos. Se concilia el pendiente de CI/Pages de M02, sin transferir dominio del estudiante.

- M08 [presentación](../../NODE/Principiante/08.%20JSON/index.html) y [guía](../../NODE/Documentacion/apuntes/JSON.md): se mezclaban CJS y ESM como un archivo, el reviver convertía cualquier cadena similar a fecha y aceptaba normalizaciones, JSON válido se confundía con objeto de configuración, se exageraban garantías de filtrado y clonación; NDJSON no distinguía contrato general/objeto por registro ni diagnóstico preciso.
- Corrección: ejemplos de CJS/ESM separados con datos de entrada, importación JSON, lectura/escritura sin alterar la entrada y validador de objeto/puerto; fechas UTC canónicas solo en campo pactado y sin conversiones colaterales; separar sintaxis JSON, forma y dominio, excluyendo claves sin prometer una garantía de seguridad. JSON primitivo, stringify y límites de structuredClone (RegExp.lastIndex y DataCloneError), NDJSON con numeración original y espacios. Tres pistas y solucionario razonado, práctica semiguiada y reto autónomo, escenarios y entradas reproducibles. Se mantienen los ejemplos previos y progresión M06 → M08 → M10/M12/M14; complementarios TS, MongoDB/BSON y PostgreSQL json/jsonb no son prerrequisitos de Node ni de JSON. No se cambian catálogo, rutas, claves, plantilla, niveles 8/6/3, 60 JS ni el acta humana JS.
- Evidencias locales sobre cinco blobs cuya base se cotejó con el árbol remoto: Node 24.24.0/Linux, arnés literal `node --test scripts/node-native-activities.test.cjs` 18/18, cuatro nuevos oráculos M08 (configuración/NDJSON y número de línea; 14 combinaciones de fechas en guía y presentación incluyendo imposibles/campo no pactado; CJS/ESM, importación, escritura, prueba literal y clon; cinco escenarios y cuatro presets), paridad 17/17 offline; repetición focalizada CRLF 5/5 en fuentes modificadas; sintaxis de suites y lector correcta. Histórico M08 1/1 sobre fixture exacto del blob 0837c8dd5b68b02192fddefe06dee96f1864eb9c en base 609a631690f818c673513ae08b2484189994746b (nueve bloques con sus equivalencias concretas y hash de IIFE); no se afirma que esta prueba local sea el recorrido integral de Git.
- [ ] Confirmar CI, Pages, Windows/Ubuntu y Chrome del SHA resultante; continuar contraste individual de M04/M05 y restantes hallazgos V1.0 justificados. No reabrir Git/HTML/CSS sin regresión. El Narrador Windows, depurador y dominio de Node requieren evidencia humana exclusiva, una vez finalizado trabajo técnicamente ejecutable. No se certifica V1.0 ni se acredita el pull definitivo.

## NODE-M02-FUNDAMENTOS-NATIVO-01 · 2026-12-29

Base `b572385d9bffd7aa27ca5ed369020026dd8b0f56`: [CI 52545470752](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470752), [Pages 52545470815](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470815) exitosas, 11/11 arnés Node (M07 offline), 25/25 histórico, 215/215 JS y Chrome real sin fallos; se concilia M07. En M02 [presentación](../../NODE/Principiante/02.%20Fundamentos/index.html) y [guía](../../NODE/Documentacion/apuntes/FUNDAMENTOS.md) se corrigen conteo 17, contrato de suma/validación, loopback, simulador HTTP y soluciones de los tres niveles, pistas y modalidades; arnés local 14/14, CRLF dirigido 4/4, histórico M02 1/1, paridad 17/17. Evidencia individual y límites en [AUDITORIAS.md](AUDITORIAS.md) (NODE-M02-FUNDAMENTOS-NATIVO-01). Pendiente CI/Pages del nuevo SHA, M08 y contraste obligatorio restante. No altera 8/6/3, JS 60, rutas, progreso, cierres administrativos ni validación humana. No certifica V1.0.

## NODE-M07-NPM-NATIVO-01 · 2026-12-29

Base `550f0cfcb09122e76371fa97b6372e95f9341b59`: [CI 52535693398](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52535693398) y [Pages 52535693491](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52535693491) exitosas, inventario histórico 25/25 y Chrome real sin fallos; se concilia M12–14. M07 [presentación](../../NODE/Principiante/07.%20NPM/index.html) y [guía](../../NODE/Documentacion/apuntes/NPM.md): ejemplos externos complementarios después de los fundamentos HTTP, laboratorio local de npm/lockfile sin red, pistas y solucionarios completos, precisión de npm ci/SemVer; lector offline 17/17, arnés nativo local 11/11, conservación histórica dirigida 1/1. Evidencia individual y límites en [AUDITORIAS.md](AUDITORIAS.md) (NODE-M07-NPM-NATIVO-01). Pendiente CI/Pages de esta publicación y contraste restante M02/M08; no se cambia la distribución 8/6/3, JS 60, cierres administrativos ni validaciones humanas. No certifica V1.0.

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

- [x] Integrar pedidos con el catálogo, probar Fetch y Axios, incluir Yargs, Winston, Nodemon, UUID, dependencias inyectadas y evaluación avanzada de 12 preguntas.
- [x] Alinear el inventario del explorador Chrome con 18/22/20 en JavaScript.
- [ ] Conservar pendientes las actas humanas, Narrador y validación integral de dominio.

## JS60-NODE17-20261217

- [x] Publicar 60 presentaciones JS y evaluar las tres nuevas competencias. Conservar las claves anteriores.
- [x] Añadir una práctica ejecutable por cada una de las 17 guías Node y verificar la solución del gestor ante ID ambiguo.
- [ ] Completar la revisión semántica V1.0 y las actas humanas, incluido Narrador. Revisar la cobertura backend avanzada de la matriz Node.

## REVISION-20261217

- [x] Probar CineSearch en Chromium con entregas controladas y el menú a 375 px con ambas preferencias.
- [x] Corregir desbordamientos de Chatbox, Local Storage y Texturizador. Ampliar el laboratorio Node de inventarios.
- [ ] Verificar CI y Pages de la entrega, incluido vídeo HTML 07. Conciliar 57 módulos JS con el objetivo de 60, contrastar competencias y completar actas humanas y Narrador. Continúa el desarrollo de Node.

## JS-GUIA-CARRERAS-20261216 — 2026-12-16

- [x] Corregir ejemplo pedagógico de debounce y AbortController: invalidación inmediata al editar/vaciar, identidad de consulta, errores y limpieza del controlador. Sincronizar lector offline (70/70), verificar 6 casos aislados y un test literal. Evidencia en [auditoría](AUDITORIAS.md#js-guia-carreras-20261216--2026-12-16).
- [ ] Incorporar regresiones de CineSearch al recorrido real de navegador y confirmar CI/Pages y actas para cierre Git→JavaScript.

## JS-ACTA-RECUENTO-20261216 — 2026-12-16

- [x] Conciliar 66 → 70 preguntas del acta humana JS (23/27/20), según [auditoría](AUDITORIAS.md#js-acta-recuento-20261216--2026-12-16) y prueba del SHA `a6925fa394993a4f4355ac38e52657b5dc91c360`; corregido en `3ae0bb0a3ab9b661d73652ef3e0f30ef02a12528` sin aprobar casillas humanas.
- [ ] Resolver el fallo de cajón móvil con preferencia persistida en 375 px; conservar las aserciones de browser. Validar cobertura V1.0, CI/Pages del SHA final y actas humanas aplicables para el cierre Git, HTML, CSS y JS. No autorizar pull definitivo todavía.

## UI-BARRAS-ACTIVIDADES-20261215 — 2026-12-15
- [x] Corregir geometría de la barra compacta desde la plantilla global sin alterar enlaces ni enseñanza.
- [x] Unificar en una barra final los botones de itinerario y continuación, preservando los siete accesos del laboratorio JS 04 y colocando Anterior/Siguiente en extremos.
- [x] Añadir regresión transversal Chrome en cinco tecnologías y siete anchos.
- [x] Validadores locales (enlaces, catálogo, sintaxis) y 134/134 pruebas unitarias aprobadas.
- [x] Corregir centrado residual de iconos Git a 1024px detectado por CI 49697077464; conservar tolerancia y diagnosticar cada destino.
- [x] Neutralizar borde residual de enlaces inactivos demostrado en CI 49697360503; uniformar dimensiones de botones finales y añadir comprobación de igualdad de medidas.
- [x] Excluir los enlaces del panel de la regla general de contorno con especificidad de ID, demostrado por la CI 49697710854; mantener prueba de reposo.
- [ ] Confirmar recorrido Chrome en CI, pruebas históricas Node con historial completo, Pages del nuevo SHA y validación visual humana. No certificar pull definitivo antes de esas comprobaciones. Véase [auditoría](AUDITORIAS.md#ui-barras-actividades-20261215--2026-12-15).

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

## JS-SOLUCIONARIOS-03-21 (2026-12-11)

- [x] Completar Pista 4 de Asistencia y Delegación con código íntegro de la implementación y casos específicos.
- [x] Comprobar sintaxis de ambos códigos y siete casos de evaluarAsistencia en ejecución JavaScript aislada.
- [ ] Confirmar CI, pruebas de navegador y aceptación humana; auditar los otros 35 solucionarios sin ampliar el estándar.

## HOMOLOGACIÓN UNIVERSAL DE EJERCICIOS DE TODA LA ACADEMIA (2026-12-11)

- [x] **CSS (`13/13`) y HTML (`15/15`):** Homologar encabezados (`Enunciado`, `Práctica interactiva`, `Ayudas progresivas`), `Criterios de aceptación`, rejilla `.academy-horizontal-grid` (`07`–`10` en CSS) y `Pista 4` con código y casos de prueba.
- [x] **Git y GitHub (`38/38`):** Añadir `Enunciado`, `Criterios de aceptación`, `Resultado esperado`, `Ayudas progresivas` y bloques de comandos Git Bash + casos en el nivel 4 sin romper `git-exercises.js` ni `git-pilot-audit.cjs`.
- [x] **Node.js (`1/1`):** Homologar `NODE/Ejercicios/Fundamentos/01-primer-programa/index.html` con Git Bash, cuadrícula `2` columnas, práctica interactiva y `4` pistas.
- [x] **Plantilla maestra:** Conservar `.academy-hints-list` en `RESOURCES COURSE/templates/practice.html`.
- [ ] **Pendiente externo/humano:** Publicación en `origin/main` (bloqueo TLS local `SEC_E_UNTRUSTED_ROOT`), confirmación CI/Pages y validación humana en [ACTA_VALIDACION_HUMANA_JS.md](ACTA_VALIDACION_HUMANA_JS.md).

## CONSOLIDACIÓN DEFINITIVA DE EJERCICIOS Y LABORATORIOS DE TODA LA ACADEMIA (2026-12-11)

- [x] **Referencia `132eb41f` y `37/37` ejercicios JS:** Separar `Enunciado` y `Práctica interactiva` en `.academy-horizontal-grid` en los `37/37` ejercicios, incluir `Criterios de aceptación`, `Pista 4` con `<pre><code>` + casos normal/límite/inválido + alternativa válida, mover pistas fuera de `<head>` en `Uso de Cookies` y retirar el `style=` residual en `06 Metodos de Arrays`.
- [x] **Responsive y 12/12 laboratorios JS:** Corregir desbordamiento de `.bg-glow` en `.academy-js-demo` (`academy.css`), actualizar rutas `01`–`03` en `scripts/js-browser-cases.cjs`, y verificar `182/182` en `browser-smoke.cjs --js` más CDP (`8` anchos, zoom `200 %`, teclado, offline, `IndexedDB` + `Cache API` + `SW`).
- [x] **Preparación de plantilla transversal:** Alinear `RESOURCES COURSE/templates/practice.html` con la referencia y registrar el estado de `Git`, `HTML`, `CSS` y `NODE` antes de propagar tras aceptación humana.
- [ ] **Pendiente externo/humano:** Publicación en `origin/main` (bloqueo TLS local `SEC_E_UNTRUSTED_ROOT`), confirmación CI/Pages y aceptación humana de la interfaz de referencia en [ACTA_VALIDACION_HUMANA_JS.md](ACTA_VALIDACION_HUMANA_JS.md) previa a la propagación definitiva a Git, HTML, CSS y Node.js.

## HOMOLOGACIÓN DEFINITIVA DE LOS EJERCICIOS DE JAVASCRIPT (2026-12-11)

- [x] **CI #1078 (`git-pilot-audit.cjs`):** Conciliar rutas en `INVENTARIO_GIT.md` (`156` archivos validados).
- [x] **Homologación (`37/37`):** Unificar plantilla (`ejercicio-template`, `<main class="academy-practice">`, cabecera con icono, nivel, competencias, prerrequisitos, navegación global) y retirar referencias `Junior`/`Mid`/`Master`.
- [x] **Seguridad y CSS:** Sustituir `innerHTML` / `cssText` / `style=` en `09 Delegacion de Eventos y Closest`, `06 Metodos de Arrays`, `10 Fetch y Estados de UI` e `Intersection Objects Lazyload` usando `createElement`/`textContent` y clases globales en `academy.css`.
- [x] **Validación:** `git-pilot-audit`, `check-links`, `validate-catalog`, `check-frontend-syntax`, `check-template-contract`, `88/88` unitarias y `browser-smoke.cjs` (`--js`, `--compatibility`).
- [ ] **Pendiente externo/humano:** Publicación en `origin/main`, CI/Pages del SHA final y acta de validación humana.

## AUDITORÍA PEDAGÓGICA, AMPLIACIÓN Y PERFECCIONAMIENTO DE JAVASCRIPT (2026-12-11)

- [x] **Fase 1:** Ampliar las `6` guías breves, completar `Referencias oficiales` en `51` guías (`70/70`), regenerar `docs-data.js` y reforzar módulos `36`, `37`, `38`, `39` y `41`.
- [x] **Fase 2:** Crear e integrar `6` ejercicios nuevos (`12A`, `22A`, `22B`, `31A`, `31B`, `31C` -> `37` ejercicios totales) con pistas, solucionario, casos límite/error y pruebas en Chrome.
- [x] **Fase 3:** Crear e integrar `6` laboratorios reales nuevos (`Lab 03A`, `05A`, `05B`, `06A`, `06B`, `06C` -> `12` laboratorios totales) con Git Bash, rúbrica y ejecución real en Chrome.
- [x] **Fase 4:** Incorporar `Modalidad guiada`, `semiguiada` y `autónoma` en los `16/16` proyectos y ampliar las `3` evaluaciones (`21 + 25 + 20 = 66` preguntas).
- [x] **Fases 5–7:** Integrar en `courses.js`, `catalog.json`, índices y validar con enlaces, catálogo, sintaxis, contrato de plantilla, `88/88` unitarias y `browser-smoke.cjs` (`--js`, `--compatibility`).
- [ ] **Pendiente externo/humano:** Confirmar push a `origin/main`, CI/Pages del SHA final y completar [ACTA_VALIDACION_HUMANA_JS.md](ACTA_VALIDACION_HUMANA_JS.md).

## CIERRE DE PENDIENTES DE VERIFICACIÓN JAVASCRIPT Y UNIFORMIDAD DE LABORATORIO (2026-12-10)

- [x] Verificar las 3 evaluaciones JS (`fundamentos`, `intermedio`, `avanzado`) con respuestas vacías, incorrectas (`0 %`), correctas (`100 %`), recarga, retorno al índice en `js_assessments` y reinicio sin borrar historial.
- [x] Ejecutar en Chrome las prácticas reales (`index.html` + `app.js`) de los 6 laboratorios de JavaScript (`Lab 01`–`Lab 06`).
- [x] Uniformar el módulo de laboratorio interactivo (`.glass-card > .lab-panel`, `#labEditor`, `#labPreview`, `.lab-actions-bar`) en los `57/57` módulos de JavaScript respecto a CSS, HTML y Git.
- [x] Comprobar las operaciones principales de las `51` actividades clasificadas `offline: true` con la red externa bloqueada (`164/164` en `browser-smoke.cjs --js`, `107/107` en `--compatibility`, `88/88` unitarias y validadores estáticos en `0` errores).
- [ ] **Pendiente externo/humano:** Publicación en `origin/main`, verificación de CI y GitHub Pages del SHA final y acta de validación humana.

## HOMOLOGACIÓN VISUAL Y CIERRE DEFINITIVO DE JAVASCRIPT (2026-12-10)

- [x] **Fase 1:** Homologar botón superior `🏠 Curso` (`<span class="btn-text">Curso</span>`) en las `57/57` presentaciones JS con HTML y CSS, conservando las correcciones de `f2205e71`, `b5cee916` y `3d478c85`.
- [x] **Fase 2:** Verificar ejecución sin red de `56` actividades (`0` errores), actualizar `51` indicadores `"offline": true` en `catalog.json` (manteniendo `5` en `false`) y ampliar `scripts/js-browser-cases.cjs` con `6` laboratorios y `3` evaluaciones.
- [x] **Fase 3:** Ejecutar validadores estáticos, `88/88` pruebas unitarias y `browser-smoke.cjs` (`--js`, `--compatibility`, `--css`, `--git`).
- [x] **Fase 4:** Preparar `Documentacion/Gestion/ACTA_VALIDACION_HUMANA_JS.md`.
- [ ] **Pendiente humano:** Publicar en `origin/main` (si aplica bloqueo TLS local), confirmar CI/Pages y completar el acta de validación humana.

## CIERRE INTEGRAL DE JAVASCRIPT V1.0 (2026-12-10)

- [x] **Fase 1:** Actualizar `MATRIZ_PEDAGOGICA_JS.md` con rutas reales y estados (histórico/corregido/pendiente); corregir asociación `14. Mostrar Datos Web` → `25. Location` (`catalog.json`, `courses.js`, matriz).
- [x] **Fases 2–3:** Verificar `57` módulos, `70` guías, `31` ejercicios, `6` laboratorios, `3` evaluaciones y ampliar `scripts/js-browser-cases.cjs` a los `16/16` proyectos (añadiendo los `5` restantes).
- [x] **Fase 4:** Corregir desbordamiento a `320 px` en `Mini Ecommerce` (`academy.css`) y validar `8` resoluciones, **zoom 200 %** y foco por teclado en Chrome.
- [x] **Fase 5:** Ejecutar validadores estáticos, `88/88` pruebas unitarias y `browser-smoke.cjs` (`--js`, `--compatibility`).
- [ ] **Pendientes humanos / publicación:** Publicar en `origin/main` (bloqueo local TLS), confirmar CI/Pages y aceptación humana (incluyendo Narrador de Windows).

## CIERRE DE AUDITORÍA 40C972DF — JAVASCRIPT (2026-12-10)

- [x] **Prioridad 1:** Corregir Ejercicio `03 Asistencia` (`10 %` en `30` días = `3` faltas máx.), `02 Fiesta y Entrada` (todas las ramas tras primer pase gratis), `14 Mostrar Datos Web` (`window.location`), `17 Promedio de Notas` (`3` notas), contrastar los `31` ejercicios y añadir pruebas de regresión en `scripts/academy.test.cjs` (`788ac962`).
- [x] **Prioridad 2:** Refinar `2 540` comentarios genéricos en `118/133` archivos `.js` (`0` pendientes en Variables, Operadores, Modo estricto, Funciones flecha y Geolocalización), retirar `37` comentarios obsoletos de audio y sincronizar `6` conteos de diapositivas (`13`).
- [x] **Prioridad 3:** Ejecutar validadores estáticos, `88/88` pruebas unitarias Node y `browser-smoke.cjs` (`--js`, `--compatibility`).
- [ ] **Pendiente externo:** Publicar commits en `origin/main` y confirmar CI/Pages.

## CIERRE PEDAGÓGICO Y DE CALIDAD DE JAVASCRIPT (2026-12-10)

- [x] Sustituir `1 849` comentarios genéricos en `133` archivos `.js` propios por explicaciones contextualizadas (incluyendo Variables, Operadores, Modo Estricto, Funciones Flecha y Geolocalización) con equivalencia de tokens JS.
- [x] Eliminar comentarios obsoletos de sonidos de interfaz y clasificaciones `Master`/`Mid`/`Junior`.
- [x] Individualizar los `4` niveles de ayuda (`<details>`) en los `31` ejercicios con APIs reales y casos de prueba, y corregir las `3` referencias rotas a `main.js` (`18`, `21`, `22`).
- [x] Enriquecer las `5` guías `.md` breves, regenerar `docs-data.js` (`70` guías) y verificar cobertura de `57` presentaciones, `3` evaluaciones (`18`+`22`+`17` preguntas), `6` laboratorios y `16` proyectos.
- [x] Ejecutar validadores estáticos, `87/87` pruebas unitarias y recorridos Chrome (`--js`, `--compatibility`).
- [ ] **Pendiente externo:** Publicar en `origin/main`, confirmar CI/Pages y validación humana aplicable.

## CONSOLIDACIÓN INTEGRAL DE JAVASCRIPT (2026-12-10)

- [x] **Fase 1:** Reorganizar `9` módulos y `16` guías `.md` por nivel (`18` Fundamentos, `22` Intermedio, `17` Avanzado), conservar `progressKey` históricos, crear `9` rutas de compatibilidad `legacy-route.js`, actualizar `courses.js`, `catalog.json`, `JAVASCRIPT/index.html` y regenerar `docs-data.js` (`70` guías). (`8841153e`)
- [x] **Fase 2:** Auditar y retirar los `18` `style.css` históricos sin dependencias activas, conservando `academy.css` y el tema amarillo JS. (`8841153e`)
- [x] **Fase 3:** Documentar `68` de `133` archivos `.js` propios (`1 810` comentarios con equivalencia de tokens JS) verificando `docs-data.js` por separado. (`fe9f4e29`)
- [x] **Fase 4:** Completar ayudas progresivas de `4` niveles en `31/31` ejercicios y `6/6` laboratorios, más notas de alcance progresivo en `01. Modo Estricto`, `03. Funciones Flecha` y `03. Concatenacion`. (`ee8a24e5`)
- [x] **Fase 5:** Ejecutar validadores estáticos, `87/87` pruebas unitarias y recorridos Chrome `--js` y `--compatibility` (`0` fallos).
- [ ] **Pendiente externo:** Publicar commits en `origin/main` (bloqueo local TLS), confirmar CI/Pages y validación humana aplicable.

## JAVASCRIPT — INVENTARIO Y MATRIZ INICIAL (2026-12-10)

- [x] Inventariar 57 módulos y asociar las 70 guías.
- [x] Crear matriz pedagógica inicial con competencias y evidencias propuestas.
- [x] Incorporar 126 recursos JS al catálogo y comprobar rutas, unicidad y grafo.
- [x] Identificar nueve módulos y 16 apuntes con discrepancias de ubicación y documentar destinos.
- [x] Verificar prerrequisitos/actividad, contenido offline generado, y migrar rutas con compatibilidad.
- [x] Verificar dependencias de 18 CSS históricos antes de retirar.
- [x] Auditar y corregir comentarios de JS por módulo (`1 810` comentarios en `68/133` archivos, equivalencia verificada).
- [ ] Confirmar CI/Pages y aceptación humana aplicable.

## ESTADO INMEDIATO DE FLECHA DEL PORTAL (2026-12-10)

- [x] Recuperar el fallo de CI de `b510911` y retirar la transición del icono sin reducir pruebas.
- [ ] Confirmar CI y Pages y repetir verificación visual al 200 %.

## CORRECCIÓN DE PREPARACIÓN DE PRUEBA RESPONSIVE (2026-12-10)

- [x] Recuperar el fallo exacto de CI de `b652dc5` y ajustar la preparación de la prueba sin reducir las aserciones.
- [ ] Confirmar ejecución satisfactoria de la prueba y CI/Pages del nuevo SHA.
- [ ] Confirmar aceptación visual de la flecha al 200 % antes de cerrar la regresión.
- [x] Recuperar inventario inicial de JS y contrastar rutas registradas (solo lectura).
- [ ] Completar diagnóstico pedagógico y conciliación del inventario JS antes de modificar módulos.

## CORRECCIÓN DE FLECHA DEL MENÚ LATERAL (2026-12-10)

- [x] Identificar la causa en la regla responsive y corregir el giro sin modificar el diseño ni las etiquetas accesibles existentes.
- [x] Incorporar comprobaciones de regresión en el recorrido de navegador.
- [ ] Confirmar CI, Pages y prueba de navegador del nuevo SHA.
- [ ] Confirmar visualmente la flecha y el cierre al 200 % por el propietario.

## CIERRE PUNTUAL DE 44 COMENTARIOS DE ACADEMY.CSS (2026-12-10)

- [x] Revisar y corregir 18 desplazamientos, 12 variables CSS y 14 márgenes sobre `4c10beb8`.
- [x] Verificar igualdad exacta del CSS fuera de comentarios y ausencia de los patrones originales seleccionados.
- [x] Registrar el alcance y la evidencia independiente en AUDITORIAS y ESTADO, sin ampliar V1.0.
- [ ] Confirmar CI y GitHub Pages del SHA publicado.
- [ ] Confirmar validación humana aplicable al SHA final de plantilla (sin atribuirla a la IA).

## PRECISIÓN PEDAGÓGICA Y CONTEXTUAL FINAL DE ACADEMY.CSS (2026-12-10)

- [x] Rectificar el registro previo de cero candidatos pendientes y corregir `1 872` comentarios contextuales en `RESOURCES COURSE/css/academy.css` (incluyendo las `960` ocurrencias de «este componente de la plantilla», `27` de `padding`, `18` de `position`, `18` de variables CSS, `14` de `margin` y las líneas `174`, `175`, `294`, `9497`, `13084`, `27275`).
- [x] Retirar `731` afirmaciones de contraste garantizado sin evidencia y precisar estados `none`/`0`, porcentajes, dimensiones y valores `auto`.
- [x] Verificar equivalencia sintáctica (`146 530` tokens), validadores estáticos, `87` pruebas unitarias y `browser-smoke --css`.

## REFINAMIENTO CONTEXTUAL DE ACADEMY.CSS (2026-12-10)

- [x] Recuperar `13a6dca3` y revisar las `30 903` líneas de `RESOURCES COURSE/css/academy.css`.
- [x] Corregir `1 692` comentarios contextuales (cubriendo las `541` coincidencias candidatas de anchos, alturas, fondos/colores, padding, display, posicionamiento, variables y márgenes) y `46` contradicciones `none`/`0` (`border: none`, `box-shadow: none`, `outline: none`, `text-decoration: none`).
- [x] Comprobar equivalencia sintáctica (`146 530` tokens idénticos), validadores estáticos, `87` pruebas unitarias y `browser-smoke --css`.

## CIERRE DEFINITIVO DE LA PLANTILLA CSS GLOBAL (2026-12-10)

- [x] Integrar `d08524dd` (`origin/main`) y auditar la totalidad de `RESOURCES COURSE/css/academy.css` (`30 903` líneas, `14 771` declaraciones).
- [x] Sustituir `3 683` comentarios genéricos o incompletos por explicaciones pedagógicas con valor, unidad y efecto en layout/accesibilidad, y desglosar reglas compactas (`0` sin comentar, `0` multi-declaración).
- [x] Verificar equivalencia sintáctica completa por tokens CSS frente a `3ca26102` (`146 530` tokens idénticos).
- [x] Ejecutar `check-links`, `validate-catalog`, `check-frontend-syntax`, `check-template-contract`, `87` pruebas unitarias, `browser-smoke --css` (`851`), `--git` (`2 455`) y verificación CDP de **zoom real 200 %**, `7` resoluciones, `prefers-reduced-motion`, `forced-colors` y foco por teclado en las `5` tecnologías.
- [ ] **Pendiente humano externo:** Verificación física con **Narrador de Windows** sobre el SHA final.

## CIERRE DE AUDITORÍA DOCUMENTAL Y ESPECIFICIDAD (2026-12-10)

- [x] Integrar `3ca26102` (`origin/main`) y verificar ausencia de conflictos Git reales sin resolver.
- [x] Corregir analizador de especificidad en `CSS/Laboratorios/actividad.js` (`:nth-child(... of ...)`, `:before` histórico, listas `,`, rechazo de sintaxis inválida `div >` y `:where()`, comillas/escapes) y añadir pruebas de regresión para los 11 casos en `scripts/academy.test.cjs`.
- [x] Conservar `outerWidth = Math.max(width, paddingBothSides)` en Box Model y ejes dinámicos en Flexbox (`CSS/Laboratorios/actividad.js`).
- [x] Completar las `146` declaraciones restantes de `RESOURCES COURSE/css/academy.css` (`0` pendientes, integridad de tokens verificada).
- [x] Ejecutar validadores, pruebas unitarias y smoke tests de navegador tras la edición final y registrar evidencias reales.

## DOCUMENTACIÓN Y COMENTACIÓN INTEGRAL DEL CÓDIGO (2026-12-10)

- [x] Integrar `fccd79f6` (`origin/main`) y verificar inventario real (`29` CSS educativo, `1` CSS global, `25` JS Git, `2` JS HTML, `3` JS CSS, `11` JS compartido, `317` HTML, `116` Markdown).
- [x] Corregir calculadoras Box Model, Especificidad y ejes Flexbox + añadir JSDoc y comentarios en `CSS/Laboratorios/actividad.js`.
- [x] Corregir pesos reales `@font-face` (`800` y `200`) en `RESOURCES COURSE/css/academy.css`.
- [x] Añadir `:focus-visible` accesible en `CSS/Intermedio/06. Flexbox/07. Layout/style.css`.

## CSS — Aceptación humana y cierre del propietario (2026-12-10)

Base validada: `b1c94e5c5309de5678bd9b7f5162e9289f8f2945`. CI y Pages aprobados (runs 48569379234 y 48569379089). El propietario confirma pull, funcionamiento visual, Narrador de Windows, lectura, controles y navegación por teclado sin observaciones. Evidencia humana declarada por el propietario, no ejecutada por la IA. Se registra aceptación y cierre administrativo de CSS bajo V1.0; mantenimiento por regresiones demostradas. La CI global no incluye recorrido específico CSS en Chrome; la evidencia específica anterior no se atribuye a este SHA. Este commit documental requiere su propia CI. No se certifica dominio del estudiante.

## CSS — Aceptación final 2026-12-10

- [x] Comparar blobs duplicados y conservar recursos educativos independientes sin borrados.
- [x] Restaurar el umbral histórico de 80 puntos de la rúbrica 14 como criterio documental.
- [ ] Confirmar CI y Pages del SHA final.
- [ ] Registrar inspección visual, Narrador y evidencias personales; aceptación del propietario.

## CSS — Ejecución final bloques 1–11 (2026-12-10)

- [x] Integrar `b35b9507` desde `origin/main` y verificar los `24` módulos (`314` secciones), `24` guías, `24` prácticas guiadas, `24` laboratorios, `13` ejercicios (`7`/`3`/`3`), `14` proyectos y `3` evaluaciones (`52` preguntas).
- [x] Homologar el esquema de `CSS/Proyectos/DESIGN SYSTEM STUDIO/rubrica.json` (`css-proyecto-14`, `criteria`) con los otros `13` proyectos.
- [ ] **Pendiente humano externo:** Ejecución física del protocolo de **Narrador de Windows** sobre CSS.

## CSS — Cierre técnico definitivo V1.0 (2026-12-10)

- [x] Aplicar las correcciones de precisión técnica en `M04`–`M24` (destacando cálculo de `gap` + `fr` en `M12`, `flex-grow`/`shrink` en `M11`, colapso positivo/negativo en `M05`, `forced-colors` en `M07`, `@scope`/`revert-layer` en `M21`, `304` en `M24` y laboratorio vs RUM en `M23`).
- [x] Verificar el inventario exacto de `314` secciones en los `24` módulos canónicos, `24` guías, `24` prácticas guiadas, `24` laboratorios, `13` carpetas de ejercicios, `14` proyectos y `3` evaluaciones (`52` preguntas).
- [ ] **Pendiente humano externo:** Ejecución física del protocolo de **Narrador de Windows** sobre CSS.

## CSS — Cierre definitivo de presentaciones y cobertura V1.0 (2026-12-10)

- [x] Recuperar `7fd846ca` (`CI #1026` / `Pages #753` `success`) y conservar cambios válidos locales (`CSS/Fundamentos/index.html`, `CSS/Avanzado/index.html`).
- [x] Expandir las `21` presentaciones `M04`–`M24` a profundidad autodidacta (`11–19` diapositivas, destacando Flexbox `19`, Grid `19`, Animaciones `16` y Arquitectura CSS `15`) con contadores `#slideIndicator` y `data-slide` actualizados.
- [x] Verificar ausencia total de sonidos de interfaz (`57130bb7`), `24` prácticas guiadas, `24` laboratorios, `13` ejercicios (`4` ayudas), `14` proyectos (`rubrica.json`) y `3` evaluaciones (`52` preguntas).
- [ ] **Pendiente humano externo:** Ejecución física del protocolo de **Narrador de Windows** sobre CSS.

## GLOBAL — Eliminación de sonidos de interfaz (2026-12-10)

- [x] Retirar `SoundFX`, `btnToggleSound`, `soundIcon`, `academy_slide_sound_enabled`, `isSoundEnabled` y llamadas de audio UI en `RESOURCES COURSE/js/slides.js`.
- [x] Retirar `#btnToggleSound` en `CSS/{Fundamentos,Intermedio,Avanzado}/index.html`, referencia histórica en `GIT y GITHUB` y `15` vistas `JAVASCRIPT/Intermedio/**/*.html`.
- [x] Retirar `SoundFX`/`SoundEngine`/`SoundEffects` y `AudioContext`/`createOscillator` en `24` archivos `JAVASCRIPT/Avanzado/*/app.js`, conservando medios educativos `<audio>`.
- [x] Añadir prueba de regresión en `scripts/template-contract.test.cjs` y ejecutar suites completas.

## CSS — Cierre definitivo V1.0 (2026-12-10)

- [x] Recuperar `origin/main` en `95489bcf9ad5cb39e8f0b2c02ebb2a2eb2c0a7a8` (`CI #1024` `4/4` `success`, `Pages #751` `success`) y preservar las protecciones de recorte en `academy.css`.
- [x] Auditar y enriquecer las `21` presentaciones `M04`–`M24` con ejemplos comentados, analogías, errores frecuentes, compatibilidad, referencias oficiales MDN/W3C, enlaces de continuidad y autoevaluaciones de `4` preguntas (`3` opciones).
- [x] Verificar `13` ejercicios (`4` niveles de ayuda), `24` laboratorios, `14` proyectos (`rubrica.json`), `3` evaluaciones (`18`/`14`/`20` preguntas), `24` prácticas guiadas y preservación justificada de carpetas históricas educativas.
- [x] Reconciliar tareas previas de CI/Pages (`CSS-FUND-04-06` a `CSS-19-21`) cubiertas por `CI #1024` / `Pages #751` de `95489bcf`, conservando aparte las pruebas humanas pendientes.
- [x] Documentar protocolo manual de **Narrador de Windows** en `MATRIZ_PEDAGOGICA_CSS.md`.
- [ ] **Pendiente humano externo:** Ejecución física del protocolo de **Narrador de Windows** sobre CSS y evidencias personales del estudiante.

## CSS — Cierre integral de 24 módulos (2026-12-10)

- [x] **Fase 1:** Recuperar SHA `5b346ca3` (`CI #1018` y `Pages #745` en `success`), conservar `296e11a9` y registrar cierre administrativo de Git/GitHub y HTML (conservando pendientes humanos externos).
- [x] **Fase 2:** Auditar los `24` módulos CSS en bloques de `3` y ampliar las guías `M01`–`M24` faltantes + regenerar `CSS/Documentacion/docs-data.js` (`31` guías).
- [x] **Fase 3:** Registrar `24` prácticas guiadas `guidedLessons.css` en `courses.js` y habilitar automontaje CSS en `academy.js` (`52/52` escenarios Git/HTML/CSS verificados).
- [x] **Fase 4:** Completar modalidades guiada, semiguiada, autónoma, `4` ayudas y `<details><summary>4. Solución razonada</summary>` en proyectos `10`–`14`.
- [x] **Fases 5–7:** Homologación visual/funcional (`.course-learning-guide` enlaces, `.lab-editor` sin redondeo, `<details>`/`<summary>`), verificación de `3` evaluaciones, pruebas (`85/85` Node, `851/851` Chrome CSS, `check-links`, `validate-catalog`, `check-frontend-syntax`, `check-template-contract`). Pendiente: `git push` desde Git Bash local por certificado TLS local y pruebas humanas físicas.

## CSS-22-24

- [x] Añadir y registrar los laboratorios de sistemas de diseño, rendimiento y publicación.
- [x] Vincularlos desde presentación, guía y centro, y comprobar código y navegación en Chrome.
- [x] Confirmar CI (`#1018`) y Pages (`#745`) del SHA `5b346ca3` (manteniendo aparte las comprobaciones humanas aplicables).

## CSS-19-21

- [x] Añadir y registrar los laboratorios de consultas de contenedor, CSS moderno y arquitectura.
- [x] Vincularlos desde presentación, guía y centro, y comprobar código y navegación en Chrome.
- [ ] Confirmar CI y Pages del SHA publicado y las comprobaciones humanas aplicables.

- [x] CSS-UI-SOLUCION-M01. Mejorar la flecha de «Solución y evidencia» y comprobar en Chrome los estados del control. [Evidencia](AUDITORIAS.md#css-ui-solucion-m01).

## CSS-16-18

- [x] Añadir y registrar los laboratorios de transformaciones, animaciones y efectos.
- [x] Vincularlos desde presentación, guía y centro, y comprobar código y navegación en Chrome.
- [ ] Confirmar CI y Pages del SHA publicado y las comprobaciones humanas aplicables.

## CSS-13-15

- [x] Registrar los laboratorios de formularios, diseño adaptable y propiedades personalizadas.
- [x] Mantener `clamp()` como ampliación posterior a M15 en el reto Intermedio.
- [x] Comprobar enlaces, sintaxis, contrato y resultados ejecutables en Chrome.
- [ ] Confirmar CI y Pages del SHA publicado y las evidencias humanas de los ejercicios.

## CSS-10-12

- [x] Incorporar y registrar laboratorios de pseudoclases, Flexbox y Grid.
- [x] Mantener destinos reales en la guía y las presentaciones, y comprobar ejemplos y navegación en Chrome.
- [ ] Verificar CI y Pages del SHA publicado, además de teclado, zoom y evidencias humanas.

## CSS-07-09

- [x] M07: registrar la comparación de sombra, gradiente, dimensiones y foco.
- [x] M08: incorporar tamaños intrínsecos y un laboratorio reproducible de flujo y desbordamiento.
- [x] M09: incorporar un laboratorio reproducible de referencias y contextos de apilamiento.
- [x] Verificar navegación, catálogo, sintaxis y ejecutar en Chrome los ejemplos de los nuevos laboratorios.
- [ ] Completar CI, Pages y aceptación humana aplicable al bloque.

## CSS-FUND-04-06

- [x] M04: retirar `box-sizing` de la práctica de unidades y mantener las mediciones de tamaños relativos.
- [x] M05: limitar el ejercicio a selectores enseñados y completar el procedimiento para medir `max-width`.
- [x] M06: añadir carga y diagnóstico offline de la fuente del ejemplo del curso.
- [x] Sincronizar documentación y ejecutar validaciones locales.
- [ ] Verificar CI y Pages del SHA publicado, más las comprobaciones humanas aplicables.

## CSS-FUND-01-03

- [x] Registrar autorización de inicio y conservar evidencia humana pendiente de HTML.
- [x] M01: añadir contraste reproducible entre la hoja de autor y los estilos del navegador.
- [x] M02: precisar el enunciado y validar ancho, estilo y color del borde en el corrector.
- [x] M03: añadir comparación de `initial` y `revert` con evidencia en DevTools.
- [x] Regenerar `CSS/Documentacion/docs-data.js` desde sus apuntes.
- [x] Ejecutar el recorrido específico de CSS y confirmar la regresión del borde del ejercicio 02.
- [ ] Completar las comprobaciones de CSS con recorrido por teclado, accesibilidad y funcionamiento offline.
- [ ] Publicar y comprobar CI y Pages del mismo SHA.
- [ ] Completar auditoría curricular M04–M24, proyectos, evaluaciones y cobertura de laboratorios de Intermedio y Avanzado.

La evidencia y los hallazgos se registran en [AUDITORIAS.md](AUDITORIAS.md#css-fund-01-03).

## GIT-AUDIT-V10

- [x] Confirmar inventario, base `fe3cd7e` y condiciones de mantenimiento. Confirmar pruebas de las correcciones de correo de M01.
- [x] Corregir recursos con espacios en URL, niveles de encabezado de las 13 portadas, etiquetas accesibles incompatibles, marcadores de conflicto literales y redirección histórica del laboratorio de ramas.
- [x] Añadir a CI la reproducción de tres escenarios de los fragmentos publicados por M01, incluida la configuración global ausente.
- [x] Corregir el envío ambiguo de etiquetas en M09 y comprobar en un remoto bare que solo se publica la referencia de entrega.
- [x] Confirmar la ejecución completa de CI (#912, 4/4 trabajos en éxito) y Pages (#639, éxito) del SHA `56e77695`. Mantener aparte el contraste pedagógico individual, el recorrido manual con lector de pantalla y la práctica alojada en GitHub.
- [x] Clasificar las 22 advertencias informativas de Nu por separado: 2 comentarios HTML con doble guion (`--`) corregidos, 16 `<section>` sin encabezado ni `aria-label` dotados de nombre accesible, y 3 `role="list"` en `<ol>` de `Ejercicios/index.html` conservados intencionalmente por compatibilidad con VoiceOver/Safari.

## CSS Fundamentos — preparación de cierre V1.0

- [x] Revisar proyecto integrador y completar guía, rúbrica y evidencias de las siete competencias.
- [x] Contrastar siete guías con la matriz aprobada y evaluación de 18 preguntas + entrega práctica.
- [x] Corregir dos enlaces y alcance de prueba de centros detectados por CI #899; navegador e inventario aprobados en esa revisión.
- [ ] Confirmar CI completa del nuevo commit y despliegue. Verificar evidencia manual aplicable; registrar límites de validación.
- [ ] Cerrar Fundamentos en el alcance aprobado y comenzar Intermedio por Flujo y Display, sin reabrir Git ni ampliar V1.0.

## CSS Fundamentos — cobertura práctica completa del nivel

- [x] CI #897 (consolidación técnica) y despliegue #624 aprobados; CI #898 navegador aprobado, fallo de recuento fijo al añadir el cuarto laboratorio.
- [x] Incorporar laboratorio de Modelo de caja, ejercicio y laboratorio de Tipografía, ejercicio y laboratorio de Fondos/bordes/sombras. Conservar el ejercicio histórico de caja.
- [x] Sincronizar registro, catálogo, índices, módulos, guías y datos offline. Validar recuento del centro contra registro sin perder mínimo histórico; añadir casos de navegador de los tres nuevos correctores (incluidos colores).
- [ ] Confirmar CI del lote, evaluar cobertura de proyectos y evaluación acumulativa, contrastar evidencia manual antes de cerrar Fundamentos V1.0.

## CSS Fundamentos — cobertura práctica Colores y unidades

- [x] Identificar hueco de práctica independiente del módulo 04: guía y simulador existían, faltaban ejercicio y laboratorio.
- [x] Incorporar ejercicio con corrector compartido, cuatro pistas y laboratorio offline con archivos reales; conectar catálogo, secuencia, índices y guía offline.
- [ ] Confirmar CI y ejecución real del corrector; contrastar evidencia manual de contraste y zoom.
- [ ] Continuar con Modelo de caja (laboratorio independiente), Tipografía y Fondos/bordes/sombras; conservar las actividades existentes y evitar duplicados.

## Orden de cierre pedagógico ratificado

- [ ] Cerrar consolidación en main: CI completa, incluido manejo explícito de dependencia Axios offline, y despliegue aprobados.
- [x] Git y GitHub: mantener los módulos previamente aprobados y corregir exclusivamente regresiones demostradas.
- [ ] CSS: completar documentación y prácticas según V1.0; comenzar por los pendientes registrados de fundamentos.
- [ ] HTML: completar pendientes pedagógicos.
- [ ] JavaScript: perfeccionar módulos y proyectos.
- [ ] Node.js: completar formación backend.

No ampliar V1.0 ni reabrir componentes aprobados sin evidencia.

## Cierre de consolidación — rama main

- [x] Integrar las ramas por avance rápido autorizado por el propietario, sin fuerza ni pérdida de historial (PR #2).
- [x] Establecer main como única rama de trabajo.
- [ ] Confirmar CI completa en main, incluidos Windows y Chrome y cuatro simuladores HTTP; corregir únicamente fallos demostrados.
- [ ] Confirmar despliegue de main y comunicar pull seguro. La integración se autorizó antes de la validación final; no declarar cierre anticipado.

## H-20261204-CSS-DUPLICADOS-FAMILIAS

- [x] Revisar 48 hojas locales y una global; migrar las cuatro cargas activas complementarias HTTP. Preauditoría #888: cero cargas locales activas.
- [x] Clasificar los 24 grupos de archivos idénticos y 26 referencias pendientes; conservar 11 grupos educativos no Node.
- [x] Retirar 13 copias Node tras comprobar igualdad SHA y ausencia de dependencias externas detectadas; conservar alias y archivos canónicos.
- [x] Centralizar configuración lógica de las tres familias sin mover raíces ni claves.
- [ ] Validar prueba de conservación de archivos retirados, recorrido de compatibilidad y simuladores HTTP en CI nueva; comprobar comportamiento real donde requiere conexión.
- [ ] Fusionar en main después de cumplir las validaciones pendientes; no declarar cierre visual manual ni autorizar pull prematuramente.

## H-20261204-HISTORICOS-NODE — Limpieza verificable y familias

- [x] Confirmar los cuatro trabajos de CI #884 y cero deuda estructural en 341 rutas.
- [x] Contrastar contenido y scripts de las 17 presentaciones históricas de Node; publicar compatibilidad en `790d014`.
- [x] Registrar familias y clasificación automática por uso, dependencias y SHA sin retirar recursos educativos.
- [ ] Confirmar CI nueva, verificar las 17 rutas en navegador y revisar informe actualizado de referencias pendientes.
- [ ] Clasificar candidatos CSS y archivos idénticos restantes; retirar exclusivamente redundancias comprobadas sin pérdida de contenido ni autonomía.
- [ ] Completar validación por familia e integrar en main solo tras cumplir el plan.

## H-20261204-CI882-RECONCILIACION

- [x] Corregir referencia HTTP a la ruta CSS real (`41e7c38`).
- [x] Reconciliar los tres commits CSS de main en la rama de consolidación, conservando pruebas y estilos globales.
- [ ] Verificar CI de reconciliación, deuda y navegador; clasificar históricos y completar separación por familias antes de integrar main.

## H-20261204-CSS-BOTONES — Navegación y controles de actividades CSS

- [x] Revisar registro central: 10 ejercicios, 3 evaluaciones, 3 laboratorios y 14 proyectos; rutas anteriores, siguientes e índices declarados.
- [x] Homologar botones del reto Flexbox/Grid, restauración del editor, selección accesible y reproducción/pausa de animaciones.
- [x] Ampliar la suite de navegador para las 30 actividades, navegación, ayudas, acciones de 14 proyectos y simuladores del centro.
- [x] Corregir montaje superior para Tarjeta de presentación y Holy Grail: reconocer proyectos mediante el registro, no por prefijo Proyectos/. Añadir comparación geométrica de ambas barras HTML/CSS a 375 y 1366 px.
- [ ] Confirmar ejecución de CI del nuevo commit y revisar distribución visual; no declarar cierre visual sin evidencia.


## H-20261204-CSS-7PRACTICAS — Auditoría focalizada de CSS

- [x] Incorporar reto y cuatro ayudas progresivas específicas a los ejercicios 04–10, reutilizando academy-card-panel y academy-hints-list.
- [x] Etiquetar los controles detectados sin nombre, sustituir feedback local del reto Flexbox/Grid por el componente compartido, y alinear orden superior de portada CSS con HTML.
- [x] Sustituir prerrequisitos Mxx visibles en el índice de ejercicios por nombres de temas.
- [ ] Ejecutar CI del nuevo commit y validar en navegador las diez prácticas, controles, ayudas, soluciones, iconos y navegación real.
- [ ] Contrastar visualmente índices, módulos, laboratorios, evaluaciones y proyectos con HTML; clasificar archivos históricos mediante referencias reales antes de eliminar.


## H-20261204-DEUDA-10 — Últimas rutas activas

- [x] Migrar los nueve ejercicios avanzados JS con ámbito educativo aislado.
- [x] Integrar proyecto Tareas en la plantilla y conservar servidor/API real; incorporar prueba HTTP y CRUD al flujo CI.
- [ ] Confirmar cero deuda en informe CI y navegador; corregir cualquier regresión.
- [ ] Reconciliar main y rama de consolidación preservando ambos historiales; clasificar archivos históricos y completar separación por familias.


## H-20261204-DEUDA-37 — Presentaciones JS restantes

- [x] Migrar los estilos estáticos de las 22 presentaciones pendientes.
- [ ] Confirmar inventario y navegador, incluida la galería de File Reader.
- [ ] Migrar 14 ejercicios JS y aislar la aplicación backend Node Tareas.


## H-20261204-DEUDA-81-LOTE-02

- [x] Centralizar estilos estáticos de las 17 presentaciones Node.
- [ ] Validar CI y revisar proyecto Tareas sin alterar su aplicación.


## H-20261204-DEUDA-81-LOTE-01

- [x] Recuperar artefacto CI #867 y clasificar seis motores legítimos por familia; conservar contrato de motor único.
- [x] Migrar 16 módulos JS Intermedio con utilidades globales.
- [ ] Verificar nuevo informe de contrato y navegador; continuar módulos JS restantes, ejercicios JS y Node.


## H-20261204-CONSOLIDACION-CI863

- [x] Corregir las tres rutas con estilos inline restantes y el contrato de fuentes de la CI #863.
- [ ] Confirmar CI del lote y reconciliar main con la rama de consolidación sin perder cambios de CSS.
- [ ] Clasificar las 84 rutas con deuda y las referencias pendientes antes de retirar dependencias.


## Protección inicial de la plantilla

- [x] Obtener inventario ejecutado (#854): 1130 archivos y 157 entradas de catálogo versionadas.
- [x] Incorporar detector estático de regresiones estructurales y pruebas unitarias.
- [ ] Validar la nueva CI, revisar las 94 referencias pendientes y clasificar la deuda por vista.
- [ ] Migrar la primera familia de proyectos con estilos estructurales locales y reducir el baseline por lote.

## Consolidación definitiva de infraestructura

- [x] Registrar línea base y crear rama de trabajo.
- [x] Inventariar 1124 archivos del árbol Git sin truncamiento.
- [x] Publicar contrato, matriz preliminar, mapa de familias y plan.
- [ ] Ejecutar inventario automatizado y clasificar referencias y estilos por archivo.
- [ ] Contrastar referencias visuales y cerrar contrato con evidencia.
- [ ] Ejecutar fases 4–10 del [plan de migración](PLAN_MIGRACION.md), sin ampliar V1.0.

## H-20261204-INFRA-CIERRE — Cierre de infraestructura e inicio de HTML M01

- [x] Registrar `CI #818` (`5.549` comprobaciones de navegador, `0` fallos, `0` errores, `0` recursos faltantes) y corregir contradicciones de alcance en `ESTADO.md`.
- [x] Incorporar acceso visible a `Rúbrica` en los `4` proyectos de `HTML/Proyectos/index.html` y `courses.js`, enriquecer `26` guías de proyectos con archivos reales y verificar `200/200` enlaces dinámicos.
- [x] Confirmar ausencia total de archivos y referencias a los cuatro HUD antiguos de CSS (`H-20261203-CSS-CATALOGO` cerrado).
- [x] Verificar `CI #821` (`3/3` trabajos en `success`) y habilitar `JAVASCRIPT` y `NODE` en `.github/workflows/pages.yml`.
- [x] Validar botones de proyectos a `320` y `375` px (`41` px, SVG, `0` desbordamientos, `AXTree` limpio, `role="group"`).
- [x] Completar cierre pedagógico integral de **HTML Fundamentos (Módulos 01–05)** y verificar integridad de los `15` módulos HTML (`docs-data.js` regenerado).
- [ ] Continuar cierre pedagógico de HTML Intermedio (`06`–`10`) y Avanzado (`11`–`15`).

## H-20261204-QA-5TECH — Cierre de hallazgos QA-01 a QA-07 y pruebas CI

- [x] `QA-01`: corregir desbordamiento móvil (`320`–`390` px), identidad verde Node.js y gestión estática sin `404` ni simulación en `NODE/Proyectos/Tareas/public/`.
- [x] `QA-02`: añadir nombres accesibles (`for` / `aria-label`) a los tres controles de `NODE/Fundamentos/01. Introduccion/index.html`.
- [x] `QA-03`: corregir desbordamiento de `iframe` en ejercicios CSS a `320` px desde `RESOURCES COURSE/css/academy.css`.
- [x] `QA-04`: homologar rejilla superior y tamaño `h1` de evaluaciones/ejercicios con la referencia HTML.
- [x] `QA-05`: unificar componente global de acciones de proyecto con iconos SVG sólidos locales y crear `30` `rubrica.json` y `26` `01-guia-construccion.md` faltantes.
- [x] `QA-06` y `QA-07`: sustituir códigos internos visibles (`M02`, `M01–Mxx`) y homologar `<title>` de `CSS/Proyectos/index.html`.
- [x] Actualizar expectativas obsoletas de emojis por SVG en `scripts/git-browser-cases.cjs` y `scripts/html-browser-cases.cjs` y validar todas las suites y GitHub Actions.

## H-20261203-CSS-CATALOGO — Integración y dependencias CSS

- [x] Registrar 24 apuntes canónicos y 14 proyectos en el catálogo; conservar dos rutas históricas mediante excepción exacta del validador.
- [x] Migrar la demostración complementaria de ventana modal a recursos comunes y corregir marcado y nombre accesible del diálogo.
- [ ] Verificar referencias restantes a los cuatro HUD antiguos antes de retirarlos; revisar barras de desplazamiento y estilos globales de demostraciones.
- [ ] Confirmar CI, navegación y representación visual. Las duraciones de catálogo son estimaciones pedagógicas.


## H-20261203-CIERRE-GIT — Cierre de revisión pedagógica V1.0

- [x] M01–M04 aprobados y registrados.
- [x] M05–M13: guías, presentaciones, documentación offline, ejercicios, laboratorios, proyectos y evaluaciones revisados; correcciones publicadas.
- [x] CI #645: 49/49 escenarios Bash en cada plataforma; Chrome y despliegue #411 aprobados.
- [x] Transiciones y orden de avance comprobados.
- [x] Cierre del alcance acordado; P3 opcionales diferidos. Conservar evidencias de las actividades manuales como requisito del estudiante, no como defecto pendiente del curso.

Base funcional `7591c36`. CI #645: Windows, Ubuntu y Chrome completados con éxito; 49/49 escenarios de bloques publicados por plataforma (98/98 ejecuciones), 2.809 comprobaciones conjuntas Chrome Git/HTML, cero fallos, errores de navegador y recursos locales faltantes; despliegue #411 aprobado. Navegación comprobada: 13 módulos, 38 ejercicios, tres evaluaciones, laboratorios y exhibición de proyectos, con transición al primer módulo HTML. Se conserva la evidencia externa H-082 y la prueba auditiva H-083 previamente registrada. El cierre corresponde al alcance curricular V1.0 y a las pruebas disponibles, no a una garantía de ausencia absoluta de defectos. Las extensiones opcionales se difieren; solo regresiones demostradas justifican reabrir Git. HTML continúa como siguiente auditoría pedagógica; CSS queda sujeto al cierre de HTML y autorización acordada.


## H-20261203-PED-M04 — Ramas e integración

- [x] Corregir precisión de guía, presentación y documentación offline.
- [x] Auditar y corregir simulador, ejercicios, laboratorio 05, proyectos 01, 13 y 14, y solucionario de evaluación (`163499f`, `83cecd5`).
- [x] Ejecutados 17 escenarios de M03 y M04 por plataforma en CI #636; despliegue #402 aprobado. M04 y Fundamentos cerrados sobre `2a42669`.

## H-20261203-PED-M03 — Validación de remotos

- [x] Alinear presentación, guía, versión offline, simulador y seis ejercicios.
- [x] Corregir laboratorio 04 y proyectos 11 y 12; revisar evaluación de Fundamentos.
- [x] Confirmar CI #630 y despliegue #396 del lote pedagógico.
- [x] Incorporar comprobación literal de cinco bloques publicados al flujo existente.
- [x] Confirmada ejecución literal 5/5 en Git Bash Windows y Bash Ubuntu; M03 cerrado sobre `3f33b5f` (CI #631 y despliegue #397).

## H-20261203-PED-M02 — Auditoría y verificación de Módulo 02

- [x] Registrar el cierre aprobado de Módulo 01 sobre `9b63d5b` (`CI #625` y despliegue `#391` exitosos).
- [x] Corregir el indicador inicial de diapositivas (`1 / 10` → `1 / 12`), alinear las 12 láminas con `PRIMER REPOSITORIO.md` y limpiar abreviaturas internas en vistas del estudiante.
- [x] Añadir soporte de `git diff --staged` en `git-simulator.js` con prueba de regresión en `git-course.test.cjs` y regenerar `docs-data.js`.
- [x] Ejecutar literalmente todos los procedimientos de Módulo 02 en Git Bash real de Windows (`os.tmpdir()`) y validar las suites (`check-links`, `validate-catalog`, `check-frontend-syntax`, `git-pilot-audit`, `validators`, `progress`, `git-course`, `git-labs` `51/51`, `browser-smoke --git` `1.892/1.892`).
- [x] Auditoría independiente de ChatGPT sobre Módulo 02 aprobada en `1d825e5` (CI #626 y despliegue #392). [Evidencia](AUDITORIAS.md#h-20261203-ped-m02--auditoría-integral-corrección-y-ejecución-en-git-bash-de-módulo-02)

## H-20261203-CI624 — Espera del recorrido multimedia HTML

- [x] Confirmar que #624 pasa al repetir el mismo SHA y reproducir el tiempo agotado con un subdocumento controlado.
- [x] Esperar el estado que verifica el recorrido en la página multimedia y conservar las pruebas de reproducción, imagen y navegación.
- [x] Validar localmente los recorridos Git y HTML y registrar la reproducción. [Evidencia](AUDITORIAS.md#h-20261203-ci624--espera-del-recorrido-multimedia-html)

## H-20261203-PED-M01-WIN — Verificación de ejecución de M01

- [x] Contrastar las 12 diapositivas, guía, prácticas, controles y prerequisitos del proyecto. Mantener Git Bash como terminal de enseñanza y actualizar el inventario del README.
- [x] Ejecutar los laboratorios de M01 en Git Bash real de Windows y comprobar identidad local, precedencia, clave ausente y rama inicial sin cambios personales.
- [x] Registrar el resultado de GitHub Actions del candidato publicado y efectuar la auditoría independiente antes de iniciar M02 (reconciliado con CI #625, #910 y #912 aprobados).

[Auditoría y evidencias](AUDITORIAS.md#h-20261203-ped-m01-win--ejecución-y-contraste-final-de-m01)

## H-20261203-PED-M01 — Auditoría y migración a Git Bash

- [x] Adoptar Git Bash como única terminal pedagógica en AGENTS.md y ESTANDARES.md.
- [x] Migrar guía M01, paquete offline, presentación, ejercicio, simulador, laboratorio 02, preparación general y evaluación de Fundamentos.
- [x] Precisar seguridad de configuración global y evidencias del reto de dos repositorios; añadir caso práctico M01 a evaluación.
- [x] Confirmar CI del último lote y ejecutar las instrucciones de aprendizaje en Git Bash real de Windows; contrastar guía y presentación completas y cerrar M01 antes de avanzar M02 (reconciliado con CI #625, #910 y #912).
- [ ] Migrar el resto de cursos y proyectos progresivamente durante la auditoría pedagógica. CSS no se inicia hasta aprobar Git y HTML.

La audición física con lector de pantalla de la infraestructura fue confirmada por el propietario en conversación el 2026-12-03; no se reabre la homologación visual sin defecto demostrado.

## H-20261203-REF-02 — Coincidencias, módulos y temas

- [x] REF2-01. Inventariar las coincidencias CSS reproducibles y consolidar las redundancias verificadas. Conservar la diferencia entre el recuento obtenido y la cifra 526 citada.
- [x] REF2-02. Revisar los 28 módulos, compartir sus controles y consolidar las funciones de documentación, desplazamiento, filtros y tarjetas identificadas.
- [x] REF2-03. Revisar dependencias, retirar adaptadores sustituidos, actualizar las rutas de prueba y comprobar la herencia de temas del registro.
- [x] Ejecutar las suites de Node y los recorridos de Chrome, Edge y Firefox en siete anchos. Comparar los componentes con la revisión anterior y abrir las vistas principales sin red.
- [x] Revisar manualmente los estados interactivos (`hover`, `focus`, estados activos, botones deshabilitados, `scrollbars`, navegación y árbol de accesibilidad Chrome AX con `0` controles sin nombre) y documentar el método original de ChatGPT para detectar coincidencias CSS (`ventanas consecutivas de 12 líneas, trim por línea y mínimo de 350 caracteres sin espacios; evolución 1.427 → 526 → 503`). *Nota física:* la audición en vivo con Narrador/NVDA queda sujeta a confirmación auditiva humana cuando se requiera.

[Inventario y pruebas del lote](AUDITORIAS.md#h-20261203-ref-02--estructuras-coincidencias-y-temas-de-la-plantilla)

## H-20261203-REF — Refactorización compartida

- [x] REF-01. Consolidar las siete familias CSS medidas, con pruebas de cascada y evidencia en Chrome y Edge.
- [x] REF-02. Compartir el respaldo de copia entre documentación, laboratorio y proyecto. Conservar el orden de intentos y comprobar los cinco consumidores.
- [x] REF-03. Comparar cargas independientes y validar la equivalencia CSS en Firefox, Chrome y Edge.
- [x] REF-04. Compartir el analizador Markdown y cotejar ambos contratos de salida en los 28 apuntes.
- [x] Completar la revisión de estados interactivos en Chrome CDP (`hover`, `focus`, botones deshabilitados y `AXTree`: `0` controles sin nombre, `main: 1`, `navigation: 2`) y actualizar `INVENTARIO_GIT.md` tras la retirada de `docs-index.js` (`git-pilot-audit.cjs`: `121/121`, `affected: 0`). Infraestructura preparada para iniciar CSS.

El inventario, los límites, los archivos afectados y las pruebas figuran en [H-20261203-REF](AUDITORIAS.md#h-20261203-ref--infraestructura-compartida-de-git-y-html).

## Revisión de conformidad del curso HTML (2026-12-02)

- [x] **HTML-A05 · CI multiplataforma:** corregida la ruta fija de Chrome en `html-labs.test.cjs` reutilizando `findBrowser()` de `browser-smoke.cjs`; confirmado el arranque y la ejecución de las 17 subpruebas en Ubuntu (run `46992705558`, 16 aprobadas y una multimedia fallida).
- [x] **HTML-A05 · Multimedia en CI:** descarga Git LFS y entrega HTTP por rangos verificadas mediante CI `46995126837` sobre `805925d`: Chrome HTML 493/493 y laboratorios 18/18.
- [x] **HTML-A05 · Menú lateral y tablas:** sincronización tras redimensionado y scroll interno de tablas comparativas; CI `46995126837` aprobada íntegramente.
- [x] **HTML-A05 · Matriz pedagógica:** sección 7 distingue calidad del curso, dominio individual y verificaciones externas.

- [x] **HTML-A01** · Sustituir las reglas JSON inválidas de los 15 editores y exigir comprobaciones DOM para registrar la práctica. Se añadieron pruebas en Chrome para los solucionarios y entradas incorrectas.
- [x] **HTML-A02** · Vincular las variables visuales de las presentaciones con el acento de HTML en la hoja común. Se añadió una comprobación del color aplicado a la barra.
- [x] **HTML-A03** · Alinear las explicaciones de Internet, DNS, HTTP y HTTPS de la primera presentación con su apunte y regenerar los datos offline.
- [x] **HTML-A04** · Incorporar vídeo, pista y señal de audio locales. Añadir referencias navegables para los cuatro proyectos.
- [x] **HTML-A04** · Acreditar la cobertura completa de las rúbricas, incluidos los casos de imágenes adaptativas, publicación y recepción de formularios POST. Completadas las soluciones de referencia de los `4` proyectos (`<article>`/`<aside>` en P01, `<tfoot>` en P02, `<meta name="robots">` y `srcset`/`sizes` en P03, y `canonical`/`robots`/`og:*`/`srcset`/`sizes` en P04) con `0` errores en Nu Html Checker para las `12` páginas de solución.
- [x] **HTML-A05 (técnico y automatizado)** · Reproducir las `15` prácticas locales en Chrome (`html-labs.test.cjs`, `18/18` aprobadas e integrado en `.github/workflows/checks.yml`), ejecutar Nu Html Checker (`12/12` páginas de solución de proyectos, `HTML/index.html`, `M11` y `M15` con `0` errores) y verificar el árbol de accesibilidad y teclado en Chrome.
- [x] **HTML-A05 (GitHub Pages y Git LFS)** · Configurado y ejecutado el despliegue real en GitHub Pages (`https://fredymarg.github.io/CURSO_DESARROLLO_WEB/`, SHA `b411baf5c6c3464d84b531d7e6050b57118db65c`, run `47001433167`, `completed / success`). Verificados por HTTPS con `200 OK` el portal, índice HTML, documentación, `4` páginas del integrador y entrega real de `flores.mp4` (`1.128.375` bytes Git LFS), `dos-tonos.wav` (`32.044` bytes) y `flores-es.vtt`.
- [x] **HTML-A05 (audición física)** · Confirmada por el propietario en conversación el 2026-12-03; no se atribuye a una ejecución de la IA.
- [x] **HTML-A10 (limpieza de módulos y refinamiento visual)** · Retirado el montaje indebido de `.acad-launcher`/`.acad-drawer` fuera de vistas `panel` en `RESOURCES COURSE/js/academy.js` (eliminando el HTML sobrante debajo de los `15` módulos y corrigiendo el espaciado de `<br>` en títulos), corregido el scrollbar raíz naranja (`#f97316`) y los estilos de `.nav-btn`/`.git-pill-btn` en `assessment` en `RESOURCES COURSE/css/academy.css`, y aplicado `padding: 20px` + esquinas redondeadas al menú lateral del portal (`index.html`).
- [x] **HTML-A06** · Permitir salto de línea en la URL de ejemplo que desbordaba el laboratorio 15 a 320 px.
- [x] **HTML-A07** · Actualizar la apertura declarativa de diálogos y comprobar las respuestas HTML de las tres evaluaciones mediante DOM.
- [x] **HTML-A08** · Exponer un índice accesible en el carrusel visible de HTML y mantener el panel de práctica cerrado fuera del foco. Pruebas por teclado y árbol accesible en `scripts/html-labs.test.cjs`.
- [x] **HTML-A09** · Corregir las instrucciones de la tabla y del envío POST según los roles y las peticiones observadas.

## Registro de construcción de la línea base de HTML (2026-12-02)

- [x] Cerrar y aprobar la Infraestructura Universal (`137e796`, run `46965948346` en `completed / success`).
- [x] Eliminar nomenclaturas de versiones internas (`V1`, `V1.0`, `V2`) en documentación vigente e interfaces.
- [x] Preparar matriz de competencias ([MATRIZ_PEDAGOGICA_HTML.md](MATRIZ_PEDAGOGICA_HTML.md)) y registrar el curso `HTML/` en `courses.js`, `catalog.json` (`84` entradas) y `coverage-matrix.json`.
- [x] Construir Nivel 1 — Fundamentos (`01` a `05`, `5` guías, `5` ejercicios, `5` laboratorios, evaluación integral y Proyecto 01).
- [x] Construir Nivel 2 — Intermedio (`06` a `10`, `5` guías, `5` ejercicios, `5` laboratorios, evaluación integral y Proyecto 02).
- [x] Construir Nivel 3 — Avanzado (`11` a `15`, `5` guías, `5` ejercicios, `5` laboratorios, evaluación integral, Proyecto 03 y Proyecto Integrador Final 04).
- [x] Aplicar refinamiento visual global en `academy.css` (esquinas redondeadas uniformes y barra superior `.jr-top-nav` responsiva).
- [x] Generar `HTML/Documentacion/docs-data.js` (`15` guías) y validar enlaces (`0`/`0`), catálogo (`84` entradas, `0`/`0`), sintaxis (`0` errores), `103/103` pruebas Node.js, Chrome (`1.427/1.427` Git + `138/138` HTML en `320`–`1920` px) y CI en `main`.

Las tareas históricas comprendidas entre las líneas siguientes (`## Archivo histórico`) corresponden a fases anteriores ya superadas o archivadas. No se inicia `CSS` ni otros cursos en esta fase.

## Archivo histórico (no representa el estado vigente)


## Fase inmediata (Consolidación de gestión y documentación)
- [x] Línea base completa ejecutada sobre `b82a582`
- [x] Completar `AGENTS.md`
- [x] Crear `Documentacion/Gestion/{ESTANDARES,ESTADO,DECISIONES,AUDITORIAS,TAREAS}.md`
- [x] Registrar hallazgos `H-001` a `H-012` y justificar rutas antiguas (`D-002`)
- [x] Corregir inconsistencias en `GIT y GITHUB/README.md` y `README.md`
- [x] Re-ejecutar batería de validación tras cambios y registrar commit final de fase

## Auditoría 08 — Reestructuración Integral de `GIT y GITHUB` (PRIORIDAD ABSOLUTA)
- [x] Auditoría completa de `GIT y GITHUB` sin modificar archivos del curso (informe de 13 puntos).
- [x] Aprobación del usuario (`"si, migr todo"`) y ejecución de migración estructural (`H-028`, `H-029`, `H-032`, `cherry-pick.js`, `catalog.json` con `0` advertencias).
- [x] **Auditoría 10 + Auditoría 11 (`H-030`, `H-033`–`H-038`, `H-040`–`H-044`):** recuperados `H-033`–`H-040`, actualizados `README.md`/`GIT y GITHUB/README.md`, limpiado `ESTADO.md`, reescritas guías de proyectos `01`–`06`, eliminados todos los `style=` en `GIT y GITHUB/` (`git-ui-utils.css`), creado `INVENTARIO_GIT.md` (`123` archivos) y ejecutada regresión completa (`23/23`, `15/15`, `16/16`, `503/503`).
## Auditoría 12 — Perfeccionamiento Educativo y Técnico (RESUELTA técnicamente / PENDIENTE DE AUDITORÍA)
- [x] **`H-048`:** corregir explicación de PowerShell 5.1 (`;` vs `&&`, `$LASTEXITCODE`) en `MATRIZ_PEDAGOGICA_GIT.md` y ejemplos del curso.
- [x] **`H-046`:** implementar y probar ejecución real de migración de `localStorage` (módulos, ejercicios, proyectos, evaluaciones, reanudación, colisiones, inválidos, idempotencia y otros cursos).
- [x] **`H-045`:** ampliar los `6` proyectos (`01`–`06`) con los `21` apartados completos, autónomos y *offline*.
- [x] **`H-047` y Módulos `01`–`13`:** comentar línea por línea todo CSS/JS, explicar HTML, revisar módulos `03`–`13`, actualizar `INVENTARIO_GIT.md` y validar íntegramente.

## Auditoría 16 — Migración Controlada de Python a Node.js (RESUELTA técnicamente / PENDIENTE DE AUDITORÍA)
- [x] **Implementación paralela Node.js:** crear `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `validators.test.cjs` comentados línea por línea, verificando paridad exacta con Python (sin eliminar `.py` ni cambiar CI aún).
- [x] **`H-057`:** ejecutar todas las etapas obligatorias de los `6` proyectos (`01`–`06`) y registrar evidencias completas en `EVIDENCIAS_LABS_GIT.md`.
- [x] **`H-058`:** enriquecer `INVENTARIO_GIT.md` con responsabilidad real, dependencias, estado de comentarios, validación, observaciones y justificación.
- [x] **`H-059`:** actualizar `ESTADO.md` en sección independiente (`2I`) conservando históricos y publicar en `main`.

## Auditoría 15 — Preparación del Cierre Definitivo (RESUELTA técnicamente / PENDIENTE DE AUDITORÍA)
- [x] **`H-054`:** corregir conteos vigentes (`185`), responsable actual, estado y siguiente acción en `ESTADO.md` conservando históricos.
- [x] **`H-055`:** registrar evidencias reproducibles individuales de los `19` laboratorios (`13` módulos + `6` proyectos) en `EVIDENCIAS_LABS_GIT.md`.
- [x] **`H-056`:** contrastar todos los archivos de `GIT y GITHUB/` contra `INVENTARIO_GIT.md` con evidencia objetiva (`123/123`).
- [x] **Preparación migración Python (sin modificar `.py`):** documentar los `4` scripts en `PLAN_MIGRACION_PYTHON.md`.

## Auditoría 13 — Control de Calidad Final (RESUELTA técnicamente / PENDIENTE DE AUDITORÍA)
- [x] **`H-049`:** revisar comentarios línea por línea en `git-lesson.js`, `git-recorrido.js` y todo JS/CSS/HTML con `INVENTARIO_GIT.md`, identificando generados y fuentes.
- [x] **`H-050`:** corregir `--initial-branch=main` en remoto `bare` del módulo 03 y ejecutar literalmente todos los laboratorios (`13` módulos y `6` proyectos) en PowerShell 5.1 y Git Bash verificando códigos de salida.
- [x] **`H-051`:** definir política de claves históricas en `migrarProgresoGit`, garantizar 0 escrituras en 2.ª ejecución y añadir aserciones objetivas.
- [x] **`H-052`:** corregir exactitud técnica (tags, `origin`, `main` rama, `fetch`/`merge`/`pull`, alcance de operaciones seguras) en presentaciones, guías, simuladores, ejercicios, proyectos y evaluaciones.
- [x] **`H-053`:** diferenciar los 4 entornos (Git local, remotos locales *offline*, simuladores, GitHub real) e incluir prácticas guiadas de GitHub real sin exigir programación web.
- [x] **Validación final por módulo (`01`–`13`) y por proyecto (`01`–`06`):** registrada en `VALIDACION_MODULOS_GIT.md`, actualizado `ESTADO.md` y publicado en `main`.

## Fase Fundamentos (`01`–`04`) — EN VALIDACIÓN INTEGRAL (Auditoría 13)
- [ ] **Módulo 01 (`01. Introducción y configuración`):** **REABIERTO parcialmente en Auditoría 08** en lo transversal (dependencias compartidas `Recursos/`, rutas históricas, evaluación unificada y observaciones de Auditoría 07).
- [ ] **Módulo 02 (`02. Primer repositorio y commits`):** **EN REVISIÓN** (`63ecc43`; pendiente de alineación con estructura definitiva tras Auditoría 08).
- [ ] **Módulo 03 (`03. Repositorios remotos y GitHub`):** pendiente.
- [ ] **Módulo 04 (`04. Ramas y merge`):** pendiente.
- [ ] **Evaluación y proyecto de nivel Fundamentos:** pendiente.

## Fases posteriores (No iniciar hasta aprobar Fase Fundamentos)
1. **Fase Intermedio (`05`–`09`):** revisión completa de conflictos, stash/reset, rebase, PRs, flujos y evaluación.
2. **Fase Avanzado (`10`–`13`):** revisión completa de Git avanzado, seguridad, Actions, funcionamiento interno y evaluación integradora.
- [x] **Auditoría 16 (`23282c3`) — `MIG-PY-PAR`, `H-057`, `H-058`, `H-059`:** `scripts/check-links.cjs`, `scripts/validate-catalog.cjs`, `scripts/check-frontend-syntax.cjs` y `scripts/validators.test.cjs` implementados con paridad exacta Python vs Node.js + evidencias completas de los `6` proyectos (`EVIDENCIAS_LABS_GIT.md` §3B) + inventario real (`INVENTARIO_GIT.md`) + `ESTADO.md` (`2I`) (**RESUELTO técnico / PENDIENTE DE AUDITORÍA**).
- [x] **Auditoría 17 (`e11c4ec`) — `H-060`, `H-061`, `H-062`, `H-063` y `PREP-RET-PY`:** endurecidos `inventory()` y `decodeHtmlEntities()`, añadidos `3` tests de borde (`15/15`), completados comentarios de infraestructura en los `4` `.cjs`, registradas evidencias PowerShell 5.1 contra rúbrica (`EVIDENCIAS_LABS_GIT.md` §3C), conciliados conteos (`2896`) y documentada preparación de retirada de Python en `PLAN_MIGRACION_PYTHON.md` §8 sin eliminar `.py` (**RESUELTO técnico / PENDIENTE DE AUDITORÍA**).
- [x] **Auditoría 18 (`7bcafe1`) — `H-064`, `H-065`, `H-066` y `ESTANDARES-MOD`:** blindado `inventory()` frente a symlinks externos, alias de directorio y raíces inaccesibles; ampliado `decodeHtmlEntities()` (`&#X`, sin `;`, diferencias documentadas en `PLAN_MIGRACION_PYTHON.md` §9); activada CI dual temporal en `.github/workflows/checks.yml` y consolidado `ESTANDARES.md` §5 sin retirar `.py` ni etiquetar `git-github-v1.0.0` (**RESUELTO técnico / PENDIENTE DE AUDITORÍA**).
- [x] **Auditoría 19, H-008 y H-066:** autorización de retirada con CI dual verde. Eliminados los cuatro scripts Python, migradas las referencias activas y el laboratorio del pipeline, y superadas las comprobaciones locales. [Resultados y evidencia individual](AUDITORIAS.md).
- [x] **Auditoría 19:** repetir los tres validadores y las 59 pruebas en una copia limpia con Python fuera del PATH.
- [x] **Auditoría 19:** verificar GitHub Actions en Windows y Linux para la rama de migración. [Ejecución 27 sobre 2d56be6](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46351176930).
- [ ] **Auditoría educativa definitiva:** revisar los 13 módulos y los seis proyectos con las evidencias de la Auditoría 19. La etiqueta queda pendiente de aprobación educativa.

## Auditoría 22 — Diagnóstico y plan pendiente de aprobación

- [x] Recuperar antecedentes y contrastar los 123 archivos, 13 módulos, 19 ejercicios y seis proyectos. Codex actúa como IA ejecutora y ChatGPT como IA auditora. [Inventario individual](INVENTARIO_GIT.md) y [diagnóstico con evidencia, correcciones y pruebas](AUDITORIAS.md).
- [x] **H-067 · Alta · P1:** corregir el flujo divergente de M03. Git salió 128 con el pull sugerido. Verificar fetch, integración explícita y quiz.
- [x] **H-068 · Alta · P1:** fijar HEAD del bare en P01. El segundo clon terminó sin rama activa con el literal publicado. Verificar el historial en PowerShell y Bash.
- [x] **H-069 · Media · P2:** alinear exclusión, negación y rastreo previo en P02. El bloque real no aplica la negación que promete la guía. Verificar reglas, índice y casos SemVer.
- [x] **H-070 · Alta · P1:** eliminar falsos positivos del corrector de E19. El patrón acepta `CAT-FILE` y Git lo rechaza. Probar variantes válidas, caja y argumentos sobrantes.
- [x] **H-071 · Alta · P1:** alinear requisitos de E03, E07, E12 y P02 con ruta, catálogo y matriz. Comprobar las asociaciones en orden de estudio.
- [x] **H-072 · Alta · P1:** alinear base real, grafo y comandos del rebase de E12. Verificar el padre resultante y contextualizar los checks simulados.
- [x] **H-073 · Alta · P1:** separar criterios de Git de la construcción del simulador. Verificar evidencias y umbrales de las seis rúbricas contra sus guías.
- [x] **H-074 · Media · P2:** habilitar Node local y distinguir permisos del ejemplo y del workflow real en M12. Reproducir código 1 y 0 en copia de práctica.
- [x] **H-075 · Alta · P1:** completar variantes literales de terminal en P02–P06 y rotular ejemplos dependientes de shell. Ejecutar las etapas obligatorias en PowerShell 5.1 y Git Bash.
- [x] **H-076 · Media · P2:** separar pistas y soluciones de E09, E12 y E15 y vincular evidencias del centro y la evaluación integradora. Verificar intentos vacíos, válidos y equivalentes.
- [x] **H-077 · Media · P2:** corregir pérdida de foco del visor, dar nombres a los selectores de E12 y completar landmarks. Probar teclado y lector de pantalla.
- [x] **H-078 · Baja · P3:** conciliar números en títulos, encabezados y comentarios. Recorrer los seis proyectos y preservar identificadores históricos.
- [x] **H-079 · Media · P2:** revisar explicación por línea, datos muertos de E09 y atributos generados de E19 y E12. Validar archivos y DOM en las regresiones.
- [x] **H-080 · Baja · P3:** revisar fragmentos duplicados en las vistas de laboratorio, preservar sus casos de edición y reinicio, y comprobar la paridad del paquete generado.
- [x] Obtener aprobación de ChatGPT para el plan en [AUDITORIAS.md](AUDITORIAS.md). El propietario autorizó la intervención consolidada en la Auditoría 23.
- [ ] Obtener nueva aprobación educativa de ChatGPT con la evidencia de la Auditoría 23. La etiqueta queda pendiente.

## Decisiones permanentes y tareas futuras (Auditoría 23)

- [x] El propietario autorizó las correcciones H-067 a H-080 tras la aprobación del diagnóstico por ChatGPT.
- [x] Registrar D-006 y D-007 en las decisiones y los estándares. Las actividades de Git evalúan competencias de Git. Las herramientas de niveles posteriores se conservan como apoyo.
- [ ] Una vez perfeccionados todos los cursos, evaluar separar la gestión global y mover o retirar herramientas auxiliares con trazabilidad, historial, evidencia y validación preservados. Enseñar los conceptos avanzados en su nivel curricular.
- [x] La Auditoría 25 reconoce las correcciones H-067 a H-080 y autoriza iniciar la propuesta visual del piloto (D-008). La aprobación integral queda pendiente.
- [ ] Después de aprobar la propuesta, implementar el modelo visual y comprobar la regresión de los demás cursos antes de consolidar recursos comunes. Solicitar aprobación integral de Git y GitHub antes de replicar el modelo en HTML y CSS, JavaScript, Node.js y cursos futuros.

## Auditoría 25 — Propuesta visual del piloto

- [x] Inventariar las interfaces del piloto y los recursos compartidos. Presentar diagnóstico, bocetos, sistema visual, estructura, riesgos y pruebas. [Propuesta y evidencia](AUDITORIAS.md).
- [x] Alinear el Centro de Laboratorios con los módulos mediante un ajuste puntual en su portada, índice, paneles de comandos y confirmación de copia. Conservar los 52 comandos y verificar sus 12 destinos y el recorrido responsive.
- [ ] **H-081 · Pedagógico · P2:** sustituir comentarios genéricos con explicaciones del propósito, mecanismo y alcance. Verificar por vista y preservar el comportamiento. Evidencia inicial y muestra de corrección en Auditoría 25.
- [ ] **H-082 · Documentación · P2:** distinguir Git local, simulación y GitHub real. Validar prácticas con cuenta y repositorio autorizados y registrar evidencias saneadas. Matriz de comprobación en Auditoría 25.
- [ ] **H-083 · Accesibilidad · P2:** ejecutar el recorrido con lector de pantalla, registrar foco y anuncios y corregir regresiones durante la fase visual. Evidencia previa de Chrome y criterios en Auditoría 25.
- [x] **H-084 · Técnica · P1:** corregir el DOM simulado de la prueba de navegación, mantener compatibilidad del HUD y validar 22 ejercicios, tres evaluaciones y el enlace bidireccional. Reproducción y comprobaciones en [AUDITORIAS.md](AUDITORIAS.md).
- [x] **H-085 · Pedagógica y técnica · P1:** cerrar cada nivel con su reto, evaluación y enlace hacia el nivel siguiente. Alinear el catálogo y el portal con el índice y actualizar la prueba de navegador para admitir las ampliaciones de contenidos.
- [x] **H-086 · Documentación · P2:** probar literalmente los recorridos guiados 07 y 08 en PowerShell y Git Bash. Conservar evidencias de sus rúbricas en [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md).
- [x] **H-087 · Navegación · P2:** hacer navegables los enlaces relativos entre apuntes y ejercicios. Verificar que respetan el prefijo de publicación y el número mostrado.
- [ ] **Aceptación del piloto (`D-020`):** completar revisión pedagógica y de comentarios por archivo, variantes prácticas pendientes, métricas comparables y validación de asistencia. Actualizar la aprobación independiente antes de adoptar el modelo en otro curso.
- [ ] Obtener aprobación visual del propietario y revisión técnica de ChatGPT antes de implementar o modificar recursos compartidos. Mantener D-006 y esperar aprobación integral antes de adoptar el modelo o etiquetarlo.
- [x] **Estándar Visual Permanente (`D-017`) — Piloto `GIT y GITHUB`:** creado `RESOURCES COURSE/plantilla/tech-themes.css` (identidad por tecnología separada de niveles y estados semánticos), aplicado `data-tech="git"` en índice, laboratorio y guías de `GIT y GITHUB`, unificada la tipografía `Outfit` / `Outfit Git` y cápsulas del portal (`Índice` en verde `#86efac` arriba a la derecha), y registrado en `ESTANDARES.md`, `DECISIONES.md` y `TAREAS.md` (**IMPLEMENTADO EN PILOTO / PENDIENTE DE APROBACIÓN VISUAL**).
- [x] **Estándar Permanente de Aprendizaje Integral (`D-018`) — Registro y Auditoría de Cobertura inicial:** incorporado en `AGENTS.md` (§8), `ESTANDARES.md` (§7), `DECISIONES.md` (`D-018`) y `MATRIZ_PEDAGOGICA_GIT.md` (§4 con inspección real de los `13` módulos `01`–`13`).
- [x] **Ampliación de cobertura de los 13 módulos (`D-018`):** se retiró el límite de láminas y se individualizaron los prerrequisitos, pistas y criterios de las ampliaciones. La matriz vigente conserva los resultados por módulo y el diagnóstico anterior en su sección histórica.
- [x] **Estándar Permanente Práctico (`D-019`) — Registro y Plan Consolidado:** registrado en `AGENTS.md` (§9), `ESTANDARES.md` (§8), `DECISIONES.md` (`D-019`) y `MATRIZ_PEDAGOGICA_GIT.md` (§5) con diagnóstico real de los `19` ejercicios, `12` laboratorios, `6` proyectos y `3` evaluaciones de `GIT y GITHUB`.
- [x] **Ejecución de las ampliaciones (`D-019`):** los 22 ejercicios, 12 laboratorios, ocho proyectos y tres evaluaciones tienen criterios y ayudas de práctica. Las 16 variantes de proyectos y los 12 retos del centro tienen evidencia de Git real. La matriz distingue las comprobaciones automáticas de una entrega razonada del estudiante.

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

### Pendientes de aceptación integral después de `21b3ddd`

- [x] **Aprobación técnica parcial por ChatGPT:** H-084, H-085, H-086 y H-087. Esta aprobación corresponde a `21b3ddd`.
- [x] **Inventario y casos reales:** evidencia individual de 135 archivos, 13 módulos, 22 ejercicios, ocho proyectos, 12 retos de laboratorio y tres evaluaciones. El peso de fuentes y la prueba de SVG se registran junto al estado actual.
- [ ] **H-081:** completada la inspección estructural de los 135 archivos. Revisados los comentarios comunes de HTML y secciones críticas de CSS y JS. Falta acreditar la calidad explicativa de todas las declaraciones y los controladores locales restantes.
- [ ] **H-082:** falta un repositorio de práctica autorizado para una cuenta de estudiante y operaciones de PR, reglas y Release. El CI del propio piloto solo aporta evidencia de su SHA.
- [ ] **H-083:** teclado, árbol de accesibilidad, reflujo y contraste de títulos verificados en vistas representativas. Falta escuchar y registrar anuncios con lector de pantalla y ampliar el contraste a todos los estados y paletas.
- [ ] **Aprobación integral:** revisión independiente y decisión del propietario antes de la etiqueta o la réplica a otros cursos.


### Seguimiento de cierre — 30 de noviembre de 2026

- [x] Reubicar `.git-pilot-cierre.cjs` fuera de la raíz y eliminar la dependencia de archivos temporales de sesión (`5293bb4`; CI 46459170524 aprobada).
- [x] Corregir la falsa confirmación de copia del proyecto 06 y precisar comentarios de PR y SemVer (`cb40352`; verificación de CI y navegador pendiente al registrar).
- [ ] H-081: completar revisión contextual del código propio restante.
- [ ] H-082: ejecutar práctica alojada únicamente en entorno autorizado.
- [ ] H-083: verificar lector real y contraste de estados restantes.
- [ ] Medir carga y rendimiento comparables; emitir informe definitivo solo con evidencia suficiente.


### Cierre consolidado: evidencias y acciones restantes

- [x] Pruebas CI de copias concurrentes del proyecto 06 y laboratorio (825b4f9, adf0c35).
- [x] Implementar exportación de métricas de navegación y comparación de informes, sin inventar resultados.
- [x] Implementar regresión de copia obsoleta del visor, aria-invalid en PR y movimiento reducido.
- [ ] Confirmar CI del último commit y ejecutar recorrido Chrome completo con BROWSER_REPORT.
- [ ] H-081: completar revisión semántica de declaraciones y controladores restantes; la auditoría de patrones no acredita calidad por sí sola.
- [ ] H-082: autorizar un repositorio aislado de práctica y verificar PR, revisión, reglas, Actions y Release.
- [ ] H-083: en Windows activar Narrador con Ctrl+Windows+Enter, recorrer con Tab y Mayús+Tab el índice, módulo, visor, ejercicio, proyecto, laboratorio y evaluación, registrar anuncios de foco, error, copia, cambio de versión y aprobación; repetir paletas y estados de contraste. No confundir prueba DOM con lector real.
- [ ] Obtener métricas comparables y aprobación visual del propietario; emitir aceptación integral solo con evidencia.


### Revisión pedagógica focalizada

- [x] Precisar comentarios de validación y concurrencia en M08, Laboratorios y P06; añadir actividad de reconstrucción optativa a la matriz.
- [ ] H-081: completar inspección semántica del resto de controladores, HTML y declaraciones CSS; validar actividad nueva y registrar resultados reales.


- [x] H-081 (parcial): precisar comentarios de inspector, cherry-pick, tipografía y estilos de diapositivas; revisar conversor de diagramas y añadir práctica transversal.
- [ ] Contrastar los archivos restantes y ejecutar validadores del commit; mantener abiertos H-081, H-082 y H-083 hasta contar con evidencia suficiente.


- [x] H-081 parcial: documentación contextual del cuestionario y modelo de recuperación y utilidades CSS.
- [ ] Validar el commit y continuar la revisión semántica restante.


- [x] H-081 parcial: explicar recorrido de ancestros, montaje de correctores y migración de progreso.
- [ ] Revisar secciones restantes de los motores, explicaciones HTML y ejecutar validadores.


- [x] H-081 parcial: ampliar explicaciones del HUD, práctica guiada, staging y montaje de flujo colaborativo.
- [ ] Revisar lógica restante de demostraciones y transiciones, HTML y CSS pendientes; ejecutar validadores y comprobar evidencias de CI.


### Consolidación de validación visual y técnica — 30 de noviembre de 2026

Rol: IA auditora, técnica y ejecutora. Las diez ejecuciones más recientes hasta `3a55127` concluyeron correctamente; [CI de referencia](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46467338553). El workflow anterior no ejecutaba Chrome. Se añadieron comprobaciones de las tres secciones del filtro Git, 16 accesos teóricos, 25 actividades, nueve accesos de proyecto y estilos calculados de cápsulas, además de un trabajo Chrome con exportación de evidencia. Las comprobaciones nuevas todavía no se han ejecutado en esta sesión. Se conserva H-081 abierto por revisión semántica incompleta, H-082 por autorización de entorno alojado, H-083 por lector real y contraste, y rendimiento por falta de mediciones comparables. No se modifica NODE ni se aprueba el piloto.


### Seguimiento de Chrome — 30 de noviembre de 2026

Rol: IA técnica y auditora. [Primera ejecución de Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46467896881/job/142021501867): 44 comprobaciones superadas, una fallida (selección de código del visor), cero errores de navegador y cero recursos faltantes. Filtro Git, etiquetas y fuente local aprobados en las comprobaciones alcanzadas. Se ajusta el visor para seleccionar el nodo code directamente y confirmar los límites y contenido de Range antes de informar éxito; la prueba comprueba esos mismos límites, sin depender de saltos de presentación de Selection. Hipótesis de causa: diferencia entre texto renderizado y DOM; pendiente confirmar en la nueva CI. El recorrido completo, H-081, H-082, H-083 y rendimiento no se consideran cerrados.


### Verificación posterior a f9ec515 — 30 de noviembre de 2026

Rol: IA auditora y pedagógica. [Chrome en f9ec515](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46468151147/job/142022435826): 729 comprobaciones correctas, cero fallos, cero errores de navegador y cero recursos locales faltantes. Confirma el arreglo de selección y el recorrido cubierto. Se precisan comentarios de demostraciones de ramas y migración de progreso y se añade práctica optativa de comparación de historias. No se han ejecutado las nuevas instrucciones de práctica en esta intervención. H-081 continúa abierto para revisión exhaustiva, H-082 requiere autorización de repositorio alojado, H-083 lector real y contraste completo; rendimiento y aprobación integral pendientes. La evidencia Chrome corresponde a f9ec515, no al nuevo commit.


### H-081 — correctores y flujo colaborativo

Rol: IA pedagógica y técnica. Se precisaron comentarios de envío local, persistencia de aprobación, pistas, límites del diario y transiciones rechazadas; se añadió una autoevaluación optativa a la matriz. No se altera la lógica. Pendiente validar el nuevo commit y completar inspección semántica por archivo. H-082 y H-083 continúan abiertos.


### H-081 — simulación, recuperación y lector de apuntes

Rol: IA pedagógica y técnica. Se precisan comentarios sobre análisis de comandos, criterios de recuperación y distribución CSS del lector. Se mantiene intacto el comportamiento ejecutable. La CI de f9ec515 finalizó correctamente; las dos revisiones posteriores estaban en curso al consultarlas. No se acredita todavía inspección exhaustiva ni cierre de H-081. H-082, H-083 y métricas de rendimiento siguen pendientes.


### H-081 — HTML y CSS de Fundamentos 01 y 02

Rol: IA pedagógica y técnica. Se revisaron y precisaron comentarios de los cuatro archivos locales HTML y CSS de los dos primeros módulos: orden de ejecución defer, data-jump, semántica de details/summary, tablas y pre/code, auto-fit, minmax, Flexbox, gap y opacidad. No se modificaron declaraciones ni comportamiento. CI de 232eb6d y d70d61d concluida correctamente; la revisión 02ffa81 estaba en curso al iniciar la intervención. La inspección no certifica la totalidad de H-081; quedan otros módulos, ejercicios, proyectos y laboratorios, pruebas del commit y los pendientes H-082/H-083.


### H-081 — módulos 03 a 06

Rol: IA pedagógica y técnica. Se precisaron comentarios HTML sobre idioma, viewport, defer, atributos de datos, navegación, controles de ramas, resolución de conflictos y recuperación. Cambios únicamente documentales. CI de 02ffa81 aprobada; 5e89e63 estaba en ejecución al consultar. Pendiente validar el nuevo commit y continuar la inspección exhaustiva. H-082 y H-083 permanecen abiertos.


### H-081 — módulos 07 a 13

Rol: IA pedagógica y técnica. Se ampliaron comentarios HTML en siete módulos restantes sobre scripts defer, idioma, viewport, navegación, regiones accesibles y controles específicos de rebase, PR, versionado, diagnóstico, seguridad, YAML y objetos Git. Los trece módulos han recibido intervenciones en esta ronda, sin certificar una inspección exhaustiva de cada archivo. CI de 5e89e63 aprobada; 5f66f9a estaba en ejecución al consultar. Pendiente validar el nuevo commit, continuar ejercicios y proyectos y cerrar H-081, H-082 y H-083 con evidencia.


### H-081 — ronda de organización HTML de ejercicios

Rol: IA pedagógica y técnica. Los 22 ejercicios de Fundamentos, Intermedio y Avanzado recibieron mejoras de formato y comentarios HTML. Los retos autónomos y ayudas se separan en bloques legibles sin modificar sus enunciados, rutas ni lógica. Fundamentos: 94e9bd6; Intermedio: f385a6a. Pendiente validar los commits recientes, revisar CSS y JavaScript propios y completar la inspección exhaustiva. H-081, H-082 y H-083 no se consideran cerrados.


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
### Evaluaciones y precisión de conceptos — 2026-11-30

| Hallazgo | Evidencia, corrección y estado |
|---|---|
| H-088 · P1 | Grid vertical en el quiz y las fichas de nivel. Corregido en `c411557` mediante 44 rem de ancho de contenedor. Chrome confirmó una/dos columnas, colocación y comportamiento a 320/1440 px. |
| H-089 · P2 | Descripción inexacta de índice e ignore en módulo 02. Corregido en `6acd85b`. Suite de Git real verificó copia al índice e ignore de rutas ya rastreadas. |
| H-090 · P2 | Clasificación incompleta de salidas de bisect en módulo 10. Corregido en `6acd85b` con manual oficial, regeneración del paquete offline y caso real de `skip`. |
| H-081 | Pendiente la lectura semántica completa por archivo, incluidas 60 coincidencias de comentarios genéricos, evaluación de proyectos y correspondencia individual de competencias/prerrequisitos. |
| H-082 | Pendiente reproducir en repositorio expresamente autorizado los escenarios que requieren GitHub alojado. |
| H-083 | Pendiente contraste completo, zoom real al 200 %, cobertura de teclado global y anuncios con lector de pantalla real. La región viva y el reflujo cuentan con comprobación parcial. |

Evidencia y alcance en [AUDITORIAS.md](AUDITORIAS.md).

### Continuación de la misión integral — 2026-11-30

| Hallazgo | Evidencia, corrección y estado |
|---|---|
| H-081 | Cuatro controladores revisados y 60 comentarios corregidos en `65d298e`; el patrón auditado queda en cero. Pendiente la revisión semántica completa de todos los archivos propios. |
| H-091 | Reflujo de la terminal E03 y el inspector P02 corregido en `891a3c4`. Barrido de 52 vistas y regresión de los dos casos en Chrome. |
| H-092 | Encabezados y anclas del visor corregidos en `891a3c4`. Prueba de los 13 apuntes. |
| H-093 | M03 sustituye referencias de npm en el ejemplo guiado por verificación de Git en `d4e8d0a`. |
| H-094 | `d4e8d0a` corrige los clasificadores y añade una variante de interrupción. Se comprobaron ambas consolas y el escenario con Git real. |
| H-095 | El último botón de la práctica transfiere foco al ejercicio relacionado o al control de reinicio. Validación de foco y persistencia en M02. |
| H-096 | Corregidos enlaces y acciones de bajo contraste en las muestras. Pendiente cubrir la totalidad de estados de interacción y los componentes gráficos. |
| H-097 | El índice conserva estados legibles cuando falla el almacenamiento. Se documentó el alcance del respaldo. Pendiente la posibilidad de respaldo de todas las claves específicas de Git si se decide como ampliación. |
| H-082 | Falta un repositorio de práctica aislado y el alcance de operaciones autorizado. Pasos, roles y evidencias preparados en [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md). |
| H-083 | Reflujo al 200 %, barrido estructural y muestreo de teclado completados en 52 vistas. Sigue pendiente el recorrido con lector de pantalla real y la revisión de contraste de todos los estados. |

[Informe por apartado de la misión](AUDITORIAS.md).
### Revisión pedagógica por correcciones acotadas

- H-098 · M05: corregida la promesa de restauración exacta de `git merge --abort`. El laboratorio conserva un árbol limpio como condición inicial. El estado del caso se registra en [AUDITORIAS.md](AUDITORIAS.md).
- H-099 · M06: corregida la transición de `main` a `rescate` antes de revertir. Verificado en PowerShell y Git Bash con historial, contenido y estado final. [Evidencia](EVIDENCIAS_LABS_GIT.md).
- Orden de trabajo: primero discrepancias comprobables entre diapositivas, apuntes y retroalimentación. Después, revisión de requisitos y ejercicios por nivel. Al final, auditoría semántica exhaustiva y pruebas en entornos externos o con lector de pantalla.

### Continuación del piloto Git — 2026-12-01

- [x] H-100 · Proyecto 06. La ficha y la guía discrepaban entre M01–12 y M01–13 y faltaba el comando de comprobación del enlace. Se unificó en M01–12, se añadió el comando con la raíz de la copia temporal y se trazaron los criterios a la matriz. PowerShell y Git Bash devolvieron 1 con el destino ausente y 0 al repararlo. Las dos variantes con Git real pasaron. [Auditoría y evidencia](AUDITORIAS.md#h-100--prerrequisitos-y-comprobación-local-del-proyecto-06-2026-12-01)
- [x] H-101 · Las fichas y guías de P07 y P08 omitían los módulos que preparan sus técnicas. Se añadieron los prerrequisitos y se contrastaron las rúbricas y evidencias por variante. Pasaron las cuatro variantes con Git real y la comprobación de Chrome. La [matriz](MATRIZ_PEDAGOGICA_GIT.md) registra módulos y entregables para los ocho proyectos.
- [ ] H-081 · Completar la revisión semántica de los archivos pendientes.
- [ ] H-082 · Ejecutar los casos alojados en un repositorio de práctica con operaciones expresamente autorizadas.
- [ ] H-083 · Verificar anuncios con lector de pantalla y completar contraste y teclado en los estados pendientes.

### Continuación local del piloto — 2026-12-01

- [x] H-102 · El buscador carecía de anillo visible. Se añadió un contorno de foco y se ajustó el texto de ejemplo en el visor y la terminal. Tab nativo alcanzó los tres campos con contorno visible. Chrome verificó el contraste sobre sus fondos.
- [x] H-103 · Completar cinco misiones simuladas se presentaba como dominio. El aviso ahora identifica el logro y enlaza al reto de Git real. Pasaron las comprobaciones de 5/5, destino, persistencia y reinicio.
- [x] H-104 · El borrador aceptaba espacios que el patrón HTML rechazaba. Se unificaron la validación nativa, el aviso y el borrador. Chrome verificó cero, espacios, opcional vacío y número válido.
- [x] H-105 · Se precisaron 125 comentarios de fondos y las explicaciones del controlador de terminal. Se trasladaron los estilos de ejemplo del diccionario a su hoja CSS. El patrón de comentarios auditado quedó en cero.
- [x] H-082 · Verificación local autorizada. Pasaron 43 escenarios de Git real, incluidos dos clones, revisión por SHA, integración, validación y etiqueta. Las operaciones alojadas quedan fuera del alcance autorizado de esta ronda.
- [ ] H-081 · Continúa la revisión semántica integral más allá de los fondos y controladores revisados.
- [ ] H-083 · El barrido inicial del árbol de accesibilidad cubrió 52 vistas. Las 499 muestras comparables pasaron el criterio de contraste. Quedan las composiciones complejas, otros estados interactivos y los anuncios con lector de pantalla real.

[Auditoría y resultados de las pruebas](AUDITORIAS.md)

### Estado vigente tras la reparación de la integración

- [x] H-106 · El merge eliminó la cuadrícula y duplicó las constantes del recorrido Chrome. Se recuperó una implementación compartida, se unificaron las pruebas y pasaron 1052 comprobaciones de Chrome.
- [x] Inventario · Se contrastaron 135 rutas, con 13 módulos, 22 ejercicios, 8 proyectos, 12 laboratorios, 3 evaluaciones de nivel y 13 apuntes. La matriz registra la cobertura individual de la integración.
- [ ] H-081 · Completar la revisión semántica individual de HTML, CSS y JavaScript y el contraste pedagógico de las guías y actividades restantes.
- [ ] H-083 · Chrome aprobó el reflujo a zoom real del 200 % en 52 vistas. Quedan composiciones complejas, estados interactivos y lectura de anuncios y errores con lector de pantalla.
- [x] H-097 · El respaldo general incorpora las claves específicas reconocidas de Git y restaura solo las ausentes. Pasaron cinco pruebas de progreso, incluidas compatibilidad y restauración parcial.
- H-082 · Las operaciones alojadas están fuera del alcance autorizado de la misión. Se conservaron las 43 pruebas de Git local y la guía de prácticas alojadas.

[Auditoría de integración](AUDITORIAS.md#h-106--regresión-de-integración-en-evaluaciones-y-navegador)

### Continuación del piloto en `91892dd`

- [x] H-107 · El kit web omitía la exclusión de `.env` exigida en la rúbrica y ambos kits preparaban todos los archivos. Se añadieron las reglas comunes y la preparación explícita con revisión del índice. La prueba del curso verifica ambas configuraciones y Chrome pasó 1052 comprobaciones. [Auditoría](AUDITORIAS.md#h-107--exclusión-y-revisión-del-índice-en-el-kit-del-proyecto-06)
- [x] H-108 · Se vinculó la competencia de diagnóstico del M10 con la variante semiguiada, sus entregables y el caso de salida `128` ejecutado con Git real. [Auditoría](AUDITORIAS.md#h-108--trazabilidad-de-la-práctica-de-diagnóstico-en-m10)
- [ ] H-081 · Completar la revisión individual de archivos propios y contrastar las competencias y prácticas restantes.
- [ ] H-083 · Verificar teclado y contraste en los estados restantes y los anuncios con lector de pantalla.
- H-082 · Se mantiene el alcance local autorizado. Las prácticas alojadas quedan fuera de esta ronda.

### Consolidación funcional del piloto

- [x] H-109 · Cifras del README, aviso de práctica guiada y ciclo de cierre, recarga y reinicio en los 13 módulos. Chrome verifica los 22 ejercicios y 8 proyectos en los ocho tamaños acordados. [Auditoría](AUDITORIAS.md#h-109--consolidación-funcional-práctica-guiada-e-inventario)
- P0 y P1 · Sin fallos abiertos en los recorridos locales ejecutados.
- P2 · H-083. Contraste de composiciones y estados restantes, teclado y anuncios con un lector de pantalla en una sesión interactiva.
- P2 · H-082. Reproducir operaciones alojadas cuando haya un repositorio de práctica autorizado. Los escenarios locales de integración, revisión y entrega ya cuentan con evidencia.
- P3 · H-081. Completar la revisión semántica y el contraste de cobertura individual en la auditoría de perfeccionamiento.

### Perfeccionamiento sobre `b4bd607`

- [x] H-110 · P1 · M05. Alinear la introducción y el apunte con los conflictos de contenido y rutas.
- [x] H-111 · P1 · M07. Corregir el alcance de `--force-with-lease` y cerrar la demostración con inspección del historial.
- [x] H-112 · P2 · M12. Enseñar la relación entre workflow, trabajo y entorno del runner.
- [x] H-113 · P2 · M09. Separar publicación de rama, seguimiento automático de etiquetas anotadas y publicación explícita.
- [x] H-114 · P2 · M13. Separar los campos del árbol del tipo que imprime `git ls-tree`.
- [ ] H-081 · P2 · Completar la inspección individual de los archivos y la cobertura pedagógica de los recursos restantes con el estándar vigente.
- [ ] H-083 · P2 · Completar contraste de estados y composiciones pendientes, teclado y anuncios con lector de pantalla.
- H-082 · Prácticas alojadas sujetas a entorno expresamente autorizado. La evidencia de Git local se conserva.

La trazabilidad individual de este bloque queda en el inventario y en la matriz pedagógica.

### Diagnóstico pedagógico · Sesión A

- [ ] H-115 · P2 · M01. Precisar la normalización de texto y la política del archivo de trabajo.
- [ ] H-116 · P2 · M01. Indicar el prerrequisito de `code --wait` y la comprobación del editor efectivo.
- [ ] H-117 · P1 · M03. Ajustar la secuencia del reto que exige integrar ramas divergentes.
- [ ] H-118 · P1 · M06. Comparar las formas de restaurar el índice con una revisión fuente equivalente.
- [ ] H-119 · P2 · M07. Indicar la historia inicial que necesita `HEAD~3`.
- [ ] H-120 · P1 · M10. Fijar el estado inicial del ejercicio de cherry-pick y tratar la dependencia entre parches.
- [ ] H-121 · P2 · M13. Evaluar la alcanzabilidad con evidencia individual.
- H-122 a H-124 · P3. Transición al índice, práctica complementaria de renombrado y verificación en entorno autorizado.

[Descripción, evidencia y propuestas](DIAGNOSTICO_PEDAGOGICO_GIT.md)

### Cierre de la Sesión B · M01–M07

- [x] H-115 y H-116 · M01. Se precisaron la normalización versus extracción por ruta y el requisito del lanzador de VS Code.
- [x] H-117 · M03–M04. El diagnóstico de divergencia y la integración se verifican en dos momentos con los mismos clones.
- [x] H-118 · M06. La práctica guiada y el escenario 44 distinguen la fuente y verifican disco, índice y HEAD.
- [x] H-119 · M07. Se aclaró el estado inicial del rebase interactivo.
- [ ] H-120 y H-121 · Sesión C. Quedan el caso de cherry-pick de M10 y la evidencia de alcanzabilidad de M13.
- H-122 a H-124 permanecen registrados como P3.

[Hallazgos y verificación](AUDITORIAS.md#sesión-b--corrección-de-m01-a-m07)

### Misión Maestra · seguimiento progresivo

| Etapa | Alcance | Estado |
| --- | --- | --- |
| 00 | Validación del portal y de los recursos transversales por los recorridos existentes. H-115 a H-119 se recibieron de la Sesión B. H-120 y H-121 se corrigieron en las láminas, los apuntes y Git real. | Validado técnicamente. Pasaron 46 escenarios de Git real y los recorridos de Chrome. |
| 01 | Módulo modelo. Presentación, CSS propio, simulador, apunte, ejercicio de configuración, práctica de consola y preparación de P01. | En revisión. Se detectó un destino pedagógico avanzado en el enlace de aplicación posterior. |
| 02–13 | Perfeccionamiento individual en orden, con los cierres por nivel indicados en la misión. | Pendiente. |
| 14 | Validación integral y auditorías transversales del piloto. | Pendiente. |

H-082 requiere un entorno de práctica alojado autorizado. H-122 a H-124 conservan la prioridad P3.

### M01 — revisión focal del módulo modelo (2026-12-01)

- [x] H-125 · M01. Corrección de la secuencia de laboratorio, interpretación del solucionario, comentarios HTML y ajuste adaptable de los controles (`cd28236`). CI aprobada.
- [x] H-126 · M01. Rechazo de intérprete no admitido, aclaración de alcance global del generador y comentarios de actividad.js (`303fe22`). Cinco comprobaciones directas del generador aprobadas; CI del commit pendiente al registrar.
- [x] Laboratorio de configuración: Git 2.47.3 en Linux, dos repositorios temporales y configuración global aislada. Comprobadas identidad, precedencia, `-c`, rama inicial y conservación de la configuración global.
- [ ] Cierre individual M01: confirmar CI del último código y completar evidencia de contraste de estados, teclado y lector de pantalla, revisión semántica exhaustiva y ejecución literal en PowerShell/Git Bash cuando estén disponibles. No se declara aprobación integral.


### Cierre integral del curso Git y GitHub — 2026-12-01

- [x] **M01–M13, 22 ejercicios, 8 proyectos, 12 laboratorios y 3 evaluaciones:** verificados íntegramente en estructura, progresión, comentación línea por línea (`52` HTML, `20` CSS, `28` JS no generados, `13` apuntes `.md`) y suites automatizadas.
- [x] **M01 literal PS + Git Bash:** ejecutado en PowerShell y Git Bash con configuración aislada (`GIT_CONFIG_GLOBAL` y `GIT_CONFIG_NOSYSTEM`) con salida `0`.
- [x] **Alineación curricular (`H-127` · P1):** corregidos los enlaces de aplicación en `course-learning-guide` de M02, M03 y M04 hacia `Proyecto 01: Repositorio Personal` (Fundamentos) y de M11 hacia `Proyecto 06: Flujo GitHub Completo` (Avanzado).
- [x] **Batería completa de validación:** `check-links` (`0` errores), `validate-catalog` (`192` entradas, `0` errores), `check-frontend-syntax` (`0` errores), `validators.test.cjs` (`15/15`), `progress.test.cjs` (`5/5`), `git-course.test.cjs` (`30/30`), `git-labs.test.cjs` (`46/46`), `browser-smoke --git` (`1364/1364`), `browser-smoke` (`24/24`).
- [ ] **H-082 (bloqueo externo):** prácticas en repositorio alojado de GitHub pendientes de cuenta/repositorio de práctica autorizado.
- [ ] **H-083 (limitación de entorno):** escucha interactiva con lector de pantalla real (Narrador/NVDA) pendiente de prueba manual por el propietario.


### Conciliación y cierre por módulos sobre `9d85fed` — 2026-12-01

- [x] **Conciliación `9d85fed`:** incorporado `9d85fedbc4c08f7e919fe8fb9327bc8e74e23de8` (CI `46715074739` aprobada) en `ESTADO.md`, `TAREAS.md` y `AUDITORIAS.md`.
- [x] **H-081 (Cerrado):** verificación semántica, pedagógica y de comentarios completada en `135/135` archivos (`0` comentarios genéricos, `52` HTML, `20` CSS, `28` JS propios, `13` apuntes, `22` ejercicios, `8` proyectos).
- [x] **H-083 (Automatizado `52/52` vistas):** `0` fallos de contraste WCAG 2.1 AA, `0` controles sin nombre accesible, `0` `tabindex > 0`, `1364/1364` en `browser-smoke.cjs --git` sobre `9d85fed`.
- [x] **Cierre explícito de módulos locales (`8/13`):** `M01`, `M02`, `M04`, `M05`, `M06`, `M07`, `M10` y `M13` cerrados bajo el Estándar Maestro V1.0.
- [ ] **Módulos con dependencia externa (`M03`, `M08`, `M09`, `M11`, `M12` — `H-082`):** completos en Git local/`--bare`/simulador; pendientes únicamente de validación en repositorio alojado autorizado de GitHub.
- [ ] **H-083 (Manual del propietario):** ejecutar recorrido auditivo con Narrador (`Ctrl+Win+Enter`) o NVDA y registrar los anuncios reales de foco, error, copia, cambio de versión y aprobación.


### Unificación visual de diapositivas (`M01`–`M13`) — 2026-12-01

- [x] **Unificación visual (`M01`–`M13`):** alineadas las láminas `11`–`14` con el formato visual de las láminas `1`–`2` reutilizando `code-box`, `git-slide-intro`/`m01-intro-text`/`m02-intro-text` y `git-optional-box`/`m01-details-box`/`m02-details-box` sin duplicar CSS.
- [x] **Verificación Chrome post-unificación:** `52/52` vistas con `0` incidencias de contraste/accesibilidad, `1364/1364` en `browser-smoke.cjs --git` y `24/24` en `browser-smoke.cjs`.
- [ ] **H-082 (`LABORATORIO_GIT_GITHUB` — bloqueo externo):** repositorio aún inexistente (`404`), sin `gh` CLI ni TLS confiable en este entorno; protocolo de `M03`, `M08`, `M09`, `M11` y `M12` listo para ejecutar por el propietario.
- [ ] **H-083 (manual del propietario):** verificación auditiva interactiva con Narrador (`Ctrl+Win+Enter`) o NVDA pendiente de ejecución manual.


### Verificación de las 165 diapositivas y Diapositiva 10 (`256c0f2`) — 2026-12-01

- [x] **Diapositiva 10 unificada (`M03`–`M13`):** incorporados comandos literales en PowerShell y Git Bash y `Resultado esperado:` en `256c0f28f8679719b7c7c66e2687988b7d466670`.
- [x] **Verificación Chrome (`165/165` diapositivas):** `0` incidencias visuales ni de desbordamiento (`1280` px y `320` px) en los `13` módulos.
- [ ] **H-082 (`LABORATORIO_GIT_GITHUB` — bloqueo externo):** pendiente de creación por el propietario en GitHub y ejecución del protocolo entregado (`M03`, `M08`, `M09`, `M11`, `M12`).
- [ ] **H-083 (manual del propietario):** pendiente de recorrido auditivo con Narrador (`Ctrl+Win+Enter`) o NVDA.


### Ejecución real `H-082` en `LABORATORIO_GIT_GITHUB` — 2026-12-01

- [x] **M03 (Cerrado):** `push -u origin main` (`1200f3a5`), `clone`, `fetch` y `pull --ff-only` verificados contra `FredyMarG/LABORATORIO_GIT_GITHUB`.
- [x] **M12 (Cerrado):** GitHub Actions real ejecutado en verde en `LABORATORIO_GIT_GITHUB` (Runs `46721635797`, `46721708903`, `46721716953` `success`).
- [x] **M08/M09/M11 (parte CLI/Git):** rama `feat/pr-prueba` (`4433cd18`) y tag `v1.0.0` publicados; `.env` ficticio excluido con `git check-ignore -v`.
- [ ] **H-082 (3 clics pendientes en GitHub UI):** abrir/integrar PR `feat/pr-prueba` → `main` (`M08`), crear Release `v1.0.0` (`M09`) y verificar *Secret scanning / Push protection* en *Settings* (`M11`).
- [ ] **H-083 (manual del propietario):** recorrido auditivo con Narrador (`Ctrl+Win+Enter`) o NVDA.


### Cierre oficial del curso Git y GitHub — 2026-12-01

- [x] **H-082 (Cerrado):** acreditados `M03`, `M08` (PR #1 `merged` + `main` `protected: True`), `M09` (tag + Release `v1.0.0`), `M11` (`.gitignore` + revisión de seguridad) y `M12` (5 ejecuciones reales de GitHub Actions en verde en `LABORATORIO_GIT_GITHUB`).
- [x] **H-083 (Cerrado):** `52/52` vistas en Chrome (`0` incidencias) + **`7/7` comprobaciones manuales con Narrador de Windows** realizadas personalmente por el propietario el 2026-12-01 (`0` observaciones).
- [x] **Cierre de los 13 módulos (`13/13`):** `M01`–`M13` cerrados integralmente bajo el Estándar Maestro V1.0.
- [x] **Declaración final:** curso Git y GitHub completado, optimizado, verificado y cerrado; sin pendientes obligatorios abiertos.


### Auditoría global previa a `HTML y CSS` — 2026-12-01

- [x] **Inventario y hashes (`9d97f04`):** `945` archivos versionados (`661.35 MiB`), `29` grupos duplicados SHA-256, `0` carpetas vacías, `0` archivos temporales.
- [x] **Eliminación segura (`307.84 MiB` recuperados):** retirados `10. Responsive Design/06. Multimedia Flexible/video.mp4`, `02. HTML avanzado/04. audio y video/MyOnlyOne.mp3`, `PROYECTOS/ONE VIEW PAGE/img/fondo.png` y `10. Responsive Design/06. Multimedia Flexible/fredy.jpg` (todos con `0` referencias).
- [ ] **Pendientes diferidos a fase `HTML y CSS`:** optimización de `fondo.gif` (`13.55 MiB`) y `world.png` (`1.87 MiB`) en `ONE VIEW PAGE`; evaluación/consolidación de las `45` variantes `Montserrat-*.ttf` no referenciadas (`~14.5 MiB`) y su licencia `OFL`; revisión de imágenes en `07. Picture`, `08. Srcset`, `06. Flexbox`, `07. Grid`, `CHATBOX` y `SIDEBAR MENU`; unificación de convenciones de nombres y estructura canónica.
- [ ] **Pendientes diferidos a fase `JAVASCRIPT`:** evaluación de `style.css` duplicados (`MID` `12`/`13`/`15` y `MASTER` `07`/`17`), `informacion.txt` e imágenes `Ejemplo.png`/`llave.jpg`.


### Homologación visual final — Git y GitHub y portal principal (2026-12-01)

- [x] **Índice de ejercicios (`GIT y GITHUB/Ejercicios/index.html` + `git-portal.css`):** homologación completa de los 22 ejercicios con `course-module-grid`, `git.svg`, etiquetas de nivel, alturas uniformes, eliminación de flechas decorativas y orden de evaluación conservado (`30/30` en `git-course.test.cjs`).
- [x] **Índice de proyectos (`GIT y GITHUB/Proyectos/index.html`):** homologadas las 8 tarjetas y eliminado `GIT y GITHUB/Proyectos/estilos.css` sin referencias restantes.
- [x] **Índice de evaluaciones (`GIT y GITHUB/Evaluaciones/index.html`):** resuelto el solapamiento de texto en tarjetas y alineado con `course-module-grid`.
- [x] **Laboratorios (`GIT y GITHUB/Laboratorios/index.html` + `estilos.css`):** unificado fondo naranja Git con `course-background.css` conservando los controles `.theme-dot`.
- [x] **Portal principal (`index.html`, `portal/style.css`, `portal/app.js`):** sustituidos Google Fonts, favicon Flaticon e icono externo de Node por recursos locales (`outfit-latin.woff2`, `html5.svg`, `node.svg`).


### Rediseño del portal principal — Menú lateral retráctil y escalable (2026-12-01)

- [x] **Menú lateral expandido (`280 px`) y contraído (`76 px`):** migradas las `8` tarjetas originales a `#portalSidebar` con mini tarjetas de `48 × 48 px`, indicadores `JR`/`MID`/`MASTER` y *tooltip* accesible.
- [x] **Escalabilidad (`PORTAL_NAV_ITEMS`):** generación dinámica desde configuración centralizada en `RESOURCES COURSE/portal/app.js` sin duplicar tarjetas en HTML.
- [x] **Persistencia y responsive:** restauración previa al primer pintado (`curso_web_sidebar_collapsed`), tablet contraída por defecto y cajón móvil (`<= 768 px`) con gestión de foco y `Escape`.
- [x] **Pruebas en navegador (`browser-smoke.cjs` y `--git`):** `31/31` y `1371/1371` aprobadas sin desbordamientos (`320`–`1920` px).


### Auditoría exhaustiva de comentarios y comprensión del código (2026-12-01)

- [x] **Inventario `GIT y GITHUB/` (`134/134`):** verificado sin comentarios genéricos (`git-pilot-audit.cjs`: `0` genéricos, `0` afectados).
- [x] **Portal principal (`index.html`, `portal/style.css`, `portal/app.js`):** cabecera arquitectónica añadida en `app.js`, `32` comentarios genéricos eliminados (`0` restantes) y comentarios línea por línea completados en `style.css` e inline `<script>`.
- [x] **Configuración CI (`.github/workflows/checks.yml`) e inventario (`INVENTARIO_GIT.md`):** comentarios y tabla ampliada registrados sin alterar comportamiento ni comenzar `HTML y CSS`.


### Auditoría Técnica Definitiva — HTML y CSS (`HC-001`–`HC-016`, 2026-12-01)

- [x] **Ejecución de los 14 bloques (`T01`–`T14`)** sobre `3b0c671` y contraste de inventario (`251` archivos, `124` HTML, `31` CSS, `4` JS, `54` TTF, `11` MD, `1` JSON, `10` módulos, `140` diapositivas, `9` ejercicios, `11` proyectos, `25` grupos duplicados).
- [ ] **`HC-001` (Alta):** migrar `409` líneas con dependencias externas (Google Fonts, Flaticon, Picsum) a recursos locales offline.
- [ ] **`HC-002` y `HC-013` (Alta):** crear índices propios (`Ejercicios/index.html`, `Laboratorios/`, `Evaluaciones/`) y evaluaciones acreditables por nivel.
- [ ] **`HC-003` (Media):** diferenciar identidad naranja (HTML) y azul (CSS) sustituyendo `data-theme="amber"` en módulos CSS.
- [ ] **`HC-004` y `HC-005` (Media):** consolidar `54` TTF Montserrat (`45` sin uso) y optimizar multimedia pesado (`fondo.gif`, `world.png`, `video.mp4`, `25` duplicados).
- [ ] **`HC-006`, `HC-007` y `HC-011` (Alta/Media):** completar comentarios en `16` HTML y `11` CSS sin cobertura total, extraer `<script>`/`style=` inline, corregir `3` IDs duplicados y corregir `font-weight: 500` (`medium`).
- [ ] **`HC-008`, `HC-009` y `HC-010` (Alta/Media):** reordenar progresión (`01. Reto Flexbox y Grid`), derivar rutas del HUD desde catálogo y retirar eventos JS en `04. Position`.
- [ ] **`HC-012` y `HC-014` (Alta):** corregir hallazgos WCAG 2.2 AA (`h1`, `aria-label`, `alt`, `<main>`) e implementar `html-course.test.cjs` + `browser-smoke.cjs --htmlcss`.

---

### Implementación — HTML y CSS V1.0: Etapa A + M01 (2026-12-01)

- [x] **Etapa A — Infraestructura común:** homologados `HTML y CSS/index.html` (18 módulos: `M01` disponible, `M02`–`M18` marcados `En construcción`, rutas heredadas preservadas), `Documentacion/index.html` (sin CDN y con un único `<h1>`), `PROYECTOS/index.html` (sin CDN y con `<main>`), `Ejercicios/index.html`, `Laboratorios/{index.html, actividad.js}`, `Evaluaciones/{index.html, fundamentos.html, evaluaciones.js}`, `Recursos/CSS/{hc-label-font.css, hc-portal.css, hc-practice.css}` y `Recursos/JS/{hc-recorrido.js, hc-hud.js}`.
- [x] **Etapa B — M01: Introducción al desarrollo web:** apunte `01-introduccion-al-desarrollo-web.md` + `docs-data.js` regenerado, módulo de 14 diapositivas con inspector de URL interactivo, 6 laboratorios horizontales, 2 ejercicios sin requisitos previos de CSS/JS (4 niveles de pistas + solucionario separado), evaluación acreditable M01 y entrega acumulativa `PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/` (`index.html`, guía en PS 5.1/Git Bash y `rubrica.json`).
- [x] **Etapa C — Validación automatizada:** creados `scripts/html-course.test.cjs` (`4/4`), `scripts/html-browser-cases.cjs` (`--htmlcss` en `browser-smoke.cjs`) e integración en `.github/workflows/checks.yml`.
- [ ] **Auditoría independiente de Etapa A + M01:** pendiente de revisión por ChatGPT antes de iniciar `M02`.
- [ ] **M02–M18 y limpieza heredada (`HC-004`, `HC-005`, `HC-006`, `HC-007`, `HC-010`, `HC-011`, `HC-012` en carpetas previas):** diferidos a sus respectivas fases tras aprobar M01.
- [ ] **Accesibilidad auditiva manual (Narrador/NVDA):** pendiente de ejecución manual por el propietario en Windows sobre M01, Laboratorios, Ejercicios, Evaluación y Portafolio.

### Perfeccionamiento de `01. Introducción al desarrollo web` y nomenclatura limpia (2026-12-02)

- [x] **Nomenclatura limpia y superposición de tarjetas:** eliminados `M01`–`M18` y `Slides` visibles en `HTML y CSS/`, `portal/app.js` y `slides-engine.js`; corregida superposición en `hc-portal.css` (`box-sizing: border-box`) y aplicado color HTML/CSS en las presentaciones.
- [x] **Auditoría de prerrequisitos (`MATRIZ_PEDAGOGICA_HTML_CSS.md`):** verificados individualmente los 17 temas del Módulo `01` y sus fuentes oficiales (`2026-12-02`).
- [x] **Exactitud técnica, Live Server y catálogo:** documentado Live Server (offline tras instalar) como vía principal, `HTTP/1.1` vs `2` vs `3`, estados `201`/`204`/`304`/`404`, DNS con TTL/múltiples IPs, simulaciones vs práctica real y `0` advertencias en `catalog.json`.
- [x] **Dominio práctico y comentarios:** añadidas 8 evidencias prácticas persistentes (`hc_practice_evidence`) en `Evaluaciones/fundamentos.html` y comentarios línea por línea en controladores JS/CSS.
- [ ] **Auditoría independiente del Módulo `01` (ChatGPT):** paso obligatorio antes de iniciar el Módulo `02. HTML básico`.

### Centralización, unificación y optimización de `RESOURCES COURSE/` (2026-12-02)

- [x] **Fuentes centralizadas y limpieza TTF:** `outfit-latin.woff2` y `OFL-Outfit.txt` trasladados a `RESOURCES COURSE/assets/fonts/`; eliminados `45` `.ttf` Montserrat sin referencias conservando los 3 pesos usados en los proyectos autónomos.
- [x] **Unificación CSS/JS y eliminación de adaptadores:** `tech-themes.css`, `academy-card-labels.css`, `academy-portal.css`, `academy-practice.css`, `course-hud.js` y `course-resume.js` consumidos directamente por `HTML y CSS/` y compartidos con `GIT y GITHUB/`; eliminados `HTML y CSS/Recursos/` y `GIT y GITHUB/Recursos/Fuentes/`.
- [x] **Plantillas, guía maestra y regla permanente:** actualizado `modulo-template.html` (sin CDN), `curso-index-template.html`, `RESOURCES COURSE/plantilla/README.md` y `AGENTS.md` §11.
- [x] **Prueba real de reutilización:** validado módulo ficticio sin CSS propio en `scripts/html-course.test.cjs` (`5/5`).

### Separación definitiva en `HTML/` y `CSS/` (2026-12-02)

- [x] **Recuperación y auditoría de commits de ChatGPT (`a106c9e`..`afeba74`):** integrados en `main` y corregidos `academy-docs.css`, `docs-switcher.js`, `docs-data-generator.js`, `HTML/Documentacion/`, `HTML/Ejercicios/`, `HTML/PROYECTOS/` y `HTML/Evaluaciones/`.
- [x] **Migración física a `HTML/` (`15` módulos) y `CSS/` (`24` módulos):** trasladados módulos, ejercicios, proyectos y apuntes CSS y HTML, generados `docs-data.js`, actualizados portal, menú lateral (`9` accesos), catálogo (`196` entradas, `0` errores/advertencias) y pruebas (`1391/1391` en Chrome).
- [x] **Retirada limpia de `HTML y CSS/`:** verificados `0` enlaces rotos y `0` regresiones en `GIT y GITHUB/`.
- [ ] **Siguiente fase curricular (pendiente de aprobación):** iniciar Módulo `02` de `HTML/` y posteriormente Módulo `01` de `CSS/` tras auditoría de ChatGPT.

## Infraestructura universal V1.0

- [x] `IU-001` Conservar los commits local y remoto. Integración sin conflictos en `1235ab7`, con etiquetas de recuperación locales.
- [x] `IU-002` Eliminar 46 referencias rotas. Retirado el controlador de ejercicios sin consumidores y actualizado el validador para comprobar las rutas del registro. Quedaron dos advertencias de ejemplos.
- [x] `IU-003` Derivar filtros, grupos y centros activos del registro. La prueba del portal incluye configuración temporal y mantiene 1.369 comprobaciones de Chrome en total.
- [x] `IU-004` Completar contrato de curso (`INFRAESTRUCTURA_UNIVERSAL.md`), inventario por consumidor, navegación universal, `4` plantillas maestras y `4` motores compartidos (`academy.js`, `slides.js`, `documentation.js`, `portal.js`). Itinerario temporal instanciado y verificado (`academy.test.cjs` FASE 09 y `browser-smoke.cjs` `1.427/1.427`), cobertura offline comprobada (`0` recursos faltantes) y CI verificada (`f371ce9`, run `46964751039`, más SHA final de cierre).
- [x] `IU-005` Sustituir secuencias fijas y enlaces entre cursos retirados en la navegación de módulos. Comprobar en Chrome el anterior y siguiente de los 13 módulos de Git, incluidos los extremos y cambios de nivel.
- [x] `IU-006` Consolidar las 33 hojas de estilos en `RESOURCES COURSE/css/academy.css`, actualizar 57 vistas y validar los ámbitos, los temas, el menú y los recursos locales en Chrome.
- [x] `IU-007` Usar un lector Markdown común en Git y en la plantilla con datos locales. Conservar la prueba de plantilla y la cobertura compartida en CI.
- [x] `IU-008` Derivar los apuntes de los 13 módulos desde el registro, admitir práctica declarativa y probar en Chrome el índice y la reanudación de la plantilla.
- [x] `IU-009` Inventariar y consolidar bloques idénticos de la hoja única. Conservar la precedencia demostrada por Chrome y unificar las definiciones de Outfit.
- [x] `IU-010` Retirar el adaptador de tema sin consumidores. Compartir la persistencia del motor de diapositivas y migrar los selectores reutilizables de la plantilla de práctica.
- [x] `IU-011` Comprobar las rutas de práctica del registro y el catálogo. Documentar el alta de módulos y actividades y recorrer la plantilla con cuatro configuraciones de práctica.
- [x] `IU-012` Completar rúbricas, correctores, secuencias de práctica e itinerario multinivel de prueba. Rutas de `GIT y GITHUB/` comprobadas con HUD e índices (`git-course.test.cjs` `30/30`, `git-labs.test.cjs` `46/46`, `git-pilot-audit.cjs` `affected: 0`, `validate-catalog.cjs` `47` entradas `0` errores) e itinerario temporal multinivel validado en `academy.test.cjs` y `browser-smoke.cjs` (`1.427/1.427`).
- [x] `IU-013` Completar validación visual, responsive (`320`–`1920` px) y accesibilidad automatizada en Chrome (`1.427/1.427` en `browser-smoke.cjs --git`) y CI sobre `f371ce9` (run `46964751039`, `completed / success`), con verificación de la CI del SHA final de cierre. La comprobación auditiva manual opcional con lector de pantalla real (Narrador/NVDA) queda registrada como verificación manual del propietario fuera de CI. El detalle de las pruebas locales está en [AUDITORIAS.md](AUDITORIAS.md).
- [x] **Simplificación definitiva V1.0 (`RESOURCES COURSE/`):** consolidados `13` JS en `js/{academy,slides,documentation,portal,docs-data-generator}.js`, `config/{courses.js,catalog.json,coverage-matrix.json}` y `templates/{course,module,documentation,practice}.html`; validado con prueba de reutilización aislada (`academy.test.cjs` FASE 09) y `1.399/1.399` comprobaciones en Chrome.
- [x] **Cierre oficial de la Infraestructura Universal V1.0:** verificadas las `4` plantillas maestras en `320`–`1920` px (`1.427/1.427` en Chrome), curso temporal aislado sin duplicar CSS/JS, respaldos Git recuperables (`restore-pre-centralizacion`, `restore-pre-separacion`), desacoplamiento respecto a Git, corrección responsive `320 px` en `documentation-template` y auditoría final en [AUDITORIAS.md](AUDITORIAS.md).

## Homologación visual Git–HTML

- [x] Inventariar los 28 módulos y comprobar sus importaciones compartidas.
- [x] Consolidar tres bloques duplicados de presentación específicos de Git.
- [x] Incorporar comprobación de equivalencia de estilos en siete resoluciones y actualizar expectativas del fondo.
- [ ] Obtener resultado real del navegador y corregir discrepancias detectadas, manteniendo el contrato aprobado.
- [x] Completar quiz integrado en M06–M15 de HTML y verificar su funcionamiento, sin duplicar el motor.
- [ ] Verificar equivalencia de prácticas, evaluaciones, documentación, exhibidores y portales; conservar rutas y progreso.

### Migración de navegación de actividades

- [x] Trasladar los 33 itinerarios de Git a `config/courses.js` y migrar los consumidores a `academy.js`.
- [x] Retirar el controlador independiente `git-hud.js` y actualizar sus pruebas.
- [ ] Verificar CI del commit de retirada, recorrido real y equivalencia visual.
- [ ] Unificar el adaptador transitorio de Git y el generador de actividades HTML dentro del motor común.

### Migración de reanudación de Git

- [x] Centralizar equivalencias históricas en `courses.js`.
- [x] Migrar los 13 módulos y los dos índices a `academy.js`.
- [x] Retirar `git-recorrido.js` y dirigir las pruebas de migración al motor global.
- [ ] Verificar la retirada en CI y comprobar la reanudación y conservación del progreso.
- [ ] Unificar la lógica interna de reanudación con el controlador común.

### Migración de prácticas guiadas

- [x] Centralizar los 13 escenarios en `courses.js` y el motor de decisiones en `academy.js`.
- [x] Migrar los 13 módulos y retirar `git-lesson.js`, conservando sus claves de progreso.
- [ ] Validar CI y equivalencia visual de las prácticas guiadas.

### Motor de ejercicios y evaluaciones

- [x] Extraer el generador de formularios, corrector, pistas y solucionarios a `academy.js`.
- [x] Migrar las 16 fichas declarativas de Git, conservando claves de almacenamiento y contenido.
- [x] Dirigir las pruebas de corrección al motor global y contrastar resultados con el anterior.
- [ ] Verificar CI del lote y retirar el generador transitorio de `git-exercises.js`.
- [ ] Migrar el corrector HTML y comprobar equivalencia visual de ejercicios y evaluaciones.

- [x] Retirar la copia del generador y corrector de Git; conservar únicamente datos y adaptador.
- [ ] Validar la retirada en Windows, Ubuntu y Chrome.

## Cierre funcional para iniciar CSS (2026-12-03)

- [x] Centralizar las 49 rutas de actividades Git/HTML en el registro y retirar sus listas de respaldo.
- [x] Conservar el diseño inferior HTML y compartir sus constructores de barra y botones.
- [x] Verificar navegación y cinco acentos efectivos de la barra y sus botones (CI #497, `9df5162`).
- [x] Documentar reutilización de las cinco plantillas existentes.
- [ ] Validar en CI la corrección temática de desplazamiento de documento y paneles.
- [ ] Confirmar visualmente el diseño inferior publicado con el propietario.
- Pendientes pedagógicos de HTML (incluidos quizzes M06–M15) y verificaciones de exhibidores se conservan para su resolución durante el avance; no se consideran aprobados por esta auditoría.
- Refactorizaciones internas sin error demostrado quedan aplazadas. No se amplía el estándar ni se declara equivalencia integral de todas las vistas.


## 2026-12-03 · Ampliación M02

Se crean cinco prácticas complementarias (07A–07E), dos proyectos locales (P09–P10) con guía y rúbrica, y se integran en catálogo, exhibición, secuencias y documentación. Se conserva numeración histórica. Pendientes: validar CI, ejecutar prácticas reales, completar fase progresiva de P01 y evaluación de M02. No declarar cierre anticipado.


## 2026-12-03 · Ampliación M03

Base fac7804: CI y despliegue exitosos. Se incorporan 05A–05E y P11–P12, con correctores, guías, rúbricas, progreso local, catálogo, navegación y documentación offline. Evaluación de Fundamentos ampliada a 14 preguntas y 8 casos prácticos. Inventario: 32 ejercicios, 12 proyectos. Se añaden comprobaciones de Git real y navegador. Validación de este lote pendiente; la integración divergente corresponde a M04. No se certifica todavía el dominio del estudiante.


## 2026-12-03 · Orden curricular obligatorio

Se ordena la exhibición y la secuencia de proyectos Git por nivel (5 Fundamentos, 3 Intermedio, 4 Avanzado), sin renombrar rutas ni claves de progreso. Regla universal registrada en AGENTS.md; comparador de nivel compartido y comprobaciones automáticas de secuencias. Validación CI pendiente.


## 2026-12-03 · Ampliación M04

Se incorporan 06A–06F y P13–P14 en Fundamentos, con prácticas reproducibles en Git Bash, corrector, guías, rúbricas y evidencias. Se reorganiza la secuencia de M02–M04 manteniendo los identificadores históricos. Evaluación de Fundamentos: 18 preguntas y 9 casos. Inventario previsto: 38 ejercicios, 14 proyectos. Se añaden pruebas reales de referencias e integración. Validación CI pendiente; no se declara cierre definitivo.


- [ ] Validar en CI y navegador los encabezados curriculares del portal y menú lateral; comprobar filtros, menú contraído y transiciones. Backend solo se activa al publicar sus cursos.


## 2026-12-03 · CSS M05–M07 y HTML M05

Integración inicial de tres módulos de Fundamentos CSS con presentaciones, laboratorios, guías locales, autoevaluación y acceso a ocho ejemplos originales. Registro, índice y manifiesto sincronizados. HTML M05: se refuerza la separación semántica y visual y el prerrequisito de evaluación. Se preservan rutas históricas. Pendientes: ampliar prácticas y solucionarios, evaluación acumulativa de CSS, completar Intermedio/Avanzado y validar CI y navegador; no se declara cierre V1.0.


## 2026-12-03 · Evaluación de Fundamentos CSS y HTML

Se incorpora evaluación CSS M01–M07 con 11 preguntas, retroalimentación y evidencia práctica manual. Motor compartido, almacenamiento css_assessments separado de html_assessments. Se conecta al índice de evaluaciones, prácticas, registro y M07. Se corrige HTML M05: el verificador exige un h2 no vacío dentro de article y main. Pendiente comprobar CI y navegador, ampliar actividades de Fundamentos y completar Intermedio/Avanzado. No se declara cierre V1.0.


## 2026-12-03 · CSS M08–M10 y HTML M06

Integración inicial de flujo, posicionamiento y pseudoselectores con guías offline, laboratorio y autoevaluación; 10 destinos de ejemplos originales comprobados contra el árbol. HTML M06 distingue dimensiones intrínsecas y representación CSS adaptable. Pendiente CI, navegador, prácticas ampliadas y M11–M24. No se certifica cierre.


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


## 2026-12-03 · Homologación JavaScript y Node.js

- [ ] Completar los 54 módulos JS restantes y reclasificar por prerrequisitos.
- [ ] Integrar lector JS y validar sincronización de 68 apuntes; comprobar enlaces y preservar claves.
- [ ] Homologar ejercicios, laboratorios, evaluaciones y proyectos JS/Node; conectar etapas en registro y catálogo.
- [ ] Resolver dependencias históricas, comprobar CI y comparación visual con HTML/Git antes de retirar copias.
- [ ] Auditar el contrato universal de cada módulo y registrar evidencia de cierre.
# HTML-CIERRE-20261206

- [x] Confirmar el SHA de partida de `main` y sus ejecuciones de CI y Pages.
- [x] Corregir las dimensiones y la asociación del pie en Ejercicio 06, y la proporción del icono en Lab 06.
- [x] Corregir las explicaciones, los ejemplos, el corrector y la solución de laboratorio de M07. Regenerar el visor offline.
- [x] Incorporar soluciones reproducibles a Lab 08–15 en sus centros.
- [x] Corregir los validadores de los ejercicios 08–15 y añadir un caso negativo dirigido para cada uno.
- [x] Ejecutar en Chrome las variantes negativas 06–15 y comprobar la aceptación de los 15 solucionarios de ejercicios.
- [x] Añadir hojas de referencia y comprobaciones prácticas a las guías 06–15, y regenerar su paquete offline.
- [x] Copiar y servir por HTTP el código literal de las soluciones 07–15 dentro de la prueba de laboratorios.
- [x] Confirmar [CI #905](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47684676614) y [Pages #632](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47684676594) sobre `1bbae572`. Verificar el Lab 06 publicado con un raster de prueba y el visor desde `file://` sin red.
- [x] Corregir el nombre accesible del bloque de recursos relacionados de los 20 ejercicios y laboratorios 06–15 tras el hallazgo de Nu Html Checker.
- [x] Validar los 26 documentos HTML modificados con Nu Html Checker local y corregir las advertencias de secciones de distribución sin encabezado.
- [x] Confirmar CI en el último SHA (`9403c4e1`, CI `#915` y Pages `#642`) y completar el contraste y desarrollo de cada guía y presentación M06–M15 con la matriz V1.0 (`#labEditor`, `.quiz-box`, `Buenas prácticas y errores frecuentes`, `Solucionario separado` y `docs-data.js` regenerado).
- [x] Añadir evidencia práctica obligatoria de figura y multimedia a Intermedio, y de preparación para Pages a Avanzado.
- [x] Sincronizar el proyecto 02 con las restricciones pedidas en su guía, documentar modalidades y pruebas de los proyectos 02 y 03 y corregir los descriptores de ancho en 03 y 04.
- [x] Completar el contraste de las competencias restantes contra proyectos, rúbricas y evaluaciones, incluida la ejecución de las prácticas (`19/19` en `html-labs.test.cjs`, `1789/1789` en `browser-smoke.cjs --html`) y los `28` escenarios de prácticas guiadas (`13` Git + `15` HTML sin textos genéricos).
- [x] Verificar CI y Pages del SHA publicado `4f65020` (véase HTML-CIERRE-FINAL-20261208).
- [ ] Completar el recorrido real con Narrador o NVDA y registrar la certificación por módulo.


- [x] `GIT-M01-CORREO-20261206`: confirmar CI y pruebas de regresión del simulador tras corregir múltiples arrobas (reconciliado con CI #908, #910 y #912 aprobados).

- [x] Confirmar CI del seguimiento `GIT-M01-CORREO-20261206` (puntos y etiquetas del dominio, 16 casos; reconciliado con CI #909, #910 y #912).

- [x] `GIT-M01-GUIA-20261206`: verificar laboratorio y huella global en terminal, sincronización offline y CI (reconciliado con CI #910 y #912).

- [x] `HTML-PRACTICA-GUIADA-01`: extensión a los 15 módulos y cobertura automatizada de montaje, decisiones, persistencia, reinicio, foco, tema y CI; conciliado con HTML-CIERRE-FINAL-20261208.

- [x] HTML-PRACTICAS-GUIADAS-15: verificar los 15 escenarios y su montaje en navegador (CI de `4f65020`).
- [ ] Extender a CSS, JS y Node sin duplicar motor, fuera del cierre HTML.

- [ ] PRACTICA-GLOBAL-CSS: verificar visualmente prácticas Git y HTML, temas, teclado y tamaños de pantalla tras publicar la corrección global.

- [x] PRACTICAS-28-CHROME: comprobar CI de la cobertura funcional de las 28 prácticas (`4f65020`).
- [ ] Revisión visual humana y lector de pantalla pendientes.

- [ ] HTML-06-PROFUNDIDAD: contrastar guía ampliada con presentación, ejercicio, laboratorio y evaluación; verificar CI.

- [x] HTML-07-EVIDENCIA-MULTIMEDIA: alinear presentación, ejercicio y laboratorio.
- [ ] HTML-07-EVIDENCIA-MULTIMEDIA: verificar CI, reproducción real, evaluación y lector de pantalla.

- [x] HTML-INTERMEDIO-TRANSFERENCIA: publicar prácticas de tablas complejas, GET local y matriz de validación.
- [ ] HTML-INTERMEDIO-TRANSFERENCIA: contrastar evaluación acumulativa y proyecto, confirmar CI/Pages y recorrido humano.

- [x] HTML-INTERMEDIO-EVALUACION-PROYECTO: ampliar cobertura acumulativa y mapear evidencias a rúbrica existente.
- [ ] HTML-INTERMEDIO-EVALUACION-PROYECTO: verificar ejecución real, CI/Pages y lector de pantalla.


## HTML-AVANZADO-CONTRASTE-20261207

- [x] Contraste estático de cinco guías, presentaciones, visor offline, ejercicios, pistas, soluciones, laboratorios y rúbricas.
- [x] Ampliar evaluación acumulativa y adaptar prueba automatizada.
- [x] Confirmar navegación y funcionamiento mediante CI/Pages del SHA técnico `4f65020`.
- [ ] Registrar reproducción, mediciones, publicación de práctica y recorrido humano con Narrador/NVDA.

## HTML-PRESENTACIONES-20261207

- [x] Contraste teórico de las 15 presentaciones y ampliación de Intermedio y Avanzado.
- [x] Implementar prueba de recorrido completo de diapositivas.
- [x] Confirmar ejecución satisfactoria de CI y Pages del SHA técnico `4f65020`.
- [ ] Registrar comprobación humana de accesibilidad y prácticas aplicables.

## HTML-CIERRE-TECNICO-20261207

- [x] Reproducir el fallo de M14, incorporar la corrección de `1f62b120` y corregir el solapamiento y la numeración de M15.
- [x] Contrastar 121 diapositivas, 15 guías sincronizadas, ayudas y soluciones de 15 ejercicios, 15 laboratorios, cuatro rúbricas y tres evaluaciones. Laboratorios y accesibilidad automatizada en Chrome 19/19. Evidencia y límites en [AUDITORIAS.md](AUDITORIAS.md#html-cierre-tecnico-20261207).
- [x] Corregir los 20 errores de conformidad constatados en nombres accesibles y jerarquía de encabezados. Nueva validación sobre 71 archivos con cero errores y cero advertencias.
- [x] Rectificar el inventario de teoría visible a 76 láminas y añadir una prueba sobre los controles del carrusel que usa el estudiante.
- [x] Confirmar CI Windows y Ubuntu, Chrome y Pages sobre el mismo SHA técnico publicado, `7a1a982d`. [CI](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47878923286) · [Pages](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47878923100).
- [ ] Registrar evidencia humana de Narrador o NVDA, inspección visual y reproducción personal de prácticas.

## HTML-PRESENTACIONES-AMPLIACION-20261207

- [x] Segunda ampliación de los 15 módulos e inventario estático de 136 secciones consecutivas.
- [x] Actualizar expectativa de pruebas de navegación.
- [x] CI [#1006](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47884742719) y Pages [#733](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47884742823) finalizaron en `success` para `39f406969dedd22219f232e1a985602b91fd76a5`.
- [ ] Validar manualmente presentación, teclado, lector de pantalla y prácticas aplicables.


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
