# Cobertura de los cinco cursos · 17 de diciembre de 2026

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

Actualización 28 diciembre: Base exacta `373a5b011ba1b485351fa9f48a3f3086ac57354e`, árbol `58bbac49472d36bc67cce5d90d6e7b8b912f7aab` (2010 entradas, sin truncar). [CI 52419816631](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816631) y [Pages 52419816676](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816676) exitosas en ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816631/job/162152608106) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816631/job/162152607776): 184/184 contenido JS, 37 soluciones literales, catálogo 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, 107 archivos NODE y 544 referencias de origen/destino Node, sintaxis y contratos aprobados. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52419816631/job/162152608154): 1738/1738 JS (60 presentaciones y las 27 comprobaciones de Celular Nuevo, Apps Celular Nuevo y Materias y Profesores), 2893 Git, 5597 HTML, 7852 homologación, 524 Node y gestor 19/19, sin fallos, errores de navegador ni recursos locales faltantes; inventario, complemento Pedidos, build y deploy aprobados. Se concilian las tres correcciones anteriores sin certificar V1.0. Se contrastan 03 Materia Pendiente, 04 Recuperación por Docente, 05 Promedio de Notas Corrección y 07 Notas de Cofla. Tres regresiones reproducidas (foco al confirmar, representación del umbral y acceso a propiedad de arreglo como materia); se corrigen y se mejora precisión de comentarios y soluciones. 4/4 casos locales, 24 enlaces presentes, 4 soluciones literales, sintaxis; 42 comprobaciones Chrome nuevas, CI/Pages nuevos pendientes. Sin cambio de estructura, distribución, progreso ni aprobaciones humanas. No certificación.

Actualización 28 diciembre: Base exacta `1988ccb944b82c9c2526ba85d90716cc2aba23d0`, árbol `1f786f7d72f08a5e0f205efb7fb20b9996c44a1f` (2010 entradas, sin truncar). [CI 52411765332](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765332) y [Pages 52411765307](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765307) exitosas en ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765332/job/162125283574) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765332/job/162125283577): 179/179 contenido JS, 37 soluciones literales, 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, 107 archivos NODE en enlaces específicos, sintaxis y contrato aprobados. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52411765332/job/162125283237): 1711/1711 JS (incluidas las 60 presentaciones y 23 comprobaciones nuevas de Configuración Segura y Compañeros de Cofla), 2893 Git, 5597 HTML, 7852 homologación, 524 Node y gestor 19/19; cero fallos, errores de navegador y recursos locales faltantes. Inventario, complemento Pedidos, build y deploy aprobados. Se concilian ambas correcciones previas, no la certificación V1.0. Celular Nuevo, Apps Celular Nuevo y Materias y Profesores contrastados individualmente; 5/5 pruebas locales, tres soluciones literales, 18 referencias locales y sintaxis. Se corrigen precondición de acciones premium, correspondencia entre clase y título/feedback, consulta de materias y desplazamiento/foco. Se añaden 5 casos de contenido y 27 de Chrome (siete anchos por actividad). CI/Pages nuevos pendientes. Sin alteración de 129/146, JS 60, Node 8/6/3, rutas, claves, cierres o confirmaciones humanas; no certificación.

Actualización 28 diciembre: Base exacta `1452cce02fbdd605ccea734363373d6a892b6b1a`, árbol `9cf89a61182272344bafb1fd3eae0b3b7fbc145f` (2010 entradas, sin truncar). [CI 52392492817](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492817) y [Pages 52392492990](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492990) exitosas en ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492817/job/162060312359) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492817/job/162060311857): 175/175 contenido JS, 37 soluciones literales, 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, 107 archivos NODE incluidos en enlaces específicos, sintaxis y contratos aprobados. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52392492817/job/162060312233): 1688/1688 JS (60 presentaciones y los 32 casos de Calculadora Avanzada y Nota Final Consola incluidos), 2893 Git, 5597 HTML, 7852 homologación, 524 Node y gestor 19/19; cero fallos, errores de navegador y recursos locales faltantes en esos recorridos. Inventario, complemento Pedidos, build y deploy aprobados. Se concilian las dos correcciones anteriores sin certificar V1.0. Configuración Segura y Compañeros de Cofla contrastados individualmente: 4/4 pruebas locales, 2 soluciones literales, 13 enlaces y sintaxis. Se corrigen raíz de perfil ausente, límites inválidos, distinción de fallo HTTP/JSON/red/contrato, origen y respaldo, instrucciones XAMPP y CDN opcional de Axios. CI/Pages nuevos pendientes. Sin alteración de 129/146, JS 60, Node 8/6/3, rutas, claves, cierres o confirmaciones humanas; no certificación.

