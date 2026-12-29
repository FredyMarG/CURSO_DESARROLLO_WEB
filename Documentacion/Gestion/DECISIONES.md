# REGISTRO DE DECISIONES TÉCNICAS Y PEDAGÓGICAS

## NODE-M02-FUNDAMENTOS-NATIVO-01 · 2026-12-29

Base `b572385d9bffd7aa27ca5ed369020026dd8b0f56`: [CI 52545470752](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470752), [Pages 52545470815](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52545470815) exitosas, 11/11 arnés Node (M07 offline), 25/25 histórico, 215/215 JS y Chrome real sin fallos; se concilia M07. En M02 [presentación](../../NODE/Principiante/02.%20Fundamentos/index.html) y [guía](../../NODE/Documentacion/apuntes/FUNDAMENTOS.md) se corrigen conteo 17, contrato de suma/validación, loopback, simulador HTTP y soluciones de los tres niveles, pistas y modalidades; arnés local 14/14, CRLF dirigido 4/4, histórico M02 1/1, paridad 17/17. Evidencia individual y límites en [AUDITORIAS.md](AUDITORIAS.md) (NODE-M02-FUNDAMENTOS-NATIVO-01). Pendiente CI/Pages del nuevo SHA, M08 y contraste obligatorio restante. No altera 8/6/3, JS 60, rutas, progreso, cierres administrativos ni validación humana. No certifica V1.0.

## NODE-M07-NPM-NATIVO-01 · 2026-12-29

Base `550f0cfcb09122e76371fa97b6372e95f9341b59`: [CI 52535693398](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52535693398) y [Pages 52535693491](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/52535693491) exitosas, inventario histórico 25/25 y Chrome real sin fallos; se concilia M12–14. M07 [presentación](../../NODE/Principiante/07.%20NPM/index.html) y [guía](../../NODE/Documentacion/apuntes/NPM.md): ejemplos externos complementarios después de los fundamentos HTTP, laboratorio local de npm/lockfile sin red, pistas y solucionarios completos, precisión de npm ci/SemVer; lector offline 17/17, arnés nativo local 11/11, conservación histórica dirigida 1/1. Evidencia individual y límites en [AUDITORIAS.md](AUDITORIAS.md) (NODE-M07-NPM-NATIVO-01). Pendiente CI/Pages de esta publicación y contraste restante M02/M08; no se cambia la distribución 8/6/3, JS 60, cierres administrativos ni validaciones humanas. No certifica V1.0.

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

## NODE-M11-CONFIGURACION-01 · 2026-12-28

No confundir fechas de introducción de API con rama LTS soportada. Configurar puerto fijo mediante ausencia explícita, formato, entero y rango; solo ausencia de archivo .env se tolera y el entorno externo prevalece. Simulador usa ejemplo literal de diapositiva; preset declara entorno ficticio. Monitor fatal observa sin interceptar terminación; no enseñar exitCode como garantía de detener trabajo activo. Guías y mapa offline sincronizados; preservar curso, distribución, rutas, claves y herramientas complementarias sin nuevos prerrequisitos. Evidencia en AUDITORIAS.

## JS-FUNDAMENTOS-PROYECTOS-01 · 2026-12-28

Calculator Pro: estado de sesión sin almacenamiento persistente, ejecución inmediata (no precedencia), operadores cerrados, conversión explícita y validación de resultados, memoria independiente. RPG: clase de dominio y adaptador separado, mensajes de vida efectiva, progreso nativo y foco tras inhabilitación. Guía/rúbrica con núcleo M12/M16, DOM y cierres posteriores como extensión o ayuda preparada, no prerrequisito. Estilos localizados en academy.css, no hojas propias ni nuevas dependencias. Sin cambio de catálogo, rutas, progreso, actas ni V1.0. Evidencia en AUDITORIAS.

## JS-AVANZADO-ACTIVIDADES-02 · PWA y recarga sin origen · 2026-12-28

Conservar clave de datos `curso_pwa_tasks_v1` y separar caché versionada `curso-pwa-v2`. No instalar automáticamente ni afirmar control/instalación por presencia del registro; no usar coincidencias globales ni prefijos de borrado. Protección de alcance/script, espera de instalación y activación, URLs exactas, retirada solo de versiones propias conocidas; la lista se confirma tras escritura y no se sobrescribe JSON inválido. El reloj utiliza fecha límite, no se persiste. Manifest reutiliza icono local con dimensiones reales 192/512; no acredita oferta de instalación. Lab 12 v2 añade todos los iconos del menú y conserva la base v1. Prueba de origen no disponible separada de red física y de sonda. Mantener navegación, estilos centralizados, curso y estándar sin ampliar alcance.

## JS-AVANZADO-ACTIVIDADES-01 · Lab 12 · 2026-12-27

Mantener el modelo anterior como preparación, sin confundirlo con el uso de API nativa. IndexedDB conserva solo la nota, CacheStorage conserva respuestas HTTP y el worker controla solicitudes tras activarse. No force-activate ni limpieza global; registrar/retirar voluntariamente, proteger alcance/script y evitar retirada durante instalación. La lista exacta de precarga conserva los recursos esenciales propios y compartidos. El usuario comprueba la desconexión total por separado; un HIT no la acredita. Sin ampliar V1.0 ni catálogo. Evidencia diferenciada en AUDITORIAS.

## JS-AVANZADO-CONTENIDO-17 · 2026-12-27

