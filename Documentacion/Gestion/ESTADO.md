# ESTADO ACTUAL DEL REPOSITORIO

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

Node conserva 17 módulos y tres proyectos. El gestor incluye una [extensión de pedidos](../../NODE/Proyectos/Tareas/pedidos/index.html) conectada al catálogo. La instalación con npm es independiente del portal y del gestor original. Evaluación avanzada de 12 preguntas. Véase la matriz Node para límites y evidencia.

## JS60-NODE17-20261217

129 módulos enlazados a guías. JavaScript 60 presentaciones (18/22/20), 70 guías y 73 preguntas (23/27/23). Node 17 prácticas nuevas dentro de las guías y 19 pruebas nativas aprobadas. [Cobertura](COBERTURA_129.md). Sigue pendiente el cierre humano.

## REVISION-20261217

Base a638ff887158a762eb62b6e3337be1385418dac8 con CI y Pages aprobados. Chromium confirmó el cajón móvil con teclado y ambas preferencias. JS pasó 183 comprobaciones con la regresión de CineSearch. 126 módulos enlazan guías offline. Tres desbordamientos corregidos en la plantilla. Node tiene 18 pruebas nativas aprobadas. Ver [auditoría](AUDITORIAS.md#revision-20261217). Sin cierre V1.0 ni aceptación humana implícita.

## JS-GUIA-CARRERAS-20261216 — 2026-12-16

Guía JS de testing y arquitectura y lector offline sincronizados: `1c1c5ce2d6e0dc4c9fd8b48b654e9ca9756ee518`. Se explica y prueba cancelación inmediata e identidad de búsqueda, evitando resultados obsoletos durante debounce y después de borrar. Node v24.24.0: 6/6 casos aislados y 1/1 literal de guía; 70 entradas de lector, otras 69 intactas. Pendiente navegador real, CI/Pages del SHA final, regresión de cajón móvil y cierre V1.0. [Auditoría](AUDITORIAS.md#js-guia-carreras-20261216--2026-12-16).

## JS-ACTA-RECUENTO-20261216 — 2026-12-16

El acta JS vuelve a coincidir con 70 preguntas (23/27/20) verificadas en browser del SHA `a6925fa394993a4f4355ac38e52657b5dc91c360`; corrección documental `3ae0bb0a3ab9b661d73652ef3e0f30ef02a12528`. No marca ninguna aceptación humana. CI de la base fallida por cajón móvil con preferencia persistida; Pages aprobado. El cierre definitivo solicitado abarca Git, HTML, CSS y JavaScript, sin ampliar V1.0 ni Node. Pendientes: regresión, cobertura pedagógica, pruebas del SHA final y validación humana. Véase [auditoría](AUDITORIAS.md#js-acta-recuento-20261216--2026-12-16).

## UI-BARRAS-ACTIVIDADES-20261215 — 2026-12-15
Corrección transversal: barra compacta alineada arriba y navegación final unificada con los enlaces originales y extremos anterior/siguiente. Base `71f7a5cf615972b3225bedb73820510d485dc00b`: CI y Pages aprobados. Validadores locales y 134/134 unitarias aprobados; navegador local no disponible y pruebas históricas Node limitadas por la copia superficial. La CI de `9fac34c3aac73b7f7c9a296615c3511c3e35826b` aprobó Ubuntu, inventario e históricos Node; el recorrido Chrome detectó centrado residual de iconos a 1024px. JS/compatibilidad y Pages aprobaron. Se corrige el margen, se centra mediante cuadrícula y se conserva la prueba. La CI del SHA `e2c3305770f00dcb8910692aedca1fea9fee0600` aprobó centrado Git a 1024px y detectó borde residual en reposo. Se neutraliza con selector explícito y se homologa dimensionalmente la barra final por petición del propietario. El SHA `c915db40dd914c842fbbeb9859ce810b05770ae7` demostró interferencia de un selector :is() con ID; se excluye la barra de la regla general y se conserva su estilo propio. Nueva CI/Pages y aceptación visual pendientes. [Auditoría](AUDITORIAS.md#ui-barras-actividades-20261215--2026-12-15).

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

## 2026-12-11 · ACADEMIA-HOMOLOGACION-UNIVERSAL-EJERCICIOS — Homologación de ejercicios en Git (38), HTML (15), CSS (13), JS (37) y Node.js (1)

Sobre `54c71797258c9179772379c24b7f1798727a542d`:
- **CSS (`13/13` ejercicios):** Homologados los `13` ejercicios bajo `Enunciado` + `Práctica interactiva` + `Criterios de aceptación` + `Ayudas progresivas` con `<pre class="code-block"><code>` y casos normal/límite/inválido + alternativa válida (`07`–`10` envueltos en `.academy-horizontal-grid`).
- **HTML (`15/15` ejercicios):** Alineados títulos (`Enunciado`, `Práctica interactiva`, `Ayudas progresivas`), `Criterios de aceptación`, `Resultado esperado` y casos de prueba + alternativa válida en Nivel 4 sin alterar `data-html-check` ni `data-expect`.
- **Git y GitHub (`38/38` ejercicios):** Incorporados `Enunciado`, `Criterios de aceptación`, `Resultado esperado`, `Ayudas progresivas` y `<pre class="code-block"><code>` con comandos Git Bash y casos de prueba en el cuarto nivel, conservando intactos `git-exercises.js`, `data-git-exercise`, los simuladores de terminal y los retos autónomos.
- **Node.js (`1/1` ejercicio existente):** Homologado [01-primer-programa](../../NODE/Ejercicios/Fundamentos/01-primer-programa/index.html) con tema verde `#10b981`, cuadrícula de 2 columnas, simulador interactivo `node hola.js`, Git Bash como terminal oficial y `4` pistas con código comentado.
- **Plantilla compartida:** Restaurado `.academy-hints-list` dentro de [practice.html](../../RESOURCES%20COURSE/templates/practice.html). [Evidencia](AUDITORIAS.md#academia-homologacion-universal-ejercicios-20261211).

## 2026-12-11 · ACADEMIA-CONSOLIDACION-EJERCICIOS-LABS — 37/37 ejercicios JS homologados a 132eb41f, Pista 4 con código, 12/12 labs y preparación transversal

Sobre `132eb41fb6e337bde6000e4440d4131b393be8cf` (`feat(js): separar enunciado y practica de delegacion de eventos`):
- **37/37 ejercicios JS homologados al modelo `132eb41f`:** Todos presentan cabecera unificada, cuadrícula de 2 columnas (`.academy-horizontal-grid`) con tarjetas separadas de `Enunciado` (requisitos, `Criterios de aceptación`, `Resultado esperado`, intento autónomo) y `Práctica interactiva` (controles/ejecución/resultados), `Pista 4` con código comentado (`<pre><code>`), casos normal/límite/inválido y alternativa válida, cero atributos `style=` y cero menciones `Junior`/`Mid`/`Master`. Corregido `<section class="ask academy-hints-panel">` fuera de `<main>` en [Uso de Cookies](../../JAVASCRIPT/Ejercicios/Avanzado/Uso%20de%20Cookies/index.html) y el último `style=` inline en [06 Metodos de Arrays](../../JAVASCRIPT/Ejercicios/Intermedio/06%20Metodos%20de%20Arrays%20e%20Inmutabilidad/index.html).
- **Corrección responsive en [academy.css](../../RESOURCES%20COURSE/css/academy.css):** Ocultado `.academy-js-demo > .bg-glow` junto a los halos heredados y añadido `flex-wrap: wrap` / `min-width: 0` en `.add-nombres` / `#name` para eliminar el desbordamiento de `65 px` detectado en `IndexedDB` a `768 px` y al `200 %`.
- **12/12 laboratorios JS y pruebas Chrome:** Actualizadas las `3` rutas `01`–`03` en `scripts/js-browser-cases.cjs`; superadas `182/182` comprobaciones en `browser-smoke.cjs --js` (incluyendo los `12` laboratorios reales) y verificado en Chrome CDP `IndexedDB` + `Cache API` + `Service Worker`, `8` anchos (`320`–`1920` px), zoom real al `200 %` (`0 px` desbordamiento), foco por teclado y modo offline.
- **Preparación de homologación en demás cursos (previa aceptación humana):** Actualizada [practice.html](../../RESOURCES%20COURSE/templates/practice.html) al patrón `Enunciado` + `Práctica interactiva` + `4` pistas con código; inventariado el estado actual de ejercicios (`HTML: 15/15`, `CSS: 13/13` con `9/13` rejilla, `Git: 0/38` en `ejercicio-template` usando su modelo terminal, `NODE/Ejercicios/Fundamentos/01-primer-programa`). [Evidencia](AUDITORIAS.md#academia-consolidacion-ejercicios-labs-20261211).

## 2026-12-11 · JS-EJERCICIOS-HOMOLOGACION-DEFINITIVA — Corrección CI #1078, 37/37 ejercicios homologados y eliminación de XSS/style/Junior-Mid-Master

Sobre `6b06c067781a4fc593e75587acd9624fee8fb526`:
- **CI #1078 (`scripts/git-pilot-audit.cjs`):** Conciliadas las `25` rutas de ejercicios renombradas en [INVENTARIO_GIT.md](INVENTARIO_GIT.md) (`156` archivos y `156` hashes validados, `0` errores).
- **Homologación de los `37/37` ejercicios JS:** Migrados los `31` ejercicios históricos de `exercise-ui` a la plantilla compartida (`data-academy-view="ejercicio-template"`, `<main class="academy-practice">`, `.academy-practice-header` con icono, nivel, competencias, prerrequisitos y navegación global), retirando referencias visuales `Junior`, `Mid` y `Master`.
- **Seguridad y estilos globales:** Corregidos [09 Delegacion de Eventos y Closest](../../JAVASCRIPT/Ejercicios/Intermedio/09%20Delegacion%20de%20Eventos%20y%20Closest/index.html) (`createElement` + `textContent` sin `innerHTML` ni `cssText`, botones con `aria-label`, `role="status"`, prueba real en Chrome de agregar/completar/eliminar con HTML literal), [06 Metodos de Arrays e Inmutabilidad](../../JAVASCRIPT/Ejercicios/Intermedio/06%20Metodos%20de%20Arrays%20e%20Inmutabilidad/index.html), [10 Fetch y Estados de UI](../../JAVASCRIPT/Ejercicios/Intermedio/10%20Fetch%20y%20Estados%20de%20UI/index.html) e [Intersection Objects Lazyload](../../JAVASCRIPT/Ejercicios/Avanzado/Intersection%20Objects%20Lazyload/main.js), centralizando `.academy-task-item`, `.academy-task-actions`, `.academy-lazy-hud` y `.academy-status-*` en [academy.css](../../RESOURCES%20COURSE/css/academy.css). [Evidencia](AUDITORIAS.md#js-ejercicios-homologacion-20261211).

## 2026-12-11 · JS-AMPLIACION-PERFECCIONAMIENTO-V10 — 37 ejercicios, 12 laboratorios, 70 guías con referencias, 16 proyectos con 3 modalidades y 66 preguntas de evaluación

Sobre `10b8456e84864dbd2235e04bab3492cca2f4aff3` (`Despliegue en GitHub Pages` `success`):
- **Fase 1 (57 módulos y 70 guías):** Ampliadas las `6` guías breves (`FOR.md`, `OBJETOS Y DESESTRUCTURACION.md`, `MODULOS ES Y ESTADO.md`, `TEMPORIZADORES.md`, `TESTING Y ARQUITECTURA.md`, `APIS MODERNAS Y SEGURIDAD.md`), añadidas `Referencias oficiales` MDN/ECMAScript en las `51` guías restantes, regenerado `JAVASCRIPT/Documentacion/docs-data.js` (`70` guías), y reforzados con código comentado y errores frecuentes los módulos `36`, `37`, `38`, `39` y `41`.
- **Fase 2 (Ejercicios `31 -> 37`):** Creados `12A. Configuración Segura (?? y ?.)`, `22A. Herencia por Prototipos`, `22B. Temporizadores Seguros`, `31A. Medios y Visibilidad`, `31B. Historial SPA` y `31C. Workers y XSS`, con plantilla global, `4` pistas, solucionario, casos normales/límite/error y ejecución verificada en Chrome.
- **Fase 3 (Laboratorios `6 -> 12`):** Creados `Lab 03A · Operadores y coerción`, `Lab 05A · Validación RegExp`, `Lab 05B · Migración XHR a Fetch`, `Lab 06A · Memoización y rendimiento`, `Lab 06B · Canvas y archivos` y `Lab 06C · Caché y Service Worker`, con preparación en Git Bash, código comentado, requisitos de conexión, rúbrica, `4` pistas y ejecución real en Chrome.
- **Fase 4 (Proyectos y Evaluaciones):** Añadidas las modalidades `Guiada`, `Semiguiada` y `Autónoma` en los `16/16` proyectos (`documentacion/01-guia-construccion.md`) y ampliadas las `3` evaluaciones (`21 + 25 + 20 = 66` preguntas) con lectura de código, predicción y diagnóstico.
- **Fase 6–7 (Integración y Validación):** Actualizados `courses.js`, `catalog.json` (`319` entradas), `Ejercicios/index.html`, `Laboratorios/index.html`, `MATRIZ_PEDAGOGICA_JS.md`, `ACTA_VALIDACION_HUMANA_JS.md`, `scripts/academy.test.cjs` y `scripts/js-browser-cases.cjs`. [Evidencia](AUDITORIAS.md#js-ampliacion-perfeccionamiento-20261211).

## 2026-12-10 · JS-CIERRE-PENDIENTES — Evaluaciones completas, ejecución real de 6 labs, offline bloqueado y lab-panel uniforme (57/57)

Sobre `13d18d289ba97ea3d87a6587ef79abc0fbfa0511`:
- **Evaluaciones (3/3):** Ampliado `scripts/js-browser-cases.cjs` y verificado en Chrome para `Evaluaciones/fundamentos.html` (`18`), `intermedio.html` (`22`) y `avanzado.html` (`17`) con respuestas **vacías** (rechazo sin guardar), **incorrectas** (`0 %`), **correctas** (`100 %`, `passed: true`), **persistencia tras recarga** y al volver a `Evaluaciones/index.html` y `JAVASCRIPT/index.html` mediante `js_assessments`, y **reinicio** (`button[type="reset"]`) limpiando selección sin borrar el historial en `js_assessments`.
- **Laboratorios (6/6 ejecución real):** Verificada en `scripts/js-browser-cases.cjs` la ejecución real en Chrome de los bloques `index.html` + `app.js` de `Lab 01`–`Lab 06` (`typeof`/reasignación/bloque, filtrado/promedio `[] -> 0`, DOM seguro con `textContent`, validación de formulario con `submit`/`preventDefault`, `fetch` JSON + HTTP `404`, y `localStorage` guardar/cargar/borrar/vacío).
- **Módulos (57/57 lab interactivo uniforme):** Añadido `<div class="glass-card"><div class="lab-panel">` (`#labEditor`, `#labPreview`, `.lab-actions-bar`) en los `12` módulos que aún carecían de él (completando `57/57` uniformes con CSS, HTML y Git, conservando `.academy-js-simulator`).
- **Actividades `offline: true` (51/51):** Comprobadas sus operaciones principales en Chrome con red externa bloqueada (`--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1`).
- **Validación ejecutada:** `browser-smoke.cjs --js` (`164/164` OK, `0` fallos, `0` errores de navegador, `0` recursos faltantes), `--compatibility` (`107/107` OK), `88/88` pruebas unitarias Node, `check-links.cjs` (`914` archivos, `5916` comprobaciones, `0` errores), `validate-catalog.cjs` (`0` errores, `7` advertencias CSS previas), `check-frontend-syntax.cjs` (`249` JS, `55` JSON, `0` errores) y `check-template-contract.cjs` (`365` rutas, `0` regresiones). Pendiente: publicación remota en `main` (si persiste bloqueo TLS local), CI/Pages y aceptación humana. [Evidencia](AUDITORIAS.md#js-cierre-pendientes-20261210).

## 2026-12-10 · JS-DEFINITIVO-HOMOLOGACION — Botón Curso, offline real y pruebas completas de labs/evaluaciones

Sobre `3d478c851a5d728ee4865ca21761c2a0dfb916c6` (conservando las 3 correcciones de portada, evaluaciones y laboratorios de ChatGPT):
- **Fase 1 (Homologación visual):** Homologado el botón superior `🏠 Curso` (`<span class="btn-text">Curso</span>`) en las `57` presentaciones JS para igualar a HTML y CSS.
- **Fase 2 (Pruebas funcionales y offline):** Probadas en Chrome con red externa bloqueada las `56` actividades JS (`0` errores de consola/runtime); actualizados `51` indicadores `"offline": true` en `RESOURCES COURSE/config/catalog.json` (conservando `offline: false` en `js-ex-20`, `js-ex-30`, `js-project-10`, `js-project-11`, `js-project-16` que requieren HTTP o Internet). Ampliado `scripts/js-browser-cases.cjs` para validar también los `6` laboratorios (`4` `<details>` + HUD) y las `3` evaluaciones (`18`, `22`, `17` preguntas, rechazo vacío, calificación y reinicio). Verificados por CDP `8` anchos (`320`–`1920` px), zoom real al `200 %` y foco por teclado.
- **Fase 4 (Acta humana):** Creada `Documentacion/Gestion/ACTA_VALIDACION_HUMANA_JS.md` con enlaces directos, pasos y criterios sin marcar casillas no ejecutadas por el propietario. [Evidencia](AUDITORIAS.md#js-definitivo-homologacion-20261210).

## 2026-12-10 · JS-CIERRE-INTEGRAL-V10 — Conciliación documental, 16 proyectos verificados y cierre técnico

Sobre `21e5d4dad1b8709d45bf25285eb05b94958f5c17` (`Pages #796` `success`):
- **Fase 1 (Conciliación documental):** Actualizada `Documentacion/Gestion/MATRIZ_PEDAGOGICA_JS.md` con las rutas reales vigentes (`8841153e`), diferenciando hallazgos históricos, corregidos y pendientes humanos; corregida la asociación de `14. Mostrar Datos Web` hacia `M25 · Location` (`js-doc-25`) en `MATRIZ_PEDAGOGICA_JS.md`, `RESOURCES COURSE/config/catalog.json` y `RESOURCES COURSE/config/courses.js`.
- **Fases 2–4 (Cobertura, 16 proyectos y accesibilidad):** Ampliado `scripts/js-browser-cases.cjs` para validar funcionalmente y en las `8` resoluciones (`320`–`1920` px) los **16/16 proyectos** de JavaScript (incluyendo los `5` que faltaban: `Buscador de Peliculas`, `Finanzas APP`, `Mini Ecommerce`, `Quiz Tecnico` y `Tablero Kanban`). Al probar `Mini Ecommerce` a `320 px` se detectó y corrigió un desbordamiento horizontal real en `RESOURCES COURSE/css/academy.css` (`.shop-layout > *`, `.shop-input`, `.catalog-grid` con `minmax(min(220px, 100%), 1fr)` y `.coupon-row` con `flex-wrap: wrap`). Verificados por CDP `8` anchos, **zoom real 200 %** (`pageScaleFactor: 2`), `Tab`/foco (`outline: solid 2px`) y tema amarillo JS.
- **Fase 5 (Validación técnica):** Aprobados validadores estáticos, `88/88` pruebas unitarias Node, `browser-smoke.cjs --js` (`16/16` proyectos, `57/57` módulos) y `--compatibility` (`107/107`). Pendiente publicación remota en `main`, CI/Pages del SHA final y aceptación humana (Narrador de Windows). [Evidencia](AUDITORIAS.md#js-cierre-integral-v10-20261210).

## 2026-12-10 · JS-AUDITORIA-40C972DF — Correcciones funcionales (02, 03, 14, 17), pruebas y comentarios JS

Sobre `40c972dfdd61994369fdd80f026947d2c30a96cb`, se resuelven los hallazgos demostrados de la auditoría independiente en dos commits separados (funcional y documental):
- **Correcciones funcionales y coherencia de ejercicios (`788ac962`):**
  - `03 Asistencia`: corregido el umbral real de `10 %` de ausencias sobre `30` jornadas (`ausencias > 3` reprueba; `<= 3` aprueba) mediante `evaluarAsistencia()`, actualizando sus `4` pistas.
  - `02 Fiesta y Entrada`: completadas todas las ramas de acceso en `evaluarEntradaFiesta()` (menor de edad, `< 0.5`, `< 2`, primer pase gratis `>= 2 && < 7`, ingresos posteriores pagos tras `free === true`, `>= 7` y entradas inválidas), retirando el texto residual `"Comprate el x helado"`.
  - `14 Mostrar Datos Web`: sustituidas las `4` pistas por explicaciones y casos de prueba de `window.location` (`protocol`, `hostname`, `pathname`, `href`).
  - `17 Promedio de Notas`: actualizadas las `4` pistas para explicar el cálculo real de **tres notas** `(nota1 + nota2 + nota3) / 3`.
  - Añadidas pruebas de regresión unitarias en `scripts/academy.test.cjs` para los ejercicios `02` y `03` (`25/25` en `academy.test.cjs`).
- **Comentarios JS y sincronización de diapositivas:** Refinados `2 540` comentarios en `118` archivos `.js` explicando intención, parámetros y efectos (reduciendo a `0` las `228` coincidencias genéricas en Variables, Operadores, Modo estricto, Funciones flecha y Geolocalización), eliminados `37` comentarios obsoletos de audio y corregidos `6` comentarios desfasados de `(10 diapositivas)` a `(13 diapositivas)` conservando equivalencia de tokens JS. [Evidencia](AUDITORIAS.md#js-auditoria-40c972df-20261210).

## 2026-12-10 · JS-CIERRE-PEDAGOGICO-CALIDAD — Contextualización de 133 JS, ayudas individualizadas y guías enriquecidas

Sobre `de98c821ac0ddcc98cf3dbac466bf99b4e3993a3`, se completan las correcciones de calidad pedagógica solicitadas por auditoría independiente sin alterar la estructura aprobada:
- **133 archivos `.js` propios:** Sustituidos `1 849` comentarios genéricos por explicaciones contextualizadas de cada instrucción (incluyendo Variables, Operadores, Modo Estricto, Funciones Flecha y Geolocalización) y eliminados comentarios obsoletos de sonidos de interfaz y clasificaciones heredadas `Master`/`Mid`/`Junior`, manteniendo equivalencia estricta de tokens JS.
- **31 ejercicios individualizados y `main.js`:** Sustituidas las plantillas genéricas por pistas de `4` niveles específicas del problema, APIs reales y casos de prueba concretos para cada uno de los `31` ejercicios; corregidas las `3` referencias rotas a `main.js` en `18. Metodos de Arrays e Inmutabilidad`, `21. Delegacion de Eventos y Closest` y `22. Fetch y Estados de UI`.
- **70 guías, 57 presentaciones, 3 evaluaciones, 6 laboratorios y 16 proyectos:** Enriquecidas las `5` guías breves (`APIS MODERNAS Y SEGURIDAD.md`, `FOR.md`, `OBJETOS Y DESESTRUCTURACION.md`, `MODULOS ES Y ESTADO.md`, `TEMPORIZADORES.md`) y regenerado `JAVASCRIPT/Documentacion/docs-data.js` (`70` guías); verificado `1:1` que las `3` evaluaciones cubren los `57` módulos (`18` + `22` + `17` preguntas), `6/6` laboratorios tienen `4` niveles de ayuda y `16/16` proyectos tienen rúbrica y documentación. [Evidencia](AUDITORIAS.md#js-cierre-pedagogico-calidad-20261210).

## 2026-12-10 · JS-CONSOLIDACION-INTEGRAL — Reorganización curricular, limpieza CSS, documentación JS y ayudas V1.0

Base remota integrada: `7e46a9704e7ae9f38872f5abb8ecdc189694b86e`. Ejecutadas las Fases 1–5 de consolidación del curso JavaScript:
- **Fase 1 (Organización curricular):** Reubicados los `9` módulos (`05`, `07`, `08`, `13`, `17`, `20`, `21`, `27`, `28`) y `16` guías `.md` a sus niveles curriculares (`Fundamentos` / `Intermedio`), conservando `progressKey` históricos, creando `9` rutas de compatibilidad con `legacy-route.js`, actualizando `courses.js`, `catalog.json`, `JAVASCRIPT/index.html` y `scripts/check-template-contract.cjs`, y regenerando `JAVASCRIPT/Documentacion/docs-data.js` (`70` guías `.md`). (`8841153e`)
- **Fase 2 (Limpieza de arquitectura):** Retirados los `18` archivos `style.css` históricos sin dependencias activas, actualizando las menciones en `5` guías de construcción de proyectos y conservando `academy.css` y el tema amarillo JS. (`8841153e`)
- **Fase 3 (Documentación de código JS):** Auditados los `133` archivos `.js` propios (verificando `docs-data.js` por separado como archivo generado); añadidos `1 810` comentarios en `68` archivos manteniendo 100 % de equivalencia de tokens JS. (`fe9f4e29`)
- **Fase 4 (Consolidación pedagógica):** Incorporadas ayudas progresivas de `4` niveles (`<details>`) en los `31` ejercicios y en los `5` laboratorios que solo tenían `1` nivel (`Lab 02`–`Lab 06`), completando `6/6` laboratorios y `31/31` ejercicios; añadidas notas de alcance progresivo en `01. Modo Estricto`, `03. Funciones Flecha` y `03. Concatenacion`. (`ee8a24e5`)
- **Fase 5 (Validación):** Aprobadas `87/87` pruebas unitarias Node, `browser-smoke.cjs --js` (`106` OK, `0` fallos) y `--compatibility` (`107` OK, `0` fallos), y validadores estáticos. Pendiente push remoto/CI y validación humana aplicable. [Evidencia](AUDITORIAS.md#js-consolidacion-integral-20261210).

## 2026-12-10 · JS — Matriz pedagógica e incorporación al catálogo

Base `1c9716876bf4a53e3ebccdeae56c6f04b222fd6e`. Inventario de 57 módulos, 70 apuntes y 56 actividades evaluables/prácticas (31 ejercicios, 6 laboratorios, 16 proyectos, 3 evaluaciones). Matriz inicial y 126 registros del catálogo incorporados; rutas y grafo comprobados estáticamente. Migraciones físicas, referencias a CSS histórico, precisión pedagógica y validaciones CI/Pages pendientes. [Matriz](MATRIZ_PEDAGOGICA_JS.md) · [Auditoría](AUDITORIAS.md#js-inventario-matriz-catalogo-20261210).

## 2026-12-10 · PORTAL-FLECHA-ESTADO-INMEDIATO

CI de `b510911` falló en la dirección de flecha contraída. Se elimina únicamente la transición de giro del icono para que represente inmediatamente la acción del botón; se preservan las pruebas y el diseño restante. CI/Pages y aceptación humana del nuevo SHA pendientes. [Auditoría](AUDITORIAS.md#portal-flecha-estado-inmediato-20261210).

## 2026-12-10 · PORTAL-REGRESION-SINCRONIZACION

CI del SHA `b652dc5` falló en la preparación de la preferencia contraída de la prueba de flecha; Pages, frontend Windows/Ubuntu, inventario, recorrido JS y compatibilidad aprobaron. Se aísla la preparación mediante recarga con preferencia persistida y espera del estado real. Sin cambios al código de producción. Nueva CI y confirmación humana pendientes. Diagnóstico JS iniciado solo en lectura (57 módulos, 9 discrepancias físicas/curriculares). [Auditoría](AUDITORIAS.md#portal-regresion-sincronizacion-20261210).

## 2026-12-10 · PORTAL-FLECHA-RESPONSIVE — Corrección de dirección del botón lateral

Se corrige una regresión demostrada por el propietario al 200 %: el cajón móvil abierto conserva la preferencia contraída de escritorio pero debe mostrar flecha izquierda para cerrar. Se limita el cambio al breakpoint móvil de la plantilla global y se añade una prueba de regresión en el recorrido existente. CI y Pages de la base `7f96a89` aprobadas; pendientes las del nuevo commit y la confirmación visual humana. [Auditoría](AUDITORIAS.md#portal-flecha-responsive-20261210).

## 2026-12-10 · CSS-PLANTILLA-44-CIERRE — Corrección puntual de los candidatos restantes

Base `4c10beb8d366021bd0a77dc8aca86932f4ce609a`. Corregidos los 18 comentarios de posicionamiento, 12 de variables CSS y 14 de márgenes; 44 cambios únicamente en comentarios. Comparación exacta del texto CSS sin comentarios: idéntico; cero coincidencias de los patrones iniciales seleccionados. Evidencia: [AUDITORIAS.md](AUDITORIAS.md#css-plantilla-44-cierre-20261210). CI/Pages y validación humana aplicable al SHA final pendientes de confirmación; se conserva el cierre administrativo previo de CSS sin certificar pruebas no ejecutadas.

## 2026-12-10 · CSS-PLANTILLA-PRECISION-FINAL — Refinamiento contextual de 1 872 comentarios y rectificación de registro

Sobre `30e6acf176c6cf2331a17650a8615c67213f8bf3`, se rectifica el registro anterior (que reportó prematuramente cero candidatos pendientes por coincidencia de patrones) y se ejecuta revisión contextual real en `RESOURCES COURSE/css/academy.css`:
- Corregidos `1 872` comentarios tomando el selector específico, las declaraciones vecinas y el rol del componente, eliminando las `960` menciones genéricas de «este componente de la plantilla», los comentarios genéricos de `padding` (`27`), `position` (`18`), variables CSS (`18`) y `margin` (`14`), las líneas señaladas (`174`, `175`, `294`, `9497`, `13084`, `27275`), el falso emparejamiento en `::-webkit-scrollbar` y `731` afirmaciones de contraste garantizado sin medición directa.
- Equivalencia sintáctica y funcional CSS verificada frente a `13a6dca3` (`146 530` tokens CSS idénticos, `exactTokenMatch: true`). [Evidencia](AUDITORIAS.md#css-plantilla-precision-final-20261210).

## 2026-12-10 · CSS-PLANTILLA-CONTEXTO — Corrección de 1 692 comentarios contextuales y contradicciones

Base remota integrada: `13a6dca3b05a89ec21d416cc7d563c05d9eb53a3` (`00d4158e` + `13a6dca3`). Atendidos íntegramente los `541` candidatos de auditoría (`164` anchos, `92` alturas, `185` fondos/colores, `27` padding, `23` display, `18` posicionamiento, `18` variables CSS y `14` márgenes) y `46` explicaciones contradictorias o ambiguas en declaraciones `none`/`0` (`border: none`, `box-shadow: none`, `outline: none`, `text-decoration: none`), corrigiendo `1 692` comentarios en `RESOURCES COURSE/css/academy.css` con contexto real de selector y componente. Equivalencia sintáctica y funcional verificada frente a `13a6dca3` y `3ca26102` (`146 530` tokens CSS idénticos). [Evidencia](AUDITORIAS.md#css-plantilla-contexto-20261210).

## 2026-12-10 · CSS-PLANTILLA-GLOBAL-CIERRE — Precisión pedagógica, equivalencia y validación 200 %

Base remota integrada: `d08524dd98ead7552d1b7461287841ee77000ad7` (`Pages #783` `success`, `CI #1056` en curso al recuperar). Cerrada integralmente la plantilla global `RESOURCES COURSE/css/academy.css`:
- **Precisión pedagógica (`30 903` líneas, `14 771` declaraciones):** Sustituidos `3 683` comentarios genéricos o breves por explicaciones específicas de valor, unidad, contexto Flexbox/Grid, cascada y accesibilidad, desglosadas las reglas compactas restantes (`0` declaraciones sin comentar, `0` multi-declaración, `0` comentarios genéricos).
- **Equivalencia sintáctica y funcional:** Verificada mediante tokenizador CSS completo frente a `3ca26102` (`146 530` tokens idénticos, `exactTokenMatch: true`, preservando espacios significativos, selectores, `@media`, `@container`, `@keyframes` y orden de cascada).
- **Validación en navegador y accesibilidad:** `browser-smoke.cjs --css` (`851` comprobaciones, `0` fallos), `--git` (`2 455` comprobaciones, `0` fallos) y verificación CDP en Chrome sobre las `5` tecnologías + portal (`8` vistas) en `7` resoluciones (`320`–`1920` px), **zoom real al 200 %** (`pageScaleFactor: 2`), `prefers-reduced-motion: reduce`, `forced-colors: active` y foco por teclado (`Tab`, `outline: 2px solid`). Narrador de Windows permanece como validación humana exclusiva. [Evidencia](AUDITORIAS.md#css-plantilla-global-cierre-20261210).

## 2026-12-10 · DOC-AUDITORIA-CIERRE — Cierre de auditoría documental y calculadora de especificidad

Base remota integrada: `3ca2610274473caead2e37629e4f5885ba88b827` (`Pages #780` `success`). Completado el cierre definitivo de la auditoría documental y técnica:
- **Bloque 1 (Integridad):** Verificados cero marcadores reales de conflicto Git sin resolver (únicamente ejemplo pedagógico en `GIT y GITHUB/Documentacion/apuntes/RESOLUCION DE CONFLICTOS.md`).
- **Bloque 2 y 3 (`CSS/Laboratorios/actividad.js` + `scripts/academy.test.cjs`):** Implementado analizador recursivo de especificidad CSS con soporte para `:nth-child(... of ...)` / `:nth-last-child(... of ...)`, pseudoelementos clásicos (`:before`, `:after`, `:first-line`, `:first-letter`), listas de selectores con desglose individual (`#a, div`), comillas/escapes y rechazo explícito de sintaxis inválida (`div >`, `:where()`); conservada la fórmula `outerWidth = Math.max(width, paddingBothSides)` en `border-box` y la explicación contextual de ejes Flexbox. Añadidas pruebas de regresión en `scripts/academy.test.cjs` (`87/87` pruebas unitarias aprobadas).
- **Bloque 4 (`RESOURCES COURSE/css/academy.css`):** Completadas las `146` declaraciones finales que terminaban en `;}` con comentarios técnicos precisos (`0` declaraciones simples sin comentar, integridad de tokens verificada al 100 %). [Evidencia](AUDITORIAS.md#doc-auditoria-cierre-20261210).

## 2026-12-10 · DOC-CODIGO-INTEGRAL — Comentación completa y correcciones técnicas (Sección 10)

Integrado `fccd79f6566db3a9c1858ee6a8b4da39204c6382` (`Pages #776` `success`). Completada la auditoría integral de documentación y comentarios del código (`29` CSS educativos, `1` CSS global, `25` JS Git, `2` JS HTML, `3` JS CSS, `11` JS compartidos, `317` HTML y `116` Markdown) y aplicadas tres correcciones técnicas funcionales demostradas: (1) `CSS/Laboratorios/actividad.js` — cálculo completo de Box Model (`2×padding`, validación numérica, ancho declarado/contenido/exterior), analizador real de especificidad con soporte para `:where()`, `:is()`, `:not()`, `:has()`, combinadores, `::pseudoelementos` y listas, y resumen Flexbox sin presuponer ejes fijos; (2) `RESOURCES COURSE/css/academy.css` — corregidos pesos `@font-face` de `Montserrat-ExtraBold.ttf` (`700 → 800`) y `Montserrat-ExtraLight.ttf` (`100 → 200`); (3) `CSS/Intermedio/06. Flexbox/07. Layout/style.css` — añadidos indicadores `:focus-visible` accesibles en `.nav__link` y `.link--login`. Se conserva el cierre administrativo y aceptación humana previa de CSS. [Evidencia](AUDITORIAS.md#doc-codigo-integral-20261210).

## CSS — Aceptación humana y cierre del propietario (2026-12-10)

Base validada: `b1c94e5c5309de5678bd9b7f5162e9289f8f2945`. CI y Pages aprobados (runs 48569379234 y 48569379089). El propietario confirma pull, funcionamiento visual, Narrador de Windows, lectura, controles y navegación por teclado sin observaciones. Evidencia humana declarada por el propietario, no ejecutada por la IA. Se registra aceptación y cierre administrativo de CSS bajo V1.0; mantenimiento por regresiones demostradas. La CI global no incluye recorrido específico CSS en Chrome; la evidencia específica anterior no se atribuye a este SHA. Este commit documental requiere su propia CI. No se certifica dominio del estudiante.

## 2026-12-10 · CSS — Aceptación final

Inventario y desarrollo registrados en el cierre anterior. Restaurado el umbral documental de 80 puntos del proyecto 14 (`b9fb4b90`); comparación de blobs sin duplicados CSS/JS exactos, conservando diez grupos de recursos gráficos y tipográficos. Pendiente validación automatizada del SHA final y aceptación humana; no se certifica dominio ni se inicia JavaScript.

## 2026-12-10 · CSS-CIERRE-FINAL-BLOQUES-1-11 — Conciliación con b35b9507 y homologación de rubrica.json

Integrado `b35b95078013f6530346be4e3844d019212d1708` (`CI #1029` / `Pages #756` en `origin/main`) y verificados los bloques 1–11 del cierre definitivo de CSS: `24` guías `.md` sincronizadas con `CSS/Documentacion/docs-data.js`, `24` presentaciones (`314` secciones totales), `24` prácticas guiadas (`guidedLessons.css`), `13` ejercicios independientes (`7` Fundamentos, `3` Intermedio, `3` Avanzado, todos con `4` niveles `<details>`), `24` laboratorios independientes, `14` proyectos integradores (homologado el esquema de `CSS/Proyectos/DESIGN SYSTEM STUDIO/rubrica.json` a `projectId: "css-proyecto-14"` + `criteria` para alinear los `14/14` archivos) y `3` evaluaciones acumulativas (`18` + `14` + `20` = `52` preguntas). [Evidencia](AUDITORIAS.md#css-cierre-final-bloques-1-11-20261210).

## 2026-12-10 · CSS-CIERRE-TECNICO-V10 — Correcciones de precisión técnica en M04–M24

Sobre `fe208107de6b32e0e3299314050a462ec631a472`, se aplicaron todas las correcciones de precisión técnica solicitadas en los módulos `M04`–`M24` (`314` secciones verificadas en los `24` módulos): referencia contextual de porcentajes y WCAG (`M04`), colapso positivo/negativo y excepciones de colapso (`M05`), evaluación carácter por carácter y distinción local/descargada (`M06`), respaldo vs `forced-colors` (`M07`), inline no reemplazados, `fit-content` y `hidden` vs `clip` (`M08`), bloques contenedores de `fixed` con ancestros transformados y `sticky` (`M09`), especificidad de `:is()`/`:not()`/`:has()` vs `:where()` (`M10`), cálculos de `flex-grow`/`flex-shrink` y `writing-mode` (`M11`), cálculo reproducible descontando `gap` antes de `fr` (`M12`), `:valid`/`:invalid` vs `:user-valid`/`:user-invalid` (`M13`), error de sustitución vs cómputo en `var()` (`M15`), composición y `@supports` sin garantías absolutas (`M17`, `M18`, `M20`), fallback de `cqi`/`cqw` a `svi`/`svw` (`M19`), `revert-layer` y `@scope` (`M21`), laboratorio vs RUM en Core Web Vitals (`M23`) y HTTP `304` válido (`M24`). [Evidencia](AUDITORIAS.md#css-cierre-tecnico-v10-20261210).

## 2026-12-10 · CSS-CIERRE-DEFINITIVO-PRESENTACIONES — Expansión integral de diapositivas M04–M24

Base remota `7fd846ca0d6e4b8f4f7b2efedc6edbc7da6b96e1` ([CI #1026](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48554849981) `success`, [Pages #753](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48554850019) `success`). Se ampliaron las **21 presentaciones `M04`–`M24`** de 8 secciones iniciales a **11–19 diapositivas** por módulo (destacando **11. Flexbox: 19**, **12. Grid: 19**, **17. Transiciones y animaciones: 16** y **21. Arquitectura CSS: 15**), desglosando cada competencia en diapositivas independientes con sintaxis, código comentado, analogías, errores frecuentes, compatibilidad, accesibilidad, referencias oficiales, laboratorio, ejemplos y autoevaluación de 4 preguntas, con `slideIndicator` y `data-slide` sincronizados. Se conserva intacta la eliminación global de sonidos de UI (`57130bb7`) y la protección de texto en laboratorios (`95489bcf`). [Evidencia](AUDITORIAS.md#css-cierre-definitivo-presentaciones-20261210).

## 2026-12-10 · GLOBAL-SIN-SONIDO-UI — Eliminación total de efectos sonoros de interfaz

Se auditaron y eliminaron por completo los efectos sonoros de interacción de interfaz en todo el repositorio (`RESOURCES COURSE/js/slides.js`, `CSS/Fundamentos|Intermedio|Avanzado/index.html`, `GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html`, `15` vistas `JAVASCRIPT/Intermedio/**/*.html` y `24` controladores `JAVASCRIPT/Avanzado/*/app.js`). Se retiraron `SoundFX`/`SoundEngine`/`SoundEffects`, `AudioContext`/`webkitAudioContext`, `createOscillator`, `#btnToggleSound`, `#soundIcon`, `academy_slide_sound_enabled`, `isSoundEnabled` y los iconos `🔊`/`🔇` de interfaz, conservando intactos los recursos multimedia educativos (`<audio>` y `dos-tonos.wav` en HTML). Se añadió prueba de regresión en `scripts/template-contract.test.cjs`. [Evidencia](AUDITORIAS.md#global-sin-sonido-ui-20261210).

## 2026-12-10 · CSS-CIERRE-DEFINITIVO — Presentaciones M04–M24 enriquecidas y validación integral

Base remota `95489bcf9ad5cb39e8f0b2c02ebb2a2eb2c0a7a8` ([CI #1024](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48508025672) `4/4` `success` y [Pages #751](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48508025677) `success`) conservada íntegramente (incluyendo la protección contra recortes en `.lab-editor` y `academy.css`). En esta iteración se auditó la profundidad real de las presentaciones `M04`–`M24` (`21` módulos), ampliando sus diapositivas teóricas (`2`–`5`) con bloques de código comentados, analogías, errores frecuentes, notas de compatibilidad/accesibilidad, referencias oficiales MDN/W3C, enlaces de continuidad curricular y autoevaluaciones de **4 preguntas** (`3` opciones por pregunta, igualando el estándar de `M01`–`M03`). Además, se verificaron los `13` ejercicios (`4` niveles de ayuda), `24` laboratorios, `14` proyectos (`rubrica.json`), `3` evaluaciones (`18`, `14`, `20` preguntas), `24` prácticas guiadas (`guidedLessons.css`) y se documentó el protocolo manual de **Narrador de Windows** en `MATRIZ_PEDAGOGICA_CSS.md`. [Evidencia](AUDITORIAS.md#css-cierre-definitivo-20261210).

## 2026-12-10 · CSS-CIERRE-INTEGRAL — Fases 1–7 completadas

Base remota `5b346ca353e317c0baa0ea493ed47c0b9a08021c` (`CI #1018` y `Pages #745` en `success`) y `296e11a9` consolidadas. Completado el cierre técnico y pedagógico de **CSS (`24/24` módulos)** dentro de V1.0: guías `.md` `01`–`24` ampliadas y `CSS/Documentacion/docs-data.js` regenerado (`31` guías), `24` prácticas guiadas `guidedLessons.css` registradas en `courses.js` con automontaje compartido en `academy.js`, proyectos `10`–`14` completados con sus tres modalidades, cuatro ayudas y registro de evidencias, y homologación visual en `academy.css` (contraste de enlaces en `.course-learning-guide`, `.lab-editor` sin recorte por redondeo y exclusión segura de `.lab-solution`). Validación ejecutada: `85/85` pruebas Node/contrato, `851/851` comprobaciones en `browser-smoke.cjs --css` (`0` fallos, `0` errores de navegador), `0` errores en enlaces, catálogo, sintaxis y contrato de plantilla. Quedan únicamente las comprobaciones humanas externas (Narrador/NVDA y capturas/evidencias personales del estudiante) y la publicación en `main` desde Git Bash local. [Evidencia](AUDITORIAS.md#css-cierre-integral-20261210).

## 2026-12-10 · CSS-FASE-1 — Recuperación y cierre administrativo de Git y HTML

Base remota confirmada en `5b346ca353e317c0baa0ea493ed47c0b9a08021c` ([CI #1018](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48500618901) y [Pages #745](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48500618875) en `success`), más corrección local `296e11a9` sobre `<details>`/`<summary>` en `RESOURCES COURSE/css/academy.css` (`2455/2455` en `browser-smoke.cjs --git`). Por autorización del propietario, **Git y GitHub (`13/13` módulos)** y **HTML (`15/15` módulos)** quedan en **cierre administrativo dentro de V1.0**, conservando como pendientes humanos externos la audición física con lector de pantalla (Narrador/NVDA) y las prácticas alojadas en GitHub del estudiante. Se inicia el cierre integral de **CSS (`24` módulos)** cubriendo guías, `24` prácticas guiadas compartidas y proyectos `10`–`14`.

## 2026-12-10 · CSS-22-24

Hay 24 módulos, 24 guías canónicas, 24 laboratorios independientes, 14 proyectos y 3 evaluaciones. Chrome completó 851 comprobaciones locales. Continúa la auditoría de proyectos y las evidencias manuales de evaluación. [Evidencia](AUDITORIAS.md#css-22-24).

## 2026-12-10 · CSS-19-21

El curso tiene 21 laboratorios independientes registrados. Chrome verificó la consulta local de contenedor, el respaldo de color y la precedencia de capas. La revisión continúa en M22–M24 y la auditoría integral de proyectos y evaluaciones. [Evidencia](AUDITORIAS.md#css-19-21).

## 2026-12-10 · CSS-16-18

El curso tiene 18 laboratorios independientes registrados. Chrome completó 790 comprobaciones de CSS. La revisión continúa con M19–M24 y la auditoría integral de proyectos y evaluaciones. [Evidencia](AUDITORIAS.md#css-16-18).

## 2026-12-10 · CSS M13–M15

Quince laboratorios independientes registrados. Recorrido local de CSS con 765 comprobaciones aprobadas. M16–M24 y la auditoría integral de proyectos y evaluaciones siguen pendientes. [Evidencia](AUDITORIAS.md#css-13-15).

### Publicación de bloques anteriores

| Bloque | SHA | CI | Pages |
| --- | --- | --- | --- |
| M01–M03 | `6745a3bb0aad219e63be26d2ce23b5e577ac25dc` | [Aprobado](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48496255034) | [Aprobado](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48496255123) |
| M04–M06 | `2fe153fd7af89a6dfb7808bbec69a8581c980ebb` | [Aprobado](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48496369736) | [Aprobado](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48496369107) |
| M07–M09 | `a50ed69f39ff2b350f7e3e32e11437824f0ffafa` | [Aprobado](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48497098730) | [Aprobado](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48497098689) |
| M10–M12 | `9cd34706989ba1723085c1850c52ad0a6f09cbf5` | [En ejecución al consultar](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48497812948) | [Aprobado](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48497812846) |

## 2026-12-10 · CSS M10–M12

El curso tiene 12 laboratorios independientes registrados. El recorrido de CSS en Chrome superó 737 comprobaciones. M13–M24 y la auditoría integral de proyectos y evaluaciones siguen pendientes. [Evidencia](AUDITORIAS.md#css-10-12).

## 2026-12-10 · CSS M07–M09

El curso tiene 24 módulos y 9 laboratorios independientes tras registrar los laboratorios de flujo y posicionamiento como 08 y 09. El recorrido de CSS superó 710 comprobaciones en Chrome. M10–M24 y la auditoría integral de proyectos y evaluaciones siguen pendientes. [Evidencia](AUDITORIAS.md#css-07-09).

## 2026-12-10 · CSS M04–M06

Tras publicar M01–M03 en `6745a3bb`, se prepara el bloque M04–M06. Conserva rúbricas, rutas y claves históricas. El recorrido específico de CSS en Chrome completó 692 comprobaciones con cero fallos, errores de navegador o recursos locales faltantes. Incluye reflujo en los ocho anchos del contrato y las comprobaciones del ejercicio M05. Quedan pendientes la evidencia en navegador del SHA de publicación y las comprobaciones manuales.

## 2026-12-10 · CSS M01–M03

El propietario autoriza comenzar el cierre de CSS y da por cerrados administrativamente Git/GitHub y HTML. Las evidencias humanas de HTML quedan pendientes bajo su acta. Se conserva V1.0.

Base inicial `39f406969dedd22219f232e1a985602b91fd76a5`. Con autorización expresa del propietario se avanzó `main` hasta `80b672886c3592f33a54fa2ca4551a16e492c45e` y Git reaplicó sin conflictos las correcciones locales. La base remota tiene [CI](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48185042411) y [Pages](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/48185042532) en éxito.

El registro de CSS tiene 24 módulos (7/7/10), 13 ejercicios, 7 laboratorios independientes, 14 proyectos y 3 evaluaciones. El paquete de documentación contiene 24 guías canónicas y 7 apuntes históricos. El inventario cuenta recursos publicados y no acredita su cumplimiento pedagógico.

## Cierre integral de Git, GitHub y HTML — 28 prácticas guiadas y HTML M06–M15 (2026-12-06)

Base `9403c4e15c9a7923ca1d1ecc50b3b22ef1fecacf` confirmada en `main`, con [CI #915](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47692151051) y [Pages #642](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47692151098) en `success`. Se completaron los `14` escenarios guiados de HTML `02`–`15` en `RESOURCES COURSE/config/courses.js` (sustituyendo textos genéricos por `3` pasos progresivos y `2` distractores cada uno, alcanzando `28/28` escenarios completos junto a los `13` de Git y HTML `01`), se enriquecieron las `10` presentaciones `HTML/Intermedio/06..10` y `HTML/Avanzado/11..15` con mini laboratorio aislado (`#labEditor`/`#labPreview`) y autoevaluación integrada (`.quiz-box` de `4` preguntas con reinicio), se ampliaron sus `10` guías `.md` (`Buenas prácticas y errores frecuentes` y `Solucionario separado`) y se regeneró `HTML/Documentacion/docs-data.js` (`15` guías). Pruebas de regresión añadidas en `scripts/html-course.test.cjs`; suites locales aprobadas (`75/75` en `validators + progress + git-course + html-course + html-labs` y `1789/1789` en `browser-smoke.cjs --html`). Queda únicamente la audición física con lector de pantalla (Narrador/NVDA) por parte del propietario. [Evidencia](AUDITORIAS.md#cierre-integral-git-y-html-20261206).

## Git y GitHub — verificación integral y cierre de advertencias Nu (2026-12-06)

Base `56e7769515e847c87d70676b302de5e8aac801d8` confirmada en `main`, con [CI #912](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47689642602) (`4/4` trabajos aprobados: `infrastructure-inventory`, `browser`, `frontend (windows-latest)`, `frontend (ubuntu-latest)`) y [Pages #639](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47689642624) (`success`). Se clasificaron las `22` advertencias informativas de Nu Html Checker: se corrigieron `2` comentarios HTML con doble guion (`--`), se dotó de `aria-label` a `16` elementos `<section>` sin encabezado ni nombre accesible y se conservaron `3` atributos `role="list"` en `<ol>` de `Ejercicios/index.html` por compatibilidad con VoiceOver/Safari. Se completó el contraste de los `13` módulos contra [MATRIZ_PEDAGOGICA_GIT.md](MATRIZ_PEDAGOGICA_GIT.md) y el Estándar Maestro V1.0 (`12`–`14` láminas, `6`–`9` `<details>`, `1` quiz por módulo, `13` guías `.md` sincronizadas en `docs-data.js`, y ajuste de M12 a Git Bash como terminal única). Verificados `69` recursos Git en catálogo (`13` apuntes, `41` actividades/evaluaciones y `15` entradas de proyecto) sin archivos faltantes, y las `87` vistas HTML del curso sin estilos inline ni imágenes/SVG sin atributo accesible. [Evidencia](AUDITORIAS.md#git-audit-v10--cierre-de-advertencias-nu-y-contraste-de-13-módulos).

## Git y GitHub — auditoría técnica del curso piloto

Base `fe3cd7e006dd2ee16792f2259306c140aeecea41` sincronizada en `main`, con [CI #910](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47688380718) y [Pages #637](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47688380727) aprobados. La auditoría global confirmó 13 módulos, 38 ejercicios registrados, 12 laboratorios, 14 proyectos con rúbrica y tres evaluaciones. Se corrigieron los errores de conformidad HTML del curso y se incorporaron los bloques literales de M01 a la comprobación Bash. El registro de cobertura histórica y la suspensión vigente del cierre pedagógico individual se conservan. [Evidencia y alcance](AUDITORIAS.md#git-audit-v10--conformidad-y-bloques-publicados).

## HTML Intermedio y Avanzado — ejecución de cierre (2026-12-06)

La base local y remota coincidió en `15d363eb70a913f7219029c6ddc02aabe422f963`. GitHub informó [CI #901](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47682286400) y [Pages #628](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47682286316) aprobados para esa base. Se corrigieron los editores 06–15, se sincronizó la guía multimedia con el visor offline y se ampliaron las soluciones de los laboratorios 06–15. Las evaluaciones incorporan evidencias obligatorias y se corrigieron las guías y soluciones de los proyectos 02–04. HTML Fundamentos conserva 5/5 módulos certificados. Intermedio y Avanzado siguen en verificación. La cobertura pedagógica, la prueba auditiva y la validación del nuevo SHA se siguen en [AUDITORIAS.md](AUDITORIAS.md#html-cierre-20261206--prácticas-de-intermedio-y-avanzado).

## CSS Fundamentos — preparación de cierre

CI #897 y Pages #624 aprobaron consolidación. CSS Fundamentos tiene siete guías, siete presentaciones, siete ejercicios y siete laboratorios independientes; se amplía el proyecto existente y evaluación de 18 preguntas. CI #899 navegador e inventario aprobados, frontend falló por anclas y alcance de contrato de centros; se corrigen ambos. El nuevo lote queda pendiente de CI y despliegue antes de cerrar Fundamentos o recomendar pull. Intermedio empezará por Flujo y Display después del cierre; no se modifica V1.0.

## CI #896 y siguiente etapa pedagógica

104/104 comprobaciones de compatibilidad visual aprobadas, pero cuatro errores de consola Axios por CDN ausente; inventario, Ubuntu, Windows y despliegue #623 aprobados. Corregir exclusivamente la regresión de Axios; no declarar pull seguro hasta CI y despliegue aprobados. Orden ratificado por propietario: Git mantenimiento de lo aprobado → CSS documentación y prácticas → HTML pendientes pedagógicos → JavaScript módulos y proyectos → Node.js backend. V1.0 fijo; main única rama.

## 2026-12-04 — Trabajo exclusivo en main

Por solicitud del propietario, `main` avanzó de `ca51c4a` a `78aa00d` sin fuerza, incorporando los 36 commits de consolidación y cerrando el PR #2 como fusionado. No se perdió historial. CI #892/#893: inventario y Ubuntu aprobados; validación completa pendiente al integrar. La rama activa es `main`; continuar exclusivamente allí, mantener V1.0 fijo y corregir solo incumplimientos o regresiones demostradas. No autorizar pull definitivo hasta CI y despliegue de main aprobados.

## Consolidación — clasificación CSS y duplicados, familias únicas

CI #886 aprobada; inventario #888: 341 rutas sin deuda ni regresiones estáticas, 49 hojas CSS (48 locales de estudio y una global), ninguna hoja local cargada activamente. Los 24 grupos de blobs idénticos se clasificaron: se retiran 13 copias Node históricas idénticas y sin referencias externas detectadas, se conservan 11 grupos de recursos educativos. Los 26 avisos son ejemplos de documentación o un caso negativo de prueba. La configuración courseFamilies separa Herramientas, Frontend y Backend, conservando las raíces actuales y progreso. La nueva prueba de navegador para compatibilidad y los cuatro simuladores HTTP está pendiente de ejecución completa. No se ha integrado main.

## Consolidación — CI #884 aprobada y limpieza histórica Node

Base validada `609a631`: CI #884 con 4/4 trabajos aprobados; 341 rutas sin regresión ni deuda estructural en el contrato automatizado. `main` (`ca51c4a`) es ancestro de consolidación; se conservan los tres commits CSS. El inventario de esa base registra 1132 archivos, 5537 referencias, 94 pendientes de clasificación y 157 entradas de catálogo existentes. En `790d014` se sustituyen 17 presentaciones históricas Node por rutas de compatibilidad, sin alterar las presentaciones canónicas ni eliminar recursos de práctica. CI #885 pendiente. Se amplía la evidencia diagnóstica del inventario por familias y clasificación, sin cambiar V1.0. No realizar pull definitivo ni declarar cierre de todas las vistas hasta completar clasificación y validación.

## Consolidación — inventario ejecutado y contrato en CI

CI #854: trabajo de inventario aprobado, 1130 archivos, 5514 referencias, 94 por clasificar, 157 entradas de catálogo, ninguna ausente. Se añade barrera inicial de regresiones en la rama de consolidación. La infraestructura continúa abierta; la comprobación visual y la clasificación de estilos quedan pendientes.

## Alcance vigente — consolidación estructural V1.0

Rama de trabajo `consolidacion-plantilla-v1` desde `4c290e5c659ee9ce03fdccc65be0dfbd4e37cb6f`; CI #851 y Pages #617 aprobadas en la base. El cierre pedagógico individual se suspende por instrucción del propietario. La infraestructura no está cerrada: las auditorías posteriores demostraron diferencias. Ver [plan](PLAN_MIGRACION.md), [contrato](CONTRATO_PLANTILLA.md) e [inventario](INVENTARIO_INFRAESTRUCTURA.md). El estado local del propietario no se puede verificar desde GitHub.

## Estado vigente — Pages completo (5 tecnologías) y HTML Fundamentos cerrado (2026-12-04)

Base verificada `b1cda6a`: `CI #821` (`browser`, `frontend ubuntu`, `frontend windows`) y despliegue `#587` en `success`. Habilitada la publicación estática de `JAVASCRIPT` y `NODE` en `.github/workflows/pages.yml`. Botones de proyecto validados a `320` y `375` px (`41` px uniformes, `0` desbordamientos, `0` controles sin nombre en `AXTree`). **HTML Fundamentos (Módulos 01–05)** cerrado dentro del alcance V1.0; continúa el cierre progresivo de HTML Intermedio (`06`–`10`) y Avanzado (`11`–`15`). [Evidencia](AUDITORIAS.md#h-20261204-html-fund-pages--cierre-de-html-fundamentos-m01m05-pages-jsnode-y-botones-a-320375-px)

## Estado vigente — Cierre de infraestructura compartida e inicio de cierre pedagógico de HTML (2026-12-04)

Base verificada `c1dfb3c1ff200fb717d4ea17186b2993873cbd33`: `CI #818` aprobada (`5.549` comprobaciones de navegador superadas, `0` fallos, `0` errores de navegador y `0` recursos locales faltantes) y despliegue `#584` exitoso.

- **Infraestructura compartida (`RESOURCES COURSE/`):** cerrada y homologada en las cinco tecnologías (`HTML`, `GIT y GITHUB`, `CSS`, `JAVASCRIPT`, `NODE`), incluyendo el componente global de acciones de proyecto (`Abrir práctica`, `Rúbrica`, `Guía` con iconos SVG sólidos locales; `200/200` enlaces verificados) y la confirmación de que los cuatro HUD antiguos de CSS no conservan archivos ni referencias activas.
- **Alcance vigente:** `GIT y GITHUB` permanece cerrado dentro del alcance V1.0 salvo regresiones demostradas; se inicia el cierre pedagógico integral de `HTML` desde su Módulo 01 aplicando el mismo procedimiento utilizado en Git y GitHub. Los cursos `CSS`, `JAVASCRIPT` y `NODE` ya cuentan con material publicado en el repositorio para su auditoría progresiva posterior.

## Cierre de hallazgos QA-01 a QA-07 y homologación de acciones (2026-12-04)

Sobre `e87c38f`, se corrigieron los `7` hallazgos de `H-20261204-QA-5TECH` (`QA-01`–`QA-07`) y las expectativas obsoletas de emojis en `git-browser-cases.cjs` y `html-browser-cases.cjs` tras la migración a iconos SVG. Se creó el componente global de acciones de proyecto con SVG locales (`Abrir práctica`, `Rúbrica`, `Guía`), se añadieron `30` rúbricas y `26` guías específicas para CSS, JS y Node, y aprobaron todas las suites locales (`check-links`, `validate-catalog`, `check-frontend-syntax`, `74/74` unitarias, `69/69` laboratorios y Chrome `--git`, `--html`, `--js`). [Evidencia](AUDITORIAS.md#h-20261204-qa-5tech-cierre--resolución-integral-de-qa-01-a-qa-07-y-fallo-de-navegación-ci)

## Alcance vigente — HTML y CSS en paralelo (2026-12-03, histórico)

El propietario autoriza el perfeccionamiento simultáneo de HTML y CSS; Git permanece cerrado pedagógicamente salvo regresiones. Primero se garantiza la numeración, los niveles, las evaluaciones y las transiciones. CSS aún no tiene archivos publicados en main a la fecha de esta comprobación; su incorporación y activación dependen de la auditoría de las carpetas reales. No iniciar JavaScript ni Node.js. Las restricciones anteriores sobre trabajo paralelo en CSS quedan sustituidas por esta autorización, sin cambiar el orden de estudio HTML → CSS.

## Cierre de la revisión pedagógica de Git y GitHub — 2026-12-03

Base funcional `7591c36`. CI #645: Windows, Ubuntu y Chrome completados con éxito; 49/49 escenarios de bloques publicados por plataforma (98/98 ejecuciones), 2.809 comprobaciones conjuntas Chrome Git/HTML, cero fallos, errores de navegador y recursos locales faltantes; despliegue #411 aprobado. Navegación comprobada: 13 módulos, 38 ejercicios, tres evaluaciones, laboratorios y exhibición de proyectos, con transición al primer módulo HTML. Se conserva la evidencia externa H-082 y la prueba auditiva H-083 previamente registrada. El cierre corresponde al alcance curricular V1.0 y a las pruebas disponibles, no a una garantía de ausencia absoluta de defectos. Las extensiones opcionales se difieren; solo regresiones demostradas justifican reabrir Git. HTML continúa como siguiente auditoría pedagógica; CSS queda sujeto al cierre de HTML y autorización acordada.

**Dictamen: 13/13 módulos cerrados dentro del alcance V1.0.** El registro más reciente prevalece sobre estados históricos. La aprobación técnica no sustituye el aprendizaje ni los entregables manuales del estudiante.


## Estado vigente — Fundamentos cerrado (2026-12-03)

M01–M04 aprobados. M04 y proyecto integrador 01 validados en `2a42669`: CI #636 completa, despliegue #402 exitoso, 17 escenarios publicados de M03 y M04 en cada plataforma (Windows Git Bash y Ubuntu). Auditoría semántica de M05–M13 en curso; contadores corregidos en `6f53bba` y migración de las nueve presentaciones a Git Bash. No se inicia HTML pedagógico ni CSS hasta completar las etapas acordadas.

## Estado vigente — M02 y M03 cerrados; M04 en revisión (2026-12-03)

M02 aprobado mediante auditoría independiente del commit `1d825e5`, CI #626 y despliegue #392 exitosos. M03 corregido en presentación, guía, documentación offline, simulador, seis ejercicios, laboratorio y dos proyectos; base `76e4267`, CI #630 y despliegue #396 exitosos. Se incorpora la ejecución literal de los bloques publicados en Bash de Windows y Ubuntu al flujo existente. M03 cerrado sobre `3f33b5f`: CI #631 y despliegue #397 exitosos; cinco bloques aprobados en Git Bash Windows (2.56.1.windows.1, MINGW64) y Ubuntu (2.56.1). M04 en auditoría pedagógica; no iniciar M05 hasta su aprobación. Los estados anteriores son históricos.

## Auditoría y verificación de Módulo 02 en Git Bash Windows (2026-12-03)

Base local y remota `9b63d5b` (cierre de Módulo 01 aprobado por ChatGPT con `CI #625` y despliegue `#391` exitosos). Se corrigió el indicador `1 / 10` → `1 / 12` en la presentación del Módulo 02, se amplió la lámina 4 (`AM`, `MM`, `git status -s --ignored`), se habilitó `git diff --staged` en `git-simulator.js`, se limpiaron abreviaturas internas (`M0x`/`P01`) en vistas del estudiante, se regeneró `docs-data.js` (`13` guías) y se ejecutaron literalmente todos los procedimientos en Git Bash real de Windows (`os.tmpdir()`). Validación local completa aprobada (`check-links`, `validate-catalog`, `check-frontend-syntax`, `git-pilot-audit`, `validators`, `progress`, `git-course`, `git-labs` `51/51` y `browser-smoke --git` `1.892/1.892`). Pendiente de auditoría independiente de ChatGPT antes de iniciar Módulo 03. [Evidencia](AUDITORIAS.md#h-20261203-ped-m02--auditoría-integral-corrección-y-ejecución-en-git-bash-de-módulo-02)

## Corrección acotada de CI #624 (2026-12-03)

El error transitorio de la solución multimedia HTML quedó aislado a la espera del recorrido Chrome. El mismo SHA `1ece6c1` aprobó en la repetición de #624. La corrección elimina la dependencia del `load` completo para esa página y conserva verificaciones positivas del DOM y la imagen. La comprobación local de Git y HTML aprobó. [Reproducción y alcance](AUDITORIAS.md#h-20261203-ci624--espera-del-recorrido-multimedia-html)

## Verificación de M01 en Git Bash Windows (2026-12-03)

Base local y remota `7068012`. Se contrastaron guía, 12 diapositivas, simulador, ejercicio, Lab 02, caso de Fundamentos y preparación P01. Git Bash de Windows ejecutó los bloques de M01 con configuración aislada. El candidato queda acotado a M01, listo para revisión independiente tras publicar y verificar la CI. [Evidencia](AUDITORIAS.md#h-20261203-ped-m01-win--ejecución-y-contraste-final-de-m01)

## Estado vigente — Auditoría pedagógica de Git y HTML (2026-12-03)

Infraestructura homologada: CI y despliegue de `6c66970` aprobados; audición física confirmada por el propietario. No iniciar CSS hasta completar la auditoría pedagógica de ambos cursos. M01 en revisión: ampliación de ejercicio (ocho campos), evaluación (siete preguntas y seis casos prácticos), reto de dos entornos y migración a Git Bash como terminal única. Último lote de contenido `51baff7`; verificación CI y ejecución literal en Windows Git Bash pendientes. Conservar históricos y no interpretar aprobación técnica como dominio individual.

## Continuación de la refactorización compartida (2026-12-03)

Línea base local y remota `c2235ee`. El commit `bd9396d` comparte los controles de los módulos, los índices de documentación y la paleta del lector y el portal. El inventario reproduce 447 apariciones de cuerpos CSS repetidos. Se consolidaron siete redundancias de reglas y se retiraron dos adaptadores de índices sustituidos. Chrome, Edge y Firefox aprobaron 2.611 comprobaciones cada uno. Sigue abierta la comprobación manual con lector de pantalla y el cotejo del recuento original de 526. [Evidencia](AUDITORIAS.md#h-20261203-ref-02--estructuras-coincidencias-y-temas-de-la-plantilla)

## Refactorización compartida de Git y HTML (2026-12-03)

Línea base de `main` confirmada con GitHub en `babd039`, con 300 archivos y árbol inicial limpio. En el árbol de trabajo se consolidaron siete familias de `academy.css`, la selección de texto para copia manual y el analizador Markdown. La refactorización integral sigue abierta para la revisión manual de accesibilidad e interacción. [AUDITORIAS.md](AUDITORIAS.md#h-20261203-ref--infraestructura-compartida-de-git-y-html) · [TAREAS.md](TAREAS.md#h-20261203-ref--refactorización-compartida).

## Estado vigente — Preparación funcional para CSS (2026-12-03)

Base verificada: `9df5162`, CI #497 completa en éxito (Windows, Ubuntu y Chrome), Git 1587/1587, HTML 539/539, conjunto 2467/2467, cero fallos, errores o recursos faltantes. Cinco plantillas disponibles; barra inferior basada en el diseño HTML original, con constructor y botones comunes y cinco acentos tecnológicos comprobados. El ajuste de desplazamiento temático posterior queda pendiente de CI. No se inicia contenido CSS en este lote. Se conserva el estándar V1.0 y los pendientes pedagógicos y visuales no verificados; se aplazan refactorizaciones sin impacto demostrado para priorizar el aprendizaje. Los estados anteriores son históricos.

## Estado vigente — Cierre de unificación y preparación para CSS (2026-12-03)

**INFRAESTRUCTURA UNIVERSAL, GIT Y HTML HOMOLOGADOS Y LISTOS PARA INICIAR CSS** sobre `main`. Auditoría de ChatGPT confirmada hasta `f887038`. En `f887038` (`run 47056489735`), `browser` y `Despliegue en GitHub Pages` (`47056489742`) finalizaron en `success`, mientras `frontend` falló únicamente por `scripts/git-pilot-audit.cjs` al conservar `INVENTARIO_GIT.md` la ruta ya retirada `GIT y GITHUB/Documentacion/docs-index.js` (corregido en el cierre actual: `git-pilot-audit.cjs` `121/121`, `affected: 0`).

- **Cursos activos:**
  - `GIT y GITHUB/`: `13` módulos, `13` guías, `22` ejercicios, `12` laboratorios, `8` proyectos, `3` evaluaciones (**Curso aprobado**).
  - `HTML/`: `15` módulos (`Fundamentos` 01–05, `Intermedio` 06–10, `Avanzado` 11–15), `15` guías Markdown (`docs-data.js` offline), `15` ejercicios interactivos con vista previa aislada y pistas en `4` niveles, `15` laboratorios reales, `4` proyectos con soluciones conformes a sus rúbricas (`12` páginas validadas en Nu Html Checker con `0` errores) y `3` evaluaciones integrales.
- **Infraestructura consolidada (`RESOURCES COURSE/`):** `1` hoja CSS (`css/academy.css`, con `padding: 20px` y esquinas redondeadas en la barra lateral del portal, scrollbar raíz naranja `#f97316` en HTML y estilos completos en `ejercicio-template`/`assessment`), `5` scripts JS (`academy.js` sin montar `.acad-drawer` fuera de vistas `panel`, `slides.js`, `documentation.js`, `portal.js`, `docs-data-generator.js`), `3` archivos de configuración (`courses.js`, `catalog.json` con `84` entradas, `coverage-matrix.json`), `4` plantillas maestras y `assets/`.
- **Validación local registrada anteriormente:** `121/121` pruebas Node.js (`validators`, `academy`, `progress`, `git-course`, `html-course`, `git-labs`, `html-labs`), `1.427/1.427` comprobaciones Chrome para Git + portal + plantillas, `493/493` comprobaciones Chrome para HTML5 (`320`–`1920` px), `0` errores en `check-links.cjs` (`246` archivos, `1.824` refs), `validate-catalog.cjs` (`84` entradas, `0` errores y `0` advertencias), `check-frontend-syntax.cjs` (`56` JS, `17` JSON, `0` errores) y `git-pilot-audit.cjs` (`affected: 0`).
- **Despliegue en GitHub Pages (`HTML-A05`):** **VERIFICADO EN PRODUCCIÓN** sobre `b411baf5c6c3464d84b531d7e6050b57118db65c` (run `47001433167` de `Despliegue en GitHub Pages`, `completed / success`). URL pública: `https://fredymarg.github.io/CURSO_DESARROLLO_WEB/` (`200 OK` por HTTPS en portal, índice HTML, documentación, `4` páginas del proyecto integrador, `flores.mp4` de `1.128.375` bytes reales Git LFS, `dos-tonos.wav` y `flores-es.vtt`, con `0` errores `404`).
- **Único pendiente físico/manual del propietario (`HTML-A05`):** audición real con lector de pantalla (Narrador de Windows / NVDA).
- **Estándar aplicado:** Estándar Maestro de Calidad; sin iniciar `CSS` hasta recibir autorización explícita.

## Archivo histórico (no representa el estado vigente)


- **Commit de referencia de ampliaciones:** `1ef93b9` (CI exitosa; auditoría integral pendiente).
- **Rama activa:** `main`, única rama de trabajo según D-001.
- **Curso en foco:** Git y GitHub. Los resultados de H-067 a H-080 están en [AUDITORIAS.md](AUDITORIAS.md) y el [inventario](INVENTARIO_GIT.md). La retirada de Python ya cuenta con aprobación técnica.
- **Línea base educativa:** 56 pruebas Node/Git, 522 comprobaciones de navegador por HTTP y 47 aperturas HTML mediante `file://` en Auditoría 22.
- **Validación posterior:** 59 pruebas Node/Git incluida la regresión del Gestor de Tareas. Chrome recorrió los 13 módulos, las 19 fichas y los seis proyectos. Se ejecutaron los 26 bloques de módulos y las 12 variantes de proyectos en PowerShell 5.1 y Git Bash.
- **Responsables:** Codex como IA ejecutora y ChatGPT como IA auditora. La Auditoría 25 reconoce H-067 a H-080 y la CI del commit `eec6b26`. La [propuesta visual del piloto](AUDITORIAS.md) queda presentada para aprobación visual y revisión técnica. H-081 a H-083 y la aprobación integral siguen pendientes.


---

## 1. Resultados Anteriores — Línea Base (`b82a582 revisa`)

| Comprobación | Comando | Resultado en `b82a582` |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `794` archivos, `2846` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` entradas (`90` doc, `60` ej., `34` proy.), `0` errores, `24` advertencias |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `262` JS, `10` JSON, `0` errores |
| Pruebas Python | `python -B -m unittest discover -s scripts` | `9/9` aprobadas |
| Progreso | `node --test scripts/progress.test.cjs` | `3/3` aprobadas |
| Simulador Git | `node --test scripts/git-course.test.cjs` | `16/16` aprobadas |
| Labs Git (sandbox) | `node --test scripts/git-labs.test.cjs` | `11/15` en sandbox (`4` fallos en `push`/`submodule`/`hook`) |
| Navegador (sandbox) | `node scripts/browser-smoke.cjs --git` | Falló en sandbox (`crashpad_client_win.cc`, exit `1`) |

---

## 2. Resultados Posteriores — Verificación Tras `6613eef` y Correcciones de Auditoría 03

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `799` archivos, `2853` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` (`90` doc, `60` ej., `34` proy.), `0` errores, `24` advertencias |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `262` JS, `10` JSON, `0` errores |
| Pruebas Python | `python -B -m unittest discover -s scripts` | `9/9` aprobadas |
| Progreso | `node --test scripts/progress.test.cjs` | `3/3` aprobadas |
| Simulador Git | `node --test scripts/git-course.test.cjs` | `16/16` aprobadas |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | **`15/15` aprobadas (`pass: 15`, `fail: 0`)** — confirma que los `4` fallos previos eran restricción de subprocesos `git-receive-pack`/`sh.exe` en la sandbox de Windows |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | **`502/502` comprobaciones superadas (`fail: 0`, `0` errores de consola, `0` recursos faltantes)** en `C:\Program Files\Google\Chrome\Application\chrome.exe` (`320`–`1440` px) |

---

## 2B. Resultados Históricos — Módulo 01 (`01. Introducción y configuración`, Auditoría 06)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Regeneración guía JS | `node "RESOURCES COURSE/plantilla/docs-data-generator.js" "GIT y GITHUB/Documentacion"` | `docs-data.js` generado (`13` guías `.md`) |
| Enlaces locales | `python -B scripts/check-links.py` | `800` archivos, `2859` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` (`90` doc, `60` ej., `34` proy.), `0` errores, `24` advertencias |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `262` JS, `10` JSON, `0` errores |
| Pruebas Python | `python -B -m unittest discover -s scripts` | `9/9` aprobadas |
| Progreso | `node --test scripts/progress.test.cjs` | `3/3` aprobadas |
| Simulador y Módulo 01 | `node --test scripts/git-course.test.cjs` | `19/19` aprobadas |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | `15/15` aprobadas |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | `502/502` superadas |

---

## 2C. Resultados Históricos — Módulo 02 (`02. Primer repositorio y commits`, Auditoría 07)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `801` archivos, `2865` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `184` (`90` doc, `60` ej., `34` proy.), `0` errores, `24` advertencias |
| Simulador y Módulos 01–02 | `node --test scripts/git-course.test.cjs` | `20/20` aprobadas |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | `502/502` superadas |

---

## 2D. Resultados Históricos — Migración Estructural (Auditoría 08)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `755` archivos, `2784` comprobadas, `0` errores, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `185` (`90` doc, `60` ej., `35` proy.), `0` errores y `0` advertencias |
| Simulador, Módulos y Migración | `node --test scripts/git-course.test.cjs` | `21/21` aprobadas |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | `15/15` aprobadas |
| Smoke navegador | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | `503/503` superadas |

---

## 2E. Resultados Actuales — Atención Integral de Auditoría 11

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `760` archivos, `2801` comprobadas, **`0` errores**, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `261` JS, `11` JSON, **`0` errores** |
| Pruebas Python | `python -B -m unittest discover -s scripts` | **`9/9` aprobadas** |
| Progreso | `node --test scripts/progress.test.cjs` | **`3/3` aprobadas** |
| Curso Git, `H-030`, `H-035`, `H-044` | `node --test scripts/git-course.test.cjs` | **`23/23` aprobadas** (`0` `style=`, `0` CDN, migración histórica y estructura verificada) |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | **`15/15` aprobadas (`pass: 15`, `fail: 0`)** |
| Regresión portal y otros cursos | `node scripts/browser-smoke.cjs` (**fuera de sandbox**) | **`16/16` comprobaciones superadas (`fail: 0`, `0` errores)** |
| Smoke navegador Git completo | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | **`503/503` comprobaciones superadas (`fail: 0`, `0` errores, `0` faltantes)** |
| Exclusión otros cursos | `git status --short NODE "HTML y CSS" JAVASCRIPT` | Sin cambios (`0` archivos modificados) |

## 2F. Resultados Actuales — Atención Integral de Auditoría 12 (`H-045`–`H-048` y Módulos `03`–`13`)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `760` archivos, `2813` comprobadas, **`0` errores**, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `261` JS, `11` JSON, **`0` errores** |
| Pruebas Python | `python -B -m unittest discover -s scripts` | **`9/9` aprobadas** |
| Progreso | `node --test scripts/progress.test.cjs` | **`3/3` aprobadas** |
| Curso Git y migración real `H-046` | `node --test scripts/git-course.test.cjs` | **`23/23` aprobadas** (`migrarProgresoGit` verificado con colisiones, inválidos, idempotencia y otros cursos) |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | **`15/15` aprobadas (`pass: 15`, `fail: 0`)** |
| Regresión portal y otros cursos | `node scripts/browser-smoke.cjs` (**fuera de sandbox**) | **`16/16` comprobaciones superadas (`fail: 0`, `0` errores, `0` faltantes)** |
| Smoke navegador Git completo | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | **`503/503` comprobaciones superadas (`fail: 0`, `0` errores, `0` faltantes)** |
| Exclusión otros cursos | `git status --short NODE "HTML y CSS" JAVASCRIPT` | Sin cambios (`0` archivos modificados) |

## 2G. Resultados Actuales — Control de Calidad Final de Auditoría 13 (`H-049`–`H-053`)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces locales | `python -B scripts/check-links.py` | `761` archivos, `2839` comprobadas, **`0` errores**, `2` advertencias en plantilla |
| Catálogo | `python -B scripts/validate-catalog.py` | `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis JS/JSON | `python -B scripts/check-frontend-syntax.py` | `261` JS, `11` JSON, **`0` errores** |
| Pruebas Python | `python -B -m unittest discover -s scripts` | **`9/9` aprobadas** |
| Progreso | `node --test scripts/progress.test.cjs` | **`3/3` aprobadas** |
| Curso Git e idempotencia `H-051` | `node --test scripts/git-course.test.cjs` | **`23/23` aprobadas** (`writeCalls === 0` y almacenamiento idéntico en 2.ª ejecución) |
| Labs literales (`13` mód. + `6` proy.) | PowerShell 5.1 + Git Bash (`--initial-branch=main`, `defaultBranch=master` aislado) | **`19/19` (`PS=OK \| BASH=OK`)** |
| Labs Git reales | `node --test scripts/git-labs.test.cjs` (**fuera de sandbox**) | **`15/15` aprobadas (`pass: 15`, `fail: 0`)** |
| Regresión portal y otros cursos | `node scripts/browser-smoke.cjs` (**fuera de sandbox**) | **`16/16` superadas (`fail: 0`, `0` errores, `0` faltantes)** |
| Smoke navegador Git completo | `node scripts/browser-smoke.cjs --git` (**fuera de sandbox**) | **`522/522` superadas (`fail: 0`, `0` errores, `0` faltantes; 13 módulos unificados)** |
| Validación por módulo y proyecto | [VALIDACION_MODULOS_GIT.md](VALIDACION_MODULOS_GIT.md) | `13/13` módulos y `6/6` proyectos documentados |
| Exclusión otros cursos | `git status --short NODE "HTML y CSS" JAVASCRIPT` | Sin cambios (`0` archivos modificados) |

## 2H. Resultados Actuales — Cierre de Auditoría 15 (`H-054`–`H-056` y Preparación Python)

| Comprobación | Documento / Comando | Resultado real obtenido |
|---|---|---|
| Contraste 1-a-1 inventario | `GIT y GITHUB/` vs [INVENTARIO_GIT.md](INVENTARIO_GIT.md) | **`123/123`** físicos y registrados (`0` faltantes, `0` sobrantes, `0` CSS/HTML sin cobertura) |
| Evidencias 19 laboratorios | [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md) | **`19/19`** (`13` módulos + `6` proyectos) en PowerShell 5.1 y Git Bash (`exit 0`) |
| Plan migración Python | [PLAN_MIGRACION_PYTHON.md](PLAN_MIGRACION_PYTHON.md) | `4` scripts analizados sin modificar `.py` |

## 2I. Resultados Actuales — Auditoría 16: Implementación Paralela Node.js y Evidencias (`H-057`–`H-059`)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces (Python vs Node.js) | `python -B scripts/check-links.py` / `node scripts/check-links.cjs` | Ambos: `767` archivos, `2882` comprobadas, **`0` errores**, `2` advertencias idénticas en plantilla |
| Catálogo (Python vs Node.js) | `python -B scripts/validate-catalog.py` / `node scripts/validate-catalog.cjs` | Ambos: `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis (Python vs Node.js) | `python -B scripts/check-frontend-syntax.py` / `node scripts/check-frontend-syntax.cjs` | Ambos: `265` JS, `11` JSON, **`0` errores** |
| Pruebas validadores | `python -B -m unittest discover -s scripts` / `node --test scripts/validators.test.cjs` | Python `9/9 OK` / Node.js **`12/12` aprobadas (`fail: 0`)** |
| Progreso y Curso Git | `node --test scripts/progress.test.cjs` / `scripts/git-course.test.cjs` | **`3/3`** y **`23/23` aprobadas (`fail: 0`)** |
| Evidencias 6 proyectos (`H-057`) | [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md) (§3B) | **`6/6` proyectos** ejecutados en todas sus etapas (`PS=0` y `Bash=0`) |
| Inventario real (`H-058`) | [INVENTARIO_GIT.md](INVENTARIO_GIT.md) | **`123/123`** archivos con responsabilidad, dependencias, comentarios y validación reales |
| Restricciones (`H-059`) | `git status --short NODE "HTML y CSS" JAVASCRIPT scripts/*.py` | Sin cambios en otros cursos ni en los `.py`; CI conserva Python hasta autorización |

## 2J. Resultados Actuales — Auditoría 17: Validación Final Node.js y Evidencias (`H-060`–`H-063`)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces (Python vs Node.js) | `python -B scripts/check-links.py` / `node scripts/check-links.cjs` | Ambos: `767` archivos, `2896` comprobadas, **`0` errores**, `2` advertencias idénticas en plantilla (conciliado con `AUDITORIAS.md`) |
| Catálogo (Python vs Node.js) | `python -B scripts/validate-catalog.py` / `node scripts/validate-catalog.cjs` | Ambos: `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis (Python vs Node.js) | `python -B scripts/check-frontend-syntax.py` / `node scripts/check-frontend-syntax.cjs` | Ambos: `265` JS, `11` JSON, **`0` errores** |
| Pruebas validadores (`H-060`/`H-061`) | `python -B -m unittest discover -s scripts` / `node --test scripts/validators.test.cjs` (fuera de sandbox en Windows para junctions) | Python `9/9 OK` / Node.js **`15/15` aprobadas (`fail: 0`)** incluyendo ciclos/junctions/externos y entidades límite |
| Progreso y Curso Git | `node --test scripts/progress.test.cjs` / `scripts/git-course.test.cjs` | **`3/3`** y **`23/23` aprobadas (`fail: 0`)** |
| Evidencias rúbrica PS 5.1 (`H-063`) | [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md) (§3C) | **`6/6` proyectos** con salidas Git reales verificadas contra `rubrica.json` |
| Preparación retirada Python | [PLAN_MIGRACION_PYTHON.md](PLAN_MIGRACION_PYTHON.md) (§8) | Referencias activas inventariadas (`.github/workflows/checks.yml`, `README.md`, `AGENTS.md`, `git-labs.test.cjs`, Módulo 12) sin borrar `.py` todavía |

## 2K. Resultados Actuales — Auditoría 18: Cierre Controlado (`H-064`–`H-066`)

| Comprobación | Comando / Entorno | Resultado real obtenido |
|---|---|---|
| Enlaces (Python vs Node.js) | `python -B scripts/check-links.py` / `node scripts/check-links.cjs` | Ambos: `767` archivos, `2897` comprobadas, **`0` errores**, `2` advertencias idénticas en plantilla |
| Catálogo (Python vs Node.js) | `python -B scripts/validate-catalog.py` / `node scripts/validate-catalog.cjs` | Ambos: `185` (`90` doc, `60` ej., `35` proy.), **`0` errores y `0` advertencias** |
| Sintaxis (Python vs Node.js) | `python -B scripts/check-frontend-syntax.py` / `node scripts/check-frontend-syntax.cjs` | Ambos: `265` JS, `11` JSON, **`0` errores** |
| Pruebas validadores (`H-064`/`H-065`) | `python -B -m unittest discover -s scripts` / `node --test scripts/validators.test.cjs` | Python `9/9 OK` / Node.js **`15/15` aprobadas (`fail: 0`)** (raíz vacía vs inaccesible, symlinks/alias, `&#X`, sin `;`) |
| Progreso y Curso Git | `node --test scripts/progress.test.cjs` / `scripts/git-course.test.cjs` | **`3/3`** y **`23/23` aprobadas (`fail: 0`)** |
| CI dual (`H-066`) | `.github/workflows/checks.yml` (matriz `ubuntu-latest` + `windows-latest`) | Run `#25` (`e70801b`): **falló** `validators.test.cjs` en Linux (restauración de permisos en `t.after` tras `rmSync`). Run `#26` (`bbee0c3`): **`success`** en Linux y Windows para los `4` validadores Python, los `4` Node.js y `progress.test.cjs`. La API solo expone la conclusión por paso (logs requieren permisos de administrador) |
| Curso modelo (`ESTANDARES.md`) | [ESTANDARES.md](ESTANDARES.md) (§5) | Estándares consolidados para futuros cursos sin modificar otros cursos ni crear etiqueta `git-github-v1.0.0` |

---

## 3. Conteos históricos previos a las ampliaciones (`H-011`, `H-012`, `H-034`)

| Área | Carpetas físicas | Variantes / Estructura real | Entradas en `catalog.json` |
|---|---|---|---|
| `GIT y GITHUB` | `13` módulos (`Fundamentos`, `Intermedio`, `Avanzado`), `19` ejercicios, `6` proyectos (`01`–`06`), `1` centro de laboratorios, `3` evaluaciones por nivel + índice | `0` rutas de transición físicas (retiradas en `2dac90e`; compatibilidad `localStorage` en `git-recorrido.js`) | Conteo incluido dentro del total de **`185`** entradas (`90` doc, `60` ej., `35` proy.) |
| `HTML y CSS/PROYECTOS/` | `11` carpetas físicas | `ACCORDION MENU` contiene `2` variantes (`DIVS` y `SUMMARY-DETAILS`), dando **`12` proyectos/variantes publicados** en esa ruta (incluye los `3` integradores `DESIGN SYSTEM STUDIO`, `ADMIN DASHBOARD` y `MAGAZINE EDITORIAL`), más `3` componentes en módulos | Conteo validado por `validate-catalog.py` |
| `JAVASCRIPT/PROYECTOS/` | `16` carpetas físicas | `16` proyectos integradores independientes (`Algorithm Visualizer` a `Tablero Kanban`) | Conteo validado por `validate-catalog.py` |
| **Total `catalog.json`** | — | Verificado dinámicamente con `python -B scripts/validate-catalog.py` | **`185`** (`90` documentación, `60` ejercicio, `35` proyecto) |

## 4. Limitaciones Conocidas
- Dentro de la sandbox restringida de Windows, `git-labs.test.cjs` (`push`/`submodule`/`hook`) y `browser-smoke.cjs` requieren ejecutarse fuera de sandbox; fuera de sandbox ambos pasan al `100%` (`15/15`, `16/16` y `522/522`).
- Las prácticas con GitHub real en línea (creación de repositorios remotos, Pull Requests web, protección de ramas según plan, GitHub Actions en servidores de GitHub y Releases) requieren cuenta y conexión a internet; todas las prácticas *offline* del curso se verifican localmente sin conexión.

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

## Estado de la revisión en `main`, desde `beab533`

Curso Git y GitHub: 135 archivos registrados, 13 módulos, 22 ejercicios consecutivos, 8 proyectos, 12 laboratorios y 3 evaluaciones. El catálogo general incorpora las evaluaciones de Fundamentos e Intermedio y registra 192 entradas (90 de documentación, 65 de ejercicio y 37 de proyecto).

Cambios en `d25d4e5` para numeración y enlaces, y en `01dc901` para las guías de los proyectos 07 y 08.

| Validación | Resultado observado |
|---|---|
| CI en `e9afa0a` | Frontend Windows y Linux, y regresión Node.js en Linux correctos en [la ejecución 46389733583](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46389733583). |
| Windows local | 27 pruebas del curso, 15 de validadores, 3 de progreso, 3 de tareas Node.js y 18 casos con Git real. Los validadores de catálogo y sintaxis pasan. Enlaces conserva dos advertencias históricas de la plantilla. |
| Chrome por HTTP local | 684 comprobaciones del recorrido Git y 18 del recorrido general, con 0 errores de navegador y 0 recursos locales faltantes. El recorrido cubre 13 módulos y guías, 22 ejercicios, 8 proyectos, tres evaluaciones con rechazo en blanco y aprobación persistente, 12 accesos a laboratorios y la transición a HTML/CSS. Incluye reflujo a 320, 375, 390, 768, 1024, 1366 y 1920 px con red externa bloqueada. |
| Chrome mediante `file://` | Comprobaciones representativas del índice, Documentación, Laboratorios (52 botones de copia), reto de selección de fragmentos y evaluación integradora. |
| Terminal en Windows | Guías literales de los proyectos 07 y 08 y 26 recorridos de laboratorio (13 módulos en PowerShell y Git Bash). [Salidas verificadas](EVIDENCIAS_LABS_GIT.md). |
| Inspección visual | Chrome a 900 px, con apertura directa desde disco y red bloqueada. Se comprobó la carga de Outfit y el estilo de cápsula en índice, Laboratorios y Documentación. |

Al llegar a `21b3ddd` seguían pendientes la revisión pedagógica por archivo, las variantes ampliadas, el rendimiento, el lector de pantalla y la práctica de cuenta autorizada. La fase posterior actualiza estos estados a continuación.

## Segunda revisión pedagógica a partir de `21b3ddd`

La revisión independiente de `21b3ddd` aprobó H-084 a H-087 técnicamente y mantuvo abierta la aceptación integral. El curso conserva 135 archivos y el catálogo general 192 registros. Entorno local de la validación: Windows, Git 2.52.0.windows.1, Node.js 25.6.0 y Chrome 158.0.8127.88.

| Comprobación | Evidencia de esta fase |
| --- | --- |
| Inventario | 135 rutas contrastadas 1 a 1 y 135 hashes SHA-256 distintos. [Registros individuales](INVENTARIO_GIT.md) |
| D-018 y D-019 | 13 módulos y 22 ejercicios contrastados; ayudas graduadas y soluciones para prácticas. Los escenarios de Git real incluyen 16 variantes diferentes de proyecto y los 12 retos del centro. [Matriz](MATRIZ_PEDAGOGICA_GIT.md) · [Evidencias](EVIDENCIAS_LABS_GIT.md) |
| Correctores | Revisión por pregunta y tipo de entrada, alternativas Git contrastadas en terminal, cinco incidentes con equivalencias y SemVer con compatibilidad de sesiones anteriores. |
| Reflujo y accesibilidad | Chrome con red bloqueada y apertura `file://`: cinco vistas por Tab y Mayús+Tab a 320 CSS px; a 640 CSS px con escala del dispositivo 2 se contrastaron títulos con sus fondos de color compuestos (entre 18,04:1 y 18,85:1). El árbol expone regiones `status` incluso al iniciar vacío. Son muestras de la paleta inicial y títulos; falta prueba anunciada con lector de pantalla y cobertura de todas las paletas y controles. |
| Iconos | Chrome decodificó seis SVG bajo un prefijo y con red bloqueada. Se verificaron proporción cuadrada, área opaca y esquinas transparentes. El portal de GitHub utiliza la copia local desde el inicio. |
| Peso de fuentes | Medición UTF-8 con LF, sin compresión, de `21b3ddd` a `098820c`. HTML 587 702 → 591 586 B, CSS 287 110 → 287 878 B y JS 585 144 → 590 757 B. Incluye comentarios y las guías generadas; no es una medición de carga ni consumo en el navegador. |
| Organización | Las 30 utilidades de `git-ui-utils.css` tienen referencias fuera de su definición. Se comprobó también el uso de variables de estilos desde scripts compartidos antes de considerar eliminarlas. |
| Regresión local de `098820c` | Copia temporal obtenida con `git archive`. Pasaron 49 pruebas de validadores, progreso, curso y tareas de Node, 42 con Git real, 701 comprobaciones de Chrome para Git y 18 del recorrido general. Catálogo y sintaxis con 0 errores; enlaces con 0 errores y 2 advertencias de ejemplo en una plantilla. |
| Primera ejecución remota de `fbcbb7b` | Las dos variantes P05 obtuvieron el SHA previsto, pero la prueba esperaba la palabra `bad` sin comillas y los dos runners la devolvieron con comillas. Se sustituyó la comparación textual por la comprobación de un único candidato mediante `refs/bisect` y `git rev-list`. [Ejecución inicial](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46451559570) |
| H-082 | Pendiente de una cuenta y repositorio autorizados para prácticas alojadas; los remotos de todos los escenarios ejecutados son locales. |

H-081 conserva abierta la revisión explicativa exhaustiva. H-082 y H-083 requieren evidencia en su entorno de práctica. La aprobación integral y la etiqueta de lanzamiento siguen pendientes.


## Seguimiento de cierre independiente — 30 de noviembre de 2026

**Rol: ChatGPT, IA ejecutora y técnica.** La corrección `5293bb4` trasladó la herramienta temporal de raíz a `scripts/git-pilot-audit.cjs`, con entradas explícitas para las mediciones y auditoría de solo lectura. También precisó comentarios del simulador cherry-pick y del inspector. [CI 46459170524](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46459170524) terminó correctamente en Windows y Linux.

La corrección `cb40352` evita anunciar una copia inexistente en el kit del proyecto 06: espera la promesa del portapapeles y, ante fallo, selecciona el texto para copia manual. La región de respuesta tiene role=status. Se precisaron comentarios de los módulos 08 y 09. La nueva CI se debe comprobar antes de certificar esta revisión; no se ha realizado aquí una prueba de navegador ni lector de pantalla.

H-081 continúa abierto hasta revisar todas las declaraciones y controladores propios. H-082 requiere un repositorio de práctica autorizado. H-083 exige evidencia de anuncios con lector de pantalla real y contraste completo. Las métricas de carga antes/después requieren mediciones reproducibles; el traslado de la herramienta no acredita rendimiento. No se ha aprobado el lanzamiento ni se han cambiado otros cursos.


## Cierre consolidado — 30 de noviembre de 2026

Las pruebas de los commits 825b4f9 y adf0c35 terminaron correctamente en Windows y Linux ([46461851838](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/46461851838)). El visor de apuntes se corrigió posteriormente en f570662. La intervención consolidada añade una prueba de cambio de apunte durante una copia pendiente, estado inválido accesible para el número de issue, respeto de movimiento reducido y exportación de métricas del navegador.

Para medir, ejecuta tres veces el recorrido en cada revisión con idéntico navegador y condiciones; define BROWSER_REPORT como una ruta absoluta distinta por ejecución. La herramienta git-pilot-audit.cjs --browser antes.json despues.json admite los informes exportados. Los tiempos del recorrido headless con reloj virtual son diagnósticos, no equivalen a tiempos de usuarios reales. No se han obtenido aún mediciones comparables de dispositivos reales.

H-081 permanece abierto: las correcciones contextualizadas no acreditan revisión línea por línea de todo el código. H-082 requiere autorización separada para un repositorio de práctica y operaciones de GitHub alojado. H-083 requiere prueba con lector de pantalla y contraste completo. No se ha creado etiqueta ni aprobado el piloto.


## Revisión pedagógica focalizada — 30 de noviembre de 2026

Se revisaron cinco controladores y se ampliaron comentarios en tres de ellos. Se añadió a la matriz una actividad transversal de lectura y reconstrucción, posterior a HTML/CSS/JS y no exigida para aprender Git. La intervención modifica comentarios y Markdown; no se ejecutaron validadores ni pruebas de navegador en esta sesión. No acredita cierre integral de H-081.


### Revisión adicional H-081

Cinco recursos inspeccionados, cuatro con comentarios ampliados y una actividad optativa añadida a la matriz. Sin ejecución de pruebas en esta intervención; no se acredita el cierre del piloto.


### H-081 — ampliación de recuperación

Tres archivos revisados y comentados con mayor precisión; actividad de reconstrucción añadida. Pendiente validación técnica y revisión de los archivos restantes.


### H-081 — motores compartidos

Tres archivos con documentación ampliada; práctica transversal incorporada. Pendientes las secciones restantes del simulador, otros controladores y validación del commit.


### H-081 — navegación y demostraciones

Cuatro archivos con comentarios contextualizados y actividad transversal añadida. Pruebas y revisión exhaustiva pendientes; no se modificaron otros cursos.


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
### Piloto Git — resultados del bloque de evaluaciones (2026-11-30)

| Medición Chrome, 81 navegaciones por ejecución | Base `25cbba5` | Después `6acd85b` |
|---|---:|---:|
| Mediana de DOMContentLoaded | 30 ms | 30,1 ms |
| Mediana de carga | 40 ms | 40,1 ms |
| Mediana de solicitudes | 17 | 17 |
| Mediana de bytes transferidos | 228 597 | 228 597 |
| Mediana de nodos DOM | 137 | 137 |
| Módulo 02, bytes transferidos | 444 849 | 447 607 |
| Evaluación Fundamentos, bytes transferidos | 231 728 | 234 230 |

Los informes proceden de `BROWSER_REPORT` y se compararon con `node scripts/git-pilot-audit.cjs --browser antes.json despues.json`. Chrome headless usa reloj virtual y bloqueo de resolución externa. Los resultados muestran solicitudes y nodos medianos estables, y un incremento de bytes en las dos rutas representativas. La diferencia de tiempos de 0,1 ms no acredita mejora de rendimiento en usuarios. En la revisión posterior, el tamaño en disco de los recursos propios del curso fue 667 792 bytes de HTML, 340 362 de CSS y 617 820 de JS, incluido el paquete offline.

La base estaba limpia y alineada con `origin/main`. Los dos commits de implementación son locales. Se conservaron las rutas, respuestas correctas y claves de progreso. El piloto queda en revisión parcial, con pendientes H-081, H-082 y H-083. [Resultados técnicos](AUDITORIAS.md).

### Continuación de la misión integral — 2026-11-30

La continuación empezó en `b48026f` con árbol limpio. El código verificado termina en `a94c7e1`, después de cuatro commits de comentarios, práctica, reflujo y accesibilidad. Chrome pasó 964 comprobaciones y Node pasó 91 pruebas, de las cuales 43 ejecutan Git real. El inventario conserva 135 rutas. El auditor detecta cero coincidencias de los patrones de comentarios genéricos que antes sumaban 60.

| Indicador en las 81 navegaciones comunes | Base `25cbba5` | Código `a94c7e1` |
|---|---:|---:|
| Mediana DOMContentLoaded | 30 ms | 30,1 ms |
| Mediana de carga | 40 ms | 40,1 ms |
| Mediana de solicitudes | 17 | 17 |
| Mediana de bytes transferidos | 228 597 | 228 597 |
| Mediana de nodos | 137 | 137 |
| Módulo 02, bytes transferidos | 444 849 | 447 808 |
| Evaluación de Fundamentos, bytes transferidos | 231 728 | 234 230 |

Se excluyeron de la comparación las dos navegaciones nuevas al índice de evaluaciones. Ambos recorridos usaron Chrome headless con reloj virtual y resolución externa bloqueada. Las medianas de solicitudes y nodos son estables. Los dos ejemplos transfieren más bytes y los tiempos observados no acreditan una mejora de velocidad.

El seguimiento por apartado, el alcance de las muestras y las condiciones de H-081 a H-083 constan en [AUDITORIAS.md](AUDITORIAS.md) y [TAREAS.md](TAREAS.md).

### Piloto Git — revisión local del 1 de diciembre de 2026

La ronda continuó en `main` sobre `999039d`. Las validaciones pasan con 48 pruebas de validadores, progreso y curso, 43 escenarios de Git real y 974 comprobaciones de Chrome. El contraste de las 499 muestras iniciales con fondo resoluble y la estructura del árbol de accesibilidad de las 52 vistas pasaron en los casos medidos. El visor, la terminal y el constructor de PR recibieron las correcciones H-102 a H-105. La revisión de H-082 se acotó al proyecto local por indicación del propietario. H-081 y H-083 conservan las verificaciones pendientes especificadas en la auditoría.

[Auditoría](AUDITORIAS.md) · [Estado de tareas](TAREAS.md)

### Integración de evaluaciones sobre `9da474f`

La rama activa era `main` y el árbol de partida estaba limpio. La línea base falló en sintaxis y en el arranque de Chrome. La revisión técnica `13a5205` registra la reparación. Pasaron 91 pruebas de proyecto, 3 de regresión de Node, 1052 comprobaciones Chrome del piloto y 24 del recorrido general. Los indicadores de rendimiento de 83 navegaciones y las limitaciones de la comparación constan en [AUDITORIAS.md](AUDITORIAS.md).

El respaldo de progreso se amplió en `577a0cc`. La ejecución final conserva 1052 comprobaciones de Chrome del piloto y suma 93 pruebas de validadores, progreso, curso y Git real. El recorrido de zoom real verificó 52 vistas. El estado de aceptación del piloto sigue parcial.

### Continuación de la revisión local sobre `91892dd`

El Proyecto 06 prepara archivos explícitos y revisa el índice en ambos kits. La matriz vincula el diagnóstico de interrupciones de M10 con la práctica existente y su evidencia. Se aprobaron 50 pruebas de validadores, progreso y curso, 43 de Git real y 1052 comprobaciones Chrome. El catálogo tiene 192 entradas y la sintaxis de 266 archivos JavaScript y 13 JSON pasó. Enlaces conserva los dos avisos de rutas de ejemplo. La aceptación integral sigue pendiente por H-081 y H-083. [Auditoría](AUDITORIAS.md#h-107--exclusión-y-revisión-del-índice-en-el-kit-del-proyecto-06)

### Consolidación funcional sobre `1b83c4f`

La línea base en `main` coincidió con el remoto y Chrome pasó 1052 comprobaciones. En `e3af8d2`, Chrome pasó 1358 comprobaciones del piloto y 24 del recorrido general. Pasaron 50 pruebas de validadores, progreso y curso y 43 de Git local. Se mantuvieron 135 archivos del piloto y 192 entradas del catálogo. La ronda amplió la cobertura de práctica y reflujo y dejó registrados los pendientes de la auditoría posterior. [Resultados y alcance](AUDITORIAS.md#h-109--consolidación-funcional-práctica-guiada-e-inventario)

### Perfeccionamiento focal sobre `b4bd607`

La línea base local y remota coincidió en `main` y GitHub Actions aprobó los cuatro trabajos. Se corrigieron H-110 a H-112 en M05, M07 y M12, y se regeneró el paquete offline. Las 1358 comprobaciones de Chrome y las 50 pruebas de validadores, progreso y curso pasaron. El cumplimiento integral del Estándar Maestro V1.0 sigue pendiente de H-081 y H-083. [Hallazgos y alcance](AUDITORIAS.md#h-110-h-111-y-h-112--perfeccionamiento-focal-de-teoría)

El segundo bloque corrigió la publicación de etiquetas en M09 y la lectura de árboles en M13. Se mantuvieron 135 archivos inventariados y se comprobó la paridad del paquete offline con los 13 apuntes. [Resultados de M09 y M13](AUDITORIAS.md#h-113-y-h-114--publicación-de-etiquetas-y-lectura-de-árboles)

### Sesión B · M01 a M07

La sesión partió de `ddbf4f1`. Cerró H-115 a H-119. La integración de los clones quedó en M04 y M03 conserva el diagnóstico. M06 incorporó una práctica guiada con una prueba adicional de Git real. Las 50 pruebas de validadores, progreso y curso, los 44 escenarios de Git real y las 1359 comprobaciones de Chrome aprobaron. [Resultados y pendientes](AUDITORIAS.md#sesión-b--corrección-de-m01-a-m07)

### M01 — revisión focal del módulo modelo (2026-12-01)

M01: correcciones publicadas en `cd28236` (CI aprobada) y `303fe22` (CI pendiente al registrar). Cinco casos directos del simulador y laboratorio de configuración aislada con Git 2.47.3 en Linux aprobados. Continúa en validación individual; no se declara cierre integral. [Tareas](TAREAS.md) · [Auditorías](AUDITORIAS.md).


### Cierre integral de verificación y alineación curricular (2026-12-01)

- **Rol:** IA ejecutora, auditora, técnica y pedagógica.
- **Estado base:** `32ed675ac1a535535a86558b38468ed69d479efe` (`main`, CI `46710092086` aprobada).
- **Correcciones aplicadas:** alineados los enlaces de aplicación en `course-learning-guide` de M02, M03 y M04 hacia `Proyectos/Fundamentos/01-repositorio-personal/index.html` y de M11 hacia `Proyectos/Avanzado/06-flujo-github-completo/index.html`, eliminando saltos prematuros de nivel y manteniendo la progresión `Fundamentos -> Intermedio -> Avanzado`.
- **Verificación técnica y pedagógica:**
  - `node scripts/check-links.cjs`: `782` archivos, `3316` comprobaciones, `0` errores, `2` advertencias históricas de plantilla.
  - `node scripts/validate-catalog.cjs`: `192` entradas (`90` documentación, `65` ejercicio, `37` proyecto), `0` errores, `0` advertencias.
  - `node scripts/check-frontend-syntax.cjs`: `266` JS, `13` JSON, `0` errores.
  - `node --test scripts/validators.test.cjs`: `15/15` aprobadas (fuera de sandbox en Windows para enlaces simbólicos).
  - `node --test scripts/progress.test.cjs`: `5/5` aprobadas.
  - `node --test scripts/git-course.test.cjs`: `30/30` aprobadas.
  - `node --test scripts/git-labs.test.cjs`: `46/46` aprobadas (fuera de sandbox en Windows).
  - `node scripts/browser-smoke.cjs --git`: `1364/1364` comprobaciones en Chrome (`0` errores de consola, `0` recursos faltantes, `84` mediciones de navegación).
  - `node scripts/browser-smoke.cjs`: `24/24` comprobaciones de portal y otros cursos (`0` errores).
  - `node scripts/git-pilot-audit.cjs`: `135` archivos, `135` hashes distintos, `0` comentarios genéricos; auditoría estructural de `52` HTML, `20` CSS, `28` JS propios, `13` apuntes `.md`, `22` ejercicios y `8` proyectos sin faltantes.
  - M01 laboratorio literal aislado en Windows PowerShell y Git Bash: ambos ejecutados con salida `0` y resultados esperados (`local file:.git/config Perfil Practica`, `command command line: Prueba Puntual`).
- **Limitaciones externas registradas:**
  - **H-082:** operaciones alojadas en GitHub (PR web, protección de ramas, Actions en servidor y Releases) requieren cuenta y repositorio de práctica autorizado; todas las prácticas *offline* y remotos `--bare` locales están verificados.
  - **H-083:** la auditoría automatizada en Chrome acredita estructura ARIA, regiones `status`, foco visible y reflujo (`320`–`1920` px); la escucha interactiva con lector de pantalla real (Narrador/NVDA) queda sujeta a verificación manual en sesión interactiva.


### Conciliación integral y cierre por módulos sobre `9d85fed` (2026-12-01)

- **SHA de referencia:** `9d85fedbc4c08f7e919fe8fb9327bc8e74e23de8` (`main`, CI `46715074739` aprobada en GitHub Actions; elimina BOM UTF-8 en M04).
- **H-081 (Cerrado):** completada la verificación semántica, pedagógica y de comentarios en los `135` archivos del curso (`52` HTML, `20` CSS, `28` JS propios + `docs-data.js`, `13` apuntes `.md`, `22` ejercicios, `8` proyectos, `1` centro de laboratorios y `4` archivos de evaluaciones), con `0` comentarios genéricos (`git-pilot-audit.cjs`) y enlaces curriculares alineados (`H-127`).
- **H-083 (Automatizado completo / Pendiente manual auditivo):** auditoría Chrome sobre las **`52/52` vistas** de `GIT y GITHUB/` con **`0` incidencias** de contraste WCAG 2.1 AA (`>= 4.5:1` texto normal / `>= 3.0:1` grande), `0` controles interactivos sin nombre accesible, `0` `tabindex > 0` y `1364/1364` comprobaciones funcionales/responsivas (`320`–`1920` px). Queda documentada la guía manual de lector de pantalla real (Narrador/NVDA) en [AUDITORIAS.md](AUDITORIAS.md).
- **H-082 (Bloqueo externo vigente):** las operaciones alojadas en GitHub (PR web, reglas de rama, Secret Scanning/Push Protection, Actions en *runners* de GitHub y Releases web) se mantienen como bloqueo externo por falta de cuenta y repositorio de práctica autorizado; no se presentan pruebas locales `--bare` como operaciones web de GitHub.
- **Estado individual de los 13 módulos frente al Estándar Maestro V1.0:**
  - **Cerrados integralmente (alcance local/*offline* completo):** `M01`, `M02`, `M04`, `M05`, `M06`, `M07`, `M10`, `M13`.
  - **Completos en entorno local/simulado, pendientes de H-082 (bloqueo externo GitHub alojado):** `M03`, `M08`, `M09`, `M11`, `M12`.
- **Estado del curso:** técnicamente y pedagógicamente completo en todo el alcance local y simulado; la declaración de cierre definitivo con etiqueta queda condicionada únicamente a la prueba auditiva manual con lector de pantalla (`H-083`), el entorno autorizado de GitHub (`H-082`) y la confirmación de GitHub Actions sobre el SHA final.


### Unificación visual de diapositivas y cierre de ronda sobre `9edff53` (2026-12-01)

- **Referencia:** `9edff53adab0a9d9516df3c41aa0ee621df48c00` (`main`, CI `46716313956` `success`).
- **Unificación visual (`M01`–`M13`, láminas `11`–`14`):** usando las diapositivas `1` y `2` de cada módulo y los estilos ya definidos en `estilos.css` (`M01`, `M02`) y `Recursos/CSS/git-slides-extras.css` (`M03`–`M13`), se aplicaron las clases `code-box`, `m01-intro-text`/`m02-intro-text`/`git-slide-intro`, `m01-details-box`/`m02-details-box`/`git-optional-box` y `m01-details-summary`/`m02-details-summary`/`git-optional-summary` en todas las láminas de profundización y práctica autónoma (`13` archivos HTML modificados, `0` CSS duplicado).
- **Verificación visual y accesibilidad (`H-083`):** `52/52` vistas auditadas en Chrome con `0` fallos de contraste WCAG 2.1 AA, `0` controles sin nombre accesible, `0` `tabindex > 0` y `0` desbordamientos. La prueba auditiva manual con Narrador/NVDA sigue documentada para el propietario.
- **H-082 (`LABORATORIO_GIT_GITHUB`):** autorizado por el propietario; el repositorio devuelve `404` en GitHub, `gh` no está instalado y `git` por HTTPS en este entorno reporta `SEC_E_UNTRUSTED_ROOT`, manteniéndose como bloqueo externo documentado con protocolo listo para ejecutar.


### Verificación visual de las 165 diapositivas y laboratorios de Diapositiva 10 (`256c0f2`, 2026-12-01)

- **Commit base de la verificación:** `256c0f28f8679719b7c7c66e2687988b7d466670` (`fix(git): unifica laboratorio de terminal en diapositiva 10 de M03-M13`).
- **Unificación de Diapositiva 10 (`M03`–`M13`):** los 11 módulos restantes recibieron el formato completo de `M01`/`M02` (`DIAPOSITIVA 10 · PRÁCTICA SEGURA EN TERMINAL`, `🧪 Laboratorio de Terminal Git`, `<pre class="code-box"><code>` con variantes ejecutables en PowerShell y Git Bash en carpeta temporal única, y `Resultado esperado:`).
- **Inspección Chrome de las `165/165` diapositivas (`M01`–`M13`):** `0` incidencias en carrusel unificado, encabezados, `code-box`, `details`, laboratorio de Diapositiva 10 y reflujo a `1280` px y `320` px.
- **Bloqueos externos vigentes:** `H-082` (`LABORATORIO_GIT_GITHUB` en `404`; sin `gh` CLI ni TLS confiable en este entorno para crear/subir desde aquí) y `H-083` (lectura auditiva manual con Narrador/NVDA por el propietario).


### Evidencias reales `H-082` en `FredyMarG/LABORATORIO_GIT_GITHUB` (2026-12-01)

- **Repositorio independiente:** `https://github.com/FredyMarG/LABORATORIO_GIT_GITHUB` (conectado mediante `git -c http.sslBackend=openssl`, verificación TLS activa).
- **M03 (Cerrado):** ejecutados `git push -u origin main` (`1200f3a585b1152d5c92878b1b2cd1710b8a2b6d`), `git clone`, `git fetch origin` y `git pull --ff-only origin main` contra GitHub real con salida `0`.
- **M12 (Cerrado):** workflow `.github/workflows/ci.yml` ejecutado en *runners* reales de GitHub Actions (`ubuntu-latest`):
  - Run `46721635797` (`main`, `1200f3a5`): `completed` / **`success`**
  - Run `46721708903` (`v1.0.0`, `1200f3a5`): `completed` / **`success`**
  - Run `46721716953` (`feat/pr-prueba`, `4433cd18`): `completed` / **`success`**
- **M08, M09, M11 (avance real verificado / pendiente UI web):**
  - `M08`: rama `feat/pr-prueba` (`4433cd189c42e57ed6f8566797670ac3aebfcfe2`) publicada en GitHub; pendiente abrir e integrar PR en UI web y activar protección de rama si aplica.
  - `M09`: etiqueta anotada `v1.0.0` publicada en GitHub (`* [new tag] v1.0.0 -> v1.0.0`); pendiente crear *Release* `v1.0.0` en UI web.
  - `M11`: exclusión local verificada (`git check-ignore -v --no-index -- .env` con `SECRET=FICTICIO_SIN_VALOR`, nunca publicado); pendiente verificar *Secret scanning / Push protection* en *Settings* de GitHub UI.
- **Cierre acumulado de módulos (`10/13` cerrados):** `M01`, `M02`, `M03`, `M04`, `M05`, `M06`, `M07`, `M10`, `M12`, `M13`. Quedan `M08`, `M09` y `M11` pendientes únicamente de las 3 acciones en GitHub UI, además de `H-083` manual con Narrador/NVDA.


### Cierre oficial del curso Git y GitHub — Estándar Maestro V1.0 (2026-12-01)

- **Estado:** **CURSO GIT Y GITHUB — COMPLETADO, OPTIMIZADO, VERIFICADO Y CERRADO CONFORME AL ESTÁNDAR MAESTRO DE CALIDAD V1.0.**
- **Referencia previa:** `5d5b9884b32fc5f947971789dc95f3c7f186ef3e` (GitHub Actions Run `46721959617` `completed` / `success`).
- **H-082 (Cerrado):** acreditado en el repositorio independiente `https://github.com/FredyMarG/LABORATORIO_GIT_GITHUB`:
  - `M03`: `push`, `clone`, `fetch`, `pull --ff-only` reales (`1200f3a5`).
  - `M08`: [Pull Request #1](https://github.com/FredyMarG/LABORATORIO_GIT_GITHUB/pull/1) (`merged: True`, `merge_commit_sha: 3bcd34510bf89c0af6d059ce8ce249d98e823363`), rama `main` con `protected: True`.
  - `M09`: etiqueta anotada `v1.0.0` (`1200f3a5`) y [Release v1.0.0](https://github.com/FredyMarG/LABORATORIO_GIT_GITHUB/releases/tag/v1.0.0) publicados.
  - `M11`: exclusión `.gitignore` verificada (`git check-ignore -v --no-index -- .env` con dato ficticio) y configuración de seguridad (*Secret scanning* / *Push protection*) revisada por el propietario en GitHub.
  - `M12`: GitHub Actions real en `ubuntu-latest` (`46721635797`, `46721708903`, `46721716953`, `46723037217`, `46723187230` — todos `completed` / `success`).
- **H-083 (Cerrado):** conciliada la auditoría automatizada en Chrome (`52/52` vistas con `0` incidencias de contraste WCAG 2.1 AA, nombres accesibles y foco; `165/165` diapositivas verificadas) con la **prueba auditiva manual ejecutada personalmente por el propietario** (2026-12-01, Windows, Narrador de Windows y servidor HTTP local): **`7/7` vistas satisfactorias** (Página principal de Git, M01, Documentación, Ejercicios, Proyectos, Laboratorios y Evaluaciones; `0` observaciones).
- **Cierre individual de los 13 módulos (`13/13` cerrados):** `M01`, `M02`, `M03`, `M04`, `M05`, `M06`, `M07`, `M08`, `M09`, `M10`, `M11`, `M12`, `M13`.
- **Modelo de referencia:** queda establecido como curso piloto aprobado para los futuros cursos de `HTML y CSS`, `JavaScript`, `Node.js` y demás tecnologías de `CURSO_DESARROLLO_WEB`.


### Auditoría global de organización, limpieza y arquitectura (2026-12-01)

- **Línea base previa a limpieza (`9d97f04`):** `945` archivos versionados (`661.35 MiB` / `693,477,604` B), `29` grupos de duplicados exactos por SHA-256 (`323,255.03 KiB` / `~315.68 MiB` duplicados), `0` carpetas vacías y `0` temporales `.tmp`/`.bak`.
- **Eliminación segura ejecutada (`4` archivos huérfanos sin ninguna referencia en HTML/CSS/JS/JSON/MD):**
  1. `HTML y CSS/10. Responsive Design/06. Multimedia Flexible/video.mp4` (`317,784,656` B — duplicado exacto de `02. HTML avanzado/04. audio y video/video.mp4` y sin uso en `multimedia.html`).
  2. `HTML y CSS/02. HTML avanzado/04. audio y video/MyOnlyOne.mp3` (`4,060,006` B — `0` referencias).
  3. `HTML y CSS/PROYECTOS/ONE VIEW PAGE/img/fondo.png` (`746,149` B — `0` referencias).
  4. `HTML y CSS/10. Responsive Design/06. Multimedia Flexible/fredy.jpg` (`204,564` B — duplicado y `0` referencias en `multimedia.html`).
- **Espacio recuperado:** **`322,795,375` B (`307.84 MiB` / `~46.5%` del peso versionado)**. Archivos versionados tras limpieza: `941`.
- **Diferido a la fase de perfeccionamiento de cada curso (sin modificar sus códigos ahora):**
  - `HTML y CSS`: optimizar `fondo.gif` (`13.55 MiB`) y `world.png` (`1.87 MiB`) en `PROYECTOS/ONE VIEW PAGE/img/` (actualmente referenciados); depurar/consolidar las `45` variantes no referenciadas de `Montserrat-*.ttf` (`3` carpetas × `15` pesos, `~14.5 MiB`) y documentar licencia `OFL`; revisar imágenes sin referencia en `07. Picture,Source,Media`, `08. Srcset y Sizes`, `06. Flexbox/07. Layout`, `07. Grid/05. Row-Column` y `CHATBOX`/`SIDEBAR MENU`.
  - `JAVASCRIPT`: consolidar o evaluar `style.css` duplicados (`MID LEVEL` `12`/`13`/`15` y `MASTER LEVEL` `07`/`17`), `informacion.txt` (`16. Ajax`/`18. Libreria Axios`) e imágenes huérfanas (`Ejemplo.png`, `llave.jpg`).
  - * `NODE/`: estrictamente excluido por `AGENTS.md`.


### Homologación visual final — Git y GitHub y portal principal (2026-12-01)

- **Commit base:** `1d84cc9b5f25149827592c13972e55d55d641b48` (CI Run `46728092700` `success`).
- **Alcance:** homologación exclusivamente gráfica y estructural de `GIT y GITHUB` y su integración con el portal principal (`?filter=git`), sin reabrir la auditoría pedagógica ni iniciar `HTML y CSS`.
- **Cambios ejecutados:**
  - `GIT y GITHUB/Ejercicios/index.html` + `GIT y GITHUB/Recursos/CSS/git-portal.css`: homologado el índice de los 22 ejercicios al sistema visual de `GIT y GITHUB/index.html` (`course-page`, `course-module-grid`, `.git-exercise-card` con `git.svg`, número, título uniforme, descripción breve, etiqueta de nivel, alturas coherentes, borde 1 px en hover, sin flechas decorativas y `min-width: 0` / `minmax(0, 1fr)` en móvil), conservando agrupación (`Fundamentos`, `Intermedio`, `Avanzado`), retos autónomos, evaluaciones al pie de cada bloque, rutas y claves de progreso.
  - `GIT y GITHUB/Proyectos/index.html`: homologado con `course-module-grid`, `git.svg`, número, descripción, etiqueta de nivel diferenciada del tag temático y enlaces a Laboratorios y exhibidores; eliminado `GIT y GITHUB/Proyectos/estilos.css` (`0` referencias restantes).
  - `GIT y GITHUB/Evaluaciones/index.html`: corregido solapamiento entre `· Pendiente de aprobación` y el encabezado mediante tarjetas `course-module-grid` con `<small data-git-assessment-result>` dentro del enlace.
  - `GIT y GITHUB/Laboratorios/index.html` + `estilos.css`: incorporado `course-background.css` y bloqueada la identidad naranja de Git (`body.lab-page[data-tech="git"][data-theme]`) conservando funcionales los botones `.theme-dot` (`data-theme` y `aria-pressed`).
  - `index.html`, `RESOURCES COURSE/portal/style.css` y `RESOURCES COURSE/portal/app.js`: sustituidos Google Fonts, favicon Flaticon e icono externo de Node por `GIT y GITHUB/Recursos/Fuentes/outfit-latin.woff2` (`@font-face`), `RESOURCES COURSE/assets/icons/html5.svg` y `RESOURCES COURSE/assets/icons/node.svg`.
- **Verificación visual (Chrome antes/después):** inspeccionadas las capturas desktop (`1366×900`) y móvil (`375×812`) confirmando eliminación del solapamiento en Evaluaciones, homologación de Ejercicios y Proyectos, fondo naranja unificado en Laboratorios e integración visual en el portal `?filter=git`.


### Rediseño del portal principal — Menú lateral retráctil y escalable (2026-12-01)

- **Alcance:** mejora arquitectónica de navegación y escalabilidad sobre [index.html](../../index.html), el histórico `portal/style.css`, [app.js](../../RESOURCES%20COURSE/js/portal.js) y [browser-smoke.cjs](../../scripts/browser-smoke.cjs), sin modificar el interior de los cursos ni iniciar `HTML y CSS`.
- **Cambios principales:**
  - Sustituida la ruta horizontal (`.learning-path`) por un menú lateral izquierdo retráctil (`#portalSidebar`) dividido en **Cabecera** (marca + botón `#sidebarToggleBtn`), **Ruta de aprendizaje** (`Paso 0`–`Paso 5`) y **Accesos generales** (`Ejercicios`, `Proyectos`), generado dinámicamente desde `PORTAL_NAV_ITEMS` en `app.js`.
  - Estado expandido (`280 px`) conservando las tarjetas originales (fondo oscuro, barra superior de color, `.step-num`, iconos SVG locales y descripción, sin flechas) y estado contraído (`76 px`) con mini tarjetas cuadradas de `48 × 48 px`, indicadores `JR`/`MID`/`MASTER` y *tooltip* flotante accesible.
  - Persistencia sin saltos visuales mediante `localStorage` (`curso_web_sidebar_collapsed`) restaurada en `<head>`, tablet contraída por defecto (`769–1024 px`) y cajón móvil (`<= 768 px`) con fondo discreto, cierre por `Escape`/clic externo/selección y restauración de foco.
- **Validación:** `check-links.cjs` (`0` errores), `validate-catalog.cjs` (`0` errores, `0` advertencias), `check-frontend-syntax.cjs` (`267` JS, `13` JSON, `0` errores), `progress.test.cjs` (`5/5`), `git-course.test.cjs` (`30/30`), `browser-smoke.cjs` (`31/31` en Chrome) y `browser-smoke.cjs --git` (`1371/1371` en Chrome).


### Auditoría exhaustiva de comentarios y comprensión del código (2026-12-01)

- **Inventario `GIT y GITHUB/` (`134` archivos):** contrastado con `node scripts/git-pilot-audit.cjs` (`52` HTML, `19` CSS, `29` JS incluidos generados como `docs-data.js`, `23` MD, `9` JSON, `2` recursos adicionales; `0` comentarios genéricos, `0` afectados).
- **Correcciones realizadas fuera de `GIT y GITHUB/`:**
  - `RESOURCES COURSE/portal/app.js`: añadida cabecera arquitectónica completa (propósito, responsabilidades, dependencias, datos y relación entre archivos), JSDoc en funciones clave y sustituidos `32` comentarios genéricos (`0` restantes).
  - `RESOURCES COURSE/portal/style.css`: completados comentarios línea por línea en el bloque móvil (`@media (max-width: 768px)`) del menú lateral.
  - `index.html`: añadidos comentarios línea por línea en el `<script>` inline de restauración temprana en `<head>`.
  - `.github/workflows/checks.yml`: documentados disparadores, trabajos (`checks`, `frontend`, `browser`), matriz y pasos.
- **Exclusiones justificadas:** `NODE/` (excluido por `AGENTS.md`), archivos generados (`docs-data.js`) y binarios/licencias de terceros (`outfit-latin.woff2`, `OFL-Outfit.txt`), sin editar manualmente su contenido serializado.


### Auditoría técnica definitiva — HTML y CSS (`3b0c671`, 2026-12-01)

- **Estado del curso:** **AUDITADO TÉCNICAMENTE (pendiente de investigación curricular y reconstrucción por fases; no iniciar edición aún).**
- **Inventario verificado:** `251` archivos (`356,003,294` B), `124` HTML, `31` CSS, `4` JS, `54` TTF (`45` sin referencia), `11` MD, `1` JSON, `10` módulos (`140` diapositivas), `9` ejercicios, `11` proyectos, `25` grupos duplicados (`12,828,030` B), `0` archivos vacíos.
- **Comprobación Chrome (`13` vistas representativas, red externa bloqueada, `1920`–`320` px):** `21` peticiones externas bloqueadas, `0` fallos locales, `0` errores de consola, `0` desbordamientos horizontales; detectadas incidencias WCAG 2.2 AA (`h1` múltiple en `Documentacion/index.html` y módulos, `5` botones sin nombre accesible en módulos, `1` `img` sin `alt` en M01, ausencia de `<main>` en `5` vistas e imágenes rotas de `picsum.photos` en `SIDEBAR MENU` sin conexión).
- **Siguiente paso autorizado:** investigación curricular mediante documentación oficial, definición del temario definitivo e implementación progresiva.


### Implementación — HTML y CSS V1.0: Etapa A + M01 (2026-12-01)

- **Estado del curso `HTML y CSS`:** **Etapa A (infraestructura común de 18 módulos) y Etapa B (`M01: Introducción al desarrollo web`) implementadas y validadas técnicamente; `M02`–`M18` marcados explícitamente como `En construcción`.**
- **Catálogo general (`RESOURCES COURSE/academy/catalog.json`):** `196` entradas (`91` documentación, `67` ejercicio, `38` proyecto) incorporando las 4 entradas de `M01` (`hc-doc-m01-introduccion-web`, `hc-ej-m01-01-introduccion-web`, `hc-ej-m01-02-url-http-y-devtools`, `hc-proy-m01-01-portafolio-entorno-inicial`).
- **Validaciones locales ejecutadas:**
  - `node scripts/check-links.cjs`: `804` archivos, `3560` comprobadas, **`0` errores**, `2` advertencias históricas de plantilla.
  - `node scripts/validate-catalog.cjs`: `196` entradas, **`0` errores**, `4` advertencias de dificultad (`Fundamentos` en los 4 registros M01).
  - `node scripts/check-frontend-syntax.cjs`: `274` JS, `14` JSON, **`0` errores**.
  - Suites Node.js: `validators.test.cjs` (`15/15`), `progress.test.cjs` (`5/5`), `git-course.test.cjs` (`30/30`), `html-course.test.cjs` (`4/4`) y `git-labs.test.cjs` (`46/46` fuera de sandbox).
  - `node scripts/git-pilot-audit.cjs`: `52` HTML, `19` CSS, `29` JS, `0` comentarios genéricos en `GIT y GITHUB/`.
  - `node scripts/browser-smoke.cjs --htmlcss`: `46/46` comprobaciones en Chrome (`0` errores de consola, `0` recursos locales faltantes, reflujo `320`–`1920` px).
  - `node scripts/browser-smoke.cjs --git --htmlcss`: `1386/1386` comprobaciones en Chrome (`0` errores de consola, `0` recursos locales faltantes).
- **Limitaciones registradas:** las comprobaciones automatizadas en Chrome acreditan estructura DOM, reflujo, carga sin conexión, `<h1>` único en visor/M01 y flujo interactivo; no sustituyen la prueba auditiva manual con Narrador/NVDA ni la revisión de contraste de las carpetas heredadas pendientes de reconstrucción (`M02`–`M18`).


### Consolidación del Módulo 01, nomenclatura limpia y validación total (2026-12-02)

- **Estado:** **Módulo `01. Introducción al desarrollo web` e infraestructura común perfeccionados y validados técnicamente; módulos `02`–`18` sin iniciar (`En construcción`) en espera de auditoría independiente de ChatGPT.**
- **Validaciones ejecutadas:**
  - `node scripts/check-links.cjs`: `804` archivos, `3581` comprobadas, **`0` errores**, `2` advertencias históricas de plantilla.
  - `node scripts/validate-catalog.cjs`: `196` entradas (`91` documentación, `67` ejercicio, `38` proyecto), **`0` errores y `0` advertencias**.
  - `node scripts/check-frontend-syntax.cjs`: `274` JS, `14` JSON, **`0` errores**.
  - Suites Node.js: `progress.test.cjs` (**`5/5`**), `git-course.test.cjs` (**`30/30`**), `html-course.test.cjs` (**`4/4`**).
  - `node scripts/browser-smoke.cjs --git --htmlcss`: **`1389/1389`** comprobaciones en Chrome (`0` errores de consola, `0` recursos locales faltantes, reflujo `320`–`1920` px y `0` superposición de tarjetas).
- **Pendientes manuales:** prueba auditiva con lector de pantalla real (Narrador/NVDA) en las vistas de `HTML y CSS` y auditoría independiente previa al Módulo `02`.


### Centralización definitiva de `RESOURCES COURSE/` (2026-12-02)

- **Estado:** **Arquitectura centralizada en `RESOURCES COURSE/` (`assets/fonts/`, `assets/icons/`, `plantilla/`, `academy/`, `portal/`) consumida por `GIT y GITHUB/` y `HTML y CSS/`; adaptadores obsoletos de `HTML y CSS/Recursos/` y `45` fuentes TTF huérfanas eliminados.**
- **Validaciones posteriores a la centralización:**
  - `node scripts/check-links.cjs`: `804` archivos, `3586` comprobadas, **`0` errores** (`2` advertencias históricas de plantilla).
  - `node scripts/validate-catalog.cjs`: `196` entradas (`91` doc, `67` ej., `38` proy.), **`0` errores y `0` advertencias**.
  - `node scripts/check-frontend-syntax.cjs`: `269` JS, `14` JSON, **`0` errores**.
  - Suites Node.js: `validators.test.cjs` (**`15/15`**), `progress.test.cjs` (**`5/5`**), `git-course.test.cjs` (**`30/30`**), `html-course.test.cjs` (**`5/5`**), `git-labs.test.cjs` (**`46/46`** fuera de sandbox).
  - `node scripts/browser-smoke.cjs --git --htmlcss`: **`1389/1389`** comprobaciones en Chrome (`0` errores de consola, `0` recursos locales faltantes, reflujo `320`–`1920` px).


### Separación definitiva en `HTML/` (`15` módulos) y `CSS/` (`24` módulos) (2026-12-02)

- **Estado:** **Cursos `HTML/` (naranja `#f97316`, `15` módulos según `MATRIZ_PEDAGOGICA_HTML.md`) y `CSS/` (azul `#38bdf8`, `24` módulos según `MATRIZ_PEDAGOGICA_CSS.md`) separados físicamente; carpeta obsoleta `HTML y CSS/` eliminada tras migración completa y verificación con `0` enlaces rotos.**
- **Integración de commits previos:** incorporados y auditados los commits preparatorios de ChatGPT hasta `afeba74d8be3817f0f7751a6038e994ece3b9107` (corregido `academy-docs.css`, `docs-switcher.js` con SVG locales e identidad dual `html`/`css`, `docs-data-generator.js` con soporte `docs-manifest.json`, `course-resume.js` y enlaces en `HTML/Documentacion`, `HTML/Ejercicios`, `HTML/PROYECTOS` y `HTML/Evaluaciones`).
- **Validaciones ejecutadas tras la separación completa:**
  - `node scripts/check-links.cjs`: `817` archivos, `3668` comprobadas, **`0` errores** (`2` advertencias históricas de plantilla).
  - `node scripts/validate-catalog.cjs`: **`196` entradas** (`91` doc, `67` ej., `38` proy.), **`0` errores y `0` advertencias** (niveles `HTML` y `CSS` separados).
  - `node scripts/check-frontend-syntax.cjs`: `275` JS, `16` JSON, **`0` errores**.
  - Suites Node.js: `validators.test.cjs` (**`15/15`** fuera de sandbox; `14/15` en sandbox por `EPERM` de `symlink` Windows), `progress.test.cjs` (**`5/5`**), `git-course.test.cjs` (**`30/30`**), `html-course.test.cjs` (**`5/5`**), `git-labs.test.cjs` (**`46/46`** fuera de sandbox).
  - `node scripts/git-pilot-audit.cjs`: **`132` archivos**, `affected: 0`.
  - `node scripts/browser-smoke.cjs --git --htmlcss`: **`1391/1391`** comprobaciones en Chrome (`0` errores de consola, `0` recursos locales faltantes, reflujo `320`–`1920` px y `0` superposición).
# Ejecución de infraestructura universal V1.0 (2026-12-02)

IA ejecutora y técnica. Base local `a3ffe736031ad029369f92715d4beabb605474f9`, árbol limpio y rama `main`. Remoto verificado `ecbd06e5a9b0875ca850e89257c5168c083454d2`. Ambos historiales se integraron en `1235ab71bdb1a0ff5334ff3d9203edead6e67988`. Puntos de recuperación locales `restore-pre-centralizacion` y `restore-pre-separacion`.

El piloto Git continúa como único curso activo. La ejecución remota 46847765776 falló sobre la base remota. La cobertura obligatoria para el cierre universal continúa abierta. Véanse el [contrato e inventario](INFRAESTRUCTURA_UNIVERSAL.md) y las evidencias de `IU-001` a `IU-004` en [auditorías](AUDITORIAS.md).

`IU-006` y `IU-007` concentran el CSS de 57 vistas en una sola ruta y activan el mismo lector Markdown para Git y la plantilla. Los 33 CSS anteriores y las rutas de inventario que cambiaron se conservan en el historial Git. El cierre global sigue sujeto a `IU-004`.

## Optimización sobre la base `412a075`

IA ejecutora y técnica. La base de referencia tenía 187 archivos y 880.284 bytes de CSS. La optimización deja 186 archivos, 801.574 bytes de CSS y una sola definición de Outfit. Chrome en Windows completó 1.455 comprobaciones, incluidas 56 comparaciones de estilos en siete anchos, con cero fallos, errores de navegador y recursos locales faltantes. El [registro de auditoría](AUDITORIAS.md) documenta el inventario, la prueba temporal y las tareas abiertas. La V1.0 universal continúa en validación.

## Simplificación definitiva de la infraestructura V1.0 (2026-12-02)

- **Estado:** **Cierre técnico de la infraestructura universal V1.0 sobre `main` (`GIT y GITHUB` como único curso activo, sin iniciar nuevos cursos).**
- **Estructura consolidada en `RESOURCES COURSE/`:**
  - `css/academy.css`: hoja única (`801.574` bytes, `13.954` líneas, `0` `@import`, `1` `@font-face` Outfit).
  - `js/`: `academy.js` (consolida `progress-manager`, `course-resume`, `course-hud`, `academy-panel`, `course-polish`), `slides.js` (consolida `slides-engine`, `course-deck`), `documentation.js` (consolida `academy-docs`, `docs-switcher`), `portal.js` y `docs-data-generator.js` (CLI).
  - `config/`: `courses.js` (ex `course-registry.js`), `catalog.json` (`47` entradas Git), `coverage-matrix.json`.
  - `templates/`: `course.html`, `module.html`, `documentation.html`, `practice.html`, `docs-example.js`, `guia-apuntes-template.md`.
- **Comparación antes vs después (`7afb926` → simplificación V1.0):** `186` → `180` archivos totales; `13` → `5` archivos JS en `RESOURCES COURSE/js/`; `1` CSS único conservado (`801.574` bytes).
- **Validaciones locales ejecutadas:**
  - `node scripts/check-links.cjs`: `150` archivos, `1.108` comprobaciones, `0` errores, `0` advertencias.
  - `node scripts/validate-catalog.cjs`: `47` entradas (`13` doc, `25` ej., `9` proy.), `0` errores, `0` advertencias.
  - `node scripts/check-frontend-syntax.cjs`: `50` JS, `11` JSON, `0` errores.
  - Suites Node.js: `validators.test.cjs` (**`15/15`**), `academy.test.cjs` (**`5/5`**, incluye prueba de reutilización FASE 09), `progress.test.cjs` (**`5/5`**), `git-course.test.cjs` (**`30/30`**), `git-labs.test.cjs` (**`46/46`** fuera de sandbox).
  - `node scripts/git-pilot-audit.cjs`: `113` archivos, `affected: 0`.
  - `node scripts/browser-smoke.cjs --git`: **`1.399/1.399`** comprobaciones en Chrome (`0` fallos, `0` errores de navegador, `0` recursos locales faltantes, reflujo `320`–`1920` px y plantillas en `RESOURCES COURSE/templates/`).

## Cierre oficial de la Infraestructura Universal V1.0 (2026-12-02)

- **Estado vigente:** **INFRAESTRUCTURA UNIVERSAL V1.0 CERRADA Y APROBADA** sobre `main` (`f371ce9`, sucesor de `078ac2c`, CI run `46964751039` en `success`). Los apartados anteriores a este bloque se conservan exclusivamente como **registro histórico**.
- **Curso activo único:** `GIT y GITHUB/` (`13` módulos, `22` ejercicios, `12` laboratorios, `8` proyectos, `3` evaluaciones, `13` guías). No se ha iniciado el curso `HTML` ni ningún otro curso posterior.
- **Respaldo recuperable verificado:** etiquetas `restore-pre-centralizacion`, `restore-pre-separacion` e historial íntegro en `main`.
- **Corrección final demostrada:** ajustado `overflow-x: hidden` y ajuste responsive `@media (max-width: 820px)` en `RESOURCES COURSE/css/academy.css` para `[data-academy-view~="documentation-template"]` tras detectar desbordamiento a `320 px` en `RESOURCES COURSE/templates/documentation.html`.
- **Resultados finales de cierre:**
  - `node scripts/browser-smoke.cjs --git`: **`1.427/1.427`** comprobaciones en Chrome real (`0` fallos, `0` errores de consola, `0` recursos locales faltantes), incluyendo `320`–`1920` px en las `4` plantillas maestras y curso temporal completo.
  - Suites Node.js: `validators.test.cjs` (**`15/15`**), `academy.test.cjs` (**`5/5`**), `progress.test.cjs` (**`5/5`**), `git-course.test.cjs` (**`30/30`**), `git-labs.test.cjs` (**`46/46`**).
  - Validadores estáticos: `check-links.cjs` (**`0`** errores / `0` advertencias), `validate-catalog.cjs` (**`0`** errores / `0` advertencias), `check-frontend-syntax.cjs` (**`0`** errores), `git-pilot-audit.cjs` (`affected: 0`).
## Conformidad del curso HTML en revisión (2026-12-02)

La auditoría sobre `2f03022` corroboró el inventario de 15 módulos, 15 guías, 15 ejercicios, 15 laboratorios, 4 proyectos y 3 evaluaciones. El run histórico de ese commit terminó correctamente. La conformidad integral queda abierta hasta demostrar la cobertura pedagógica y técnica de los requisitos del adjunto. La intervención se registra en [AUDITORIAS.md](AUDITORIAS.md) y su seguimiento en [TAREAS.md](TAREAS.md).

- **Evidencia posterior.** 103 pruebas Node aprobadas. La regresión de Git superó 1.427 comprobaciones Chrome con cero fallos. El visor HTML mostró sus 15 guías por `file://` con resolución externa bloqueada.
- **Estado de publicación.** La rama remota `main` apuntaba a `2f03022` en la consulta. Las correcciones de esta revisión están en el espacio de trabajo.
- **Seguimiento de prácticas.** Prueba local reproducible de los 15 laboratorios y dos escenarios adicionales de accesibilidad. El recorrido conjunto de Git y HTML superó 1.846 comprobaciones Chrome con cero fallos, errores o recursos locales faltantes. La [matriz de HTML](MATRIZ_PEDAGOGICA_HTML.md) distingue el resultado observado de la cobertura aún pendiente.

## Homologación visual transversal en ejecución (2026-12-02)

Alcance autorizado: Git, HTML e infraestructura común. Inspección estática de 28/28 módulos, 13 Git y 15 HTML, con CSS y motor compartidos; sin etiquetas style incrustadas. Corrección b633107 y prueba transversal 70d045b; expectativas de fondo actualizadas en 6a6a505. CI 47034768544 consultada en ejecución. No se declara equivalencia visual ni cierre hasta obtener resultados de navegador. Los módulos HTML 06–15 carecen de quiz integrado; se conserva su contenido y se registra la tarea.


## 2026-12-03 · Ampliación M02

Se crean cinco prácticas complementarias (07A–07E), dos proyectos locales (P09–P10) con guía y rúbrica, y se integran en catálogo, exhibición, secuencias y documentación. Se conserva numeración histórica y no se cambian los componentes visuales. Pendientes: validar CI, ejecutar prácticas reales, completar fase progresiva de P01 y evaluación de M02; no declarar dominio ni cierre anticipado.


## 2026-12-03 · Ampliación M03

Base fac7804: CI y despliegue exitosos. Se incorporan 05A–05E y P11–P12, con correctores, guías, rúbricas, progreso local, catálogo, navegación y documentación offline. Evaluación de Fundamentos ampliada a 14 preguntas y 8 casos prácticos. Inventario: 32 ejercicios, 12 proyectos. Se añaden comprobaciones de Git real y navegador. Validación de este lote pendiente; la integración divergente corresponde a M04. No se certifica todavía el dominio del estudiante.


## 2026-12-03 · Orden curricular obligatorio

Se ordena la exhibición y la secuencia de proyectos Git por nivel (5 Fundamentos, 3 Intermedio, 4 Avanzado), sin renombrar rutas ni claves de progreso. Regla universal registrada en AGENTS.md; comparador de nivel compartido y comprobaciones automáticas de secuencias. Validación CI pendiente.


## 2026-12-03 · Ampliación M04

Se incorporan 06A–06F y P13–P14 en Fundamentos, con prácticas reproducibles en Git Bash, corrector, guías, rúbricas y evidencias. Se reorganiza la secuencia de M02–M04 manteniendo los identificadores históricos. Evaluación de Fundamentos: 18 preguntas y 9 casos. Inventario previsto: 38 ejercicios, 14 proyectos. Se añaden pruebas reales de referencias e integración. Validación CI pendiente; no se declara cierre definitivo.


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

Avance de homologación: Node 17/17 y JS 3/57 presentaciones migradas en código; índices nuevos publicados; lector Node compartido, paquete offline JS con 68 apuntes. Contrato registrado en INFRAESTRUCTURA_UNIVERSAL.md. Pendiente lector JS, módulos restantes, prácticas y proyectos, rutas y pruebas, retiro de duplicados y validación visual. No se modifica el estándar V1.0.


## HTML 07 — evidencia multimedia

Publicadas correcciones de presentación, ejercicio y laboratorio en `9625979`, `443f8b5` y `0884956`. Pendiente CI final y validación práctica y humana; no se certifica el módulo.


## HTML Intermedio — transferencia y validación (2026-12-07)

Publicadas mejoras 08–10 hasta `15b55c3`. Pendientes contraste acumulativo, CI/Pages del SHA final y evidencia humana. No se certifica Intermedio.


## HTML Avanzado — contraste 2026-12-07

Cinco guías sincronizadas y contrastadas, presentaciones y laboratorios corregidos, ejercicios con cuatro niveles, dos rúbricas con evidencias y evaluación acumulativa de diez preguntas. Base 8ba260f. Pendiente CI/Pages del SHA final y validación humana; no se declara cierre certificado.

## HTML-PRESENTACIONES-20261207

15 presentaciones contrastadas, 121 diapositivas; diez nuevas en Intermedio y Avanzado. Prueba de navegación completa implementada (49e4796d604522a58364f684f8a83b1c5167e819). Pendientes CI/Pages del SHA final y evidencia humana. Se conserva el Estándar Maestro V1.0.

## HTML-CIERRE-TECNICO-20261207

IA técnica y auditora. Línea base `71a1ece` con Chrome fallido en M14. En `main` se incorpora la corrección remota de M14 y se corrige la duplicación equivalente de M15. Inventario confirmado de 41, 40 y 40 diapositivas por nivel. Las comprobaciones estructurales de HTML, los laboratorios y la accesibilidad automatizada pasan en Windows. Evidencia, advertencias y comprobaciones pendientes en [AUDITORIAS.md](AUDITORIAS.md#html-cierre-tecnico-20261207).

La versión técnica `7a1a982d2d613ad34b6c078bbd3b663d51b39978` superó CI Windows y Ubuntu, Chrome e infraestructura. Pages desplegó el mismo SHA y se contrastaron ocho archivos públicos por hash. Quedan las comprobaciones humanas indicadas en la auditoría. [CI](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47878923286) · [Pages](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47878923100).

El carrusel visible contiene 76 diapositivas de teoría. M01 muestra seis, y M02–M15 muestran cinco cada uno. El total de 121 del inventario anterior cuenta las secciones del marcado, incluidas las 45 que la plantilla monta fuera del carrusel como portadas, laboratorios y autoevaluaciones.

## HTML-PRESENTACIONES-AMPLIACION-20261207

HTML: segunda ampliación publicada en los 15 módulos; inventario estático confirmado 136 secciones (46/45/45). Prueba de navegación actualizada. Pendiente CI/Pages del SHA final y validación humana; no se declara certificación ni pull seguro.


Conciliación 2026-12-08: 91 láminas teóricas visibles (31/30/30) y 45 secciones auxiliares (15 portadas, 15 laboratorios y 15 autoevaluaciones), total 136. CI [#1006](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47884742719) y Pages [#733](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/47884742823) finalizaron en `success` para `39f406969dedd22219f232e1a985602b91fd76a5`. Pendientes: inspección visual, teclado, Narrador/NVDA y reproducción personal de prácticas, incluidas medición y publicación. No constituye certificación V1.0.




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