Actualización 28 diciembre: Base exacta `2be51e280c5446ffc409e4ea62cd04b2e5e78381`, árbol `6591b50531a5f06988feddfe2601a51d79f3bd05` (2010 entradas, sin truncar). [CI 52384157609](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157609) y [Pages 52384157593](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157593) exitosas. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157609/job/162032003861) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157609/job/162032003469) 169/169 contenido JS, 37 solucionarios exactos, catálogo 146 guías/116 ejercicios/102 proyectos sin errores ni advertencias, enlaces con 107 archivos Node incluidos, sintaxis y contrato. [Chrome real](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52384157609/job/162032003049): 1656/1656 JS, las 60 presentaciones recorridas; Spreadsheet Lite pasa comprobación de 16 proyectos y 21 casos específicos (20 celdas, literal sin HTML, cálculos, ciclo, #REF!, desbordamiento, Enter/Escape, foco, siete anchos, recarga y copia incompatible); regresión a 320 px cerrada con prueba original sin relajar. Git 2893/2893, HTML 5597/5597, homologación 7852/7852, Node 524/524 y gestor nativo aprobados, sin errores de navegador ni recursos locales faltantes. Inventario, complemento Pedidos, build y deploy aprobados para el mismo SHA. Los 16 proyectos JS contrastados individualmente en la serie previa, sin certificar dominio humano ni todo V1.0. Dos ejercicios JS (07 Calculadora Avanzada y 10 Nota Final Consola) corregidos individualmente; 8/8 pruebas locales y 12/12 referencias válidas. Nuevo CI/Pages pendientes. No se alteran 129/146, JS 60, Node 8/6/3 ni confirmaciones o cierres. No certificación V1.0.

Actualización 28 de diciembre: Base exacta `f33ccccdfb191c598f363a461685d22af9113d46`, árbol `b47be6c66f0fc9f2c6a0a8079f7b8dea7fdfdbaf` (2009 entradas, sin truncar). [CI 52372185159](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185159) y [Pages 52372185231](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185231) exitosas para ese SHA. [Ubuntu](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185159/job/161990967359) y [Windows](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185159/job/161990967496) 163/163 contenido JS; [Chrome](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52372185159/job/161990967679) 1635/1635 JS, 32 casos nuevos de Kanban (15) y Notes (17), recorrido completo 60 presentaciones, 2893 Git, 5597 HTML, 7852 homologación, 524 Node y 19 gestor, sin errores reportados. Spreadsheet Lite contrastado y corregido individualmente (5/5 local); 37/37 fragmentos de solución exactos después de conciliar Materia Pendiente y comentarios de La LLave Correcta. CI/Pages del nuevo cambio pendientes. Sin cambios en 129/146, JS 60, Node 8/6/3, cierres ni confirmaciones humanas. No certificación V1.0.

Actualización 28 de diciembre: CI/Pages para `13d37f2d9fef88d2b848fe7822ac20c60f1a1f37` exitosas (157/157 contenido JS Ubuntu y Windows, 1603/1603 Chrome JS, 60 presentaciones recorridas, 524/524 compatibilidad Node). Tablero Kanban y Notes Workspace contrastados y corregidos individualmente; 6/6 local, 39 enlaces, dos bloques Bash, sintaxis. Nuevo CI/Pages pendientes; queda Spreadsheet Lite en este bloque. 129/146, JS 60, Node 8/6/3, rutas, claves y cierres preservados. No implica certificación ni validaciones humanas Node.

Actualización 28 de diciembre: CI/Pages para `1e35fb85268dc1f1ad07a0b2db29ca8f8bfd17dd` exitosas, 151/151 contenido JS Ubuntu/Windows, 1570/1570 Chrome JS, 60 presentaciones recorridas, 524/524 compatibilidad Node. GitHub Profile Explorer/Data Analytics Studio corregidos y contrastados 6/6 local, 45 enlaces y dos bloques Bash ejecutados; nuevo CI/Pages pendientes. 129/146, JS 60, Node 8/6/3, rutas, claves y cierres sin cambios. Sigue contraste individual y validaciones humanas Node; no certificación.

Actualización 28 de diciembre: CI/Pages para `482cbac2f5f266e29876481fa2dcf65cc701bb9c` exitosas, 145/145 contenido JS en Ubuntu/Windows, 1535/1535 Chrome JS, 60 presentaciones recorridas y 524/524 compatibilidad Node. Mini E-Commerce/CineSearch corregidos y contrastados 6/6 local, 50 enlaces y dos bloques Bash ejecutados; nuevo CI/Pages pendientes. Sin alteración de 129/146, JS 60 y Node 8/6/3, rutas, claves o cierres. Sigue contraste individual y validaciones humanas Node; no certificación.

Actualización 28 de diciembre: CI/Pages del SHA `1f69d424056257bdd15e67be10b2a942a864e262` exitosas, 140/140 contenido JS Windows/Ubuntu, 1482/1482 Chrome JS, 60 presentaciones recorridas, 524/524 compatibilidad Node. Quiz Técnico/Algorithm Visualizer corregidos y contrastados 5/5 local, 49 enlaces y dos bloques Bash verificados; CI/Pages del nuevo SHA pendientes. 129 módulos/146 guías, JS 60 y Node 8/6/3, claves y cierres preservados. Sigue contraste individual; no certificación.

Actualización 28 de diciembre: CI/Pages del SHA `099d41ce55529e4c7a7b8e2a25e520d205e8f18b` exitosas; 17/17 portada Node, 60/60 presentaciones recorridas JS; 135/135 contenido JS en Windows/Ubuntu, 1440/1440 comprobaciones Chrome JS. Finanzas APP (05) y Appointment Scheduler (06) corregidos y contrastados 5/5 local, 47 enlaces resueltos y dos bloques Bash ejecutados; CI/Pages del nuevo SHA pendientes. 129/146, JS 60, Node 8/6/3, claves y cierres preservados. Continúa contraste individual; no certificación ni pull definitivo.

Actualización 28 de diciembre: NODE-M11-CONFIGURACION-02 conciliado con CI/Pages exitosas del SHA `eb803baf81865a87a53148555d374aba504a415b`. Numeración de las 17 presentaciones Node contrastada 17/17; doce portadas corregidas sin alterar contenidos. Proyectos 03 Student Manager y 04 Inventory Manager con guías/rúbricas específicas, modelos y adaptadores validados 3/3 local, 46 enlaces resueltos; nueva CI/Pages pendientes. 129 módulos, 146 guías de catálogo, 60 JS, 17 Node 8/6/3, rutas históricas y claves de progreso sin cambios. Cierres administrativos Git/HTML/CSS y confirmaciones humanas de JS intactos. Pendientes: contraste individual de restantes proyectos/actividades, validaciones humanas exclusivas Node (Narrador, depurador y dominio), y demás obligaciones V1.0 que aún no tengan evidencia específica. No solicitar pull definitivo ni declarar cierre hasta acreditar las obligaciones aplicables.

Actualización 28 de diciembre (NODE-M11-CONFIGURACION-01): en `6cfa04bfe2ed1bc15348fd932abfbc63acdc6cb2` CI/Pages exitosas para Calculator Pro/RPG, 132/132 Windows y Ubuntu, 1400/1400 Chrome JS con 60 presentaciones efectivas. Once guías Node actualizadas en requisitos/objetivos/recomendación LTS, M11 Process guía/presentación/simulador/práctica literal corregidos; 6/6 pruebas locales y paridad offline de las 17 guías. Nuevas CI/Pages aún por verificar. 129 módulos, 146 guías, 60 JS y Node 8/6/3 sin cambios, actas y cierres anteriores preservados. Ver [matriz Node](MATRIZ_PEDAGOGICA_NODE.md), AUDITORIAS y TAREAS. No certificación.

Actualización 28 de diciembre (JS-FUNDAMENTOS-PROYECTOS-01): CI/Pages exitosas en `f5b30e67039adb01af5a869a2b5e00d280c23079`, PWA/Lab12 conciliados, Windows/Ubuntu 129/129 y Chrome JS 1364/1364, las 60 presentaciones recorridas. Calculator Pro y Object-Oriented RPG: corrección funcional y pedagógica contrastada 3/3 local, dos ejemplos literales y 37 enlaces locales. CI/Pages nuevos pendientes. No alteración de módulos, guías de catálogo ni actas; quedan otros proyectos/actividades y validaciones humanas Node. [Matriz JS](MATRIZ_PEDAGOGICA_JS.md).

Actualización 28 de diciembre (JS-AVANZADO-ACTIVIDADES-02): Lab 12 de `b427182b8c8230a5e41aee0a83e50c35e1c89acc` conciliado con CI/Pages exitosas, 127/127 contenido JS Windows/Ubuntu y 1323/1323 Chrome JS (32 casos nuevos Lab 12). Proyecto 16 PWA actualizado técnicamente y con guía, rúbrica y solución; Lab 12 precarga los cinco iconos. Pruebas dirigidas locales 4/4; CI/Pages del nuevo SHA pendientes. Sin alteración de 129 módulos, 146 guías, 60 JS, 17 Node ni actas humanas. No se acredita certificación integral. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md).