M58: copia selectiva de ramas, no inmutabilidad profunda ni clon universal; M59: separar instancia de módulo de entorno por llamada, URL data fija solo para editor, importación real local y Node como alternativa opcional; M60: contrato explícito de enteros seguros no negativos y proveedor síncrono, error intacto y prueba unitaria separada de integración. Mantener archivos de guía compartidos, no nuevos cursos ni tecnologías, preservar plantilla, rutas, progreso, actas y estándar. Las soluciones y pruebas son verificables, no acreditación automática de dominio. Evidencias y pendientes en AUDITORIAS, TAREAS y matriz JS.

## JS-AVANZADO-CONTENIDO-16 · 2026-12-27

M57: no confundir register, instalación, activación y control. Registro voluntario de ámbito relativo exacto, sin borrar registros ajenos. Worker: waitUntil, espera normal, caché propia y sonda sintética, network-first para recursos conocidos y fallback explícito; nada de limpieza global. PING/PONG real correlacionado y modo modelo separado, retirar solo la práctica propia y explicar recarga. No asumir dominio ni extender V1.0. Evidencia en AUDITORIAS, matriz JS y TAREAS; conserva rutas y claves.

## JS-AVANZADO-CONTENIDO-15 · 2026-12-27

M56: no abrir ni borrar cachés de origen al visitar una lección. La práctica real usa un nombre exclusivo y solo URLs sintéticas propias; el modelo en memoria se selecciona explícitamente; la demostración de consola no toca CacheStorage. No se migra ni elimina `archivos.estaticos` sin comprobar consumidores. Ejemplos de versionado eliminan únicamente nombres propios exactos; match restringido y resultado/errores observables. M57 enseñará la estrategia offline, no se confunde almacenamiento con interceptación. Evidencia y pendientes en AUDITORIAS/matriz JS; conserva rutas, claves, catálogo, actas y V1.0.


## JS-AVANZADO-CONTENIDO-14 · 2026-12-27

M55: conservar el cálculo histórico como análisis de precisión, no carga por defecto. Compartir el protocolo validado entre archivo y Blob local, distinguir modelo síncrono, Worker real y respaldo de 31C; sin código arbitrario ni servidor externo. Liberar recursos en todas las salidas y recuperar estado/foco. Los ajustes CSS pertenecen al simulador en la hoja central y no cambian rutas, plantilla, catálogo ni claves. La comparación de transferencia no acredita rendimiento universal. Evidencias y pendientes en AUDITORIAS y matriz JS.


## JS-AVANZADO-CONTENIDO-10B · 2026-12-27

Corregir el reflujo demostrado del ejercicio 25 de IndexedDB en la hoja central, limitando las reglas al escenario. No ocultar controles ni relajar la comprobación previa; conservar datos y solución. Comprobar consulta, edición larga y cancelación en Chrome a siete anchuras; el fallo no implica reabrir otros cursos. Ver [AUDITORIAS.md](AUDITORIAS.md) y [TAREAS.md](TAREAS.md).
## JS-AVANZADO-CONTENIDO-10 · 2026-12-27

M51: la demostración de terminal no debe abrir las bases del navegador; mantener BD/nombres para el ejercicio y LaboratorioMasterDB/usuarios para el dashboard. Confirmar escritura al completar transacción y renderizar datos en texto. Muestras a demanda, operaciones acotadas y respaldo no ficticio; conservar claves, rutas y plantilla. No ampliar V1.0 ni sustituir validación humana.


## JS-AVANZADO-CONTENIDO-09 · 2026-12-27

M50: separar composición y modelo de terminal, editor de cabecera y API de cookies real por prefijo/ruta. No mostrar ni eliminar claves ajenas; leer de vuelta y diferenciar fallo, ausencia y valor observable. Conservar claves de ejercicio 30 y respaldo histórico file://; la demo no instala rastreadores ni acredita consentimiento real. Cookie Store es ampliación opcional, no requisito. Actualizar referencias de cobertura y prerrequisitos sin cambiar rutas o V1.0.


## JS-AVANZADO-CONTENIDO-08 · 2026-12-27

M49: no ejecutar demostraciones de terminal sobre el Storage nativo al visitar una lección; separar modelo de editor opaco de API real por prefijo de práctica. Nunca ejecutar clear sobre el origen compartido de la academia. Conservar clave histórica `idioma` del ejercicio 27 y `academia_lab06_tareas` del Lab 09; no limpiar antiguas claves genéricas sin comprobar sus consumidores. Aislar el idioma del fragmento que se traduce, reconocer persistencia denegada y mantener la plantilla central. No ampliar V1.0; evidencias en AUDITORIAS/TAREAS.

Actualización 26 de diciembre (JS-AVANZADO-CONTENIDO-03): M44 Historial y ejercicio 31B contrastados en contenido, modelo aislado frente a API nativa, ruta, estado, prerrequisitos y solución literal. Evidencia y CI de base M42–43 en [MATRIZ_PEDAGOGICA_JS.md](MATRIZ_PEDAGOGICA_JS.md); nuevo CI/Pages por confirmar. No modifica el estándar ni acredita dominio.

## JS-AVANZADO-CONTENIDO-02 · 2026-12-26

M42: separar coincidencia real y modelo de ancho, contar transiciones y no inventar resize/change; consulta CSS no acredita dispositivo ni rendimiento nulo. M43: distinguir visibilidad, atención y foco, medir tramos y separar sensor de simulación; intención manual y promesa de play controlada. Ejemplos de consola no modifican el navegador; práctica conjunta sin sondeo, preservar rutas y plantilla. No ampliar V1.0; evidencia en AUDITORIAS/TAREAS.