Actualización 27 de diciembre (JS-AVANZADO-ACTIVIDADES-01): M58–60 conciliados en CI/Pages exitosas de `576e6868d7cb81c2fc72ecfe9d503cc838dc520d`, 125/125 pruebas de contenido Windows/Ubuntu, 1291/1291 Chrome JS y 45/45 específicas M58–60. Lab 12 pasa de modelo exclusivo a práctica nativa y solución ejecutable, dos pruebas dirigidas locales; CI/Pages de esta modificación por verificar. Se conservan los 129 módulos, 146 guías, 60 módulos JS, 17 Node y las rutas de actividad. Aún no se acredita cierre pedagógico integral ni validaciones humanas Node. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md).

Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-17): M57 conciliado con CI/Pages exitosas de `6f8b0cd431e909b072b000abc69b2bd0bb860750`, 121/121 contenido JS en Windows y Ubuntu, 1246/1246 Chrome JS y 20/20 M57. M58–60: corrección contrastada localmente en 3/3 pruebas dirigidas, 10 láminas y tres preguntas por módulo, solución literal, edición, guía y paridad offline; CI/Pages del nuevo SHA pendientes. Las 60 presentaciones registradas no acreditan por sí solas todas las actividades ni dominio; continúan Lab 12, Offline Productivity PWA, actividades y validaciones humanas Node. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md).

Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-16): CI/Pages exitosas en `84e8eaf9a2108c26d75fbbf1d1b41925390a0020`, 19/19 Chrome M56, 1226/1226 JS y 118/118 contenido en ambos sistemas. M57 contrastado y corregido localmente: control observado, alcance y caché propios, PING/PONG y sonda, retirada, modelo, documentación y evaluación; CI/Pages del SHA nuevo pendientes. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). Sin acreditación de dominio.

Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-15): CI/Pages exitosas en `e81ec21d7f8da2c862b6d59893e8b5310e63851d`, M55/31C 24/24 Chrome, 1207/1207 JS y 114/114 contenido en ambos sistemas. M56 Cache contrastado y corregido localmente: aislamiento de almacenes, ausencia y bool, modo real/modelo, errores, editor, guía/lector, proyectos y soluciones; CI/Pages del SHA nuevo pendientes. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). No acredita dominio.


Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-14): CI/Pages exitosas en `fcb176415c97c8991006b191d3d81da8f586cca3`, M54 18/18 Chrome, 1183/1183 JS y 111/111 contenido en ambos sistemas. M55 Web Workers y ejercicio 31C contrastados y corregidos localmente: protocolo, precisión, cancelación, URL temporal, errores, distinción de modos, guía/lector y solución literal; CI/Pages del nuevo SHA pendientes. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). No acredita dominio.


Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-13): M52 y M53 con CI/Pages exitosas, M53 18/18 Chrome, 1165/1165 JS y 108/108 contenido en ambos sistemas en `738da379817f69f17863dccdbaf62492aef966c0`. M54 Notifications corregido y contrastado localmente; CI/Pages del nuevo SHA pendientes. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). No acredita dominio.

Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-10B): `b66c9af6cb97202d44c515ddfa9e4b03f207b65e`, Pages exitosa, 100/100 contenido JS en Windows y Ubuntu; CI fallida por desbordamiento a 320 px del ejercicio M51. Dashboard y casos de transacción, aislamiento y persistencia aprobados; no se acredita cierre del bloque. Corrección CSS y refuerzo de prueba publicados conjuntamente, nuevo CI/Pages pendientes. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md).
Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-10): CI/Pages exitosas `72eea43f4c04a4b3e2e7b9f2d9156e75d8a5dac3`, M50 35/35 y JS Chrome 1087/1087. M51 IndexedDB y ejercicio 25 contrastados y corregidos localmente: aislamiento de datos, transacciones, aborto, texto literal, CRUD, guía y solucionario; CI/Pages del SHA nuevo pendientes. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). No acredita dominio.

Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-09): CI/Pages exitosas de `3f214974f09c037ed001bfe2daa1b6fab69f703c`, M49 32/32 y JavaScript Chrome 1052/1052, 60 módulos. M50 Cookies y ejercicio 30 corregidos y contrastados localmente: ámbito, caducidad, atributos, aislamiento de datos y confirmación observable, guía/lector y solucionario; nuevo CI/Pages pendientes. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). No acredita dominio.

Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-08): CI/Pages exitosas en `e027e170554fa9f7bb28101a5c83ccd35968ec7c`, 15/15 pruebas M48 y 1020 verificaciones JS Chrome. M49 Web Storage, ejercicio 27 y Lab 09 contrastados: protección de las claves, modelo separado de nativo, tipos/errores, recuperación y borrado selectivo, guía, práctica y solución. 4/4 nuevas pruebas locales; nuevo CI/Pages pendientes. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). No acredita dominio.

Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-07): M47 validado individualmente (28/28) y 60/60 carruseles/532 láminas reconstruidas por Chrome en `8c779008105bdbc871f7d956d396bfd443dc0b46`. M48 Canvas contrastado localmente: coordenadas, rutas y segmentos, alternativa por teclado, animación por tiempo y guía/lector. CI/Pages del SHA nuevo pendientes; ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). No acredita dominio.

Actualización 27 de diciembre (JS-AVANZADO-CONTENIDO-06): M46 y su lector con evidencia CI/Pages del SHA `8e4ae1f7a21743d7d4a4bea8843c3d1837924102`; M47 FileReader con estado, errores, lectura real y simulada, seguridad, teclado y guía/solución contrastadas localmente. Las pruebas del carrusel visible de 60 módulos y M47 se ejecutarán en CI del SHA nuevo. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md); no acredita dominio.

Actualización 26 de diciembre (JS-AVANZADO-CONTENIDO-04): M45 Geolocalización con práctica simulada aislada, alternativas de permiso, rastreo controlado, guía y fuentes específicas; CI/Pages del SHA nuevo pendientes. M44/31B validados individualmente en Chrome sobre la base indicada en la matriz JS. No acredita dominio ni amplía estándar.

Actualización 26 de diciembre (JS-AVANZADO-CONTENIDO-03): M44 Historial y ejercicio 31B contrastados en contenido, modelo aislado frente a API nativa, ruta, estado, prerrequisitos y solución literal. Evidencia y CI de base M42–43 en [MATRIZ_PEDAGOGICA_JS.md](MATRIZ_PEDAGOGICA_JS.md); nuevo CI/Pages por confirmar. No modifica el estándar ni acredita dominio.

Actualización 26 de diciembre (M42–43): guías, presentaciones y ejercicio 31A Medios y Visibilidad con prerrequisitos, sensor/modelo, laboratorio, ayudas y solución, referencias específicas y pruebas de contenido. Ver JS-AVANZADO-CONTENIDO-02 en [matriz JS](MATRIZ_PEDAGOGICA_JS.md). Localiza evidencia, no certifica dominio.

Actualización 26 de diciembre (avance M41): guía y presentación Memoización, laboratorio LRU, objetivos/prerrequisitos, prácticas, soluciones y referencias específicos; ver JS-AVANZADO-CONTENIDO-01. Localiza evidencia, no certifica dominio.

Actualización 26 de diciembre (bloque 11): M39–M40 con prerrequisitos, objetivos, laboratorio ejecutable, ayudas y soluciones, fuentes específicas, dependencia opcional y migración verificada. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md), JS-INTERMEDIO-CONTENIDO-11. Localiza evidencia, no certifica dominio.

Inventario para la revisión V1.0. Cada título enlaza a la presentación y cada guía a su fuente. Las columnas localizan evidencia para la revisión humana. Una coincidencia no certifica el dominio y una ausencia requiere inspección antes de abrir un hallazgo. Se preservan los cierres anteriores.

Actualización 26 de diciembre (bloque 08): M28–M32 incorporan requisitos, objetivos, prácticas y soluciones contrastadas (incluidos tres ejercicios vinculados), referencias específicas y distinción de ampliaciones. Ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md); localiza evidencia, no certifica dominio.

Actualización 26 de diciembre (bloque 07): M23–M27 incluyen prerrequisitos, objetivos, laboratorio reproducible, retos, soluciones y referencias; ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). Localiza evidencia, no certificación.

Actualización 26 de diciembre (bloque 06): M19–M22 incluyen prerrequisitos específicos, objetivos, laboratorio, soluciones y referencias; ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md). Se contrasta contenido y pruebas; los indicadores localizan evidencia, no certifican dominio.

Actualización 26 de diciembre (bloque 05): M17 DevTools con sus seis guías y M18 DOM incluyen requisitos, objetivos, laboratorio, solución y referencias; ver [matriz](MATRIZ_PEDAGOGICA_JS.md). Localización de evidencias, no certificación.

Actualización 26 de diciembre (bloque 04): JS M13–M16 y complementos CADENAS y OBJETOS Y DESESTRUCTURACION explicitan prerrequisitos, diagnóstico, laboratorios y referencias oficiales; ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md), JS-FUNDAMENTOS-CONTENIDO-04. Son localizadores de evidencia, no certificación.

Actualización 26 de diciembre (bloque 03): JS M09–M12 y complemento ARRAYS_METHODS incluyen objetivos, prácticas y soluciones, referencias y casos reproducibles; ver [matriz JS](MATRIZ_PEDAGOGICA_JS.md), JS-FUNDAMENTOS-CONTENIDO-03. Las columnas siguen siendo evidencia de localización, no certificación.

Actualización 26 de diciembre: JS M06–M08 incorporan prerrequisitos explícitos y ejercicios/soluciones contrastados; los resultados individuales están en [MATRIZ_PEDAGOGICA_JS.md](MATRIZ_PEDAGOGICA_JS.md), JS-FUNDAMENTOS-CONTENIDO-02. No es cierre por inventario.

Se buscó una mención de prerrequisitos, ejemplos de código delimitados por tres acentos graves, diagnóstico de errores, una actividad y una referencia externa en cada guía. La práctica puede estar en otra página. Los nombres de los apartados varían entre cursos.

## GIT y GITHUB

| Módulo | Fuente | Requisitos previos | Código | Diagnóstico | Actividad | URL externa |
|---|---|---|---|---|---|---|
| [01. Introducción y Configuración Git](../../GIT%20y%20GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/INTRODUCCION%20Y%20CONFIGURACION.md) | Sí | Sí | Sí | Sí | Sí |
| [02. Primer Repositorio y Commits](../../GIT%20y%20GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/PRIMER%20REPOSITORIO.md) | Sí | Sí | Sí | Sí | Sí |
| [03. Repositorios Remotos y GitHub](../../GIT%20y%20GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/REMOTOS%20Y%20GITHUB.md) | Sí | Sí | Sí | Sí | Sí |
| [04. Ramas y Merge](../../GIT%20y%20GITHUB/Fundamentos/04-ramas-y-merge/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/RAMAS%20Y%20MERGE.md) | Sí | Sí | Sí | Sí | Sí |
| [05. Resolución de Conflictos](../../GIT%20y%20GITHUB/Intermedio/05-resolucion-de-conflictos/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/RESOLUCION%20DE%20CONFLICTOS.md) | Sí | Sí | Sí | Sí | Sí |
| [06. Deshacer Cambios y Stash](../../GIT%20y%20GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/DESHACER%20Y%20STASH.md) | Sí | Sí | Revisar | Sí | Sí |
| [07. Rebase e Historial Limpio](../../GIT%20y%20GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/REBASE%20E%20HISTORIAL.md) | Sí | Sí | Sí | Sí | Sí |
| [08. Pull Requests y Colaboración](../../GIT%20y%20GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/PULL%20REQUESTS.md) | Sí | Sí | Sí | Sí | Sí |
| [09. Flujos de Trabajo y Versionado](../../GIT%20y%20GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/FLUJOS%20Y%20VERSIONADO.md) | Sí | Sí | Sí | Sí | Sí |
| [10. Git avanzado](../../GIT%20y%20GITHUB/Avanzado/10-git-avanzado/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/GIT%20AVANZADO.md) | Sí | Sí | Sí | Sí | Sí |
| [11. Seguridad y buenas prácticas](../../GIT%20y%20GITHUB/Avanzado/11-seguridad-y-buenas-practicas/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/SEGURIDAD%20Y%20BUENAS%20PRACTICAS.md) | Sí | Sí | Sí | Sí | Sí |
| [12. GitHub Actions y CI/CD](../../GIT%20y%20GITHUB/Avanzado/12-github-actions-y-ci/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/GITHUB%20ACTIONS%20Y%20CI.md) | Sí | Sí | Sí | Sí | Sí |
| [13. Funcionamiento interno de Git](../../GIT%20y%20GITHUB/Avanzado/13-funcionamiento-interno/index.html) | [Guía](../../GIT%20y%20GITHUB/Documentacion/apuntes/FUNCIONAMIENTO%20INTERNO.md) | Sí | Sí | Sí | Sí | Sí |

## HTML

| Módulo | Fuente | Requisitos previos | Código | Diagnóstico | Actividad | URL externa |
|---|---|---|---|---|---|---|
| [01. Introducción al desarrollo web](../../HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html) | [Guía](../../HTML/Documentacion/apuntes/01-introduccion-desarrollo-web.md) | Sí | Sí | Sí | Sí | Sí |
| [02. Sintaxis y estructura HTML](../../HTML/Fundamentos/02-sintaxis-y-estructura-html/index.html) | [Guía](../../HTML/Documentacion/apuntes/02-sintaxis-y-estructura-html.md) | Sí | Sí | Sí | Sí | Sí |
| [03. Textos y listas](../../HTML/Fundamentos/03-textos-y-listas/index.html) | [Guía](../../HTML/Documentacion/apuntes/03-textos-y-listas.md) | Sí | Sí | Sí | Sí | Sí |
| [04. Enlaces y rutas](../../HTML/Fundamentos/04-enlaces-y-rutas/index.html) | [Guía](../../HTML/Documentacion/apuntes/04-enlaces-y-rutas.md) | Sí | Sí | Sí | Sí | Sí |
| [05. HTML semántico](../../HTML/Fundamentos/05-html-semantico/index.html) | [Guía](../../HTML/Documentacion/apuntes/05-html-semantico.md) | Sí | Sí | Sí | Sí | Sí |
| [06. Imágenes y figuras](../../HTML/Intermedio/06-imagenes-y-figuras/index.html) | [Guía](../../HTML/Documentacion/apuntes/06-imagenes-y-figuras.md) | Sí | Sí | Sí | Sí | Sí |
| [07. Audio, vídeo e integración](../../HTML/Intermedio/07-audio-video-e-integracion/index.html) | [Guía](../../HTML/Documentacion/apuntes/07-audio-video-e-integracion.md) | Sí | Sí | Sí | Sí | Sí |
| [08. Tablas de datos](../../HTML/Intermedio/08-tablas-de-datos/index.html) | [Guía](../../HTML/Documentacion/apuntes/08-tablas-de-datos.md) | Sí | Sí | Sí | Sí | Sí |
| [09. Formularios y controles](../../HTML/Intermedio/09-formularios-y-controles/index.html) | [Guía](../../HTML/Documentacion/apuntes/09-formularios-y-controles.md) | Sí | Sí | Sí | Sí | Sí |
| [10. Envío y validación nativa](../../HTML/Intermedio/10-envio-y-validacion-nativa/index.html) | [Guía](../../HTML/Documentacion/apuntes/10-envio-y-validacion-nativa.md) | Sí | Sí | Sí | Sí | Sí |
| [11. Interacción nativa](../../HTML/Avanzado/11-interaccion-nativa/index.html) | [Guía](../../HTML/Documentacion/apuntes/11-interaccion-nativa.md) | Sí | Sí | Sí | Sí | Sí |
| [12. Accesibilidad integral](../../HTML/Avanzado/12-accesibilidad-integral/index.html) | [Guía](../../HTML/Documentacion/apuntes/12-accesibilidad-integral.md) | Sí | Sí | Sí | Sí | Sí |
| [13. Metadatos y SEO](../../HTML/Avanzado/13-metadatos-y-seo/index.html) | [Guía](../../HTML/Documentacion/apuntes/13-metadatos-y-seo.md) | Sí | Sí | Sí | Sí | Sí |
| [14. Rendimiento y buenas prácticas](../../HTML/Avanzado/14-rendimiento-y-buenas-practicas/index.html) | [Guía](../../HTML/Documentacion/apuntes/14-rendimiento-y-buenas-practicas.md) | Sí | Sí | Sí | Sí | Sí |
| [15. Validación y publicación web](../../HTML/Avanzado/15-validacion-y-publicacion-web/index.html) | [Guía](../../HTML/Documentacion/apuntes/15-validacion-y-publicacion-web.md) | Sí | Revisar | Sí | Sí | Sí |