## JS-AVANZADO-CONTENIDO-01 · 2026-12-26

M41: comparar el mismo argumento, informar límites sin alterar entrada, ejecutar benchmarks a demanda y distinguir tiempo observado de garantía. Contrato explícito de claves y dominio de funciones puras; FIFO no equivale a LRU, WeakMap usa identidad. Mantener actividades, plantilla, progreso y contenidos; no ampliar V1.0. Evidencias en AUDITORIAS/TAREAS.

## JS-INTERMEDIO-CONTENIDO-11 · 2026-12-26

M39: primero criterio HTTP local y Fetch nativo; la biblioteca Axios es complemento, con carga explícita y ejemplos externos optativos. Diferenciar modelo, tráfico real local y tráfico externo; no enviar datos reales. Renderizar cuerpo y errores como texto, no interpretar HTML. M40: refactorizar por contratos y pruebas, distinguir lenguaje/API vigente y deprecated según fuente, no declarar obsoletos var, XHR o concatenación por antigüedad. Mantener auxiliares históricos, progreso y rutas. No se amplía V1.0, no se añaden tecnologías obligatorias; evidencias y alcance en AUDITORIAS y TAREAS.

## JS-INTERMEDIO-CONTENIDO-10 · 2026-12-26

M36–38: separar modelo HTTP de tráfico real, Response local de fetch real, estados XHR de códigos HTTP. GET local real en Ajax Editor, FormData sin transmisión externa y datos literales en DOM; el POST externo es opcional. Lab 08 conserva XHR y Fetch comparables después de M40. Axios se mantiene ampliación M39; no se exige para aprender Fetch. Se preserva estándar V1.0 y anteriores aprobaciones; revisión específica y evidencia en AUDITORIAS/TAREAS.

## JS-INTERMEDIO-CONTENIDO-09 · 2026-12-26

Contenido local, promesas y async/await antes de HTTP real. M35 distingue gramática y contrato de datos; Lab 06 se conserva tras M37. Se corrige la superposición de operaciones por identidad y temporizador cancelable; no se adjudica cancelación genérica a Promise. Se mantienen los auxiliares históricos sin borrar material, y quedan explícitamente fuera de las pruebas de presentación. Se conserva el estándar V1.0 y los cierres y confirmaciones existentes; validación individual y SHA de base en AUDITORIAS/TAREAS.

## JS-INTERMEDIO-CONTENIDO-08 · 2026-12-26

Navigator y BarProp se enseñan como datos reportados y señales con límites, no hardware físico, autenticación, red garantizada o barras observadas. Resize/move es solicitud, no resultado; el ancho simulado no acredita dispositivo. Temporizadores distinguen conteo de callbacks de tiempo medido y limpian tareas al reiniciar o salir. Callbacks se invocan realmente y manejan error y cancelación; se preservan ejemplos de consultas ficticias y orden con Promesas como adelantos opcionales. Se mantienen rutas, progreso, plantilla única y alcance V1.0. Evidencia en [matriz JS](MATRIZ_PEDAGOGICA_JS.md) y [auditorías](AUDITORIAS.md).

## JS-INTERMEDIO-CONTENIDO-07 · 2026-12-26

Patrones constantes ejecutables para RegExp, nunca patrón arbitrario en simulador de validación; URL se analiza y muestra como texto, conserva claves repetidas y se separa de decisión de navegación; popup controlado solo local y modal con reinicio de estado; Screen y DPR son datos reportados, no hardware físico. Los adelantos M31/M42/M44/M52 son opcionales, sin alterar la ruta curricular. Se conserva plantilla, lector offline y alcance V1.0. Evidencias en [matriz JS](MATRIZ_PEDAGOGICA_JS.md) y [auditorías](AUDITORIAS.md).


## JS-INTERMEDIO-CONTENIDO-06 · 2026-12-26

Conservar el patrón de ejecución aislada validado en M13 al corregir M20/M21, sin habilitar same-origin ni acceso al progreso. La comparación de prototipos mide identidad de funciones, no consumo de RAM. M19 registra eventos reales; M22 usa operaciones locales y distingue fallos de datos, de programación y prácticas de red posteriores. Los editores y subpresentaciones conservan sus rutas. No se amplían V1.0 ni las tecnologías obligatorias, no se reabren Git/HTML/CSS ni se transfieren confirmaciones humanas JS a Node. Evidencia individual en [matriz JS](MATRIZ_PEDAGOGICA_JS.md), [auditorías](AUDITORIAS.md) y [tareas](TAREAS.md).

## JS-FUNDAMENTOS-CONTENIDO-05 · 2026-12-26

Rol IA técnica/pedagógica. No usar clear() del origen en las prácticas de almacenamiento. Mantener editor opaco y demostrar Storage mediante controles de clave prefijada, lectura limitada, borrado selectivo y feedback. Network realiza GET local desde HTTP y conserva API externa como complemento opcional. Clasificación de cuatro auxiliares DevTools históricos en [auditoría](AUDITORIAS.md), sin eliminación. No se amplía V1.0.

## JS-FUNDAMENTOS-CONTENIDO-04 · 2026-12-26