## CSS

| Módulo | Fuente | Requisitos previos | Código | Diagnóstico | Actividad | URL externa |
|---|---|---|---|---|---|---|
| [01. Introducción a CSS](../../CSS/Fundamentos/01.%20Inicio/index.html) | [Guía](../../CSS/Documentacion/apuntes/01-introduccion-css.md) | Sí | Sí | Sí | Sí | Sí |
| [02. Selectores y combinadores](../../CSS/Fundamentos/02-selectores-y-combinadores/index.html) | [Guía](../../CSS/Documentacion/apuntes/02-selectores-y-combinadores.md) | Sí | Sí | Sí | Sí | Sí |
| [03. Cascada, especificidad y herencia](../../CSS/Fundamentos/03-cascada-especificidad-herencia/index.html) | [Guía](../../CSS/Documentacion/apuntes/03-cascada-especificidad-herencia.md) | Sí | Sí | Sí | Sí | Sí |
| [04. Colores y unidades](../../CSS/Fundamentos/04-colores-y-unidades/index.html) | [Guía](../../CSS/Documentacion/apuntes/04-colores-y-unidades.md) | Sí | Sí | Sí | Sí | Sí |
| [05. Modelo de caja](../../CSS/Fundamentos/05-modelo-de-caja/index.html) | [Guía](../../CSS/Documentacion/apuntes/05-modelo-de-caja.md) | Sí | Sí | Sí | Sí | Sí |
| [06. Tipografía](../../CSS/Fundamentos/06-tipografia/index.html) | [Guía](../../CSS/Documentacion/apuntes/06-tipografia.md) | Sí | Sí | Sí | Sí | Sí |
| [07. Fondos, bordes y sombras](../../CSS/Fundamentos/07-fondos-bordes-y-sombras/index.html) | [Guía](../../CSS/Documentacion/apuntes/07-fondos-bordes-y-sombras.md) | Sí | Sí | Sí | Sí | Sí |
| [08. Flujo y Display](../../CSS/Intermedio/08-flujo-y-display/index.html) | [Guía](../../CSS/Documentacion/apuntes/08-flujo-y-display.md) | Sí | Sí | Sí | Sí | Sí |
| [09. Posicionamiento](../../CSS/Intermedio/09-posicionamiento/index.html) | [Guía](../../CSS/Documentacion/apuntes/09-posicionamiento.md) | Sí | Sí | Sí | Sí | Sí |
| [10. Pseudoclases y pseudoelementos](../../CSS/Intermedio/10-pseudoclases-y-pseudoelementos/index.html) | [Guía](../../CSS/Documentacion/apuntes/10-pseudoclases-y-pseudoelementos.md) | Sí | Sí | Sí | Sí | Sí |
| [11. Flexbox](../../CSS/Intermedio/11-flexbox/index.html) | [Guía](../../CSS/Documentacion/apuntes/11-flexbox.md) | Sí | Sí | Sí | Sí | Sí |
| [12. Grid](../../CSS/Intermedio/12-grid/index.html) | [Guía](../../CSS/Documentacion/apuntes/12-grid.md) | Sí | Sí | Sí | Sí | Sí |
| [13. Estilos de formularios](../../CSS/Intermedio/13-estilos-de-formularios/index.html) | [Guía](../../CSS/Documentacion/apuntes/13-estilos-de-formularios.md) | Sí | Sí | Sí | Sí | Sí |
| [14. Responsive Design](../../CSS/Intermedio/14-responsive-design/index.html) | [Guía](../../CSS/Documentacion/apuntes/14-responsive-design.md) | Sí | Sí | Sí | Sí | Sí |
| [15. Variables y funciones CSS](../../CSS/Avanzado/15-variables-y-funciones-css/index.html) | [Guía](../../CSS/Documentacion/apuntes/15-variables-y-funciones-css.md) | Sí | Sí | Sí | Sí | Sí |
| [16. Transformaciones](../../CSS/Avanzado/16-transformaciones/index.html) | [Guía](../../CSS/Documentacion/apuntes/16-transformaciones.md) | Sí | Sí | Sí | Sí | Sí |
| [17. Transiciones y animaciones](../../CSS/Avanzado/17-transiciones-y-animaciones/index.html) | [Guía](../../CSS/Documentacion/apuntes/17-transiciones-y-animaciones.md) | Sí | Sí | Sí | Sí | Sí |
| [18. Filtros, máscaras y efectos](../../CSS/Avanzado/18-filtros-mascaras-y-efectos/index.html) | [Guía](../../CSS/Documentacion/apuntes/18-filtros-mascaras-y-efectos.md) | Sí | Sí | Sí | Sí | Sí |
| [19. Container Queries](../../CSS/Avanzado/19-container-queries/index.html) | [Guía](../../CSS/Documentacion/apuntes/19-container-queries.md) | Sí | Sí | Sí | Sí | Sí |
| [20. CSS moderno](../../CSS/Avanzado/20-css-moderno/index.html) | [Guía](../../CSS/Documentacion/apuntes/20-css-moderno.md) | Sí | Sí | Sí | Sí | Sí |
| [21. Arquitectura CSS](../../CSS/Avanzado/21-arquitectura-css/index.html) | [Guía](../../CSS/Documentacion/apuntes/21-arquitectura-css.md) | Sí | Sí | Sí | Sí | Sí |
| [22. Design Systems](../../CSS/Avanzado/22-design-systems/index.html) | [Guía](../../CSS/Documentacion/apuntes/22-design-systems.md) | Sí | Sí | Sí | Sí | Sí |
| [23. Rendimiento y calidad](../../CSS/Avanzado/23-rendimiento-y-calidad/index.html) | [Guía](../../CSS/Documentacion/apuntes/23-rendimiento-y-calidad.md) | Sí | Sí | Sí | Sí | Sí |
| [24. Publicación web](../../CSS/Avanzado/24-publicacion-web/index.html) | [Guía](../../CSS/Documentacion/apuntes/24-publicacion-web.md) | Sí | Sí | Sí | Sí | Sí |

## JAVASCRIPT

| Módulo | Fuente | Requisitos previos | Código | Diagnóstico | Actividad | URL externa |
|---|---|---|---|---|---|---|
| [01. Variables, scope y tipos](../../JAVASCRIPT/Fundamentos/01.%20Variables/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/VARIABLES.md) | Revisar | Sí | Sí | Sí | Sí |
| [02. Operadores](../../JAVASCRIPT/Fundamentos/02.%20Operadores/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/OPERADORES.md) | Revisar | Sí | Sí | Sí | Sí |
| [03. Concatenación](../../JAVASCRIPT/Fundamentos/03.%20Concatenacion/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONCATENACION.md) | Revisar | Sí | Sí | Sí | Sí |
| [04. Consola y depuración](../../JAVASCRIPT/Fundamentos/12.%20Console.log/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONSOLE.LOG.md) | Revisar | Sí | Sí | Sí | Sí |
| [05. Modo estricto](../../JAVASCRIPT/Fundamentos/01.%20Modo%20Estricto/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/MODO%20ESTRICTO.md) | Sí | Sí | Sí | Sí | Sí |
| [06. Condicionales](../../JAVASCRIPT/Fundamentos/04.%20Condicionales/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONDICIONALES.md) | Sí | Sí | Sí | Sí | Sí |
| [07. Switch](../../JAVASCRIPT/Fundamentos/07.%20Switch/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/SWITCH.md) | Sí | Sí | Sí | Sí | Sí |
| [08. Operador ternario](../../JAVASCRIPT/Fundamentos/02.%20Operador%20Ternario/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/OPERADOR%20TERNARIO.md) | Sí | Sí | Sí | Sí | Sí |
| [09. Arrays](../../JAVASCRIPT/Fundamentos/05.%20Arrays/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/ARRAYS.md) | Sí | Sí | Sí | Sí | Sí |
| [10. Bucles](../../JAVASCRIPT/Fundamentos/06.%20Bucles/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/BUCLES.md) | Sí | Sí | Sí | Sí | Sí |
| [11. For](../../JAVASCRIPT/Fundamentos/07.%20For/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/FOR.md) | Sí | Sí | Sí | Sí | Sí |
| [12. Funciones](../../JAVASCRIPT/Fundamentos/08.%20Funciones/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES.md) | Sí | Sí | Sí | Sí | Sí |
| [13. Funciones flecha](../../JAVASCRIPT/Fundamentos/03.%20Funciones%20Flecha/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES%20FLECHA.md) | Sí | Sí | Sí | Sí | Sí |
| [14. Cadenas y métodos](../../JAVASCRIPT/Fundamentos/10.%20Cadenas%28Metodos%29/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/METODOS%20DE%20CADENA.md) | Sí | Sí | Sí | Sí | Sí |
| [15. Objeto Math](../../JAVASCRIPT/Fundamentos/11.%20Math/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/MATH.md) | Sí | Sí | Sí | Sí | Sí |
| [16. Programación orientada a objetos](../../JAVASCRIPT/Fundamentos/09.%20POO/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/POO.md) | Sí | Sí | Sí | Sí | Sí |
| [17. Herramientas DevTools](../../JAVASCRIPT/Fundamentos/20.%20Pesta%C3%B1as%20DevTools/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTA%C3%91A%20CONSOLA.md) | Sí | Sí | Sí | Sí | Sí |
| [18. DOM](../../JAVASCRIPT/Fundamentos/13.%20Dom/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/DOM.md) | Sí | Sí | Sí | Sí | Sí |
| [19. Eventos](../../JAVASCRIPT/Intermedio/06.%20Eventos/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/EVENTOS.md) | Sí | Sí | Sí | Sí | Sí |
| [20. Prototipos](../../JAVASCRIPT/Intermedio/04.%20Prototipos/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/PROTOTIPOS.md) | Sí | Sí | Sí | Sí | Sí |
| [21. Objeto Date](../../JAVASCRIPT/Intermedio/06.%20Objeto%20Date/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO%20DATE.md) | Sí | Sí | Sí | Sí | Sí |
| [22. Try/catch y errores](../../JAVASCRIPT/Intermedio/08.%20Try-Catch/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/TRY-CATCH.md) | Sí | Sí | Sí | Sí | Sí |
| [23. Expresiones regulares](../../JAVASCRIPT/Intermedio/14.%20Expresiones%20Regulares/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/EXPRESIONES%20REGULARES.md) | Sí | Sí | Sí | Sí | Sí |
| [24. Window](../../JAVASCRIPT/Intermedio/01.%20Window/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/WINDOW.md) | Sí | Sí | Sí | Sí | Sí |
| [25. Location](../../JAVASCRIPT/Intermedio/03.%20Location/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/LOCATION.md) | Sí | Sí | Sí | Sí | Sí |
| [26. Screen y Scroll](../../JAVASCRIPT/Intermedio/04.%20Screen%20y%20Scroll/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/SCREEN%20Y%20SCROLL.md) | Sí | Sí | Sí | Sí | Sí |
| [27. Objeto Screen](../../JAVASCRIPT/Intermedio/07.%20Objeto%20Screen/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO%20SCREEN.md) | Sí | Sí | Sí | Sí | Sí |
| [28. Navigator](../../JAVASCRIPT/Intermedio/08.%20Navigator/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO%20NAVIGATOR.md) | Sí | Sí | Sí | Sí | Sí |
| [29. Objetos Barprop](../../JAVASCRIPT/Intermedio/02.%20Objetos%20Barprop/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETOS%20BARPROP.md) | Sí | Sí | Sí | Sí | Sí |
| [30. Resize y Move](../../JAVASCRIPT/Intermedio/05.%20Resize%20y%20Move/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/RESIZE%20Y%20MOVE.md) | Sí | Sí | Sí | Sí | Sí |
| [31. Temporizadores](../../JAVASCRIPT/Intermedio/09.%20Temporizadores/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/TEMPORIZADORES.md) | Sí | Sí | Sí | Sí | Sí |
| [32. Callbacks](../../JAVASCRIPT/Intermedio/10.%20Callbacks/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/CALLBACKS.md) | Sí | Sí | Sí | Sí | Sí |
| [33. Promesas](../../JAVASCRIPT/Intermedio/11.%20Promesas/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/PROMESAS.md) | Sí | Sí | Sí | Sí | Sí |
| [34. Async y await](../../JAVASCRIPT/Intermedio/12.%20Async%20y%20Await/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/ASYNC%20Y%20AWAIT.md) | Sí | Sí | Sí | Sí | Sí |
| [35. Datos estructurados (JSON)](../../JAVASCRIPT/Intermedio/13.%20Datos%20Estructurados%20%28JSON%29/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/DATOS%20ESTRUCTURADOS%20%28JSON%29.md) | Sí | Sí | Sí | Sí | Sí |
| [36. Peticiones HTTP](../../JAVASCRIPT/Intermedio/15.%20Peticiones%20HTTP/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/PETICIONES%20HTTP.md) | Sí | Sí | Sí | Sí | Sí |
| [37. Fetch](../../JAVASCRIPT/Intermedio/17.%20Fetch/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/FETCH.md) | Sí | Sí | Sí | Sí | Sí |
| [38. Ajax (XMLHttpRequest)](../../JAVASCRIPT/Intermedio/16.%20Ajax/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/AJAX.md) | Sí | Sí | Sí | Sí | Sí |
| [39. Librería Axios](../../JAVASCRIPT/Intermedio/18.%20Libreria%20Axios/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/AXIOS.md) | Sí | Sí | Sí | Sí | Sí |
| [40. Código obsoleto](../../JAVASCRIPT/Intermedio/19.%20Codigo%20Obsoleto/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/CODIGO%20OBSOLETO.md) | Sí | Sí | Sí | Sí | Sí |
| [41. Memoización](../../JAVASCRIPT/Avanzado/05.%20Memoization/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/MEMOIZATION.md) | Sí | Sí | Sí | Sí | Sí |
| [42. matchMedia](../../JAVASCRIPT/Avanzado/09.%20Matchmedia/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/MATCHMEDIA.md) | Sí | Sí | Sí | Sí | Sí |
| [43. Visibility Change](../../JAVASCRIPT/Avanzado/10.%20Visibility%20Change/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/VISIBILITY%20CHANGE.md) | Sí | Sí | Sí | Sí | Sí |
| [44. Historial](../../JAVASCRIPT/Avanzado/11.%20Historial/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/HISTORIAL.md) | Revisar | Sí | Sí | Sí | Sí |
| [45. Geolocalización](../../JAVASCRIPT/Avanzado/12.%20Geolocalization/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/GEOLOCALIZACI%C3%93N.md) | Revisar | Sí | Sí | Sí | Sí |
| [46. Drag & Drop](../../JAVASCRIPT/Avanzado/13.%20Drag%20%26%20Drop/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/DRAG%20%26%20DROP.md) | Revisar | Sí | Sí | Sí | Sí |
| [47. File Reader](../../JAVASCRIPT/Avanzado/14.%20File%20Reader/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/FILE%20READER.md) | Revisar | Sí | Sí | Sí | Sí |
| [48. Canvas](../../JAVASCRIPT/Avanzado/15.%20Canvas/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/CANVAS.md) | Sí | Sí | Sí | Sí | Sí |
| [49. Local Storage](../../JAVASCRIPT/Avanzado/16.%20Local%20Storage/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/LOCALSTORAGE.md) | Revisar | Sí | Sí | Sí | Revisar |
| [50. Cookies](../../JAVASCRIPT/Avanzado/17.%20Cookies/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/COOKIES.md) | Revisar | Sí | Sí | Sí | Revisar |
| [51. IndexedDB](../../JAVASCRIPT/Avanzado/18.%20IndexedDB/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/INDEXEDDB.md) | Revisar | Sí | Sí | Sí | Sí |
| [52. Intersection Observer](../../JAVASCRIPT/Avanzado/19.%20Intersection%20Observer/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/INTERSECTION%20OBSERVER.md) | Revisar | Sí | Sí | Sí | Sí |
| [53. APIs](../../JAVASCRIPT/Avanzado/20.%20Apis/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/APIs.md) | Revisar | Sí | Sí | Sí | Sí |
| [54. Notifications](../../JAVASCRIPT/Avanzado/22.%20Notifications/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/NOTIFICATIONS.md) | Revisar | Sí | Sí | Sí | Sí |
| [55. Web Workers](../../JAVASCRIPT/Avanzado/23.%20Web%20Workers/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/WEB%20WORKERS.md) | Revisar | Sí | Sí | Sí | Sí |
| [56. Cache](../../JAVASCRIPT/Avanzado/21.%20Cache/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/CACHE.md) | Revisar | Sí | Sí | Sí | Sí |
| [57. Service Workers](../../JAVASCRIPT/Avanzado/24.%20Service%20Workers/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Avanzado/SERVICE%20WORKERS.md) | Revisar | Sí | Sí | Sí | Sí |
| [58. Actualización inmutable de objetos](../../JAVASCRIPT/Avanzado/58.%20Copias%20y%20referencias/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Fundamentos/OBJETOS%20Y%20DESESTRUCTURACION.md) | Sí | Sí | Sí | Sí | Revisar |
| [59. Módulos ES y cierres léxicos](../../JAVASCRIPT/Avanzado/59.%20Modulos%20y%20cierres/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/MODULOS%20ES%20Y%20ESTADO.md) | Sí | Sí | Sí | Sí | Revisar |
| [60. Pruebas de comportamiento y dependencias](../../JAVASCRIPT/Avanzado/60.%20Pruebas%20de%20comportamiento/index.html) | [Guía](../../JAVASCRIPT/Documentacion/apuntes/Intermedio/TESTING%20Y%20ARQUITECTURA.md) | Sí | Sí | Sí | Sí | Revisar |