Rol IA técnica y pedagógica. Mantener el playground específico de flechas como simulador local, pero ejecutar las expresiones en un marco de origen opaco con `sandbox="allow-scripts"` (sin same-origin) y CSP restrictiva. No se reemplaza la plantilla ni el laboratorio compartido; no se modifica el progreso. No es garantía de aislamiento de CPU ni certificación de seguridad. Corregir datos y contratos de las demás simulaciones sin añadir requisitos a V1.0. Evidencias y pendientes en [matriz JS](MATRIZ_PEDAGOGICA_JS.md), JS-FUNDAMENTOS-CONTENIDO-04.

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

## Orden de ejecución pedagógica — 2026-12-04

Ratificado por el propietario: 1. Git y GitHub (mantener lo aprobado); 2. CSS (completar documentación y prácticas); 3. HTML (pendientes pedagógicos); 4. JavaScript (módulos y proyectos); 5. Node.js (formación backend). Iniciar CSS después del cierre técnico de la plantilla. No implica cambiar la secuencia didáctica de prerrequisitos del portal. Trabajar únicamente en main y conservar el estándar V1.0.

## Ratificación D-001 — 2026-12-04

El propietario solicita trabajar todo desde `main`. Se integra por fast-forward la rama `consolidacion-plantilla-v1` en `main`, de `ca51c4a` a `78aa00d`, conservando 36 commits. PR #2 fusionado. La rama anterior se conserva como respaldo histórico sin nuevos cambios. Esta autorización cambia la rama de trabajo, no los requisitos V1.0 ni la condición de pull seguro. La aprobación de CI y despliegue continúa pendiente.

### Resolución de la integración `9da474f`

Se recupera la cuadrícula común de evaluación con consulta de contenedor de 44 rem. Las comprobaciones de ambos padres forman un recorrido único por módulo. El umbral corresponde al ancho disponible para las preguntas y conserva una columna al reducirse la tarjeta. [Evidencia de la decisión](AUDITORIAS.md#h-106--regresión-de-integración-en-evaluaciones-y-navegador)

La copia versionada conserva `schemaVersion: 1` y añade `gitLocal` como extensión opcional. Las claves Git carecen de un criterio común de antigüedad y se restauran solo cuando están ausentes. La importación conserva así las prácticas existentes y admite reintentos. [Pruebas del respaldo](AUDITORIAS.md#h-097--respaldo-del-progreso-específico-de-git)

## D-001 — Trabajo exclusivo en `main`
- **Fecha:** 2026-11-29
- **Decisión:** Trabajar exclusivamente en `main`. Integrar los commits de las ramas existentes antes de eliminar esas ramas.
- **Motivo:** Autorización explícita del propietario (`"quiero trabajar en main"`).

## D-002 — Conservación e inventario individual de rutas antiguas en `GIT y GITHUB` (`H-003`)
- **Decisión:** Conservar las **`38` rutas de transición** (`13` módulos, `19` ejercicios y `6` proyectos/laboratorios) que redirigen mediante `Recursos/JS/git-route.js` hacia `Fundamentos/`, `Intermedio/`, `Avanzado/` y `Laboratorios/`.
- **Justificación general:** preservan marcadores históricos, enlaces desde guías/ejercicios y claves previas de progreso en `localStorage` sin duplicar contenido (cada archivo mide `~16` líneas). `validate-catalog.py` advierte únicamente sobre las `24` rutas en `Ejercicios/` y `Proyectos/` como recordatorio informativo, sin generar errores.

### Inventario individual de rutas antiguas (`38` entradas)

| Tipo | Ruta antigua (origen) | Destino canónico (`data-git-route`) | Refs. en repo | Propósito y justificación de conservación |
|---|---|---|---:|---|
| Módulo | `GIT y GITHUB/01. Introduccion y Configuracion/index.html` | `../Fundamentos/01-introduccion-y-configuracion/index.html` | 5 | Transición de módulo 01; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/02. Primer Repositorio y Commits/index.html` | `../Fundamentos/02-primer-repositorio-y-commits/index.html` | 5 | Transición de módulo 02; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/03. Repositorios Remotos y GitHub/index.html` | `../Fundamentos/03-repositorios-remotos-y-github/index.html` | 5 | Transición de módulo 03; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/04. Ramas y Merge/index.html` | `../Fundamentos/04-ramas-y-merge/index.html` | 5 | Transición de módulo 04; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/05. Resolucion de Conflictos/index.html` | `../Intermedio/05-resolucion-de-conflictos/index.html` | 5 | Transición de módulo 05; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/06. Deshacer Cambios y Stash/index.html` | `../Intermedio/06-deshacer-cambios-y-stash/index.html` | 5 | Transición de módulo 06; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/07. Rebase e Historial Limpio/index.html` | `../Intermedio/07-rebase-e-historial-limpio/index.html` | 5 | Transición de módulo 07; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/08. Pull Requests y Colaboracion/index.html` | `../Intermedio/08-pull-requests-y-colaboracion/index.html` | 5 | Transición de módulo 08; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/09. Flujos de Trabajo y Versionado/index.html` | `../Intermedio/09-flujos-de-trabajo-y-versionado/index.html` | 5 | Transición de módulo 09; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/10. Git Avanzado/index.html` | `../Avanzado/10-git-avanzado/index.html` | 5 | Transición de módulo 10; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/11. Seguridad y Buenas Practicas/index.html` | `../Avanzado/11-seguridad-y-buenas-practicas/index.html` | 5 | Transición de módulo 11; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/12. GitHub Actions y CI/index.html` | `../Avanzado/12-github-actions-y-ci/index.html` | 5 | Transición de módulo 12; conserva marcadores y enlaces históricos. |
| Módulo | `GIT y GITHUB/13. Funcionamiento Interno/index.html` | `../Avanzado/13-funcionamiento-interno/index.html` | 5 | Transición de módulo 13; conserva marcadores y enlaces históricos. |
| Ejercicio | `GIT y GITHUB/Ejercicios/01. Simulador Terminal Git/index.html` | `../Fundamentos/03-simulador-terminal-git/index.html` | 1 | Enlazado desde apuntes; redirige a ubicación en `Fundamentos`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/02. Resuelve el Conflicto/index.html` | `../Intermedio/09-resolucion-de-conflictos/index.html` | 1 | Enlazado desde apuntes; redirige a ubicación en `Intermedio`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/03. Rescate con Stash y Reset/index.html` | `../Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html` | 1 | Enlazado desde apuntes; redirige a ubicación en `Intermedio`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/04. Rebase y Pull Request/index.html` | `../Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html` | 1 | Enlazado desde apuntes; redirige a ubicación en `Intermedio`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/05. Cherry-Pick y Git Bisect/index.html` | `../Avanzado/15-cherry-pick-y-git-bisect/index.html` | 3 | Enlazado desde apuntes; redirige a ubicación en `Avanzado`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/06. Diagnostico e Internos Git/index.html` | `../Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html` | 2 | Enlazado desde catálogo/apuntes; redirige a `Avanzado`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/07. Configuración de Git/index.html` | `../Fundamentos/01-configuracion-de-git/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/08. Dominio del Staging Area/index.html` | `../Fundamentos/02-dominio-del-staging-area/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/09. Archivos Ignorados y Rastreados/index.html` | `../Fundamentos/04-archivos-ignorados-y-rastreados/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/12. Ramas Divergentes/index.html` | `../Intermedio/08-ramas-divergentes/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/13. Fetch Pull y Push/index.html` | `../Fundamentos/05-fetch-pull-y-push/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/14. Estrategias de Merge/index.html` | `../Intermedio/07-estrategias-de-merge/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/18. Investigación con Blame y Grep/index.html` | `../Avanzado/14-investigacion-con-blame-y-grep/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/19. Comparación de Versiones/index.html` | `../Fundamentos/06-comparacion-de-versiones/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/20. Conventional Commits y SemVer/index.html` | `../Intermedio/13-conventional-commits-y-semver/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/21. Protección de Secretos/index.html` | `../Avanzado/16-proteccion-de-secretos/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/22. Diagnóstico de GitHub Actions/index.html` | `../Avanzado/17-diagnostico-de-github-actions/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/23. Rechazo de Push/index.html` | `../Intermedio/10-rechazo-de-push/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Ejercicio | `GIT y GITHUB/Ejercicios/24. Objetos Internos de Git/index.html` | `../Avanzado/18-objetos-internos-de-git/index.html` | 0 | Conserva URL previa y progreso histórico en `localStorage`. |
| Proyecto | `GIT y GITHUB/Proyectos/02. Simulador de Git Flow/index.html` | `../Intermedio/02-simulador-de-git-flow/index.html` | 3 | Referenciado por historial/apuntes; redirige a `Intermedio`. |
| Proyecto | `GIT y GITHUB/Proyectos/03. Inspector de .gitignore y Conventional Commits/index.html` | `../Fundamentos/01-inspector-de-gitignore-y-conventional-commits/index.html` | 1 | Referenciado por apuntes; redirige a `Fundamentos`. |
| Proyecto | `GIT y GITHUB/Proyectos/04. Centro de Laboratorios Git/index.html` | `../../Laboratorios/index.html` | 1 | Separa el centro de laboratorios de la galería de proyectos. |
| Proyecto | `GIT y GITHUB/Proyectos/05. GitHub Team Collaboration Studio/index.html` | `../Intermedio/03-github-team-collaboration-studio/index.html` | 0 | Conserva ruta histórica hacia proyecto `03` en `Intermedio`. |
| Proyecto | `GIT y GITHUB/Proyectos/06. Git Rescue Center/index.html` | `../Avanzado/04-git-rescue-center/index.html` | 0 | Conserva ruta histórica hacia proyecto `04` en `Avanzado`. |
| Proyecto | `GIT y GITHUB/Proyectos/Flujo GitHub Completo/index.html` | `../Avanzado/05-flujo-github-completo/index.html` | 6 | Enlazado desde apuntes; redirige a proyecto `05` en `Avanzado`. |

## D-003 — No migrar aún herramientas Python (`H-008`)
- **Decisión:** Mantener `scripts/check-links.py`, `scripts/validate-catalog.py`, `scripts/check-frontend-syntax.py` y `scripts/test_validators.py` sin migración a Node.js durante la fase inmediata.

## D-004 — Conteos dinámicos del catálogo (`H-012`)
- **Decisión:** Usar `python -B scripts/validate-catalog.py` como fuente viva de conteo de `catalog.json`.

## D-005 — Retirar los validadores Python (Auditoría 19, H-008 y H-066)

El propietario aprobó la retirada tras la CI dual verde del commit auditado en Linux y Windows. Esta decisión sucede a D-003 y actualiza D-004. El comando vigente para el catálogo es **node scripts/validate-catalog.cjs**. Los validadores y laboratorios se ejecutan con Node.js y la matriz conserva ambos sistemas. Los enlaces a archivos de Python retirados apuntan al commit auditado para preservar el inventario histórico.

## D-006 — Elementos auxiliares y separación futura (Auditoría 23)

El contenido educativo representa lo estudiado hasta el nivel de la actividad. Testing, validadores, automatizaciones e infraestructura de conocimientos posteriores se conservan como apoyo. Después de perfeccionar los cursos se decidirá su traslado o retirada controlada y la separación de la gestión global. La decisión deberá preservar el historial, las evidencias y los controles necesarios. Los conceptos se incorporarán en la etapa de aprendizaje que les corresponda.

## D-007 — Prioridad pedagógica antes del rediseño (Auditoría 23)

El propietario prioriza material, documentación, ejercicios, solucionarios, laboratorios, proyectos, evaluaciones y progresión. Durante el perfeccionamiento se permiten ajustes visuales necesarios para funcionalidad, accesibilidad, legibilidad y coherencia. El rediseño integral comienza después de aprobar todos los cursos y se ejecutará como fase independiente. La ruta conserva sus tecnologías y prescinde de frameworks ajenos al nivel del estudiante.

## D-008 — Git y GitHub como modelo integral

La actualización del propietario sustituye el momento de inicio visual de D-007. Primero se cierran H-067 a H-080 y se obtiene aprobación educativa de Git y GitHub. Después, en su propia fase, se perfecciona su interfaz y la relación con el portal, sin depender de la aprobación previa de los demás cursos.

La fase visual comienza con una propuesta de identidad, componentes y reutilización basada en los recursos de `RESOURCES COURSE/`. Los cambios a recursos compartidos esperan aprobación de esa propuesta y deben pasar regresión en los demás cursos. Para reutilizar el modelo en otros cursos se requiere aprobación integral del contenido, documentación, ejercicios, proyectos, evaluaciones, organización, interfaz y funcionamiento. D-006 sigue vigente para la futura separación de la infraestructura avanzada y la gestión.

## D-017 — Estándar Visual Permanente por Tecnología (`tech-themes.css`)
- **Fecha:** 2026-11-30
- **Decisión:** Conservar la estética oscura y tipografía `Outfit` actuales de `CURSO_DESARROLLO_WEB`, centralizando los acentos cromáticos por tecnología en `RESOURCES COURSE/plantilla/tech-themes.css` (`[data-tech="..."]`) separados de los niveles (`Fundamentos`, `Intermedio`, `Avanzado`) y de los estados semánticos (`ok`, `warn`, `error`).
- **Piloto:** Se aplica primero en `GIT y GITHUB` (`data-tech="git"`, naranja rojizo `#f05032` + neutros compatibles de GitHub) y en las cápsulas del portal (`RESOURCES COURSE/portal/app.js` y `style.css`), sin modificar contenido educativo de `HTML y CSS`, `JAVASCRIPT` ni `NODE`, ni crear carpetas para tecnologías futuras.

## D-018 — Estándar Permanente de Aprendizaje Integral y Dominio Profesional
- **Fecha:** 2026-11-30
- **Decisión:** Eliminar límites artificiales de cantidad de diapositivas, conceptos, ejemplos, ejercicios, laboratorios o proyectos; exigir los `12` criterios de dominio verificables y auditar la cobertura de los `13` módulos de `GIT y GITHUB` frente a fuentes oficiales antes de replicar el modelo en `HTML y CSS`, `JavaScript`, `Node.js` y futuros cursos.
- **Registro:** Formalizado en `AGENTS.md` (§8), `ESTANDARES.md` (§7), `MATRIZ_PEDAGOGICA_GIT.md` (§4) y `TAREAS.md`.

## D-019 — Estándar Permanente de Creación, Profundización y Perfeccionamiento Práctico
- **Fecha:** 2026-11-30
- **Decisión:** Establecer la participación activa de ChatGPT, Codex y Antigravity en la creación y profundización de ejercicios, laboratorios, proyectos (en modalidades guiada, semiguiada y autónoma sin duplicar carpetas), pistas en `4` niveles, solucionarios razonados, evaluaciones y retos integradores. Iniciar en `GIT y GITHUB` mediante diagnóstico y plan consolidado (`MATRIZ_PEDAGOGICA_GIT.md` §5) antes de crear nuevo contenido en otros cursos o emitir la etiqueta `git-github-v1.0.0`.
- **Registro:** Formalizado en `AGENTS.md` (§9), `ESTANDARES.md` (§8), `MATRIZ_PEDAGOGICA_GIT.md` (§5) y `TAREAS.md`.

## D-020 — Evidencias del modelo y separación de la gestión

- El orden de aprendizaje se determina por prerrequisitos, nivel y evaluación de cierre. La numeración visible es consecutiva del 01 al 22. Las rutas e identificadores de progreso conservan compatibilidad. El índice, el catálogo, el portal y la barra de navegación comparten la secuencia de estudio.
- La preparación para adoptar el modelo incluye contraste individual de contenidos, reproducción literal de guías, evaluación de dominio, accesibilidad, identidad, validación local sin red y regresión. Codex actúa como IA ejecutora y ChatGPT como IA auditora independiente.
- Se evaluará `CURSO_DESARROLLO_WEB_GESTION` después de perfeccionar y aprobar todos los cursos. Hasta entonces, se preservan la historia, las evidencias y las herramientas de mantenimiento en las rutas actuales.
- Criterios en [ESTANDARES.md](ESTANDARES.md) y estados actuales en [AUDITORIAS.md](AUDITORIAS.md).

### Aplicación de D-020 en el perfeccionamiento de Git

La demostración de M07 concluye con la inspección del historial local. El apunte explica la expectativa de una actualización remota y sus límites como análisis, mientras el laboratorio evalúa la reconstrucción y recuperación de la historia privada. Esta aplicación mantiene los criterios del Estándar Maestro V1.0. [Matriz pedagógica](MATRIZ_PEDAGOGICA_GIT.md)


## D-020 — Menú lateral retráctil y escalable del portal principal (2026-12-01)

- **Decisión:** sustituir la ruta de aprendizaje horizontal (`.learning-path`) de `index.html` por un menú lateral izquierdo retráctil (`#portalSidebar`) alimentado desde la configuración centralizada `PORTAL_NAV_ITEMS` en `RESOURCES COURSE/portal/app.js`, conservando la estética de tarjetas `.path-step` (`280 px` expandido, `76 px` contraído en mini tarjetas `48 × 48 px` con indicadores `JR`/`MID`/`MASTER` y *tooltip* accesible) y reutilizando el sistema único de filtrado del portal.
- **Justificación:** libera espacio vertical en el portal principal, aprovecha el ancho recuperado en escritorio/tablet, evita duplicar tarjetas manualmente en HTML cuando se incorporen futuros cursos y mantiene compatibilidad con `localStorage` (`curso_web_sidebar_collapsed`), teclado, `prefers-reduced-motion` y cajón móvil (`<= 768 px`).


## D-021 — Nomenclatura visible limpia y consolidación del Módulo 01 en HTML y CSS (2026-12-02)

- **Decisión:** eliminar los prefijos visibles `M01`–`M18` y etiquetas genéricas como `Slides` en el portal principal (`RESOURCES COURSE/portal/app.js`), `slides-engine.js` (`Diapositivas`), índices, tarjetas, diapositivas, documentación, laboratorios, ejercicios, evaluaciones y proyectos de `HTML y CSS`, utilizando numeración sencilla (`01.`–`18.`) y niveles pedagógicos (`Fundamentos`, `Intermedio`, `Avanzado`), conservando identificadores internos de catálogo, progreso y pruebas para compatibilidad.
- **Servidor local y dominio en Módulo 01:** establecer **Live Server** (VS Code, funcional sin conexión tras instalar) como alternativa principal de servidor local, documentando cuándo basta `file://` y dejando Python como opción no obligatoria; separar la evaluación teórica (`hc_assessments`) de las 8 evidencias prácticas reales (`hc_practice_evidence`).


## D-022 — Centralización arquitectónica definitiva en `RESOURCES COURSE/` (2026-12-02)

- **Decisión:** centralizar tipografía (`RESOURCES COURSE/assets/fonts/outfit-latin.woff2` + `OFL-Outfit.txt`), puente de temas para diapositivas (`tech-themes.css`), tarjetas/etiquetas/portales/prácticas (`academy-card-labels.css`, `academy-portal.css`, `academy-practice.css`), navegación HUD (`academy/course-hud.js`) y reanudación (`academy/course-resume.js`), eliminando los 5 adaptadores locales de `HTML y CSS/Recursos/`, `GIT y GITHUB/Recursos/Fuentes/` y los `45` `.ttf` Montserrat sin referencia.
- **Protección de Git y compatibilidad:** `GIT y GITHUB/Recursos/CSS/git-label-font.css` importa `academy-card-labels.css` y carga la fuente desde `RESOURCES COURSE/assets/fonts/outfit-latin.woff2` manteniendo el alias `'Outfit Git'` requerido por las pruebas existentes sin alterar la apariencia ni las `1340+` comprobaciones en Chrome.


## D-023 — Separación física e independiente de `HTML/` y `CSS/` (2026-12-02)

- **Decisión:** dividir el bloque combinado `HTML y CSS/` en dos cursos independientes: `HTML/` (`15` módulos, acento `#f97316`, clave de reanudación `html_last_module`) y `CSS/` (`24` módulos, acento `#38bdf8`, clave `css_last_module`), adaptando el portal principal (`index.html`, `portal/app.js`, `portal/style.css`), `docs-switcher.js`, `academy-docs.css`, `catalog.json`, `validate-catalog.cjs` y la batería de pruebas, y eliminando `HTML y CSS/` únicamente tras comprobar `0` enlaces rotos.
- **Módulos posteriores:** se conserva íntegro todo el material previo en `CSS/` y `HTML/Ejercicios/` hasta su reconstrucción gradual, sin iniciar aún el Módulo `02` de `HTML` ni el Módulo `01` de `CSS`.


## Reinicio controlado — 2026-12-02

Por decisión del propietario, Git y GitHub queda como único curso activo. Se suspende la migración anterior y se conserva el Estándar Maestro V1.0. Los registros previos son históricos; no autorizan reconstruir otros cursos. Se conserva Node.js únicamente como herramienta interna de pruebas. No se reescribe el historial.

## Registro del portal y centros activos (2026-12-02)

`IU-003`. El portal filtra mediante `courseId` y obtiene los cursos y centros activos de `course-registry.js`, cargado como script clásico. El catálogo JSON conserva las responsabilidades pedagógicas que valida Node.js. Las rutas, claves de progreso y contenido de Git se mantienen. La prueba de un segundo registro se inyecta desde el servidor de pruebas y queda fuera del portal publicado. Véase [el contrato](INFRAESTRUCTURA_UNIVERSAL.md).

`IU-006`. `css/academy.css` concentra las reglas generales y las variantes de la interfaz de Git. La raíz de cada vista declara `data-academy-view`. Los selectores anidados con `:where()` mantienen la especificidad y aíslan los estados genéricos del resto de vistas. Se conservaron los órdenes de cascada incompatibles entre vistas. El criterio para conservar una hoja aparte es que pertenezca al material que el estudiante modifica.

## Optimización de la hoja única y persistencia de lectura

Se conserva el orden local de etiquetas y tarjetas donde afecta al portal y al lector. Las copias equivalentes de tokens tecnológicos y controles del lector se agrupan por ámbito. Outfit conserva una sola definición local y el título del lector conserva el peso efectivo de la definición histórica. La persistencia de lectura reside en el motor de diapositivas, que usa la clave histórica de Git o la clave explícita de otro módulo. La interfaz del módulo invoca esa operación sin duplicar la lógica de almacenamiento. Véase [la auditoría IU-009 a IU-013](AUDITORIAS.md).

## D-024 — Simplificación definitiva de `RESOURCES COURSE/` V1.0 (2026-12-02)

- **Decisión:** consolidar los `13` scripts previos (`academy/`, `portal/`, `plantilla/`) en `RESOURCES COURSE/js/` (`academy.js`, `slides.js`, `documentation.js`, `portal.js`, `docs-data-generator.js`), centralizar la configuración en `RESOURCES COURSE/config/` (`courses.js`, `catalog.json`, `coverage-matrix.json`) y unificar las plantillas en `RESOURCES COURSE/templates/` (`course.html`, `module.html`, `documentation.html`, `practice.html`), manteniendo `RESOURCES COURSE/css/academy.css` como única hoja de estilos.
- **Justificación:** reduce la complejidad estructural de `186` a `180` archivos totales sin perder ninguna funcionalidad de `GIT y GITHUB/`, aislando progreso y configuración por curso para futuras ampliaciones.

## D-025 — Cierre oficial de la Infraestructura Universal (2026-12-02)

- **Decisión:** declarar oficialmente cerrada y aprobada la **Infraestructura Universal** (`RESOURCES COURSE/{css,js,config,templates,assets}`) y adoptar la nomenclatura definitiva sin versiones internas (`Estándar Maestro de Calidad`, `Infraestructura Universal`, `Plantilla Maestra`, `Curso completo`, `Curso aprobado`, `Curso terminado`), iniciando la construcción completa del curso `HTML/`.

## D-026 — Cierre y aprobación del curso completo de HTML5 y refinamiento visual global (2026-12-02)

**Registro histórico.** La revisión posterior halló aprobaciones falsas en los editores y requisitos sin evidencia. El dictamen vigente de conformidad se sigue en [ESTADO.md](ESTADO.md) y [AUDITORIAS.md](AUDITORIAS.md).

- **Decisión:** dar por terminado y aprobado el curso completo de **HTML5** (`HTML/`, `15` módulos, `15` guías Markdown, `15` ejercicios interactivos, `15` laboratorios reales, `4` proyectos y `3` evaluaciones integrales), reutilizando íntegramente `RESOURCES COURSE/` con progreso aislado (`html_assessments`, `html_practice_done`) y añadiendo el refinamiento visual global de bordes redondeados (`20px`/`14px`/`999px`) y ajuste responsivo de `.jr-top-nav` en `academy.css`.
- **Evidencia:** `103/103` pruebas Node.js, `1.427/1.427` comprobaciones Chrome `--git`, `138/138` comprobaciones Chrome `--html` (`320`–`1920` px), `0` errores en validadores estáticos y CI integrada en `.github/workflows/checks.yml`.
- **Evidencia:** auditoría de ChatGPT sobre `f371ce9` y ejecución de GitHub Actions `46964751039` (`completed / success` en `browser`, `frontend (windows-latest)` y `frontend (ubuntu-latest)`), `1.427/1.427` comprobaciones en Chrome (`320`–`1920` px sobre Git, portal y las `4` plantillas maestras), `101/101` pruebas Node.js (`validators`, `academy`, `progress`, `git-course`, `git-labs`), `0` errores en validadores estáticos, respaldos recuperables (`restore-pre-centralizacion`, `restore-pre-separacion`) y sincronización documental completa en `ESTADO.md`, `TAREAS.md`, `DECISIONES.md` y `AUDITORIAS.md`.


## 2026-12-03 · Agrupación curricular del portal

Se mantiene Git y GitHub como herramienta transversal y se agrupan HTML y CSS bajo Frontend en el registro y menú lateral. Backend queda reservado para cursos efectivamente publicados; no se agregan rutas ni tarjetas ficticias. Se conservan filtros, claves y rutas existentes. Pendiente validar CI y comportamiento responsivo.


### M52 · Intersección y carga por lotes (2026-12-27)

El modelo de terminal no sustituye a la geometría del navegador. El ejercicio 26 emplea catálogo local íntegro, render progresivo y alternativa manual; comentarios únicamente de la vista. Preservadas rutas y claves. La dependencia M37 Fetch precede M52 y no se exige Node ni una API remota para estudiar Intersection Observer. No es requisito nuevo ni certificación. Evidencias: JS-AVANZADO-CONTENIDO-11 en AUDITORIAS.md.