## NODE

Contraste de referencias en el SHA `e1a39802e4a7f93bddbb9fcccff616003d314ada` (25 de diciembre de 2026): las 17 guías contienen al menos una URL de documentación oficial. Se actualiza solo esa columna, por presencia comprobada en los Markdown; no se acredita vigencia remota de cada URL, precisión semántica ni dominio. Las 17 fuentes coincidían exactamente con el lector offline.

| Módulo | Fuente | Requisitos previos | Código | Diagnóstico | Actividad | URL externa |
|---|---|---|---|---|---|---|
| [01. Introducción](../../NODE/Principiante/01.%20Introduccion/index.html) | [Guía](../../NODE/Documentacion/apuntes/INTRODUCCION.md) | Sí | Sí | Sí | Sí | Sí |
| [02. Fundamentos](../../NODE/Principiante/02.%20Fundamentos/index.html) | [Guía](../../NODE/Documentacion/apuntes/FUNDAMENTOS.md) | Sí | Sí | Sí | Sí | Sí |
| [03. Instalación](../../NODE/Principiante/03.%20Instalacion/index.html) | [Guía](../../NODE/Documentacion/apuntes/INSTALACION.md) | Sí | Sí | Sí | Sí | Sí |
| [04. REPL](../../NODE/Principiante/04.%20REPL/index.html) | [Guía](../../NODE/Documentacion/apuntes/REPL.md) | Sí | Sí | Sí | Sí | Sí |
| [05. JavaScript moderno](../../NODE/Principiante/05.%20JavaScriptModerno/index.html) | [Guía](../../NODE/Documentacion/apuntes/JAVASCRIPT%20MODERNO.md) | Sí | Sí | Sí | Sí | Sí |
| [06. Módulos](../../NODE/Principiante/06.%20Modulos/index.html) | [Guía](../../NODE/Documentacion/apuntes/MODULOS.md) | Sí | Sí | Sí | Sí | Sí |
| [07. npm](../../NODE/Principiante/07.%20NPM/index.html) | [Guía](../../NODE/Documentacion/apuntes/NPM.md) | Sí | Sí | Sí | Sí | Sí |
| [08. JSON](../../NODE/Principiante/08.%20JSON/index.html) | [Guía](../../NODE/Documentacion/apuntes/JSON.md) | Sí | Sí | Sí | Sí | Sí |
| [09. Asincronía](../../NODE/Intermedio/09.%20Asincronia/index.html) | [Guía](../../NODE/Documentacion/apuntes/ARQUITECTURA%20INTERNA%20ASINCRONIA.md) | Sí | Sí | Sí | Sí | Sí |
| [10. Archivos nativos](../../NODE/Intermedio/10.%20ArchivosNativos/index.html) | [Guía](../../NODE/Documentacion/apuntes/ARCHIVOS%20NATIVOS.md) | Sí | Sí | Sí | Sí | Sí |
| [11. Process](../../NODE/Intermedio/11.%20Process/index.html) | [Guía](../../NODE/Documentacion/apuntes/PROCESS.md) | Sí | Sí | Sí | Sí | Sí |
| [12. Eventos y Streams](../../NODE/Intermedio/12.%20EventosStreams/index.html) | [Guía](../../NODE/Documentacion/apuntes/EVENTOS%20Y%20STREAMS.md) | Sí | Sí | Sí | Sí | Sí |
| [13. Criptografía y seguridad](../../NODE/Intermedio/13.%20CryptoSeguridad/index.html) | [Guía](../../NODE/Documentacion/apuntes/CRYPTO%20Y%20SEGURIDAD.md) | Sí | Sí | Sí | Sí | Sí |
| [14. HTTP y APIs](../../NODE/Intermedio/14.%20HttpApi/index.html) | [Guía](../../NODE/Documentacion/apuntes/HTTP%20Y%20APIS.md) | Sí | Sí | Sí | Sí | Sí |
| [15. Testing](../../NODE/Avanzado/15.%20Testing/index.html) | [Guía](../../NODE/Documentacion/apuntes/TESTING.md) | Sí | Sí | Sí | Sí | Sí |
| [16. Autenticación y JWT](../../NODE/Avanzado/16.%20AutenticacionJWT/index.html) | [Guía](../../NODE/Documentacion/apuntes/AUTENTICACION%20Y%20JWT.md) | Sí | Sí | Sí | Sí | Sí |
| [17. Despliegue y producción](../../NODE/Avanzado/17.%20DespliegueProduccion/index.html) | [Guía](../../NODE/Documentacion/apuntes/DESPLIEGUE%20Y%20PRODUCCION.md) | Sí | Sí | Sí | Sí | Sí |

## Contraste con el catálogo de JavaScript

La ausencia de un encabezado en la guía no implica falta de ruta. El catálogo conserva los identificadores de los apuntes originales para evitar romper enlaces. La primera guía abre el curso. Las otras 59 tienen dependencias registradas. Los módulos de aplicación 58 a 60 reutilizan tres apuntes de niveles previos. Sus prácticas añaden actualización inmutable, aislamiento de estado y pruebas de límites.

| Presentación | Apuntes previos según el catálogo |
|---|---|
| 01. Variables, scope y tipos | Inicio del curso |
| 02. Operadores | 01. Variables, scope y tipos |
| 03. Concatenación | 01. Variables, scope y tipos, 02. Operadores |
| 04. Consola y depuración | 01. Variables, scope y tipos |
| 05. Modo estricto | 01. Variables, scope y tipos, 04. Consola y depuración |
| 06. Condicionales | 02. Operadores |
| 07. Switch | 06. Condicionales |
| 08. Operador ternario | 06. Condicionales |
| 09. Arrays | 01. Variables, scope y tipos |
| 10. Bucles | 06. Condicionales, 09. Arrays |
| 11. For | 10. Bucles |
| 12. Funciones | 01. Variables, scope y tipos, 06. Condicionales |
| 13. Funciones flecha | 12. Funciones |
| 14. Cadenas y métodos | 03. Concatenación |
| 15. Objeto Math | 02. Operadores, 12. Funciones |
| 16. Programación orientada a objetos | 09. Arrays, 12. Funciones |
| 17. Herramientas DevTools | 04. Consola y depuración |
| 18. DOM | 03. Concatenación, 12. Funciones, 16. Programación orientada a objetos |
| 19. Eventos | 18. DOM |
| 20. Prototipos | 16. Programación orientada a objetos |
| 21. Objeto Date | 12. Funciones, 16. Programación orientada a objetos |
| 22. Try/catch y errores | 06. Condicionales, 12. Funciones |
| 23. Expresiones regulares | 14. Cadenas y métodos |
| 24. Window | 18. DOM |
| 25. Location | 24. Window |
| 26. Screen y Scroll | 24. Window, 18. DOM |
| 27. Objeto Screen | 26. Screen y Scroll |
| 28. Navigator | 24. Window, 22. Try/catch y errores (APIs asíncronas como ampliación M33–34) |
| 29. Objetos Barprop | 24. Window, 28. Navigator |
| 30. Resize y Move | 19. Eventos, 24. Window, 26. Screen y Scroll, 27. Objeto Screen |
| 31. Temporizadores | 12. Funciones, 19. Eventos, 24. Window |
| 32. Callbacks | 12. Funciones, 19. Eventos, 31. Temporizadores |
| 33. Promesas | 31. Temporizadores, 32. Callbacks, 22. Try/catch y errores |
| 34. Async y await | 33. Promesas, 22. Try/catch y errores (HTTP M36–37 es ampliación) |
| 35. Datos estructurados (JSON) | 09. Arrays, 16. Programación orientada a objetos, 22. Try/catch y errores |
| 36. Peticiones HTTP | 25. Location, 35. Datos estructurados (JSON) |
| 37. Fetch | 33. Promesas, 34. Async y await, 36. Peticiones HTTP |
| 38. Ajax (XMLHttpRequest) | 36. Peticiones HTTP, 19. Eventos |
| 39. Librería Axios | 37. Fetch |
| 40. Código obsoleto | 37. Fetch, 38. Ajax (XMLHttpRequest) |
| 41. Memoización | 12. Funciones, 16. Programación orientada a objetos |
| 42. matchMedia | 19. Eventos, 24. Window |
| 43. Visibility Change | 19. Eventos, 24. Window |
| 44. Historial | 25. Location, 19. Eventos |
| 45. Geolocalización | 28. Navigator, 22. Try/catch y errores |
| 46. Drag & Drop | 19. Eventos, 18. DOM |
| 47. File Reader | 46. Drag & Drop, 22. Try/catch y errores |
| 48. Canvas | 18. DOM, 19. Eventos |
| 49. Local Storage | 35. Datos estructurados (JSON), 22. Try/catch y errores |
| 50. Cookies | 36. Peticiones HTTP |
| 51. IndexedDB | 34. Async y await, 35. Datos estructurados (JSON), 49. Local Storage |
| 52. Intersection Observer | 18. DOM, 19. Eventos, 26. Screen y Scroll |
| 53. APIs | 37. Fetch, 28. Navigator |
| 54. Notifications | 53. APIs, 22. Try/catch y errores |
| 55. Web Workers | 34. Async y await, 22. Try/catch y errores |
| 56. Cache | 37. Fetch, 35. Datos estructurados (JSON) |
| 57. Service Workers | 55. Web Workers, 56. Cache |
| 58. Actualización inmutable de objetos | 16. Programación orientada a objetos |
| 59. Módulos ES y cierres léxicos | 40. Código obsoleto |
| 60. Pruebas de comportamiento y dependencias | 40. Código obsoleto |


### Contraste individual JS · M52 (2026-12-27)

M52: presentación, guía fuente/offline, ejemplo de consola, panel nativo y ejercicio 26 revisados sustantivamente; 6/6 pruebas dirigidas M51–M52 locales, CI/Pages del cambio pendientes. Cierre técnico del bloque condicionado al nuevo SHA. Se conservan 129 módulos (JS 60 y Node 8/6/3), 146 guías y las confirmaciones humanas existentes. Resto M53–60 y actividades siguen abiertos. Ver JS-AVANZADO-CONTENIDO-11.
