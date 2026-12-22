/** Registro de datos del portal. Se carga antes del motor para funcionar también con file://. */
"use strict";
(function () {
// Inventario de recursos activos; conserva rutas y claves históricas de progreso.
const resources = [
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"JavaScript — Índice del curso","tag":"Índice","desc":"Ruta de aprendizaje y recursos por nivel.","href":"JAVASCRIPT/index.html"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"01. Variables, scope y tipos","tag":"Fundamentos","desc":"Prueba en vivo const, let, var, la Temporal Dead Zone (TDZ), el operador typeof y la diferencia entre copia por valor y por referencia.","href":"JAVASCRIPT/Fundamentos/01. Variables/index.html","kind":"module","studyOrder":1,"docFile":"VARIABLES.md","docTitle":"01. Variables, scope y tipos","progressKey":"JAVASCRIPT/Fundamentos/01. Variables/index.html"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"02. Operadores","tag":"Fundamentos","desc":"Experimenta con asignación compuesta, igualdad estricta (===), Nullish Coalescing (??), Optional Chaining (?.) y asignación lógica.","href":"JAVASCRIPT/Fundamentos/02. Operadores/index.html","kind":"module","studyOrder":2,"docFile":"OPERADORES.md","docTitle":"02. Operadores","progressKey":"JAVASCRIPT/Fundamentos/02. Operadores/index.html"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"03. Concatenación","tag":"Fundamentos","desc":"Compara el operador +, .concat(), Array.join() y los modernos Template Literals, además de cómo prevenir vulnerabilidades XSS al mostrar texto en el DOM.","href":"JAVASCRIPT/Fundamentos/03. Concatenacion/index.html","kind":"module","studyOrder":3,"docFile":"CONCATENACION.md","docTitle":"03. Concatenación","progressKey":"JAVASCRIPT/Fundamentos/03. Concatenacion/index.html"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"04. Consola y depuración","tag":"Fundamentos","desc":"Inspecciona valores y errores de ejecución.","href":"JAVASCRIPT/Fundamentos/12. Console.log/index.html","kind":"module","studyOrder":4,"progressKey":"JAVASCRIPT/Fundamentos/12. Console.log/index.html","docFile":"CONSOLE.LOG.md","docTitle":"04. Consola y depuración"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"05. Modo estricto","tag":"Fundamentos","desc":"Comprende las restricciones del modo estricto.","href":"JAVASCRIPT/Fundamentos/01. Modo Estricto/index.html","kind":"module","studyOrder":5,"progressKey":"JAVASCRIPT/Avanzado/01. Modo Estricto/index.html","docFile":"MODO ESTRICTO.md","docTitle":"05. Modo estricto"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"06. Condicionales","tag":"Fundamentos","desc":"Resuelve decisiones con if, else y condiciones.","href":"JAVASCRIPT/Fundamentos/04. Condicionales/index.html","kind":"module","studyOrder":6,"progressKey":"JAVASCRIPT/Fundamentos/04. Condicionales/index.html","docFile":"CONDICIONALES.md","docTitle":"06. Condicionales"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"07. Switch","tag":"Fundamentos","desc":"Selecciona casos con switch.","href":"JAVASCRIPT/Fundamentos/07. Switch/index.html","kind":"module","studyOrder":7,"progressKey":"JAVASCRIPT/Intermedio/07. Switch/index.html","docFile":"SWITCH.md","docTitle":"07. Switch"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"08. Operador ternario","tag":"Fundamentos","desc":"Expresa decisiones sencillas con el ternario.","href":"JAVASCRIPT/Fundamentos/02. Operador Ternario/index.html","kind":"module","studyOrder":8,"progressKey":"JAVASCRIPT/Avanzado/02. Operador Ternario/index.html","docFile":"OPERADOR TERNARIO.md","docTitle":"08. Operador ternario"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"09. Arrays","tag":"Fundamentos","desc":"Trabaja con colecciones y sus elementos.","href":"JAVASCRIPT/Fundamentos/05. Arrays/index.html","kind":"module","studyOrder":9,"progressKey":"JAVASCRIPT/Fundamentos/05. Arrays/index.html","docFile":"ARRAYS.md","docTitle":"09. Arrays","supplementalDocs":["ARRAYS_METHODS.md"]},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"10. Bucles","tag":"Fundamentos","desc":"Repite operaciones con bucles.","href":"JAVASCRIPT/Fundamentos/06. Bucles/index.html","kind":"module","studyOrder":10,"progressKey":"JAVASCRIPT/Fundamentos/06. Bucles/index.html","docFile":"BUCLES.md","docTitle":"10. Bucles"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"11. For","tag":"Fundamentos","desc":"Controla iteraciones con for.","href":"JAVASCRIPT/Fundamentos/07. For/index.html","kind":"module","studyOrder":11,"progressKey":"JAVASCRIPT/Fundamentos/07. For/index.html","docFile":"FOR.md","docTitle":"11. For"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"12. Funciones","tag":"Fundamentos","desc":"Declara y reutiliza funciones.","href":"JAVASCRIPT/Fundamentos/08. Funciones/index.html","kind":"module","studyOrder":12,"progressKey":"JAVASCRIPT/Fundamentos/08. Funciones/index.html","docFile":"FUNCIONES.md","docTitle":"12. Funciones"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"13. Funciones flecha","tag":"Fundamentos","desc":"Utiliza funciones flecha y sus diferencias de contexto.","href":"JAVASCRIPT/Fundamentos/03. Funciones Flecha/index.html","kind":"module","studyOrder":13,"progressKey":"JAVASCRIPT/Avanzado/03. Funciones Flecha/index.html","docFile":"FUNCIONES FLECHA.md","docTitle":"13. Funciones flecha"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"14. Cadenas y métodos","tag":"Fundamentos","desc":"Procesa texto con métodos de cadenas.","href":"JAVASCRIPT/Fundamentos/10. Cadenas(Metodos)/index.html","kind":"module","studyOrder":14,"progressKey":"JAVASCRIPT/Fundamentos/10. Cadenas(Metodos)/index.html","docFile":"METODOS DE CADENA.md","docTitle":"14. Cadenas y métodos","supplementalDocs":["CADENAS.md"]},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"15. Objeto Math","tag":"Fundamentos","desc":"Aplica operaciones matemáticas.","href":"JAVASCRIPT/Fundamentos/11. Math/index.html","kind":"module","studyOrder":15,"progressKey":"JAVASCRIPT/Fundamentos/11. Math/index.html","docFile":"MATH.md","docTitle":"15. Objeto Math"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"16. Programación orientada a objetos","tag":"Fundamentos","desc":"Modela objetos, clases y métodos.","href":"JAVASCRIPT/Fundamentos/09. POO/index.html","kind":"module","studyOrder":16,"progressKey":"JAVASCRIPT/Fundamentos/09. POO/index.html","docFile":"POO.md","docTitle":"16. Programación orientada a objetos","supplementalDocs":["OBJETOS Y DESESTRUCTURACION.md"]},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"17. Herramientas DevTools","tag":"Fundamentos","desc":"Inspecciona elementos, consola, fuentes y red.","href":"JAVASCRIPT/Fundamentos/20. Pestañas DevTools/index.html","kind":"module","studyOrder":17,"progressKey":"JAVASCRIPT/Intermedio/20. Pestañas DevTools/index.html","docFile":"PESTAÑA CONSOLA.md","docTitle":"17. Herramientas DevTools","supplementalDocs":["PESTAÑA ELEMENTS.md","PESTAÑA SOURCES.md","PESTAÑA NETWORK.md","PESTAÑA TIMELINE.md","PESTAÑA APPLICATION.md"]},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"18. DOM","tag":"Fundamentos","desc":"Selecciona y modifica el documento.","href":"JAVASCRIPT/Fundamentos/13. Dom/index.html","kind":"module","studyOrder":18,"progressKey":"JAVASCRIPT/Fundamentos/13. Dom/index.html","docFile":"DOM.md","docTitle":"18. DOM"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"19. Eventos","tag":"Intermedio","desc":"Responde a eventos del usuario.","href":"JAVASCRIPT/Intermedio/06. Eventos/index.html","kind":"module","studyOrder":19,"progressKey":"JAVASCRIPT/Intermedio/06. Eventos/index.html","docFile":"EVENTOS.md","docTitle":"19. Eventos"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"20. Prototipos","tag":"Intermedio","desc":"Comprende la cadena de prototipos.","href":"JAVASCRIPT/Intermedio/04. Prototipos/index.html","kind":"module","studyOrder":20,"progressKey":"JAVASCRIPT/Avanzado/04. Prototipos/index.html","docFile":"PROTOTIPOS.md","docTitle":"20. Prototipos"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"21. Objeto Date","tag":"Intermedio","desc":"Manipula fechas y tiempos.","href":"JAVASCRIPT/Intermedio/06. Objeto Date/index.html","kind":"module","studyOrder":21,"progressKey":"JAVASCRIPT/Avanzado/06. Objeto Date/index.html","docFile":"OBJETO DATE.md","docTitle":"21. Objeto Date"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"22. Try/catch y errores","tag":"Intermedio","desc":"Diagnostica y captura excepciones.","href":"JAVASCRIPT/Intermedio/08. Try-Catch/index.html","kind":"module","studyOrder":22,"progressKey":"JAVASCRIPT/Intermedio/08. Try-Catch/index.html","docFile":"TRY-CATCH.md","docTitle":"22. Try/catch y errores","supplementalDocs":["EXCEPCIONES.md","CONTROL DE FLUJO.md"]},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"23. Expresiones regulares","tag":"Intermedio","desc":"Busca y valida patrones de texto.","href":"JAVASCRIPT/Intermedio/14. Expresiones Regulares/index.html","kind":"module","studyOrder":23,"progressKey":"JAVASCRIPT/Intermedio/14. Expresiones Regulares/index.html","docFile":"EXPRESIONES REGULARES.md","docTitle":"23. Expresiones regulares"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"24. Window","tag":"Intermedio","desc":"Comprende el objeto global del navegador.","href":"JAVASCRIPT/Intermedio/01. Window/index.html","kind":"module","studyOrder":24,"progressKey":"JAVASCRIPT/Intermedio/01. Window/index.html","docFile":"WINDOW.md","docTitle":"24. Window"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"25. Location","tag":"Intermedio","desc":"Consulta y modifica la URL.","href":"JAVASCRIPT/Intermedio/03. Location/index.html","kind":"module","studyOrder":25,"progressKey":"JAVASCRIPT/Intermedio/03. Location/index.html","docFile":"LOCATION.md","docTitle":"25. Location"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"26. Screen y Scroll","tag":"Intermedio","desc":"Consulta dimensiones y desplazamiento.","href":"JAVASCRIPT/Intermedio/04. Screen y Scroll/index.html","kind":"module","studyOrder":26,"progressKey":"JAVASCRIPT/Intermedio/04. Screen y Scroll/index.html","docFile":"SCREEN Y SCROLL.md","docTitle":"26. Screen y Scroll"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"27. Objeto Screen","tag":"Intermedio","desc":"Consulta características de pantalla.","href":"JAVASCRIPT/Intermedio/07. Objeto Screen/index.html","kind":"module","studyOrder":27,"progressKey":"JAVASCRIPT/Avanzado/07. Objeto Screen/index.html","docFile":"OBJETO SCREEN.md","docTitle":"27. Objeto Screen"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"28. Navigator","tag":"Intermedio","desc":"Consulta capacidades del navegador.","href":"JAVASCRIPT/Intermedio/08. Navigator/index.html","kind":"module","studyOrder":28,"progressKey":"JAVASCRIPT/Avanzado/08. Navigator/index.html","docFile":"OBJETO NAVIGATOR.md","docTitle":"28. Navigator"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"29. Objetos Barprop","tag":"Intermedio","desc":"Identifica propiedades históricas de las barras del navegador.","href":"JAVASCRIPT/Intermedio/02. Objetos Barprop/index.html","kind":"module","studyOrder":29,"progressKey":"JAVASCRIPT/Intermedio/02. Objetos Barprop/index.html","docFile":"OBJETOS BARPROP.md","docTitle":"29. Objetos Barprop"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"30. Resize y Move","tag":"Intermedio","desc":"Comprende las restricciones de redimensionado y movimiento.","href":"JAVASCRIPT/Intermedio/05. Resize y Move/index.html","kind":"module","studyOrder":30,"progressKey":"JAVASCRIPT/Intermedio/05. Resize y Move/index.html","docFile":"RESIZE Y MOVE.md","docTitle":"30. Resize y Move"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"31. Temporizadores","tag":"Intermedio","desc":"Programa tareas diferidas y periódicas.","href":"JAVASCRIPT/Intermedio/09. Temporizadores/index.html","kind":"module","studyOrder":31,"progressKey":"JAVASCRIPT/Intermedio/09. Temporizadores/index.html","docFile":"TEMPORIZADORES.md","docTitle":"31. Temporizadores"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"32. Callbacks","tag":"Intermedio","desc":"Pasa funciones como argumentos.","href":"JAVASCRIPT/Intermedio/10. Callbacks/index.html","kind":"module","studyOrder":32,"progressKey":"JAVASCRIPT/Intermedio/10. Callbacks/index.html","docFile":"CALLBACKS.md","docTitle":"32. Callbacks"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"33. Promesas","tag":"Intermedio","desc":"Encadena resultados asincrónicos.","href":"JAVASCRIPT/Intermedio/11. Promesas/index.html","kind":"module","studyOrder":33,"progressKey":"JAVASCRIPT/Intermedio/11. Promesas/index.html","docFile":"PROMESAS.md","docTitle":"33. Promesas"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"34. Async y await","tag":"Intermedio","desc":"Consume promesas con sintaxis async/await.","href":"JAVASCRIPT/Intermedio/12. Async y Await/index.html","kind":"module","studyOrder":34,"progressKey":"JAVASCRIPT/Intermedio/12. Async y Await/index.html","docFile":"ASYNC Y AWAIT.md","docTitle":"34. Async y await"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"35. Datos estructurados (JSON)","tag":"Intermedio","desc":"Serializa y analiza datos JSON.","href":"JAVASCRIPT/Intermedio/13. Datos Estructurados (JSON)/index.html","kind":"module","studyOrder":35,"progressKey":"JAVASCRIPT/Intermedio/13. Datos Estructurados (JSON)/index.html","docFile":"DATOS ESTRUCTURADOS (JSON).md","docTitle":"35. Datos estructurados (JSON)"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"36. Peticiones HTTP","tag":"Intermedio","desc":"Comprende métodos, cabeceras y estados HTTP.","href":"JAVASCRIPT/Intermedio/15. Peticiones HTTP/index.html","kind":"module","studyOrder":36,"progressKey":"JAVASCRIPT/Intermedio/15. Peticiones HTTP/index.html","docFile":"PETICIONES HTTP.md","docTitle":"36. Peticiones HTTP"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"37. Fetch","tag":"Intermedio","desc":"Consume recursos HTTP con fetch.","href":"JAVASCRIPT/Intermedio/17. Fetch/index.html","kind":"module","studyOrder":37,"progressKey":"JAVASCRIPT/Intermedio/17. Fetch/index.html","docFile":"FETCH.md","docTitle":"37. Fetch"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"38. Ajax (XMLHttpRequest)","tag":"Intermedio","desc":"Compara solicitudes XMLHttpRequest con alternativas modernas.","href":"JAVASCRIPT/Intermedio/16. Ajax/index.html","kind":"module","studyOrder":38,"progressKey":"JAVASCRIPT/Intermedio/16. Ajax/index.html","docFile":"AJAX.md","docTitle":"38. Ajax (XMLHttpRequest)"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"39. Librería Axios","tag":"Intermedio","desc":"Comprende solicitudes mediante una biblioteca externa.","href":"JAVASCRIPT/Intermedio/18. Libreria Axios/index.html","kind":"module","studyOrder":39,"progressKey":"JAVASCRIPT/Intermedio/18. Libreria Axios/index.html","docFile":"AXIOS.md","docTitle":"39. Librería Axios"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"40. Código obsoleto","tag":"Intermedio","desc":"Reconoce patrones heredados y alternativas modernas.","href":"JAVASCRIPT/Intermedio/19. Codigo Obsoleto/index.html","kind":"module","studyOrder":40,"progressKey":"JAVASCRIPT/Intermedio/19. Codigo Obsoleto/index.html","docFile":"CODIGO OBSOLETO.md","docTitle":"40. Código obsoleto","supplementalDocs":["MODULOS ES Y ESTADO.md","TESTING Y ARQUITECTURA.md"]},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"41. Memoización","tag":"Avanzado","desc":"Almacena resultados de cálculos reutilizables.","href":"JAVASCRIPT/Avanzado/05. Memoization/index.html","kind":"module","studyOrder":41,"progressKey":"JAVASCRIPT/Avanzado/05. Memoization/index.html","docFile":"MEMOIZATION.md","docTitle":"41. Memoización"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"42. matchMedia","tag":"Avanzado","desc":"Reacciona a condiciones de medios.","href":"JAVASCRIPT/Avanzado/09. Matchmedia/index.html","kind":"module","studyOrder":42,"progressKey":"JAVASCRIPT/Avanzado/09. Matchmedia/index.html","docFile":"MATCHMEDIA.md","docTitle":"42. matchMedia"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"43. Visibility Change","tag":"Avanzado","desc":"Detecta cambios de visibilidad del documento.","href":"JAVASCRIPT/Avanzado/10. Visibility Change/index.html","kind":"module","studyOrder":43,"progressKey":"JAVASCRIPT/Avanzado/10. Visibility Change/index.html","docFile":"VISIBILITY CHANGE.md","docTitle":"43. Visibility Change"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"44. Historial","tag":"Avanzado","desc":"Gestiona el historial de navegación.","href":"JAVASCRIPT/Avanzado/11. Historial/index.html","kind":"module","studyOrder":44,"progressKey":"JAVASCRIPT/Avanzado/11. Historial/index.html","docFile":"HISTORIAL.md","docTitle":"44. Historial"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"45. Geolocalización","tag":"Avanzado","desc":"Solicita ubicación con permisos.","href":"JAVASCRIPT/Avanzado/12. Geolocalization/index.html","kind":"module","studyOrder":45,"progressKey":"JAVASCRIPT/Avanzado/12. Geolocalization/index.html","docFile":"GEOLOCALIZACIÓN.md","docTitle":"45. Geolocalización"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"46. Drag & Drop","tag":"Avanzado","desc":"Implementa arrastre y colocación.","href":"JAVASCRIPT/Avanzado/13. Drag & Drop/index.html","kind":"module","studyOrder":46,"progressKey":"JAVASCRIPT/Avanzado/13. Drag & Drop/index.html","docFile":"DRAG & DROP.md","docTitle":"46. Drag & Drop"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"47. File Reader","tag":"Avanzado","desc":"Lee archivos seleccionados por el usuario.","href":"JAVASCRIPT/Avanzado/14. File Reader/index.html","kind":"module","studyOrder":47,"progressKey":"JAVASCRIPT/Avanzado/14. File Reader/index.html","docFile":"FILE READER.md","docTitle":"47. File Reader"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"48. Canvas","tag":"Avanzado","desc":"Dibuja gráficos en un lienzo.","href":"JAVASCRIPT/Avanzado/15. Canvas/index.html","kind":"module","studyOrder":48,"progressKey":"JAVASCRIPT/Avanzado/15. Canvas/index.html","docFile":"CANVAS.md","docTitle":"48. Canvas"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"49. Local Storage","tag":"Avanzado","desc":"Persiste datos locales simples.","href":"JAVASCRIPT/Avanzado/16. Local Storage/index.html","kind":"module","studyOrder":49,"progressKey":"JAVASCRIPT/Avanzado/16. Local Storage/index.html","docFile":"LOCALSTORAGE.md","docTitle":"49. Local Storage"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"50. Cookies","tag":"Avanzado","desc":"Comprende cookies y sus restricciones.","href":"JAVASCRIPT/Avanzado/17. Cookies/index.html","kind":"module","studyOrder":50,"progressKey":"JAVASCRIPT/Avanzado/17. Cookies/index.html","docFile":"COOKIES.md","docTitle":"50. Cookies"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"51. IndexedDB","tag":"Avanzado","desc":"Persiste datos estructurados en IndexedDB.","href":"JAVASCRIPT/Avanzado/18. IndexedDB/index.html","kind":"module","studyOrder":51,"progressKey":"JAVASCRIPT/Avanzado/18. IndexedDB/index.html","docFile":"INDEXEDDB.md","docTitle":"51. IndexedDB"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"52. Intersection Observer","tag":"Avanzado","desc":"Observa intersecciones con el viewport.","href":"JAVASCRIPT/Avanzado/19. Intersection Observer/index.html","kind":"module","studyOrder":52,"progressKey":"JAVASCRIPT/Avanzado/19. Intersection Observer/index.html","docFile":"INTERSECTION OBSERVER.md","docTitle":"52. Intersection Observer"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"53. APIs","tag":"Avanzado","desc":"Integra capacidades del navegador y servicios.","href":"JAVASCRIPT/Avanzado/20. Apis/index.html","kind":"module","studyOrder":53,"progressKey":"JAVASCRIPT/Avanzado/20. Apis/index.html","docFile":"APIs.md","docTitle":"53. APIs","supplementalDocs":["APIS MODERNAS Y SEGURIDAD.md"]},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"54. Notifications","tag":"Avanzado","desc":"Solicita permisos y muestra notificaciones.","href":"JAVASCRIPT/Avanzado/22. Notifications/index.html","kind":"module","studyOrder":54,"progressKey":"JAVASCRIPT/Avanzado/22. Notifications/index.html","docFile":"NOTIFICATIONS.md","docTitle":"54. Notifications"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"55. Web Workers","tag":"Avanzado","desc":"Ejecuta tareas fuera del hilo principal.","href":"JAVASCRIPT/Avanzado/23. Web Workers/index.html","kind":"module","studyOrder":55,"progressKey":"JAVASCRIPT/Avanzado/23. Web Workers/index.html","docFile":"WEB WORKERS.md","docTitle":"55. Web Workers"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"56. Cache","tag":"Avanzado","desc":"Comprende almacenamiento de respuestas en caché.","href":"JAVASCRIPT/Avanzado/21. Cache/index.html","kind":"module","studyOrder":56,"progressKey":"JAVASCRIPT/Avanzado/21. Cache/index.html","docFile":"CACHE.md","docTitle":"56. Cache"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"57. Service Workers","tag":"Avanzado","desc":"Gestiona solicitudes y funcionamiento sin conexión.","href":"JAVASCRIPT/Avanzado/24. Service Workers/index.html","kind":"module","studyOrder":57,"progressKey":"JAVASCRIPT/Avanzado/24. Service Workers/index.html","docFile":"SERVICE WORKERS.md","docTitle":"57. Service Workers"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"58. Actualización inmutable de objetos","tag":"Avanzado","desc":"Actualiza un pedido sin modificar el historial ni perder propiedades.","href":"JAVASCRIPT/Avanzado/58. Copias y referencias/index.html","kind":"module","studyOrder":58,"progressKey":"JAVASCRIPT/Avanzado/58. Copias y referencias/index.html","docFile":"OBJETOS Y DESESTRUCTURACION.md","docTitle":"58. Actualización inmutable de objetos"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"59. Módulos ES y cierres léxicos","tag":"Avanzado","desc":"Separa la lógica de la interfaz y crea contadores con estado independiente.","href":"JAVASCRIPT/Avanzado/59. Modulos y cierres/index.html","kind":"module","studyOrder":59,"progressKey":"JAVASCRIPT/Avanzado/59. Modulos y cierres/index.html","docFile":"MODULOS ES Y ESTADO.md","docTitle":"59. Módulos ES y cierres léxicos"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"60. Pruebas de comportamiento y dependencias","tag":"Avanzado","desc":"Comprueba casos normales, límites y fallos sin depender de una API externa.","href":"JAVASCRIPT/Avanzado/60. Pruebas de comportamiento/index.html","kind":"module","studyOrder":60,"progressKey":"JAVASCRIPT/Avanzado/60. Pruebas de comportamiento/index.html","docFile":"TESTING Y ARQUITECTURA.md","docTitle":"60. Pruebas de comportamiento y dependencias"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Centro de laboratorios JavaScript","tag":"Laboratorios","desc":"Prácticas guiadas disponibles.","href":"JAVASCRIPT/Laboratorios/index.html"},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 01 · Variables y tipos","tag":"Fundamentos","desc":"Comprueba tipos, alcance y mutación.","href":"JAVASCRIPT/Laboratorios/Fundamentos/01-variables-y-tipos/index.html","studyOrder":1},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 02 · Condiciones y colecciones","tag":"Fundamentos","desc":"Filtra calificaciones, valida entradas y calcula un promedio con una función.","href":"JAVASCRIPT/Laboratorios/Fundamentos/02-condiciones-y-colecciones/index.html","studyOrder":2},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 03 · DOM y construcción segura","tag":"Fundamentos","desc":"Construye una lista usando nodos reales y textContent sin interpretar HTML externo.","href":"JAVASCRIPT/Laboratorios/Fundamentos/03-dom-y-seleccion/index.html","studyOrder":3},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 04 · Operadores y coerción","tag":"Fundamentos","desc":"Construye un validador de descuentos con igualdad estricta (===), ?? y funciones puras.","href":"JAVASCRIPT/Laboratorios/Fundamentos/04-operadores-coercion-funciones/index.html","studyOrder":3.1},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 05 · Eventos y entradas","tag":"Intermedio","desc":"Escucha un formulario, evita su envío y valida los datos antes de mostrar un resultado.","href":"JAVASCRIPT/Laboratorios/Intermedio/05-eventos-y-formularios/index.html","studyOrder":4},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 06 · Promesas, JSON y fetch","tag":"Intermedio","desc":"Consume datos locales mediante HTTP, distingue errores de red y HTTP y presenta resultados.","href":"JAVASCRIPT/Laboratorios/Intermedio/06-promesas-json-fetch/index.html","studyOrder":5},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 07 · Validación RegExp","tag":"Intermedio","desc":"Valida códigos y entradas con RegExp capturando excepciones y casos límite.","href":"JAVASCRIPT/Laboratorios/Intermedio/07-regex-y-validacion/index.html","studyOrder":5.1},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 08 · Migración XHR a Fetch","tag":"Intermedio","desc":"Migra XMLHttpRequest a fetch() con AbortController y tiempo límite.","href":"JAVASCRIPT/Laboratorios/Intermedio/08-temporizadores-xhr-fetch/index.html","studyOrder":5.2},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 09 · Persistencia con Local Storage","tag":"Avanzado","desc":"Guarda una lista como JSON y restaura el estado de manera segura.","href":"JAVASCRIPT/Laboratorios/Avanzado/09-persistencia-local/index.html","studyOrder":6},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 10 · Memoización y rendimiento","tag":"Avanzado","desc":"Implementa una caché Map con límite LRU y mide tiempos de ejecución.","href":"JAVASCRIPT/Laboratorios/Avanzado/10-memoizacion-y-rendimiento/index.html","studyOrder":6.1},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 11 · Canvas y archivos","tag":"Avanzado","desc":"Dibuja en Canvas 2D y valida tipo MIME y tamaño antes de leer archivos.","href":"JAVASCRIPT/Laboratorios/Avanzado/11-canvas-y-archivos/index.html","studyOrder":6.2},
  {"courseId":"js","icons":["js.svg"],"cat":"js","title":"Lab 12 · Caché y Service Worker","tag":"Avanzado","desc":"Gestiona versionado de caché estática y registro seguro con scope.","href":"JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/index.html","studyOrder":6.3},
  {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"Exhibición de proyectos JavaScript","tag":"Proyectos JS","desc":"Proyectos integradores por nivel.","href":"JAVASCRIPT/Proyectos/index.html","kind":"exhibition"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"Node.js — Índice del curso","tag":"Índice","desc":"Ruta de aprendizaje y recursos por nivel.","href":"NODE/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"Centro de Laboratorios Node.js","tag":"Laboratorios","desc":"Práctica guiada de entorno y CLI en terminal y archivos locales.","href":"NODE/Laboratorios/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"proyectos","title":"Exhibición de proyectos Node.js","tag":"Proyectos","desc":"Tres proyectos progresivos de Node.js.","href":"NODE/Proyectos/index.html","kind":"exhibition"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"01. Introducción","tag":"Fundamentos","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Principiante/01. Introduccion/index.html","kind":"module","studyOrder":1,"docFile":"INTRODUCCION.md","docTitle":"01. Introducción","progressKey":"NODE/Fundamentos/01. Introduccion/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"02. Fundamentos","tag":"Fundamentos","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Principiante/02. Fundamentos/index.html","kind":"module","studyOrder":2,"docFile":"FUNDAMENTOS.md","docTitle":"02. Fundamentos","progressKey":"NODE/Fundamentos/02. Fundamentos/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"03. Instalación","tag":"Fundamentos","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Principiante/03. Instalacion/index.html","kind":"module","studyOrder":3,"docFile":"INSTALACION.md","docTitle":"03. Instalación","progressKey":"NODE/Fundamentos/03. Instalacion/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"04. REPL","tag":"Fundamentos","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Principiante/04. REPL/index.html","kind":"module","studyOrder":4,"docFile":"REPL.md","docTitle":"04. REPL","progressKey":"NODE/Fundamentos/04. REPL/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"05. JavaScript moderno","tag":"Fundamentos","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Principiante/05. JavaScriptModerno/index.html","kind":"module","studyOrder":5,"docFile":"JAVASCRIPT MODERNO.md","docTitle":"05. JavaScript moderno","progressKey":"NODE/Fundamentos/05. JavaScriptModerno/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"06. Módulos","tag":"Fundamentos","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Principiante/06. Modulos/index.html","kind":"module","studyOrder":6,"docFile":"MODULOS.md","docTitle":"06. Módulos","progressKey":"NODE/Fundamentos/06. Modulos/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"07. npm","tag":"Fundamentos","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Principiante/07. NPM/index.html","kind":"module","studyOrder":7,"docFile":"NPM.md","docTitle":"07. npm","progressKey":"NODE/Fundamentos/07. NPM/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"08. JSON","tag":"Fundamentos","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Principiante/08. JSON/index.html","kind":"module","studyOrder":8,"docFile":"JSON.md","docTitle":"08. JSON","progressKey":"NODE/Fundamentos/08. JSON/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"09. Asincronía","tag":"Intermedio","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Intermedio/09. Asincronia/index.html","kind":"module","studyOrder":9,"docFile":"ARQUITECTURA INTERNA ASINCRONIA.md","docTitle":"09. Asincronía","progressKey":"NODE/Intermedio/09. Asincronia/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"10. Archivos nativos","tag":"Intermedio","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Intermedio/10. ArchivosNativos/index.html","kind":"module","studyOrder":10,"docFile":"ARCHIVOS NATIVOS.md","docTitle":"10. Archivos nativos","progressKey":"NODE/Intermedio/10. ArchivosNativos/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"11. Process","tag":"Intermedio","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Intermedio/11. Process/index.html","kind":"module","studyOrder":11,"docFile":"PROCESS.md","docTitle":"11. Process","progressKey":"NODE/Intermedio/11. Process/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"12. Eventos y Streams","tag":"Intermedio","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Intermedio/12. EventosStreams/index.html","kind":"module","studyOrder":12,"docFile":"EVENTOS Y STREAMS.md","docTitle":"12. Eventos y Streams","progressKey":"NODE/Intermedio/12. EventosStreams/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"13. Criptografía y seguridad","tag":"Intermedio","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Intermedio/13. CryptoSeguridad/index.html","kind":"module","studyOrder":13,"docFile":"CRYPTO Y SEGURIDAD.md","docTitle":"13. Criptografía y seguridad","progressKey":"NODE/Intermedio/13. CryptoSeguridad/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"14. HTTP y APIs","tag":"Intermedio","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Intermedio/14. HttpApi/index.html","kind":"module","studyOrder":14,"docFile":"HTTP Y APIS.md","docTitle":"14. HTTP y APIs","progressKey":"NODE/Intermedio/14. HttpApi/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"15. Testing","tag":"Avanzado","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Avanzado/15. Testing/index.html","kind":"module","studyOrder":15,"docFile":"TESTING.md","docTitle":"15. Testing","progressKey":"NODE/Avanzado/15. Testing/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"16. Autenticación y JWT","tag":"Avanzado","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Avanzado/16. AutenticacionJWT/index.html","kind":"module","studyOrder":16,"docFile":"AUTENTICACION Y JWT.md","docTitle":"16. Autenticación y JWT","progressKey":"NODE/Avanzado/16. AutenticacionJWT/index.html"},
  {"courseId":"node","icons":["node.svg"],"cat":"node","title":"17. Despliegue y producción","tag":"Avanzado","desc":"Módulo de aprendizaje de Node.js.","href":"NODE/Avanzado/17. DespliegueProduccion/index.html","kind":"module","studyOrder":17,"docFile":"DESPLIEGUE Y PRODUCCION.md","docTitle":"17. Despliegue y producción","progressKey":"NODE/Avanzado/17. DespliegueProduccion/index.html"},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Ruta del curso CSS3","tag":"Índice","desc":"24 módulos planificados; integración pedagógica progresiva.","href":"CSS/index.html"},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"01. Introducción a CSS","tag":"Fundamentos","desc":"Conecta una hoja externa, interpreta reglas y utiliza DevTools.","href":"CSS/Fundamentos/01. Inicio/index.html","kind":"module","docFile":"01-introduccion-css.md","docTitle":"01. Introducción a CSS","progressKey":"CSS/Fundamentos/01. Inicio/index.html","studyOrder":10},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"02. Selectores y combinadores","tag":"Fundamentos","desc":"Selectores simples, atributos, agrupación y combinadores.","href":"CSS/Fundamentos/02-selectores-y-combinadores/index.html","kind":"module","docFile":"02-selectores-y-combinadores.md","docTitle":"02. Selectores y combinadores","progressKey":"CSS/Fundamentos/02-selectores-y-combinadores/index.html","studyOrder":20},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"03. Cascada, especificidad y herencia","tag":"Fundamentos","desc":"Origen, importancia, especificidad, herencia y depuración.","href":"CSS/Fundamentos/03-cascada-especificidad-herencia/index.html","kind":"module","docFile":"03-cascada-especificidad-herencia.md","docTitle":"03. Cascada, especificidad y herencia","progressKey":"CSS/Fundamentos/03-cascada-especificidad-herencia/index.html","studyOrder":30},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"04. Colores y unidades","tag":"Fundamentos","desc":"Formatos de color, contraste y unidades relativas.","href":"CSS/Fundamentos/04-colores-y-unidades/index.html","kind":"module","docFile":"04-colores-y-unidades.md","docTitle":"04. Colores y unidades","progressKey":"CSS/Fundamentos/04-colores-y-unidades/index.html","studyOrder":40},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"05. Modelo de caja","tag":"Fundamentos","desc":"Calcula dimensiones y controla el espacio sin desbordamientos.","href":"CSS/Fundamentos/05-modelo-de-caja/index.html","kind":"module","docFile":"05-modelo-de-caja.md","docTitle":"05. Modelo de caja","progressKey":"CSS/Fundamentos/05-modelo-de-caja/index.html","studyOrder":50},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"06. Tipografía","tag":"Fundamentos","desc":"Construye una jerarquía legible con fuentes, pesos y espaciado.","href":"CSS/Fundamentos/06-tipografia/index.html","kind":"module","docFile":"06-tipografia.md","docTitle":"06. Tipografía","progressKey":"CSS/Fundamentos/06-tipografia/index.html","studyOrder":60},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"07. Fondos, bordes y sombras","tag":"Fundamentos","desc":"Estiliza componentes sin comprometer la lectura ni la semántica.","href":"CSS/Fundamentos/07-fondos-bordes-y-sombras/index.html","kind":"module","docFile":"07-fondos-bordes-y-sombras.md","docTitle":"07. Fondos, bordes y sombras","progressKey":"CSS/Fundamentos/07-fondos-bordes-y-sombras/index.html","studyOrder":70},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"08. Flujo y Display","tag":"Intermedio","desc":"Comprende el flujo normal, la generación de cajas y el desbordamiento.","href":"CSS/Intermedio/08-flujo-y-display/index.html","kind":"module","docFile":"08-flujo-y-display.md","docTitle":"08. Flujo y Display","progressKey":"CSS/Intermedio/08-flujo-y-display/index.html","studyOrder":80},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"09. Posicionamiento","tag":"Intermedio","desc":"Controla posición, referencias y apilamiento sin romper el flujo.","href":"CSS/Intermedio/09-posicionamiento/index.html","kind":"module","docFile":"09-posicionamiento.md","docTitle":"09. Posicionamiento","progressKey":"CSS/Intermedio/09-posicionamiento/index.html","studyOrder":90},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"10. Pseudoclases y pseudoelementos","tag":"Intermedio","desc":"Distingue estados, relaciones y partes de elementos; conserva accesibilidad.","href":"CSS/Intermedio/10-pseudoclases-y-pseudoelementos/index.html","kind":"module","docFile":"10-pseudoclases-y-pseudoelementos.md","docTitle":"10. Pseudoclases y pseudoelementos","progressKey":"CSS/Intermedio/10-pseudoclases-y-pseudoelementos/index.html","studyOrder":100},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"11. Flexbox","tag":"Intermedio","desc":"Construye filas y columnas flexibles con tamaños, alineación y orden accesibles.","href":"CSS/Intermedio/11-flexbox/index.html","kind":"module","docFile":"11-flexbox.md","docTitle":"11. Flexbox","progressKey":"CSS/Intermedio/11-flexbox/index.html","studyOrder":110},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"12. Grid","tag":"Intermedio","desc":"Controla una cuadrícula bidimensional, sus pistas, áreas y distribución adaptable.","href":"CSS/Intermedio/12-grid/index.html","kind":"module","docFile":"12-grid.md","docTitle":"12. Grid","progressKey":"CSS/Intermedio/12-grid/index.html","studyOrder":120},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"13. Estilos de formularios","tag":"Intermedio","desc":"Aplica estilos a controles nativos sin perder etiquetas, foco ni validación accesible.","href":"CSS/Intermedio/13-estilos-de-formularios/index.html","kind":"module","docFile":"13-estilos-de-formularios.md","docTitle":"13. Estilos de formularios","progressKey":"CSS/Intermedio/13-estilos-de-formularios/index.html","studyOrder":130},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"14. Responsive Design","tag":"Intermedio","desc":"Adapta el contenido a diferentes ventanas y dispositivos con diseño mobile first.","href":"CSS/Intermedio/14-responsive-design/index.html","kind":"module","docFile":"14-responsive-design.md","docTitle":"14. Responsive Design","progressKey":"CSS/Intermedio/14-responsive-design/index.html","studyOrder":140},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"15. Variables y funciones CSS","tag":"Avanzado","desc":"Centraliza valores y construye escalas fluidas.","href":"CSS/Avanzado/15-variables-y-funciones-css/index.html","kind":"module","docFile":"15-variables-y-funciones-css.md","docTitle":"15. Variables y funciones CSS","progressKey":"CSS/Avanzado/15-variables-y-funciones-css/index.html","studyOrder":150},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"16. Transformaciones","tag":"Avanzado","desc":"Modifica la representación visual sin reorganizar el flujo normal.","href":"CSS/Avanzado/16-transformaciones/index.html","kind":"module","docFile":"16-transformaciones.md","docTitle":"16. Transformaciones","progressKey":"CSS/Avanzado/16-transformaciones/index.html","studyOrder":160},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"17. Transiciones y animaciones","tag":"Avanzado","desc":"Diseña movimiento controlado y accesible.","href":"CSS/Avanzado/17-transiciones-y-animaciones/index.html","kind":"module","docFile":"17-transiciones-y-animaciones.md","docTitle":"17. Transiciones y animaciones","progressKey":"CSS/Avanzado/17-transiciones-y-animaciones/index.html","studyOrder":170},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"18. Filtros, máscaras y efectos","tag":"Avanzado","desc":"Aplica efectos visuales manteniendo una alternativa legible.","href":"CSS/Avanzado/18-filtros-mascaras-y-efectos/index.html","kind":"module","docFile":"18-filtros-mascaras-y-efectos.md","docTitle":"18. Filtros, máscaras y efectos","progressKey":"CSS/Avanzado/18-filtros-mascaras-y-efectos/index.html","studyOrder":180},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"19. Container Queries","tag":"Avanzado","desc":"Adapta componentes al espacio de su contenedor.","href":"CSS/Avanzado/19-container-queries/index.html","kind":"module","docFile":"19-container-queries.md","docTitle":"19. Container Queries","progressKey":"CSS/Avanzado/19-container-queries/index.html","studyOrder":190},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"20. CSS moderno","tag":"Avanzado","desc":"Incorpora funciones modernas con mejora progresiva.","href":"CSS/Avanzado/20-css-moderno/index.html","kind":"module","docFile":"20-css-moderno.md","docTitle":"20. CSS moderno","progressKey":"CSS/Avanzado/20-css-moderno/index.html","studyOrder":200},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"21. Arquitectura CSS","tag":"Avanzado","desc":"Organiza reglas para evitar duplicaciones y conflictos.","href":"CSS/Avanzado/21-arquitectura-css/index.html","kind":"module","docFile":"21-arquitectura-css.md","docTitle":"21. Arquitectura CSS","progressKey":"CSS/Avanzado/21-arquitectura-css/index.html","studyOrder":210},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"22. Design Systems","tag":"Avanzado","desc":"Construye una biblioteca de componentes y estados reutilizables.","href":"CSS/Avanzado/22-design-systems/index.html","kind":"module","docFile":"22-design-systems.md","docTitle":"22. Design Systems","progressKey":"CSS/Avanzado/22-design-systems/index.html","studyOrder":220},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"23. Rendimiento y calidad","tag":"Avanzado","desc":"Mide y corrige problemas de rendimiento, accesibilidad y compatibilidad.","href":"CSS/Avanzado/23-rendimiento-y-calidad/index.html","kind":"module","docFile":"23-rendimiento-y-calidad.md","docTitle":"23. Rendimiento y calidad","progressKey":"CSS/Avanzado/23-rendimiento-y-calidad/index.html","studyOrder":230},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"24. Publicación web","tag":"Avanzado","desc":"Integra y publica un proyecto HTML/CSS con comprobaciones reproducibles.","href":"CSS/Avanzado/24-publicacion-web/index.html","kind":"module","docFile":"24-publicacion-web.md","docTitle":"24. Publicación web","progressKey":"CSS/Avanzado/24-publicacion-web/index.html","studyOrder":240},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"01. Primera hoja de estilos","tag":"Fundamentos","desc":"Vincula una hoja y comprueba estilos calculados.","href":"CSS/Ejercicios/Fundamentos/01-primera-hoja-de-estilos/index.html","moduleNumbers":[1],"studyOrder":11},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"02. Selectores y combinadores","tag":"Fundamentos","desc":"Comprueba selectores y relaciones del DOM.","href":"CSS/Ejercicios/Fundamentos/02-selectores-y-combinadores/index.html","moduleNumbers":[2],"studyOrder":21},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"03. Cascada y herencia","tag":"Fundamentos","desc":"Predice y comprueba valores de la cascada.","href":"CSS/Ejercicios/Fundamentos/03-cascada-y-herencia/index.html","moduleNumbers":[3],"studyOrder":31},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"03A. Colores y unidades","tag":"Fundamentos","desc":"Comprueba colores y unidades relativas.","href":"CSS/Ejercicios/Fundamentos/03a-colores-y-unidades/index.html","moduleNumbers":[4],"studyOrder":41},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"04-box-model-y-especificidad","tag":"Fundamentos","desc":"Compara dimensiones de cajas y especificidad.","href":"CSS/Ejercicios/Fundamentos/04-box-model-y-especificidad/index.html","moduleNumbers":[3,5],"studyOrder":51},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"04A. Tipografía","tag":"Fundamentos","desc":"Construye una jerarquía de lectura con tamaños, pesos e interlineado.","href":"CSS/Ejercicios/Fundamentos/04a-tipografia/index.html","moduleNumbers":[6],"studyOrder":61},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"04B. Fondos, bordes y sombras","tag":"Fundamentos","desc":"Estiliza una tarjeta manteniendo contraste y respaldo.","href":"CSS/Ejercicios/Fundamentos/04b-fondos-bordes-y-sombras/index.html","moduleNumbers":[7],"studyOrder":71},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"Evaluación CSS — Fundamentos","tag":"Evaluación CSS","desc":"Evaluación acumulativa de Fundamentos y evidencia práctica.","href":"CSS/Evaluaciones/fundamentos.html"},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"05-position-y-z-index","tag":"Intermedio","desc":"Experimenta con posicionamiento y capas.","href":"CSS/Ejercicios/Intermedio/05-position-y-z-index/index.html","moduleNumbers":[9],"studyOrder":91},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"06. Reto Flexbox y Grid","tag":"Intermedio","desc":"Resuelve retos de maquetación flexible y cuadrículas.","href":"CSS/Ejercicios/Intermedio/06-reto-flexbox-y-grid/index.html","moduleNumbers":[11,12],"studyOrder":121},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"07. Responsive Media y Clamp","tag":"Intermedio","desc":"Simula anchos y tipografía adaptable.","href":"CSS/Ejercicios/Intermedio/07-responsive-media-y-clamp/index.html","moduleNumbers":[14],"studyOrder":141},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"Evaluación CSS — Intermedio","tag":"Evaluación CSS","desc":"Evaluación acumulativa de nivel Intermedio y evidencia práctica.","href":"CSS/Evaluaciones/intermedio.html"},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"08. Variables CSS y Modo Oscuro","tag":"Avanzado","desc":"Modifica propiedades personalizadas y temas.","href":"CSS/Ejercicios/Avanzado/08-variables-css-y-modo-oscuro/index.html","moduleNumbers":[15],"studyOrder":151},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"09. Transiciones y Keyframes","tag":"Avanzado","desc":"Compara curvas de animación.","href":"CSS/Ejercicios/Avanzado/09-transiciones-y-keyframes/index.html","moduleNumbers":[17],"studyOrder":171},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"10. Container Queries y :has()","tag":"Avanzado","desc":"Adapta componentes al contenedor y selecciona estados.","href":"CSS/Ejercicios/Avanzado/10-container-queries-y-has/index.html","moduleNumbers":[19,20],"studyOrder":201},
  {"courseId":"css","icons":["css3.svg"],"cat":"ejercicios","title":"Evaluación CSS — Avanzado","tag":"Evaluación CSS","desc":"Evaluación acumulativa de nivel Avanzado y evidencia práctica.","href":"CSS/Evaluaciones/avanzado.html"},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Centro de Laboratorios CSS3","tag":"Laboratorios","desc":"Prácticas guiadas y simuladores complementarios de CSS por nivel.","href":"CSS/Laboratorios/index.html"},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 01 · CSS externo y DevTools","tag":"Fundamentos","desc":"Práctica guiada con archivos reales y diagnóstico de rutas.","href":"CSS/Laboratorios/Fundamentos/01-lab-css-externo-y-devtools/index.html","moduleNumbers":[1],"studyOrder":12},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 02 · Selectores y árbol DOM","tag":"Fundamentos","desc":"Predice coincidencias y comprueba estilos con DevTools.","href":"CSS/Laboratorios/Fundamentos/02-lab-selectores-y-dom/index.html","moduleNumbers":[2],"studyOrder":22},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 03 · Cascada y DevTools","tag":"Fundamentos","desc":"Diagnóstico real de conflictos y herencia.","href":"CSS/Laboratorios/Fundamentos/03-lab-cascada-y-devtools/index.html","moduleNumbers":[3],"studyOrder":32},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 05 · Colores, contraste y unidades","tag":"Fundamentos","desc":"Mide unidades y contraste en archivos reales.","href":"CSS/Laboratorios/Fundamentos/04-lab-colores-y-unidades/index.html","moduleNumbers":[4],"studyOrder":42},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 06 · Modelo de caja con DevTools","tag":"Fundamentos","desc":"Mide la caja de contenido, relleno y borde.","href":"CSS/Laboratorios/Fundamentos/05-lab-modelo-de-caja/index.html","moduleNumbers":[5],"studyOrder":52},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 09 · Jerarquía tipográfica y legibilidad","tag":"Fundamentos","desc":"Construye una jerarquía de lectura con tamaños, pesos e interlineado.","href":"CSS/Laboratorios/Fundamentos/06-lab-tipografia/index.html","moduleNumbers":[6],"studyOrder":62},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 07 · Tarjeta con gradiente, borde y sombra","tag":"Fundamentos","desc":"Estiliza una tarjeta manteniendo contraste y respaldo.","href":"CSS/Laboratorios/Fundamentos/07-lab-fondos-bordes-y-sombras/index.html","moduleNumbers":[7],"studyOrder":72},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 08 · Flujo, visibilidad y desbordamiento","tag":"Intermedio","desc":"Diagnostica qué caja ocupa espacio y cómo recuperar contenido recortado sin cambiar el orden del documento.","href":"CSS/Laboratorios/Intermedio/08-lab-flujo-y-display/index.html","moduleNumbers":[8],"studyOrder":82},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 09 · Posicionamiento y contextos de apilamiento","tag":"Intermedio","desc":"Identifica la referencia de un elemento absoluto y corrige un solapamiento entre contextos.","href":"CSS/Laboratorios/Intermedio/09-lab-posicionamiento/index.html","moduleNumbers":[9],"studyOrder":92},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 10 · Estados de un formulario y decoración","tag":"Intermedio","desc":"Distingue el estado del control y el contenido generado, y conserva el foco al usar el teclado.","href":"CSS/Laboratorios/Intermedio/10-lab-pseudoclases-y-pseudoelementos/index.html","moduleNumbers":[10],"studyOrder":102},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 11 · Reparto y salto de línea con Flexbox","tag":"Intermedio","desc":"Calcula el reparto del espacio libre y comprueba cómo cambia la distribución al reducir el ancho.","href":"CSS/Laboratorios/Intermedio/11-lab-flexbox/index.html","moduleNumbers":[11],"studyOrder":112},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 12 · Pistas vacías y filas implícitas con Grid","tag":"Intermedio","desc":"Compara auto-fill y auto-fit y verifica cuándo se crea una fila implícita.","href":"CSS/Laboratorios/Intermedio/12-lab-grid/index.html","moduleNumbers":[12],"studyOrder":122},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 13 · Validación nativa y foco de un formulario","tag":"Intermedio","desc":"Estiliza un formulario que sigue siendo operable con teclado y comunica errores sin depender del color.","href":"CSS/Laboratorios/Intermedio/13-lab-estilos-de-formularios/index.html","moduleNumbers":[13],"studyOrder":132},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 14 · Punto de ruptura por contenido","tag":"Intermedio","desc":"Elige un punto de ruptura a partir del espacio necesario para leer y navegar.","href":"CSS/Laboratorios/Intermedio/14-lab-responsive-design/index.html","moduleNumbers":[14],"studyOrder":142},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 15 · Alcance, respaldo y escala fluida","tag":"Avanzado","desc":"Comprueba cómo una propiedad registrada responde a un valor inválido y cómo clamp limita el tamaño de texto.","href":"CSS/Laboratorios/Avanzado/15-lab-variables-y-funciones-css/index.html","moduleNumbers":[15],"studyOrder":152},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 16 · Caja de layout y caja transformada","tag":"Avanzado","desc":"Compara la geometría original con la transformación visual, el origen y la perspectiva.","href":"CSS/Laboratorios/Avanzado/16-lab-transformaciones/index.html","moduleNumbers":[16],"studyOrder":162},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 17 · Movimiento con alternativa reducida","tag":"Avanzado","desc":"Añade una transición de interacción y una animación puntual que respeten la preferencia de movimiento.","href":"CSS/Laboratorios/Avanzado/17-lab-transiciones-y-animaciones/index.html","moduleNumbers":[17],"studyOrder":172},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 18 · Filtros, máscaras y respaldo visual","tag":"Avanzado","desc":"Distingue el filtro del elemento, el de su fondo y la diferencia entre recorte y enmascarado.","href":"CSS/Laboratorios/Avanzado/18-lab-filtros-mascaras-y-efectos/index.html","moduleNumbers":[18],"studyOrder":182},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 19 · Tarjetas que responden a su contenedor","tag":"Avanzado","desc":"Compara dos instancias en la misma ventana y adapta cada una al ancho local del contenedor.","href":"CSS/Laboratorios/Avanzado/19-lab-container-queries/index.html","moduleNumbers":[19],"studyOrder":192},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 20 · Mejora progresiva con color y propiedades lógicas","tag":"Avanzado","desc":"Aplica una mejora de color opcional, conserva un respaldo legible y valida el comportamiento en distintas direcciones de escritura.","href":"CSS/Laboratorios/Avanzado/20-lab-css-moderno/index.html","moduleNumbers":[20],"studyOrder":202},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 21 · Migración de reglas a capas y componentes","tag":"Avanzado","desc":"Mantén una variante BEM estable al refactorizar reglas heredadas y verifica la precedencia entre capas.","href":"CSS/Laboratorios/Avanzado/21-lab-arquitectura-css/index.html","moduleNumbers":[21],"studyOrder":212},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 22 · Tokens, temas y estados de un componente","tag":"Avanzado","desc":"Reutiliza un componente en dos temas y documenta qué valores se pueden configurar.","href":"CSS/Laboratorios/Avanzado/22-lab-design-systems/index.html","moduleNumbers":[22],"studyOrder":222},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 23 · Línea base de estilos y estabilidad del layout","tag":"Avanzado","desc":"Usa DevTools para comparar los recursos y el espacio reservado antes de aceptar una optimización.","href":"CSS/Laboratorios/Avanzado/23-lab-rendimiento-y-calidad/index.html","moduleNumbers":[23],"studyOrder":232},
  {"courseId":"css","icons":["css3.svg"],"cat":"css","title":"Lab 24 · Rutas y verificación de un sitio estático","tag":"Avanzado","desc":"Verifica una entrega HTML/CSS bajo una ruta de publicación y diagnostica una hoja que no se carga.","href":"CSS/Laboratorios/Avanzado/24-lab-publicacion-web/index.html","moduleNumbers":[24],"studyOrder":242},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"Exhibición de proyectos CSS","tag":"Proyectos CSS","desc":"Proyectos por nivel.","href":"CSS/Proyectos/index.html","kind":"exhibition"},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"01. Tarjeta de presentación","tag":"Fundamentos","desc":"Modelo de caja, tipografía, variantes y contraste.","href":"CSS/Fundamentos/11. Ejercicios/Tarjeta de presentacion/index.html"},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"02. Catálogo de productos","tag":"Fundamentos","desc":"Identidad de marca, modelo de caja, tipografía y tarjetas de producto sin Grid ni Flexbox.","href":"CSS/Proyectos/Fundamentos/catalogo-productos/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Identidad de marca, modelo de caja, tipografía y tarjetas de producto sin Grid ni Flexbox.","actions":[{"label":"Guía","href":"CSS/Proyectos/Fundamentos/catalogo-productos/documentacion/01-guia-construccion.md"},{"label":"CSS comentado","href":"CSS/Proyectos/Fundamentos/catalogo-productos/style.css"},{"label":"Rúbrica","href":"CSS/Proyectos/Fundamentos/catalogo-productos/rubrica.json"}]}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"03. Landing page comercial","tag":"Fundamentos","desc":"Página de presentación de un servicio con jerarquía tipográfica, fondos, enlaces y llamadas a la acción.","href":"CSS/Proyectos/Fundamentos/landing-comercial/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Página de presentación de un servicio con jerarquía tipográfica, fondos, enlaces y llamadas a la acción.","actions":[{"label":"Guía","href":"CSS/Proyectos/Fundamentos/landing-comercial/documentacion/01-guia-construccion.md"},{"label":"CSS comentado","href":"CSS/Proyectos/Fundamentos/landing-comercial/style.css"},{"label":"Rúbrica","href":"CSS/Proyectos/Fundamentos/landing-comercial/rubrica.json"}]}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"04. Acordeón semántico nativo","tag":"Intermedio","desc":"Estiliza details y summary con estados, foco y Flexbox.","href":"CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/index.html","exhibition":{"level":"intermedio"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"05. Chatbox con Flexbox","tag":"Intermedio","desc":"Maquetación de una conversación local con Flexbox, align-self y media queries.","href":"CSS/Proyectos/CHATBOX/index.html","exhibition":{"level":"intermedio"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"06. Holy Grail: Grid y Flexbox","tag":"Intermedio","desc":"Comparación de Grid y Flexbox con controles radio, selectores de hermanos y media queries.","href":"CSS/Intermedio/10. Responsive Design/09. Holi Grail/holigrail.html","exhibition":{"level":"intermedio"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"07. Tienda de comercio electrónico","tag":"Intermedio","desc":"Tienda adaptable con filtros nativos CSS y rejilla de productos, sin carrito simulado.","href":"CSS/Proyectos/Intermedio/tienda-electronica/index.html","exhibition":{"level":"intermedio","label":"Intermedio","description":"Tienda adaptable con filtros nativos CSS y rejilla de productos, sin carrito simulado.","actions":[{"label":"Guía","href":"CSS/Proyectos/Intermedio/tienda-electronica/documentacion/01-guia-construccion.md"},{"label":"CSS comentado","href":"CSS/Proyectos/Intermedio/tienda-electronica/style.css"},{"label":"Rúbrica","href":"CSS/Proyectos/Intermedio/tienda-electronica/rubrica.json"}]}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"08. Plataforma de streaming","tag":"Intermedio","desc":"Catálogo audiovisual adaptable con navegación por categorías y tarjetas editoriales.","href":"CSS/Proyectos/Intermedio/plataforma-streaming/index.html","exhibition":{"level":"intermedio","label":"Intermedio","description":"Catálogo audiovisual adaptable con navegación por categorías y tarjetas editoriales.","actions":[{"label":"Guía","href":"CSS/Proyectos/Intermedio/plataforma-streaming/documentacion/01-guia-construccion.md"},{"label":"CSS comentado","href":"CSS/Proyectos/Intermedio/plataforma-streaming/style.css"},{"label":"Rúbrica","href":"CSS/Proyectos/Intermedio/plataforma-streaming/rubrica.json"}]}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"09. Tarjetas de precios","tag":"Avanzado","desc":"Comparador de planes ficticios con Grid, propiedades personalizadas y estados CSS.","href":"CSS/Proyectos/PRICING CARDS/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"10. Portafolio editorial","tag":"Avanzado","desc":"Variables CSS, tipografía fluida y maquetación adaptable.","href":"CSS/Proyectos/WEB PAGE/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"11. Panel administrativo","tag":"Avanzado","desc":"CSS Grid, indicadores ficticios y tabla adaptable.","href":"CSS/Proyectos/ADMIN DASHBOARD/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"12. Revista editorial","tag":"Avanzado","desc":"Composición editorial con Grid y tipografía fluida.","href":"CSS/Proyectos/MAGAZINE EDITORIAL/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"13. Acordeón con estados CSS","tag":"Avanzado","desc":"Practica :checked, :has(), Grid, transiciones y limitaciones de accesibilidad.","href":"CSS/Proyectos/ACCORDION MENU/DIVS/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"14. Menú lateral adaptable","tag":"Avanzado","desc":"Menú expandible con estados CSS, enlaces reales, Flexbox y foco visible.","href":"CSS/Proyectos/SIDEBAR MENU/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"15. Tarjeta reversible 3D","tag":"Avanzado","desc":"Perspectiva, transformaciones 3D, estados y movimiento reducido.","href":"CSS/Proyectos/FLIPPER CARD/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"16. Portafolio animado","tag":"Avanzado","desc":"Animaciones CSS y alternativa de movimiento reducido.","href":"CSS/Proyectos/WEB PAGE ANIMATIONS/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"17. Dashboard financiero","tag":"Avanzado","desc":"Dashboard con tokens, consultas de contenedor y visualización de datos ficticios.","href":"CSS/Proyectos/Avanzado/dashboard-financiero/index.html","exhibition":{"level":"avanzado","label":"Avanzado","description":"Dashboard con tokens, consultas de contenedor y visualización de datos ficticios.","actions":[{"label":"Guía","href":"CSS/Proyectos/Avanzado/dashboard-financiero/documentacion/01-guia-construccion.md"},{"label":"CSS comentado","href":"CSS/Proyectos/Avanzado/dashboard-financiero/style.css"},{"label":"Rúbrica","href":"CSS/Proyectos/Avanzado/dashboard-financiero/rubrica.json"}]}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"18. Portada animada con scroll","tag":"Avanzado","desc":"Animación vinculada al desplazamiento mediante scroll(), con respaldo estático.","href":"CSS/Proyectos/ONE VIEW PAGE/index.html","exhibition":{"level":"avanzado"}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"19. Plataforma de gestión hotelera","tag":"Avanzado","desc":"Sistema visual de habitaciones, estados accesibles, filtros y tokens reutilizables.","href":"CSS/Proyectos/Avanzado/gestion-hotelera/index.html","exhibition":{"level":"avanzado","label":"Avanzado","description":"Sistema visual de habitaciones, estados accesibles, filtros y tokens reutilizables.","actions":[{"label":"Guía","href":"CSS/Proyectos/Avanzado/gestion-hotelera/documentacion/01-guia-construccion.md"},{"label":"CSS comentado","href":"CSS/Proyectos/Avanzado/gestion-hotelera/style.css"},{"label":"Rúbrica","href":"CSS/Proyectos/Avanzado/gestion-hotelera/rubrica.json"}]}},
  {"courseId":"css","icons":["css3.svg"],"cat":"proyectos","title":"20. Sistema de diseño","tag":"Avanzado","desc":"Tokens, variantes, componentes y estados accesibles.","href":"CSS/Proyectos/DESIGN SYSTEM STUDIO/index.html","exhibition":{"level":"avanzado"}},

  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg","github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "Ruta del curso Git y GitHub",
    tag: "Índice",
    desc: "Módulos, competencias, ejercicios, laboratorios y evaluación.",
    href: "GIT y GITHUB/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "01. Introducción y Configuración Git",
    tag: "Fundamentos",
    desc: "Control de versiones distribuido, Git vs GitHub, identidad global y llaves SSH Ed25519.",
    href: "GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html",
    docFile: "INTRODUCCION Y CONFIGURACION.md", // Identifica el apunte asociado a este módulo.
    docTitle: "01. Introducción y Configuración", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/01. Introduccion y Configuracion/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "02. Primer Repositorio y Commits",
    tag: "Fundamentos",
    desc: "git init, Working Tree, Staging Area, git add, commit, status, diff y .gitignore.",
    href: "GIT y GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html",
    docFile: "PRIMER REPOSITORIO.md", // Identifica el apunte asociado a este módulo.
    docTitle: "02. Primer Repositorio y Commits", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/02. Primer Repositorio y Commits/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "03. Repositorios Remotos y GitHub",
    tag: "Fundamentos",
    desc: "git remote, origin, clone, push, pull, fetch y creación de README.md.",
    href: "GIT y GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html",
    docFile: "REMOTOS Y GITHUB.md", // Identifica el apunte asociado a este módulo.
    docTitle: "03. Repositorios Remotos y GitHub", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/03. Repositorios Remotos y GitHub/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "04. Ramas y Merge",
    tag: "Fundamentos",
    desc: "git branch, switch -c, HEAD, Fast-Forward y Merge de 3 vías.",
    href: "GIT y GITHUB/Fundamentos/04-ramas-y-merge/index.html",
    docFile: "RAMAS Y MERGE.md", // Identifica el apunte asociado a este módulo.
    docTitle: "04. Ramas y Merge", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/04. Ramas y Merge/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "05. Resolución de Conflictos",
    tag: "Intermedio",
    desc: "Cómo leer marcadores <<<<<<< ======= >>>>>>>, resolver colisiones y usar merge --abort.",
    href: "GIT y GITHUB/Intermedio/05-resolucion-de-conflictos/index.html",
    docFile: "RESOLUCION DE CONFLICTOS.md", // Identifica el apunte asociado a este módulo.
    docTitle: "05. Resolución de Conflictos", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/05. Resolucion de Conflictos/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "06. Deshacer Cambios y Stash",
    tag: "Intermedio",
    desc: "git stash, restore, commit --amend, reset (--soft, --mixed, --hard), revert y reflog.",
    href: "GIT y GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html",
    docFile: "DESHACER Y STASH.md", // Identifica el apunte asociado a este módulo.
    docTitle: "06. Deshacer Cambios y Stash", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/06. Deshacer Cambios y Stash/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "07. Rebase e Historial Limpio",
    tag: "Intermedio",
    desc: "merge vs rebase, regla de oro de historia pública, rebase interactivo (-i) y cherry-pick.",
    href: "GIT y GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html",
    docFile: "REBASE E HISTORIAL.md", // Identifica el apunte asociado a este módulo.
    docTitle: "07. Rebase e Historial Limpio", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/07. Rebase e Historial Limpio/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "08. Pull Requests y Colaboración",
    tag: "Intermedio",
    desc: "Forks, upstream, Pull Requests, Code Review, Issues y flujo colaborativo Open Source.",
    href: "GIT y GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html",
    docFile: "PULL REQUESTS.md", // Identifica el apunte asociado a este módulo.
    docTitle: "08. Pull Requests y Colaboración", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/08. Pull Requests y Colaboracion/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "09. Flujos de Trabajo y Versionado",
    tag: "Intermedio",
    desc: "GitHub Flow vs Git Flow, Conventional Commits, git tag y Versionado Semántico (SemVer).",
    href: "GIT y GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html",
    docFile: "FLUJOS Y VERSIONADO.md", // Identifica el apunte asociado a este módulo.
    docTitle: "09. Flujos de Trabajo y Versionado", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/09. Flujos de Trabajo y Versionado/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "10. Git avanzado",
    tag: "Avanzado",
    desc: "Diagnostica regresiones e investiga commits con una prueba reproducible.",
    href: "GIT y GITHUB/Avanzado/10-git-avanzado/index.html",
    docFile: "GIT AVANZADO.md", // Identifica el apunte asociado a este módulo.
    docTitle: "10. Git Avanzado (Bisect, Worktree, Blame)", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/10. Git Avanzado/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "11. Seguridad y buenas prácticas",
    tag: "Avanzado",
    desc: "Aplica exclusiones y responde a incidentes con valores ficticios.",
    href: "GIT y GITHUB/Avanzado/11-seguridad-y-buenas-practicas/index.html",
    docFile: "SEGURIDAD Y BUENAS PRACTICAS.md", // Identifica el apunte asociado a este módulo.
    docTitle: "11. Seguridad, .gitignore y Secretos", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/11. Seguridad y Buenas Practicas/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "12. GitHub Actions y CI/CD",
    tag: "Avanzado",
    desc: "Localiza la causa de una validación fallida y reconoce cuándo hacen falta permisos.",
    href: "GIT y GITHUB/Avanzado/12-github-actions-y-ci/index.html",
    docFile: "GITHUB ACTIONS Y CI.md", // Identifica el apunte asociado a este módulo.
    docTitle: "12. GitHub Actions y CI/CD", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/12. GitHub Actions y CI/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "13. Funcionamiento interno de Git",
    tag: "Avanzado",
    desc: "Relaciona referencias, commits, árboles, blobs e índice.",
    href: "GIT y GITHUB/Avanzado/13-funcionamiento-interno/index.html",
    docFile: "FUNCIONAMIENTO INTERNO.md", // Identifica el apunte asociado a este módulo.
    docTitle: "13. Funcionamiento Interno (Blobs, Trees, Refs)", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/13. Funcionamiento Interno/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg","github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "Documentación Completa Git y GitHub",
    tag: "13 Guías MD",
    desc: "Apuntes completos en Markdown con diagramas Mermaid, cheatsheets y autoevaluaciones.",
    href: "GIT y GITHUB/Documentacion/index.html",
  },
  {
    studyOrder: 1, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "01. Configuración de Git",
    tag: "Git · Principiante",
    desc: "Diagnosticar configuración efectiva.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html",
  },
  {
    studyOrder: 2, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "02. Dominio del staging area",
    tag: "Git · Principiante",
    desc: "Seleccionar cambios para un commit.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html",
  },
  {
    studyOrder: 3, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "03. Simulador Terminal Git",
    tag: "Git",
    desc: "Completa 5 misiones ejecutando git init, add, commit, switch -c y log en terminal.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/index.html",
  },
  {
    studyOrder: 4, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "04. Archivos ignorados y rastreados",
    tag: "Git · Intermedio",
    desc: "Interpretar exclusión y rastreo.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html",
  },
  {
    studyOrder: 11, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "05. Fetch, pull y push",
    tag: "Git · Intermedio",
    desc: "Distinguir referencias locales y remotas.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html",
  },
  {
    studyOrder: 17, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "06. Comparación de versiones",
    tag: "Git · Intermedio",
    desc: "Elegir los extremos de una comparación.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html",
  },
  {
    studyOrder: 108, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "07. Estrategias de merge",
    tag: "Git · Intermedio",
    desc: "Predecir la topología de la integración.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/07-estrategias-de-merge/index.html",
  },
  {
    studyOrder: 109, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "08. Ramas divergentes",
    tag: "Git · Intermedio",
    desc: "Interpretar ahead y behind.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/08-ramas-divergentes/index.html",
  },
  {
    studyOrder: 110, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "09. Resolución de conflictos",
    tag: "Git",
    desc: "Limpia marcadores de conflicto en 3 escenarios reales y verifica git add + commit.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html",
  },
  {
    studyOrder: 111, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "10. Rechazo de push",
    tag: "Git · Intermedio",
    desc: "Proteger cambios ajenos durante la integración.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/10-rechazo-de-push/index.html",
  },
  {
    studyOrder: 112, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "11. Recuperación con stash, reset y reflog",
    tag: "Git",
    desc: "Resuelve 4 emergencias reales eligiendo entre stash, restore, reset --soft y revert.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html",
  },
  {
    studyOrder: 113, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "12. Rebase y preparación de pull requests",
    tag: "Git",
    desc: "Compacta commits con squash/drop, cierra Issues con Closes #35 y valida tu PR.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html",
  },
  {
    studyOrder: 114, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "13. Conventional Commits y SemVer",
    tag: "Git · Intermedio",
    desc: "Calcular una versión según el contrato.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html",
  },
  {
    studyOrder: 216, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "15. Investigación con blame y grep",
    tag: "Git · Avanzado",
    desc: "Localizar una línea y leer su contexto.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/15-investigacion-con-blame-y-grep/index.html",
  },
  {
    studyOrder: 217, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "16. Cherry-pick y Git bisect",
    tag: "Git",
    desc: "Rescata commits específicos con cherry-pick y localiza bugs en el historial con búsqueda binaria.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/16-cherry-pick-y-git-bisect/index.html",
  },
  {
    studyOrder: 218, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "17. Protección de secretos",
    tag: "Git · Avanzado",
    desc: "Responder a una exposición ficticia.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/17-proteccion-de-secretos/index.html",
  },
  {
    studyOrder: 219, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "18. Diagnóstico de GitHub Actions",
    tag: "Git · Avanzado",
    desc: "Distinguir errores del pipeline.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/18-diagnostico-de-github-actions/index.html",
  },
  {
    studyOrder: 220, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "19. Objetos internos de Git",
    tag: "Git · Avanzado",
    desc: "Vincular objetos y nombres.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/19-objetos-internos-de-git/index.html",
  },
  {
    studyOrder: 221, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "20. Diagnóstico de staging, remoto y worktree",
    tag: "Git",
    desc: "Diagnostica el estado del repositorio y reconoce los objetos internos de Git.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/20-diagnostico-de-staging-remoto-y-worktree/index.html",
  },
  {
    studyOrder: 5, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "04A. Selección de fragmentos con Git", // Identifica la actividad en el portal y buscador.
    tag: "Git · Fundamentos", // Comunica tecnología y nivel.
    desc: "Prepara cambios selectivos con git add -p.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Fundamentos/04a-seleccion-de-fragmentos/index.html", // Destino relativo válido también sin conexión.
  },
  {
    studyOrder: 115, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "14. Revisión de cambios y Pull Request", // Identifica la actividad en el portal y buscador.
    tag: "Git · Intermedio", // Comunica tecnología y nivel.
    desc: "Revisa aportes y comprueba el SHA corregido.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Intermedio/14-revision-de-pull-request/index.html", // Destino relativo válido también sin conexión.
  },
  {
    studyOrder: 222, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "21. Bisect con revisiones no clasificables", // Identifica la actividad en el portal y buscador.
    tag: "Git · Avanzado", // Comunica tecnología y nivel.
    desc: "Investiga regresiones y reconoce resultados ambiguos.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Avanzado/21-investigacion-de-regresiones-no-clasificables/index.html", // Destino relativo válido también sin conexión.
  },
  {
    studyOrder: 90, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // El filtro de práctica incluye las evaluaciones de cada nivel.
    title: "Evaluación de Fundamentos de Git", // Identifica el alcance del cuestionario antes de abrirlo.
    tag: "Git · Fundamentos", // Asocia la ficha al nivel que acredita el cuestionario.
    desc: "Comprueba configuración, índice, commits e integración de ramas.", // Resume las competencias requeridas en esta evaluación.
    href: "GIT y GITHUB/Evaluaciones/fundamentos.html", // Abre la evaluación y conserva su clave de progreso existente.
  },
  {
    studyOrder: 190, // Posición pedagógica, independiente del número histórico.
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Mantiene la evaluación junto a las prácticas del portal.
    title: "Evaluación de Intermedio de Git", // Distingue esta entrada de Fundamentos y Avanzado.
    tag: "Git · Intermedio", // El nivel indica el tramo que se acaba de estudiar.
    desc: "Resuelve decisiones de integración, recuperación, colaboración y versionado.", // Explica el alcance de la revisión intermedia.
    href: "GIT y GITHUB/Evaluaciones/intermedio.html", // Enlace relativo que también funciona con la copia local del portal.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Mantiene visible la evaluación tanto en el portal como en su filtro.
    title: "Evaluación integradora de Git", // Conserva el título usado por el buscador.
    studyOrder: 290, // Cierra la ruta Git después de todas las prácticas avanzadas.
    tag: "Evaluación Git", // La categoría distingue el examen de un ejercicio individual.
    desc: "Diagnostica un incidente de entrega que combina índice, historia, remotos, CI y seguridad.", // Describe el caso que integra el nivel avanzado.
    href: "GIT y GITHUB/Evaluaciones/avanzado.html", // Conserva el destino y la identidad histórica de la evaluación final.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg","github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    kind: "exhibition", // Identifica el acceso al portafolio del curso.
    title: "Exhibición de Proyectos Git y GitHub",
    tag: "Proyecto Git",
    desc: "Portafolio práctico de Git: simulador terminal, resolución de conflictos y flujo GitHub.",
    href: "GIT y GITHUB/Proyectos/index.html",
    exhibition: {"badge":"GIT Y GITHUB · 14 PROYECTOS · FLUJOS Y CALIDAD","description":"Proyectos integradores desde tu primer repositorio personal hasta flujos con ramas, Pull Requests, Git Flow, reglas .gitignore y Conventional Commits con SemVer."}, // Cabecera específica del curso.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "01. Repositorio personal",
    tag: "Proyecto Git",
    desc: "Administra un portafolio local con .gitignore, rama de documentación, merge --ff-only y remoto local.",
    href: "GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html",
    exhibition: {"level":"fundamentos","label":"Fundamentos","description":"Administra un portafolio local con .gitignore, rama de documentación, merge --ff-only y remoto local.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "08. Inspector de .gitignore y Conventional Commits",
    tag: "Proyecto Git",
    desc: "Prueba reglas .gitignore en vivo y calcula el impacto SemVer de tus Conventional Commits.",
    href: "GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html",
    exhibition: {"level":"intermedio","label":"Intermedio","description":"Comprueba qué archivos se excluyen y cómo los mensajes de commit determinan el versionado SemVer.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "09. Simulador de Git Flow",
    tag: "Proyecto Git",
    desc: "Carriles visuales de main, develop, feature/*, release/* y hotfix/* con tags SemVer.",
    href: "GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html",
    exhibition: {"level":"intermedio","label":"Intermedio","description":"Coordina carriles visuales entre main, develop, feature/*, release/* y hotfix/* con tags SemVer.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "10. GitHub Team Collaboration Studio",
    tag: "Proyecto Git",
    desc: "Simula issues, revisión por roles, verificación de CI y protección antes de integrar.",
    href: "GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/index.html",
    exhibition: {"level":"intermedio","label":"Intermedio","description":"Distribuye responsabilidades entre roles y completa el ciclo de revisión de un Pull Request.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "11. Git Rescue Center",
    tag: "Proyecto Git",
    desc: "Diagnostica y recupera cambios, referencias e integraciones con evidencia inicial y final.",
    href: "GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/index.html",
    exhibition: {"level":"avanzado","label":"Avanzado","description":"Investiga incidentes, compara el estado de las referencias y recupera trabajo perdido con Git.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "12. Flujo GitHub Completo",
    tag: "Proyecto Git",
    desc: "Simulador GitHub Flow + SemVer y generador de .gitignore + README.md para tus repos.",
    href: "GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/index.html",
    exhibition: {"level":"avanzado","label":"Avanzado","description":"Sintetiza ramas, revisión, CI y SemVer para publicar una versión y practicar un hotfix o rollback.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos", // Determina el filtro que muestra la tarjeta.
    title: "13. Auditoría de integración continua", // Identifica la actividad en el portal y buscador.
    tag: "Proyecto Git", // Comunica tecnología y nivel.
    desc: "Reproduce y corrige fallos de validación por commit.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html",
    exhibition: {"level":"avanzado","label":"Avanzado","description":"Diagnostica una validación fallida de CI y asocia cada evidencia real al commit comprobado.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales. // Destino relativo válido también sin conexión.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos", // Determina el filtro que muestra la tarjeta.
    title: "14. Mantenimiento de múltiples versiones", // Identifica la actividad en el portal y buscador.
    tag: "Proyecto Git", // Comunica tecnología y nivel.
    desc: "Conserva ramas de mantenimiento y traslada correcciones selectivas.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html",
    exhibition: {"level":"avanzado","label":"Avanzado","description":"Mantén dos líneas de versión paralelas y traslada una corrección selectiva sin mezclar cambios incompatibles.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales. // Destino relativo válido también sin conexión.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "Centro de Laboratorios Git",
    tag: "Laboratorios",
    desc: "Practica Git real con evidencia en repositorios temporales.",
    href: "GIT y GITHUB/Laboratorios/index.html",
  },
  // ==================== CURSO COMPLETO DE HTML5 ====================
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "Ruta del curso HTML5",
    tag: "Índice",
    desc: "15 módulos progresivos, guías Markdown, ejercicios, laboratorios, proyectos y evaluaciones.",
    href: "HTML/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "01. Introducción al desarrollo web",
    tag: "Fundamentos",
    desc: "Internet, WWW, cliente/servidor, DNS, URL, HTTP/HTTPS, VS Code, Live Server y DevTools.",
    href: "HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html",
    docFile: "01-introduccion-desarrollo-web.md",
    docTitle: "01. Introducción al desarrollo web",
    kind: "module",
    studyOrder: 1,
    progressKey: "HTML/01-introduccion-al-desarrollo-web",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "02. Sintaxis y estructura HTML",
    tag: "Fundamentos",
    desc: "HTML5, etiquetas, atributos, anidamiento, DOCTYPE, html, head, body, charset, lang y validación.",
    href: "HTML/Fundamentos/02-sintaxis-y-estructura-html/index.html",
    docFile: "02-sintaxis-y-estructura-html.md",
    docTitle: "02. Sintaxis y estructura HTML",
    kind: "module",
    studyOrder: 2,
    progressKey: "HTML/02-sintaxis-y-estructura-html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "03. Textos y listas",
    tag: "Fundamentos",
    desc: "Encabezados h1–h6, párrafos, énfasis semántico, citas, código, entidades y listas ol/ul/dl.",
    href: "HTML/Fundamentos/03-textos-y-listas/index.html",
    docFile: "03-textos-y-listas.md",
    docTitle: "03. Textos y listas",
    kind: "module",
    studyOrder: 3,
    progressKey: "HTML/03-textos-y-listas",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "04. Enlaces y rutas",
    tag: "Fundamentos",
    desc: "Etiqueta a, href, rutas relativas y absolutas, fragmentos, mailto, tel, download, target y rel.",
    href: "HTML/Fundamentos/04-enlaces-y-rutas/index.html",
    docFile: "04-enlaces-y-rutas.md",
    docTitle: "04. Enlaces y rutas",
    kind: "module",
    studyOrder: 4,
    progressKey: "HTML/04-enlaces-y-rutas",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "05. HTML semántico",
    tag: "Fundamentos",
    desc: "header, nav, main, section, article, aside, footer, address, div/span y regiones accesibles.",
    href: "HTML/Fundamentos/05-html-semantico/index.html",
    docFile: "05-html-semantico.md",
    docTitle: "05. HTML semántico",
    kind: "module",
    studyOrder: 5,
    progressKey: "HTML/05-html-semantico",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "06. Imágenes y figuras",
    tag: "Intermedio",
    desc: "img, src, alt, width, height, JPEG/PNG/WebP/AVIF/SVG, figure, figcaption y accesibilidad.",
    href: "HTML/Intermedio/06-imagenes-y-figuras/index.html",
    docFile: "06-imagenes-y-figuras.md",
    docTitle: "06. Imágenes y figuras",
    kind: "module",
    studyOrder: 6,
    progressKey: "HTML/06-imagenes-y-figuras",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "07. Audio, vídeo e integración",
    tag: "Intermedio",
    desc: "audio, video, source, track WebVTT, controles, iframe, sandbox, permisos y medios locales.",
    href: "HTML/Intermedio/07-audio-video-e-integracion/index.html",
    docFile: "07-audio-video-e-integracion.md",
    docTitle: "07. Audio, vídeo e integración",
    kind: "module",
    studyOrder: 7,
    progressKey: "HTML/07-audio-video-e-integracion",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "08. Tablas de datos",
    tag: "Intermedio",
    desc: "table, caption, thead, tbody, tfoot, th, scope, colspan, rowspan, colgroup y tablas complejas.",
    href: "HTML/Intermedio/08-tablas-de-datos/index.html",
    docFile: "08-tablas-de-datos.md",
    docTitle: "08. Tablas de datos",
    kind: "module",
    studyOrder: 8,
    progressKey: "HTML/08-tablas-de-datos",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "09. Formularios y controles",
    tag: "Intermedio",
    desc: "form, label, tipos de input, textarea, select, optgroup, datalist, fieldset, legend y atributos.",
    href: "HTML/Intermedio/09-formularios-y-controles/index.html",
    docFile: "09-formularios-y-controles.md",
    docTitle: "09. Formularios y controles",
    kind: "module",
    studyOrder: 9,
    progressKey: "HTML/09-formularios-y-controles",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "10. Envío y validación nativa",
    tag: "Intermedio",
    desc: "action, method GET/POST, enctype, required, pattern, límites de rango y validación del servidor.",
    href: "HTML/Intermedio/10-envio-y-validacion-nativa/index.html",
    docFile: "10-envio-y-validacion-nativa.md",
    docTitle: "10. Envío y validación nativa",
    kind: "module",
    studyOrder: 10,
    progressKey: "HTML/10-envio-y-validacion-nativa",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "11. Interacción nativa",
    tag: "Avanzado",
    desc: "details, summary, dialog, popover, atributos declarativos y frontera entre HTML puro y JavaScript.",
    href: "HTML/Avanzado/11-interaccion-nativa/index.html",
    docFile: "11-interaccion-nativa.md",
    docTitle: "11. Interacción nativa",
    kind: "module",
    studyOrder: 11,
    progressKey: "HTML/11-interaccion-nativa",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "12. Accesibilidad integral",
    tag: "Avanzado",
    desc: "Principios WCAG, nombres accesibles, teclado, orden de foco, regiones, lectores y ARIA.",
    href: "HTML/Avanzado/12-accesibilidad-integral/index.html",
    docFile: "12-accesibilidad-integral.md",
    docTitle: "12. Accesibilidad integral",
    kind: "module",
    studyOrder: 12,
    progressKey: "HTML/12-accesibilidad-integral",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "13. Metadatos y SEO",
    tag: "Avanzado",
    desc: "title, meta description, robots, canonical, Open Graph, datos estructurados e indexación.",
    href: "HTML/Avanzado/13-metadatos-y-seo/index.html",
    docFile: "13-metadatos-y-seo.md",
    docTitle: "13. Metadatos y SEO",
    kind: "module",
    studyOrder: 13,
    progressKey: "HTML/13-metadatos-y-seo",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "14. Rendimiento y buenas prácticas",
    tag: "Avanzado",
    desc: "picture, srcset, sizes, loading, decoding, fetchpriority, seguridad y limpieza de obsoletos.",
    href: "HTML/Avanzado/14-rendimiento-y-buenas-practicas/index.html",
    docFile: "14-rendimiento-y-buenas-practicas.md",
    docTitle: "14. Rendimiento y buenas prácticas",
    kind: "module",
    studyOrder: 14,
    progressKey: "HTML/14-rendimiento-y-buenas-practicas",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "15. Validación y publicación web",
    tag: "Avanzado",
    desc: "Validadores HTML, enlaces rotos, auditorías DevTools, GitHub Pages, HTTPS y mantenimiento.",
    href: "HTML/Avanzado/15-validacion-y-publicacion-web/index.html",
    docFile: "15-validacion-y-publicacion-web.md",
    docTitle: "15. Validación y publicación web",
    kind: "module",
    studyOrder: 15,
    progressKey: "HTML/15-validacion-y-publicacion-web",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "html",
    title: "Centro de Laboratorios HTML5",
    tag: "Laboratorios",
    desc: "15 prácticas guiadas reales en VS Code, Live Server y navegador.",
    href: "HTML/Laboratorios/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "01. Primera página y DevTools",
    tag: "HTML · Fundamentos",
    desc: "Crea tu primer documento HTML5 e inspecciona estructura y red en DevTools.",
    href: "HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "02. Estructura base y metadatos",
    tag: "HTML · Fundamentos",
    desc: "Construye DOCTYPE, html lang, head, charset UTF-8, viewport y comentarios válidos.",
    href: "HTML/Ejercicios/Fundamentos/02-estructura-base-y-metadatos/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "03. Jerarquía de textos y listas",
    tag: "HTML · Fundamentos",
    desc: "Organiza encabezados h1–h3, citas, abreviaturas, fechas y listas anidadas/de definición.",
    href: "HTML/Ejercicios/Fundamentos/03-jerarquia-de-textos-y-listas/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "04. Navegación y rutas relativas",
    tag: "HTML · Fundamentos",
    desc: "Conecta rutas relativas, anclas #id, enlaces externos seguros y correo/teléfono.",
    href: "HTML/Ejercicios/Fundamentos/04-navegacion-y-rutas-relativas/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "05. Maquetado semántico completo",
    tag: "HTML · Fundamentos",
    desc: "Refactoriza un documento de divs genéricos a header, nav, main, article, aside y footer.",
    href: "HTML/Ejercicios/Fundamentos/05-maquetado-semantico-completo/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "06. Galería con figure y alt",
    tag: "HTML · Intermedio",
    desc: "Declara dimensiones explícitas, figcaption y textos alternativos informativos o decorativos.",
    href: "HTML/Ejercicios/Intermedio/06-galeria-con-figure-y-alt/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "07. Reproductor multimedia y subtítulos",
    tag: "HTML · Intermedio",
    desc: "Configura video/audio con source, track WebVTT e iframe con title y sandbox.",
    href: "HTML/Ejercicios/Intermedio/07-reproductor-multimedia-y-subtitulos/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "08. Tabla académica accesible",
    tag: "HTML · Intermedio",
    desc: "Construye caption, thead, tbody, tfoot, th con scope y celdas combinadas.",
    href: "HTML/Ejercicios/Intermedio/08-tabla-academica-accesible/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "09. Formulario de registro semántico",
    tag: "HTML · Intermedio",
    desc: "Asocia label/for, agrupa con fieldset/legend y usa select, optgroup y datalist.",
    href: "HTML/Ejercicios/Intermedio/09-formulario-de-registro-semantico/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "10. Validación nativa sin JavaScript",
    tag: "HTML · Intermedio",
    desc: "Aplica required, pattern, minlength, min/max, step y método GET/POST correctamente.",
    href: "HTML/Ejercicios/Intermedio/10-validacion-nativa-sin-javascript/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "11. Componentes interactivos nativos",
    tag: "HTML · Avanzado",
    desc: "Implementa acordeones details/summary, popover declarativo y límites de dialog.",
    href: "HTML/Ejercicios/Avanzado/11-componentes-interactivos-nativos/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "12. Auditoría y corrección WCAG",
    tag: "HTML · Avanzado",
    desc: "Corrige nombres accesibles, orden de foco, encabezados y atributos ARIA en un documento.",
    href: "HTML/Ejercicios/Avanzado/12-auditoria-y-correccion-wcag/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "13. Metadatos SEO y Open Graph",
    tag: "HTML · Avanzado",
    desc: "Redacta cabeceras con canonical, robots, meta description y etiquetas og:*.",
    href: "HTML/Ejercicios/Avanzado/13-metadatos-seo-y-open-graph/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "14. Imágenes responsivas y carga",
    tag: "HTML · Avanzado",
    desc: "Combina picture, srcset, sizes, loading='lazy', decoding y fetchpriority.",
    href: "HTML/Ejercicios/Avanzado/14-imagenes-responsivas-y-carga/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "15. Validación y preparación de publicación",
    tag: "HTML · Avanzado",
    desc: "Audita errores de sintaxis, enlaces rotos y estructura de carpetas para GitHub Pages.",
    href: "HTML/Ejercicios/Avanzado/15-validacion-y-preparacion-publicacion/index.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "Evaluación HTML — Fundamentos",
    studyOrder: 16, // Sitúa la evaluación después de los quince ejercicios numerados.
    tag: "Evaluación HTML",
    desc: "Evaluación integral de los módulos 01 al 05 (comprensión, diagnóstico y código).",
    href: "HTML/Evaluaciones/fundamentos.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "Evaluación HTML — Intermedio",
    studyOrder: 17, // Sitúa la evaluación después de los quince ejercicios numerados.
    tag: "Evaluación HTML",
    desc: "Evaluación integral de los módulos 06 al 10 (imágenes, medios, tablas y formularios).",
    href: "HTML/Evaluaciones/intermedio.html",
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "ejercicios",
    title: "Evaluación HTML — Avanzado",
    studyOrder: 18, // Sitúa la evaluación después de los quince ejercicios numerados.
    tag: "Evaluación HTML",
    desc: "Evaluación integral de los módulos 11 al 15 (interacción nativa, WCAG, SEO y publicación).",
    href: "HTML/Evaluaciones/avanzado.html",
  },
  {
    courseId: "html", // Asocia el exhibidor al curso HTML.
    icons: ["html5.svg"], // Utiliza la marca local de la tecnología.
    cat: "proyectos", // Incluye la tarjeta en el filtro general de proyectos.
    kind: "exhibition", // Permite ubicar el exhibidor al final del recorrido del curso.
    title: "Exhibición de Proyectos HTML5",
    tag: "Proyecto HTML",
    desc: "Explora los cuatro proyectos, sus demostraciones, guías y soluciones en HTML puro.",
    href: "HTML/Proyectos/index.html",
    exhibition: {"badge":"HTML5 · 9 PROYECTOS · MODALIDAD GUIADA, SEMIGUIADA Y AUTÓNOMA","description":"Explora los nueve proyectos, consulta su guía y rúbrica, y compara la demostración con estilo con el código HTML puro. Construye tu propio portafolio mediante las modalidades guiada, semiguiada y autónoma."}, // Cabecera específica del curso.
  },
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "proyectos",
    title: "01. Sitio informativo personal",
    tag: "Proyecto HTML",
    desc: "Sitio multipágina semántico de presentación personal con navegación, textos y listas.",
    href: "HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/index.html",
    exhibition: {"level":"fundamentos","label":"Fundamentos","description":"Sitio multipágina semántico con textos, listas y navegación relativa (nivel Fundamentos).","actions":[{"label":"🎨 Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Fundamentos/01-sitio-informativo-personal"},{"label":"HTML puro","href":"HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/solucion/index.html"},{"label":"📋 Rúbrica","href":"HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/rubrica.json"},{"label":"📚 Guía","href":"HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {"courseId":"html","icons":["html5.svg"],"cat":"proyectos","title":"02. Restaurante multipágina","tag":"Proyecto HTML","desc":"Carta, horarios y ubicación mediante listas, enlaces y estructura semántica.","href":"HTML/Proyectos/Fundamentos/05-restaurante/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Carta, horarios y ubicación mediante listas, enlaces y estructura semántica.","actions":[{"label":"Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Fundamentos/05-restaurante"},{"label":"HTML puro","href":"HTML/Proyectos/Fundamentos/05-restaurante/solucion/index.html"},{"label":"Rúbrica","href":"HTML/Proyectos/Fundamentos/05-restaurante/rubrica.json"},{"label":"Guía","href":"HTML/Proyectos/Fundamentos/05-restaurante/documentacion/01-guia-construccion.md"}]}},
  {"courseId":"html","icons":["html5.svg"],"cat":"proyectos","title":"03. Portafolio fotográfico","tag":"Proyecto HTML","desc":"Galería accesible con figuras, descripciones alternativas y navegación.","href":"HTML/Proyectos/Intermedio/06-portafolio-fotografico/index.html","exhibition":{"level":"intermedio","label":"Intermedio","description":"Galería accesible con figuras, descripciones alternativas y navegación.","actions":[{"label":"Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Intermedio/06-portafolio-fotografico"},{"label":"HTML puro","href":"HTML/Proyectos/Intermedio/06-portafolio-fotografico/solucion/index.html"},{"label":"Rúbrica","href":"HTML/Proyectos/Intermedio/06-portafolio-fotografico/rubrica.json"},{"label":"Guía","href":"HTML/Proyectos/Intermedio/06-portafolio-fotografico/documentacion/01-guia-construccion.md"}]}},
  {"courseId":"html","icons":["html5.svg"],"cat":"proyectos","title":"04. Portal de noticias","tag":"Proyecto HTML","desc":"Artículos, titulares, figuras, fechas y navegación editorial.","href":"HTML/Proyectos/Intermedio/07-portal-noticias/index.html","exhibition":{"level":"intermedio","label":"Intermedio","description":"Artículos, titulares, figuras, fechas y navegación editorial.","actions":[{"label":"Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Intermedio/07-portal-noticias"},{"label":"HTML puro","href":"HTML/Proyectos/Intermedio/07-portal-noticias/solucion/index.html"},{"label":"Rúbrica","href":"HTML/Proyectos/Intermedio/07-portal-noticias/rubrica.json"},{"label":"Guía","href":"HTML/Proyectos/Intermedio/07-portal-noticias/documentacion/01-guia-construccion.md"}]}},
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "proyectos",
    title: "05. Portal académico multimedia y formularios",
    tag: "Proyecto HTML",
    desc: "Portal con galería, audio/vídeo accesibles, tablas de horarios y formulario nativo.",
    href: "HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/index.html",
    exhibition: {"level":"intermedio","label":"Intermedio","description":"Galería, audio/vídeo accesibles, tablas de horarios y formulario nativo (nivel Intermedio).","actions":[{"label":"🎨 Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Intermedio/02-portal-academico-multimedia-y-formularios"},{"label":"HTML puro","href":"HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/solucion/index.html"},{"label":"📋 Rúbrica","href":"HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/rubrica.json"},{"label":"📚 Guía","href":"HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {"courseId":"html","icons":["html5.svg"],"cat":"proyectos","title":"06. Portal de eventos y reservas","tag":"Proyecto HTML","desc":"Agenda de eventos, tabla semántica y solicitud con validación nativa.","href":"HTML/Proyectos/Intermedio/08-portal-eventos/index.html","exhibition":{"level":"intermedio","label":"Intermedio","description":"Agenda de eventos, tabla semántica y solicitud con validación nativa.","actions":[{"label":"Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Intermedio/08-portal-eventos"},{"label":"HTML puro","href":"HTML/Proyectos/Intermedio/08-portal-eventos/solucion/index.html"},{"label":"Rúbrica","href":"HTML/Proyectos/Intermedio/08-portal-eventos/rubrica.json"},{"label":"Guía","href":"HTML/Proyectos/Intermedio/08-portal-eventos/documentacion/01-guia-construccion.md"}]}},
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "proyectos",
    title: "07. Portal documental accesible y SEO",
    tag: "Proyecto HTML",
    desc: "Portal optimizado con acordeones nativos, WCAG AA, Open Graph e imágenes responsivas.",
    href: "HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/index.html",
    exhibition: {"level":"avanzado","label":"Avanzado","description":"Interacción nativa, auditoría WCAG, Open Graph e imágenes responsivas (nivel Avanzado).","actions":[{"label":"🎨 Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Avanzado/03-portal-documental-accesible-y-seo"},{"label":"HTML puro","href":"HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/solucion/index.html"},{"label":"📋 Rúbrica","href":"HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/rubrica.json"},{"label":"📚 Guía","href":"HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {"courseId":"html","icons":["html5.svg"],"cat":"proyectos","title":"08. Biblioteca digital accesible","tag":"Proyecto HTML","desc":"Catálogo documental, navegación por teclado, metadatos y FAQ nativo.","href":"HTML/Proyectos/Avanzado/09-biblioteca-digital/index.html","exhibition":{"level":"avanzado","label":"Avanzado","description":"Catálogo documental, navegación por teclado, metadatos y FAQ nativo.","actions":[{"label":"Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Avanzado/09-biblioteca-digital"},{"label":"HTML puro","href":"HTML/Proyectos/Avanzado/09-biblioteca-digital/solucion/index.html"},{"label":"Rúbrica","href":"HTML/Proyectos/Avanzado/09-biblioteca-digital/rubrica.json"},{"label":"Guía","href":"HTML/Proyectos/Avanzado/09-biblioteca-digital/documentacion/01-guia-construccion.md"}]}},
  {
    courseId: "html",
    icons: ["html5.svg"],
    cat: "proyectos",
    title: "09. Proyecto integrador final HTML5",
    tag: "Proyecto HTML",
    desc: "Sitio web multipágina completo en HTML puro, validado y listo para el futuro curso CSS.",
    href: "HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/index.html",
    exhibition: {"level":"avanzado","label":"Integrador Final","description":"Sitio multipágina completo en HTML puro, validado y preparado para el curso CSS3.","actions":[{"label":"🎨 Ver demostración","href":"HTML/Proyectos/visor-solucion.html?proyecto=Avanzado/04-proyecto-integrador-final-html"},{"label":"HTML puro","href":"HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/index.html"},{"label":"📋 Rúbrica","href":"HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/rubrica.json"},{"label":"📚 Guía","href":"HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/documentacion/01-guia-construccion.md"}]}, // Datos del exhibidor compartido; conserva los destinos originales.
  },
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":6,"title":"04B. Interpretación de estados","tag":"Git · Fundamentos","desc":"Predice y reproduce estados combinados.","href":"GIT y GITHUB/Ejercicios/Fundamentos/04b-interpretacion-de-estados/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":7,"title":"04C. Construcción de commits atómicos","tag":"Git · Fundamentos","desc":"Separa modificaciones según su propósito.","href":"GIT y GITHUB/Ejercicios/Fundamentos/04c-commits-atomicos/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":8,"title":"04D. Inspección de instantáneas","tag":"Git · Fundamentos","desc":"Contrasta disco, índice y HEAD.","href":"GIT y GITHUB/Ejercicios/Fundamentos/04d-inspeccion-de-instantaneas/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":9,"title":"04E. Diagnóstico de un repositorio desordenado","tag":"Git · Fundamentos","desc":"Organiza cambios sin perder información.","href":"GIT y GITHUB/Ejercicios/Fundamentos/04e-repositorio-desordenado/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":10,"title":"04F. Auditoría de archivos rastreados","tag":"Git · Fundamentos","desc":"Corrige exclusiones y comprueba el historial.","href":"GIT y GITHUB/Ejercicios/Fundamentos/04f-auditoria-de-rastreo/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"proyectos","title":"02. Sistema de documentación versionada","tag":"Proyecto Git","desc":"Construye un manual con commits atómicos y borradores excluidos.","href":"GIT y GITHUB/Proyectos/Fundamentos/09-documentacion-versionada/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Construye un manual con commits atómicos y borradores excluidos.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Fundamentos/09-documentacion-versionada/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Fundamentos/09-documentacion-versionada/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Fundamentos/09-documentacion-versionada/documentacion/01-guia-construccion.md"}]}},
  {"courseId":"git","icons":["git.svg"],"cat":"proyectos","title":"03. Auditoría de un repositorio desorganizado","tag":"Proyecto Git","desc":"Inspecciona cambios mezclados y entrega solo los autorizados.","href":"GIT y GITHUB/Proyectos/Fundamentos/10-auditoria-repositorio-local/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Inspecciona cambios mezclados y entrega solo los autorizados.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Fundamentos/10-auditoria-repositorio-local/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Fundamentos/10-auditoria-repositorio-local/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Fundamentos/10-auditoria-repositorio-local/documentacion/01-guia-construccion.md"}]}},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":12,"title":"05A. Configuración y diagnóstico de remotos","tag":"Git · Fundamentos","desc":"Diagnostica origin duplicado y corrige una dirección sin perder commits.","href":"GIT y GITHUB/Ejercicios/Fundamentos/05a-configuracion-de-remotos/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":13,"title":"05B. Clonación y seguimiento","tag":"Git · Fundamentos","desc":"Distingue origin, origin/main y upstream.","href":"GIT y GITHUB/Ejercicios/Fundamentos/05b-clonacion-y-seguimiento/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":14,"title":"05C. Inspector de sincronización","tag":"Git · Fundamentos","desc":"Compara SHA antes y después de fetch y pull.","href":"GIT y GITHUB/Ejercicios/Fundamentos/05c-inspector-de-sincronizacion/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":15,"title":"05D. Diagnóstico de publicaciones rechazadas","tag":"Git · Fundamentos","desc":"Reconoce divergencia y preserva ambas puntas.","href":"GIT y GITHUB/Ejercicios/Fundamentos/05d-diagnostico-de-push-rechazado/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":16,"title":"05E. Autenticación y publicación segura","tag":"Git · Fundamentos","desc":"Distingue autoría, credenciales, permisos y errores de acceso.","href":"GIT y GITHUB/Ejercicios/Fundamentos/05e-autenticacion-y-publicacion-segura/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"proyectos","title":"04. Sincronización entre colaboradores","tag":"Proyecto Git","desc":"Publica y sincroniza dos copias con un remoto local.","href":"GIT y GITHUB/Proyectos/Fundamentos/11-sincronizacion-colaboradores/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Publica y sincroniza dos copias con un remoto local.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Fundamentos/11-sincronizacion-colaboradores/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Fundamentos/11-sincronizacion-colaboradores/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Fundamentos/11-sincronizacion-colaboradores/documentacion/01-guia-construccion.md"}]}},
  {"courseId":"git","icons":["git.svg"],"cat":"proyectos","title":"05. Centro de diagnóstico de remotos","tag":"Proyecto Git","desc":"Resuelve fallos de configuración y detecta divergencia sin sobrescribir.","href":"GIT y GITHUB/Proyectos/Fundamentos/12-diagnostico-de-remotos/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Resuelve fallos de configuración y detecta divergencia sin sobrescribir.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Fundamentos/12-diagnostico-de-remotos/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Fundamentos/12-diagnostico-de-remotos/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Fundamentos/12-diagnostico-de-remotos/documentacion/01-guia-construccion.md"}]}},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":18,"title":"06A. Creación y administración de ramas","tag":"Git · Fundamentos","desc":"Crea referencias y cambia de rama sin confundir sus punteros.","href":"GIT y GITHUB/Ejercicios/Fundamentos/06a-administracion-de-ramas/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":19,"title":"06B. Inspector de HEAD","tag":"Git · Fundamentos","desc":"Distingue una rama activa de HEAD separado.","href":"GIT y GITHUB/Ejercicios/Fundamentos/06b-inspector-de-head/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":20,"title":"06C. Predicción de grafos","tag":"Git · Fundamentos","desc":"Identifica puntas y ancestros antes de integrar.","href":"GIT y GITHUB/Ejercicios/Fundamentos/06c-prediccion-de-grafos/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":21,"title":"06D. Integración Fast-Forward","tag":"Git · Fundamentos","desc":"Comprueba cuándo una referencia puede avanzar sin crear otro commit.","href":"GIT y GITHUB/Ejercicios/Fundamentos/06d-integracion-fast-forward/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":22,"title":"06E. Integración de ramas divergentes","tag":"Git · Fundamentos","desc":"Conserva los dos historiales y comprueba los padres.","href":"GIT y GITHUB/Ejercicios/Fundamentos/06e-integracion-divergente/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"ejercicios","studyOrder":23,"title":"06F. Eliminación segura de ramas","tag":"Git · Fundamentos","desc":"Comprueba ascendencia antes de borrar referencias.","href":"GIT y GITHUB/Ejercicios/Fundamentos/06f-eliminacion-segura-de-ramas/index.html"},
  {"courseId":"git","icons":["git.svg"],"cat":"proyectos","title":"06. Gestor de ramas de desarrollo","tag":"Proyecto Git","desc":"Aísla mejoras documentales e integra cambios de forma segura.","href":"GIT y GITHUB/Proyectos/Fundamentos/13-gestor-de-ramas/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Aísla mejoras documentales e integra cambios de forma segura.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Fundamentos/13-gestor-de-ramas/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Fundamentos/13-gestor-de-ramas/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Fundamentos/13-gestor-de-ramas/documentacion/01-guia-construccion.md"}]}},
  {"courseId":"git","icons":["git.svg"],"cat":"proyectos","title":"07. Laboratorio de integración de versiones","tag":"Proyecto Git","desc":"Contrasta avance rápido, merge explícito y squash.","href":"GIT y GITHUB/Proyectos/Fundamentos/14-integracion-de-versiones/index.html","exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Contrasta avance rápido, merge explícito y squash.","actions":[{"label":"🧩 Abrir práctica","href":"GIT y GITHUB/Proyectos/Fundamentos/14-integracion-de-versiones/index.html"},{"label":"📋 Rúbrica","href":"GIT y GITHUB/Proyectos/Fundamentos/14-integracion-de-versiones/rubrica.json"},{"label":"📚 Guía","href":"GIT y GITHUB/Proyectos/Fundamentos/14-integracion-de-versiones/documentacion/01-guia-construccion.md"}]}},
];
// Configuración de navegación visible; registra los cursos activos.
// Familias de tecnologías: la ruta física y la clave de progreso se mantienen.
const courseFamilies = Object.freeze([
  Object.freeze({id:'tools', label:'Herramientas', courses:Object.freeze(['git']), roots:Object.freeze(['GIT y GITHUB']), environment:'terminal'}),
  Object.freeze({id:'frontend', label:'Frontend', courses:Object.freeze(['html','css','js']), roots:Object.freeze(['HTML','CSS','JAVASCRIPT']), environment:'browser'}),
  Object.freeze({id:'backend', label:'Backend', courses:Object.freeze(['node']), roots:Object.freeze(['NODE']), environment:'node-http'}),
]);
const navigation = [
  {
    id: "git", group: "courses", area: "Herramientas y fundamentos", step: "Paso 0",
    title: "Git y GitHub", heading: "Git y GitHub Profesional — Control de Versiones",
    badge: "🔀 GIT & GITHUB", // Identidad breve de la barra de módulos.
    desc: "Repos, ramas y PRs", icons: ["git.svg", "github.svg"],
    docs: { href: "GIT y GITHUB/Documentacion/index.html", label: "🔀 Git & GitHub" }, // Centro activo y etiqueta de selección.
    theme: "git", // Selecciona la paleta del lector de documentación.
  },
  {
    id: "html", group: "courses", area: "Frontend", step: "Paso 1",
    title: "HTML5", heading: "HTML5 Semántico y Accesible — Curso Completo",
    badge: "🧱 HTML5",
    desc: "Estructura, formularios, WCAG y SEO", icons: ["html5.svg"],
    docs: { href: "HTML/Documentacion/index.html", label: "🧱 HTML5" },
    theme: "html",
  },
  { id: "css", group: "courses", area: "Frontend", step: "Paso 2", title: "CSS3", heading: "CSS3 — Estilos y maquetación", badge: "🎨 CSS3", desc: "Cascada, Flexbox, Grid y diseño adaptable", icons: ["css3.svg"], docs: { href: "CSS/Documentacion/index.html", label: "🎨 CSS3" }, theme: "css" },
  {"id":"js","group":"courses","area":"Frontend","step":"Paso 3","title":"JavaScript","heading":"JavaScript — Curso Desarrollo Web","badge":"JAVASCRIPT","desc":"Programación frontend","icons":["js.svg"],"docs":{"href":"JAVASCRIPT/Documentacion/index.html","label":"JavaScript"},"theme":"js"},
  {"id":"node","group":"courses","area":"Backend","step":"Paso 4","title":"Node.js","heading":"Node.js — Curso Desarrollo Web","badge":"NODE.JS","desc":"Desarrollo backend","icons":["node.svg"],"docs":{"href":"NODE/Documentacion/index.html","label":"Node.js"},"theme":"node"},
  { id: "ejercicios", group: "general", step: "Práctica", title: "Ejercicios", desc: "Retos reales paso a paso", uiSvg: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7.5 15h9"/></svg>' },
  { id: "proyectos", group: "general", step: "Portafolio", title: "Proyectos", desc: "Componentes y webs reales", uiSvg: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>' },
];
// Expone exclusivamente datos; el motor conserva la responsabilidad de renderizar.
// Itinerarios de actividades: datos pedagógicos independientes de la interfaz.
const activitySequences = { git: { projects: [
        { path: 'Proyectos/Fundamentos/01-repositorio-personal/index.html', label: '01. Repositorio personal', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Proyectos/Fundamentos/09-documentacion-versionada/index.html', label: '02. Sistema de documentación versionada', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Proyectos/Fundamentos/10-auditoria-repositorio-local/index.html', label: '03. Auditoría de un repositorio desorganizado', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Proyectos/Fundamentos/11-sincronizacion-colaboradores/index.html', label: '04. Sincronización entre colaboradores', doc: 'REMOTOS Y GITHUB.md' },
        { path: 'Proyectos/Fundamentos/12-diagnostico-de-remotos/index.html', label: '05. Centro de diagnóstico de remotos', doc: 'REMOTOS Y GITHUB.md' },
        { path: 'Proyectos/Fundamentos/13-gestor-de-ramas/index.html', label: '06. Gestor de ramas de desarrollo', doc: 'RAMAS Y MERGE.md' },
        { path: 'Proyectos/Fundamentos/14-integracion-de-versiones/index.html', label: '07. Laboratorio de integración de versiones', doc: 'RAMAS Y MERGE.md' },
        { path: 'Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html', label: '08. Inspector de .gitignore y Conventional Commits', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Proyectos/Intermedio/03-simulador-de-git-flow/index.html', label: '09. Simulador de Git Flow', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Proyectos/Intermedio/04-github-team-collaboration-studio/index.html', label: '10. GitHub Team Collaboration Studio', doc: 'PULL REQUESTS.md' },
        { path: 'Proyectos/Avanzado/05-git-rescue-center/index.html', label: '11. Git Rescue Center', doc: 'DESHACER Y STASH.md' },
        { path: 'Proyectos/Avanzado/06-flujo-github-completo/index.html', label: '12. Flujo GitHub Completo', doc: 'GITHUB ACTIONS Y CI.md' },
        { path: 'Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html', label: '13. Auditoría de integración continua', doc: 'GITHUB ACTIONS Y CI.md' },
        { path: 'Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html', label: '14. Mantenimiento de múltiples versiones', doc: 'GIT AVANZADO.md' },
    ], activities: [
        { path: 'Ejercicios/Fundamentos/01-configuracion-de-git/index.html', label: '01. Configuración de Git', doc: 'INTRODUCCION Y CONFIGURACION.md', desc: 'Diagnostica la configuración efectiva de Git, sus ámbitos y el origen de cada ajuste.' },
        { path: 'Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html', label: '02. Dominio del staging area', doc: 'PRIMER REPOSITORIO.md', desc: 'Distingue el directorio de trabajo, el índice y HEAD para preparar cambios de forma selectiva.' },
        { path: 'Ejercicios/Fundamentos/03-simulador-terminal-git/index.html', label: '03. Simulador Terminal Git', doc: 'PRIMER REPOSITORIO.md', desc: 'Practica commits, ramas y estados del repositorio en una terminal Git simulada.' },
        { path: 'Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html', label: '04. Archivos ignorados y rastreados', doc: 'PRIMER REPOSITORIO.md', desc: 'Diferencia archivos rastreados, ignorados y pendientes de seguimiento.' },
        { path: 'Ejercicios/Fundamentos/04a-seleccion-de-fragmentos/index.html', label: '04A. Selección de fragmentos con Git', doc: 'PRIMER REPOSITORIO.md', desc: 'Separa modificaciones de un archivo mediante selección interactiva de fragmentos.' },
        { path: 'Ejercicios/Fundamentos/04b-interpretacion-de-estados/index.html', label: '04B. Interpretación de estados', doc: 'PRIMER REPOSITORIO.md', desc: 'Predice y reproduce estados combinados.' },
        { path: 'Ejercicios/Fundamentos/04c-commits-atomicos/index.html', label: '04C. Construcción de commits atómicos', doc: 'PRIMER REPOSITORIO.md', desc: 'Separa modificaciones según su propósito.' },
        { path: 'Ejercicios/Fundamentos/04d-inspeccion-de-instantaneas/index.html', label: '04D. Inspección de instantáneas', doc: 'PRIMER REPOSITORIO.md', desc: 'Contrasta disco, índice y HEAD.' },
        { path: 'Ejercicios/Fundamentos/04e-repositorio-desordenado/index.html', label: '04E. Diagnóstico de un repositorio desordenado', doc: 'PRIMER REPOSITORIO.md', desc: 'Organiza cambios sin perder información.' },
        { path: 'Ejercicios/Fundamentos/04f-auditoria-de-rastreo/index.html', label: '04F. Auditoría de archivos rastreados', doc: 'PRIMER REPOSITORIO.md', desc: 'Corrige exclusiones y comprueba el historial.' },
        { path: 'Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html', label: '05. Fetch, pull y push', doc: 'REMOTOS Y GITHUB.md', desc: 'Compara las operaciones fetch, pull y push para sincronizar repositorios.' },
        { path: 'Ejercicios/Fundamentos/05a-configuracion-de-remotos/index.html', label: '05A. Configuración y diagnóstico de remotos', doc: 'REMOTOS Y GITHUB.md', desc: 'Diagnostica origin duplicado y corrige una dirección sin perder commits.' },
        { path: 'Ejercicios/Fundamentos/05b-clonacion-y-seguimiento/index.html', label: '05B. Clonación y seguimiento', doc: 'REMOTOS Y GITHUB.md', desc: 'Distingue origin, origin/main y upstream.' },
        { path: 'Ejercicios/Fundamentos/05c-inspector-de-sincronizacion/index.html', label: '05C. Inspector de sincronización', doc: 'REMOTOS Y GITHUB.md', desc: 'Compara SHA antes y después de fetch y pull.' },
        { path: 'Ejercicios/Fundamentos/05d-diagnostico-de-push-rechazado/index.html', label: '05D. Diagnóstico de publicaciones rechazadas', doc: 'REMOTOS Y GITHUB.md', desc: 'Reconoce divergencia y preserva ambas puntas.' },
        { path: 'Ejercicios/Fundamentos/05e-autenticacion-y-publicacion-segura/index.html', label: '05E. Autenticación y publicación segura', doc: 'REMOTOS Y GITHUB.md', desc: 'Distingue autoría, credenciales, permisos y errores de acceso.' },
        { path: 'Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html', label: '06. Comparación de versiones', doc: 'RAMAS Y MERGE.md', desc: 'Compara estados y referencias para identificar qué cambios contiene cada versión.' },
        { path: 'Ejercicios/Fundamentos/06a-administracion-de-ramas/index.html', label: '06A. Creación y administración de ramas', doc: 'RAMAS Y MERGE.md', desc: 'Crea referencias y cambia de rama sin confundir sus punteros.' },
        { path: 'Ejercicios/Fundamentos/06b-inspector-de-head/index.html', label: '06B. Inspector de HEAD', doc: 'RAMAS Y MERGE.md', desc: 'Distingue una rama activa de HEAD separado.' },
        { path: 'Ejercicios/Fundamentos/06c-prediccion-de-grafos/index.html', label: '06C. Predicción de grafos', doc: 'RAMAS Y MERGE.md', desc: 'Identifica puntas y ancestros antes de integrar.' },
        { path: 'Ejercicios/Fundamentos/06d-integracion-fast-forward/index.html', label: '06D. Integración Fast-Forward', doc: 'RAMAS Y MERGE.md', desc: 'Comprueba cuándo una referencia puede avanzar sin crear otro commit.' },
        { path: 'Ejercicios/Fundamentos/06e-integracion-divergente/index.html', label: '06E. Integración de ramas divergentes', doc: 'RAMAS Y MERGE.md', desc: 'Conserva los dos historiales y comprueba los padres.' },
        { path: 'Ejercicios/Fundamentos/06f-eliminacion-segura-de-ramas/index.html', label: '06F. Eliminación segura de ramas', doc: 'RAMAS Y MERGE.md', desc: 'Comprueba ascendencia antes de borrar referencias.' },
        { path: 'Evaluaciones/fundamentos.html', label: '01. Evaluación de Fundamentos', doc: 'INTRODUCCION Y CONFIGURACION.md' },
        { path: 'Ejercicios/Intermedio/07-estrategias-de-merge/index.html', label: '07. Estrategias de merge', doc: 'RAMAS Y MERGE.md', desc: 'Selecciona una estrategia de integración según el historial de las ramas.' },
        { path: 'Ejercicios/Intermedio/08-ramas-divergentes/index.html', label: '08. Ramas divergentes', doc: 'RAMAS Y MERGE.md', desc: 'Interpreta ramas divergentes y decide cómo integrar cambios sin perder trabajo.' },
        { path: 'Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html', label: '09. Resolución de conflictos', doc: 'RESOLUCION DE CONFLICTOS.md', desc: 'Compara versiones, resuelve conflictos de integración y verifica el resultado.' },
        { path: 'Ejercicios/Intermedio/10-rechazo-de-push/index.html', label: '10. Rechazo de push', doc: 'REMOTOS Y GITHUB.md', desc: 'Diagnostica rechazos de push y sincroniza cambios sin sobrescribir trabajo ajeno.' },
        { path: 'Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html', label: '11. Recuperación con stash, reset y reflog', doc: 'DESHACER Y STASH.md', desc: 'Recupera cambios y referencias mediante stash, restore, reset y reflog.' },
        { path: 'Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html', label: '12. Rebase y preparación de pull requests', doc: 'REBASE E HISTORIAL.md', desc: 'Organiza el historial de una rama privada y prepara una revisión de cambios.' },
        { path: 'Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html', label: '13. Conventional Commits y SemVer', doc: 'FLUJOS Y VERSIONADO.md', desc: 'Aplica Conventional Commits y determina versiones mediante SemVer.' },
        { path: 'Ejercicios/Intermedio/14-revision-de-pull-request/index.html', label: '14. Revisión de cambios y Pull Request', doc: 'PULL REQUESTS.md', desc: 'Revisa cambios de una rama y prepara observaciones justificadas para un pull request.' },
        { path: 'Evaluaciones/intermedio.html', label: '02. Evaluación de Intermedio', doc: 'RESOLUCION DE CONFLICTOS.md' },
        { path: 'Ejercicios/Avanzado/15-investigacion-con-blame-y-grep/index.html', label: '15. Investigación con blame y grep', doc: 'GIT AVANZADO.md', desc: 'Investiga el origen de cambios y localiza contenido con blame y grep.' },
        { path: 'Ejercicios/Avanzado/16-cherry-pick-y-git-bisect/index.html', label: '16. Cherry-pick y Git bisect', doc: 'GIT AVANZADO.md', desc: 'Selecciona commits y localiza regresiones mediante búsqueda binaria.' },
        { path: 'Ejercicios/Avanzado/17-proteccion-de-secretos/index.html', label: '17. Protección de secretos', doc: 'SEGURIDAD Y BUENAS PRACTICAS.md', desc: 'Identifica secretos y decide cómo proteger el historial y las credenciales.' },
        { path: 'Ejercicios/Avanzado/18-diagnostico-de-github-actions/index.html', label: '18. Diagnóstico de GitHub Actions', doc: 'GITHUB ACTIONS Y CI.md', desc: 'Diagnostica fallos de integración continua y distingue sus posibles causas.' },
        { path: 'Ejercicios/Avanzado/19-objetos-internos-de-git/index.html', label: '19. Objetos internos de Git', doc: 'FUNCIONAMIENTO INTERNO.md', desc: 'Inspecciona objetos, referencias e índice para entender el funcionamiento interno de Git.' },
        { path: 'Ejercicios/Avanzado/20-diagnostico-de-staging-remoto-y-worktree/index.html', label: '20. Diagnóstico de staging, remoto y worktree', doc: 'FUNCIONAMIENTO INTERNO.md', desc: 'Diagnostica incidentes de staging, remotos y worktree sin perder cambios.' },
        { path: 'Ejercicios/Avanzado/21-investigacion-de-regresiones-no-clasificables/index.html', label: '21. Bisect con revisiones no clasificables', doc: 'GIT AVANZADO.md', desc: 'Investiga regresiones cuando algunas revisiones no pueden clasificarse.' },
        { path: 'Evaluaciones/avanzado.html', label: '03. Evaluación integradora', doc: 'GIT AVANZADO.md' },
    ],
    // Secuencia progresiva de los doce laboratorios reales de Git y GitHub.
    laboratories: [
        { route: 'Laboratorios/Fundamentos/01-lab-fundamentos/index.html', label: 'Lab 01', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Fundamentos/02-lab-configuracion/index.html', label: 'Lab 02', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Fundamentos/03-lab-historial/index.html', label: 'Lab 03', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Fundamentos/04-lab-remotos/index.html', label: 'Lab 04', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Fundamentos/05-lab-ramas/index.html', label: 'Lab 05', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Intermedio/06-lab-conflictos/index.html', label: 'Lab 06', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Intermedio/07-lab-recuperacion/index.html', label: 'Lab 07', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Intermedio/08-lab-colaboracion/index.html', label: 'Lab 08', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Avanzado/09-lab-seguridad/index.html', label: 'Lab 09', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Avanzado/10-lab-automatizacion/index.html', label: 'Lab 10', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Avanzado/11-lab-internos/index.html', label: 'Lab 11', icon: 'ui-lab.svg' },
        { route: 'Laboratorios/Avanzado/12-lab-entrega/index.html', label: 'Lab 12', icon: 'ui-lab.svg' }
    ]
},
// Secuencias progresivas centralizadas del curso HTML5 (laboratorios, ejercicios/evaluaciones y proyectos).
html: {
    laboratories: {
        indexRoute: 'Laboratorios/index.html',
        indexLabel: 'Índice de laboratorios',
        items: [
            { route: 'Laboratorios/Fundamentos/01-lab-entorno-vscode-y-live-server/index.html', label: 'Lab 01', icon: 'html5.svg' },
            { route: 'Laboratorios/Fundamentos/02-lab-documento-html5-valido/index.html', label: 'Lab 02', icon: 'html5.svg' },
            { route: 'Laboratorios/Fundamentos/03-lab-articulo-tecnico-y-glosario/index.html', label: 'Lab 03', icon: 'html5.svg' },
            { route: 'Laboratorios/Fundamentos/04-lab-sitio-multipagina-enlazado/index.html', label: 'Lab 04', icon: 'html5.svg' },
            { route: 'Laboratorios/Fundamentos/05-lab-landing-semantica-accesible/index.html', label: 'Lab 05', icon: 'html5.svg' },
            { route: 'Laboratorios/Intermedio/06-lab-optimizacion-y-formatos-de-imagen/index.html', label: 'Lab 06', icon: 'html5.svg' },
            { route: 'Laboratorios/Intermedio/07-lab-medios-locales-y-pistas-vtt/index.html', label: 'Lab 07', icon: 'html5.svg' },
            { route: 'Laboratorios/Intermedio/08-lab-tabla-comparativa-con-scope/index.html', label: 'Lab 08', icon: 'html5.svg' },
            { route: 'Laboratorios/Intermedio/09-lab-encuesta-con-fieldset-y-datalist/index.html', label: 'Lab 09', icon: 'html5.svg' },
            { route: 'Laboratorios/Intermedio/10-lab-inspeccion-get-post-y-restricciones/index.html', label: 'Lab 10', icon: 'html5.svg' },
            { route: 'Laboratorios/Avanzado/11-lab-acordeon-dialog-y-popover-nativos/index.html', label: 'Lab 11', icon: 'html5.svg' },
            { route: 'Laboratorios/Avanzado/12-lab-recorrido-teclado-y-nombres-accesibles/index.html', label: 'Lab 12', icon: 'html5.svg' },
            { route: 'Laboratorios/Avanzado/13-lab-cabecera-seo-y-datos-estructurados/index.html', label: 'Lab 13', icon: 'html5.svg' },
            { route: 'Laboratorios/Avanzado/14-lab-picture-srcset-y-prioridad-de-carga/index.html', label: 'Lab 14', icon: 'html5.svg' },
            { route: 'Laboratorios/Avanzado/15-lab-auditoria-final-y-github-pages/index.html', label: 'Lab 15', icon: 'html5.svg' }
        ]
    },
    activities: {
        indexRoute: 'Ejercicios/index.html',
        indexLabel: 'Índice de ejercicios',
        items: [
            { route: 'Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html', label: 'Ejercicio 01', icon: 'html5.svg' },
            { route: 'Ejercicios/Fundamentos/02-estructura-base-y-metadatos/index.html', label: 'Ejercicio 02', icon: 'html5.svg' },
            { route: 'Ejercicios/Fundamentos/03-jerarquia-de-textos-y-listas/index.html', label: 'Ejercicio 03', icon: 'html5.svg' },
            { route: 'Ejercicios/Fundamentos/04-navegacion-y-rutas-relativas/index.html', label: 'Ejercicio 04', icon: 'html5.svg' },
            { route: 'Ejercicios/Fundamentos/05-maquetado-semantico-completo/index.html', label: 'Ejercicio 05', icon: 'html5.svg' },
            { route: 'Evaluaciones/fundamentos.html', label: 'Evaluación 1', icon: 'html5.svg' },
            { route: 'Ejercicios/Intermedio/06-galeria-con-figure-y-alt/index.html', label: 'Ejercicio 06', icon: 'html5.svg' },
            { route: 'Ejercicios/Intermedio/07-reproductor-multimedia-y-subtitulos/index.html', label: 'Ejercicio 07', icon: 'html5.svg' },
            { route: 'Ejercicios/Intermedio/08-tabla-academica-accesible/index.html', label: 'Ejercicio 08', icon: 'html5.svg' },
            { route: 'Ejercicios/Intermedio/09-formulario-de-registro-semantico/index.html', label: 'Ejercicio 09', icon: 'html5.svg' },
            { route: 'Ejercicios/Intermedio/10-validacion-nativa-sin-javascript/index.html', label: 'Ejercicio 10', icon: 'html5.svg' },
            { route: 'Evaluaciones/intermedio.html', label: 'Evaluación 2', icon: 'html5.svg' },
            { route: 'Ejercicios/Avanzado/11-componentes-interactivos-nativos/index.html', label: 'Ejercicio 11', icon: 'html5.svg' },
            { route: 'Ejercicios/Avanzado/12-auditoria-y-correccion-wcag/index.html', label: 'Ejercicio 12', icon: 'html5.svg' },
            { route: 'Ejercicios/Avanzado/13-metadatos-seo-y-open-graph/index.html', label: 'Ejercicio 13', icon: 'html5.svg' },
            { route: 'Ejercicios/Avanzado/14-imagenes-responsivas-y-carga/index.html', label: 'Ejercicio 14', icon: 'html5.svg' },
            { route: 'Ejercicios/Avanzado/15-validacion-y-preparacion-publicacion/index.html', label: 'Ejercicio 15', icon: 'html5.svg' },
            { route: 'Evaluaciones/avanzado.html', label: 'Evaluación 3', icon: 'html5.svg' }
        ]
    },
    projects: {
        indexRoute: 'Proyectos/index.html',
        indexLabel: 'Índice de proyectos',
        items: [
            { route: 'Proyectos/Fundamentos/01-sitio-informativo-personal/index.html', label: 'Proyecto 01', icon: 'html5.svg' },
            { route: 'Proyectos/Fundamentos/05-restaurante/index.html', label: 'Proyecto 02', icon: 'html5.svg' },
            { route: 'Proyectos/Intermedio/06-portafolio-fotografico/index.html', label: 'Proyecto 03', icon: 'html5.svg' },
            { route: 'Proyectos/Intermedio/07-portal-noticias/index.html', label: 'Proyecto 04', icon: 'html5.svg' },
            { route: 'Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/index.html', label: 'Proyecto 05', icon: 'html5.svg' },
            { route: 'Proyectos/Intermedio/08-portal-eventos/index.html', label: 'Proyecto 06', icon: 'html5.svg' },
            { route: 'Proyectos/Avanzado/03-portal-documental-accesible-y-seo/index.html', label: 'Proyecto 07', icon: 'html5.svg' },
            { route: 'Proyectos/Avanzado/09-biblioteca-digital/index.html', label: 'Proyecto 08', icon: 'html5.svg' },
            { route: 'Proyectos/Avanzado/04-proyecto-integrador-final-html/index.html', label: 'Proyecto 09', icon: 'html5.svg' }
        ]
    }
}, css: {"activities":{"indexRoute":"Ejercicios/index.html","indexLabel":"Índice de ejercicios","items":[{"route":"Ejercicios/Fundamentos/01-primera-hoja-de-estilos/index.html","label":"01. Primera hoja de estilos","icon":"css3.svg"},{"route":"Ejercicios/Fundamentos/02-selectores-y-combinadores/index.html","label":"02. Selectores y combinadores","icon":"css3.svg"},{"route":"Ejercicios/Fundamentos/03-cascada-y-herencia/index.html","label":"03. Cascada y herencia","icon":"css3.svg"},{"route":"Ejercicios/Fundamentos/03a-colores-y-unidades/index.html","label":"03A. Colores y unidades","icon":"css3.svg"},{"route":"Ejercicios/Fundamentos/04-box-model-y-especificidad/index.html","label":"04-box-model-y-especificidad","icon":"css3.svg"},{"route":"Ejercicios/Fundamentos/04a-tipografia/index.html","label":"04A. Tipografía","icon":"css3.svg"},{"route":"Ejercicios/Fundamentos/04b-fondos-bordes-y-sombras/index.html","label":"04B. Fondos, bordes y sombras","icon":"css3.svg"},{"route":"Evaluaciones/fundamentos.html","label":"Evaluación 1","icon":"css3.svg"},{"route":"Ejercicios/Intermedio/05-position-y-z-index/index.html","label":"05-position-y-z-index","icon":"css3.svg"},{"route":"Ejercicios/Intermedio/06-reto-flexbox-y-grid/index.html","label":"06. Reto Flexbox y Grid","icon":"css3.svg"},{"route":"Ejercicios/Intermedio/07-responsive-media-y-clamp/index.html","label":"07. Responsive Media y Clamp","icon":"css3.svg"},{"route":"Evaluaciones/intermedio.html","label":"Evaluación 2","icon":"css3.svg"},{"route":"Ejercicios/Avanzado/08-variables-css-y-modo-oscuro/index.html","label":"08. Variables CSS y Modo Oscuro","icon":"css3.svg"},{"route":"Ejercicios/Avanzado/09-transiciones-y-keyframes/index.html","label":"09. Transiciones y Keyframes","icon":"css3.svg"},{"route":"Ejercicios/Avanzado/10-container-queries-y-has/index.html","label":"10. Container Queries y :has()","icon":"css3.svg"},{"route":"Evaluaciones/avanzado.html","label":"Evaluación 3","icon":"css3.svg"}]},"projects":{"indexRoute":"Proyectos/index.html","indexLabel":"Índice de proyectos","items":[{"route":"Fundamentos/11. Ejercicios/Tarjeta de presentacion/index.html","label":"01. Tarjeta de presentación","icon":"css3.svg"},{"route":"Proyectos/Fundamentos/catalogo-productos/index.html","label":"02. Catálogo de productos","icon":"css3.svg"},{"route":"Proyectos/Fundamentos/landing-comercial/index.html","label":"03. Landing page comercial","icon":"css3.svg"},{"route":"Proyectos/ACCORDION MENU/SUMMARY-DETAILS/index.html","label":"04. Acordeón semántico nativo","icon":"css3.svg"},{"route":"Proyectos/CHATBOX/index.html","label":"05. Chatbox con Flexbox","icon":"css3.svg"},{"route":"Intermedio/10. Responsive Design/09. Holi Grail/holigrail.html","label":"06. Holy Grail: Grid y Flexbox","icon":"css3.svg"},{"route":"Proyectos/Intermedio/tienda-electronica/index.html","label":"07. Tienda de comercio electrónico","icon":"css3.svg"},{"route":"Proyectos/Intermedio/plataforma-streaming/index.html","label":"08. Plataforma de streaming","icon":"css3.svg"},{"route":"Proyectos/PRICING CARDS/index.html","label":"09. Tarjetas de precios","icon":"css3.svg"},{"route":"Proyectos/WEB PAGE/index.html","label":"10. Portafolio editorial","icon":"css3.svg"},{"route":"Proyectos/ADMIN DASHBOARD/index.html","label":"11. Panel administrativo","icon":"css3.svg"},{"route":"Proyectos/MAGAZINE EDITORIAL/index.html","label":"12. Revista editorial","icon":"css3.svg"},{"route":"Proyectos/ACCORDION MENU/DIVS/index.html","label":"13. Acordeón con estados CSS","icon":"css3.svg"},{"route":"Proyectos/SIDEBAR MENU/index.html","label":"14. Menú lateral adaptable","icon":"css3.svg"},{"route":"Proyectos/FLIPPER CARD/index.html","label":"15. Tarjeta reversible 3D","icon":"css3.svg"},{"route":"Proyectos/WEB PAGE ANIMATIONS/index.html","label":"16. Portafolio animado","icon":"css3.svg"},{"route":"Proyectos/Avanzado/dashboard-financiero/index.html","label":"17. Dashboard financiero","icon":"css3.svg"},{"route":"Proyectos/ONE VIEW PAGE/index.html","label":"18. Portada animada con scroll","icon":"css3.svg"},{"route":"Proyectos/Avanzado/gestion-hotelera/index.html","label":"19. Plataforma de gestión hotelera","icon":"css3.svg"},{"route":"Proyectos/DESIGN SYSTEM STUDIO/index.html","label":"20. Sistema de diseño","icon":"css3.svg"}]},"laboratories":{"indexRoute":"Laboratorios/index.html","indexLabel":"Índice de laboratorios","items":[{"route":"Laboratorios/Fundamentos/01-lab-css-externo-y-devtools/index.html","label":"Lab 01","icon":"css3.svg"},{"route":"Laboratorios/Fundamentos/02-lab-selectores-y-dom/index.html","label":"Lab 02","icon":"css3.svg"},{"route":"Laboratorios/Fundamentos/03-lab-cascada-y-devtools/index.html","label":"Lab 03","icon":"css3.svg"},{"route":"Laboratorios/Fundamentos/04-lab-colores-y-unidades/index.html","label":"Lab 04","icon":"css3.svg"},{"route":"Laboratorios/Fundamentos/05-lab-modelo-de-caja/index.html","label":"Lab 05","icon":"css3.svg"},{"route":"Laboratorios/Fundamentos/06-lab-tipografia/index.html","label":"Lab 06","icon":"css3.svg"},{"route":"Laboratorios/Fundamentos/07-lab-fondos-bordes-y-sombras/index.html","label":"Lab 07","icon":"css3.svg"},{"route":"Laboratorios/Intermedio/08-lab-flujo-y-display/index.html","label":"Lab 08","icon":"css3.svg"},{"route":"Laboratorios/Intermedio/09-lab-posicionamiento/index.html","label":"Lab 09","icon":"css3.svg"},{"route":"Laboratorios/Intermedio/10-lab-pseudoclases-y-pseudoelementos/index.html","label":"Lab 10","icon":"css3.svg"},{"route":"Laboratorios/Intermedio/11-lab-flexbox/index.html","label":"Lab 11","icon":"css3.svg"},{"route":"Laboratorios/Intermedio/12-lab-grid/index.html","label":"Lab 12","icon":"css3.svg"},{"route":"Laboratorios/Intermedio/13-lab-estilos-de-formularios/index.html","label":"Lab 13","icon":"css3.svg"},{"route":"Laboratorios/Intermedio/14-lab-responsive-design/index.html","label":"Lab 14","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/15-lab-variables-y-funciones-css/index.html","label":"Lab 15","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/16-lab-transformaciones/index.html","label":"Lab 16","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/17-lab-transiciones-y-animaciones/index.html","label":"Lab 17","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/18-lab-filtros-mascaras-y-efectos/index.html","label":"Lab 18","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/19-lab-container-queries/index.html","label":"Lab 19","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/20-lab-css-moderno/index.html","label":"Lab 20","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/21-lab-arquitectura-css/index.html","label":"Lab 21","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/22-lab-design-systems/index.html","label":"Lab 22","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/23-lab-rendimiento-y-calidad/index.html","label":"Lab 23","icon":"css3.svg"},{"route":"Laboratorios/Avanzado/24-lab-publicacion-web/index.html","label":"Lab 24","icon":"css3.svg"}]}}};
// JavaScript: registra las actividades publicadas una sola vez, en orden curricular.
resources.push(
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"01. Helados y Precios","tag":"Fundamentos","desc":"Practica comparaciones, presupuestos y condiciones.","href":"JAVASCRIPT/Ejercicios/Fundamentos/01 Helados y Precios/index.html","studyOrder":1},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"02. Fiesta y Entrada","tag":"Fundamentos","desc":"Resuelve condiciones de entrada y combina operadores lógicos.","href":"JAVASCRIPT/Ejercicios/Fundamentos/02 Fiesta y Entrada/index.html","studyOrder":2},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"03. Asistencia","tag":"Fundamentos","desc":"Registra asistencia y evalúa condiciones.","href":"JAVASCRIPT/Ejercicios/Fundamentos/03 Asistencia/index.html","studyOrder":3},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"04. Calculadora Básica","tag":"Fundamentos","desc":"Aplica operadores y funciones para calcular resultados.","href":"JAVASCRIPT/Ejercicios/Fundamentos/04 Calculadora Básica/index.html","studyOrder":4},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"05. Celular Nuevo","tag":"Fundamentos","desc":"Representa características de un teléfono mediante objetos.","href":"JAVASCRIPT/Ejercicios/Fundamentos/05 Celular Nuevo/index.html","studyOrder":5},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"06. Apps Celular Nuevo","tag":"Fundamentos","desc":"Organiza aplicaciones y comportamientos mediante objetos.","href":"JAVASCRIPT/Ejercicios/Fundamentos/06 Apps Celular Nuevo/index.html","studyOrder":6},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"07. Calculadora Avanzada","tag":"Fundamentos","desc":"Combina operaciones y funciones reutilizables.","href":"JAVASCRIPT/Ejercicios/Fundamentos/07 Calculadora Avanzada/index.html","studyOrder":7},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"08. Materias y Profesores","tag":"Fundamentos","desc":"Organiza materias y profesores a partir de colecciones.","href":"JAVASCRIPT/Ejercicios/Fundamentos/08 Materias y Profesores/index.html","studyOrder":8},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"09. Inscripción de Materias","tag":"Fundamentos","desc":"Gestiona inscripciones y reglas de selección.","href":"JAVASCRIPT/Ejercicios/Fundamentos/09 Inscripción de Materias/index.html","studyOrder":9},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"10. Nota Final Consola","tag":"Fundamentos","desc":"Calcula resultados académicos y revisa la salida en consola.","href":"JAVASCRIPT/Ejercicios/Fundamentos/10 Nota Final Consola/index.html","studyOrder":10},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"11. Ordenar Tareas","tag":"Fundamentos","desc":"Organiza tareas y comprueba el orden de los datos.","href":"JAVASCRIPT/Ejercicios/Fundamentos/11 Ordenar Tareas/index.html","studyOrder":11},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"12. La Llave Correcta","tag":"Fundamentos","desc":"Comprueba condiciones para seleccionar una llave.","href":"JAVASCRIPT/Ejercicios/Fundamentos/12 La LLave Correcta/index.html","studyOrder":12},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"12A. Configuración Segura (?? y ?.)","tag":"Fundamentos","desc":"Resuelve configuraciones opcionales con ?. y ?? respetando 0 y false.","href":"JAVASCRIPT/Ejercicios/Fundamentos/13 Configuracion Segura/index.html","studyOrder":12.1},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"Evaluación de Fundamentos","tag":"Fundamentos","desc":"Comprueba los conocimientos acumulados y registra evidencia práctica.","href":"JAVASCRIPT/Evaluaciones/fundamentos.html","studyOrder":13},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"13. Comprar Computador","tag":"Intermedio","desc":"Compara opciones y representa datos de productos.","href":"JAVASCRIPT/Ejercicios/Intermedio/01 Comprar Computador/index.html","studyOrder":14},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"14. Mostrar Datos Web","tag":"Intermedio","desc":"Consulta protocolo, host, ruta y URL actual mediante window.location.","href":"JAVASCRIPT/Ejercicios/Intermedio/02 Mostrar Datos Web/index.html","studyOrder":15},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"15. Materia Pendiente","tag":"Intermedio","desc":"Resuelve una situación académica mediante lógica de control.","href":"JAVASCRIPT/Ejercicios/Intermedio/03 Materia Pendiente/index.html","studyOrder":16},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"16. Recuperacion de Materia por Docente","tag":"Intermedio","desc":"Modela reglas de recuperación de materias.","href":"JAVASCRIPT/Ejercicios/Intermedio/04 Recuperacion de Materia por Docente/index.html","studyOrder":17},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"17. Promedio de Notas Corrección","tag":"Intermedio","desc":"Calcula promedios y comprueba resultados.","href":"JAVASCRIPT/Ejercicios/Intermedio/05 Promedio de Notas Corrección/index.html","studyOrder":18},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"18. Metodos de Arrays e Inmutabilidad","tag":"Intermedio","desc":"Manipula colecciones sin modificar los datos originales.","href":"JAVASCRIPT/Ejercicios/Intermedio/06 Metodos de Arrays e Inmutabilidad/index.html","studyOrder":19},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"19. Notas de Cofla","tag":"Intermedio","desc":"Procesa y muestra calificaciones.","href":"JAVASCRIPT/Ejercicios/Intermedio/07 Notas de Cofla/index.html","studyOrder":20},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"20. Compañeros de Cofla Htdocs","tag":"Intermedio","desc":"Consume datos y representa compañeros en la página.","href":"JAVASCRIPT/Ejercicios/Intermedio/08 Compañeros de Cofla Htdocs/index.html","studyOrder":21},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"21. Delegacion de Eventos y Closest","tag":"Intermedio","desc":"Gestiona eventos desde un contenedor mediante delegación.","href":"JAVASCRIPT/Ejercicios/Intermedio/09 Delegacion de Eventos y Closest/index.html","studyOrder":22},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"22. Fetch y Estados de UI","tag":"Intermedio","desc":"Gestiona solicitudes y los estados de carga, éxito y error.","href":"JAVASCRIPT/Ejercicios/Intermedio/10 Fetch y Estados de UI/index.html","studyOrder":23},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"22A. Herencia por Prototipos","tag":"Intermedio","desc":"Inspecciona propiedades propias vs heredadas con Object.create() y Object.hasOwn().","href":"JAVASCRIPT/Ejercicios/Intermedio/11 Herencia por Prototipos/index.html","studyOrder":23.1},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"22B. Temporizadores Seguros","tag":"Intermedio","desc":"Controla setInterval/clearInterval evitando temporizadores duplicados.","href":"JAVASCRIPT/Ejercicios/Intermedio/12 Temporizadores Seguros/index.html","studyOrder":23.2},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"Evaluación de Intermedio","tag":"Intermedio","desc":"Comprueba los conocimientos acumulados y registra evidencia práctica.","href":"JAVASCRIPT/Evaluaciones/intermedio.html","studyOrder":24},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"23. Drag & Drop File Reader","tag":"Avanzado","desc":"Maneja archivos arrastrados y comprueba su lectura.","href":"JAVASCRIPT/Ejercicios/Avanzado/Drag & Drop File Reader/index.html","studyOrder":25},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"24. Galeria Dinamica","tag":"Avanzado","desc":"Construye una galería dinámica con el DOM.","href":"JAVASCRIPT/Ejercicios/Avanzado/Galeria Dinamica/index.html","studyOrder":26},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"25. IndexedDB","tag":"Avanzado","desc":"Explora almacenamiento estructurado en el navegador.","href":"JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/index.html","studyOrder":27},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"26. Intersection Objects Lazyload","tag":"Avanzado","desc":"Observa elementos y controla su carga diferida.","href":"JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/index.html","studyOrder":28},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"27. Local Storage","tag":"Avanzado","desc":"Conserva datos locales entre sesiones.","href":"JAVASCRIPT/Ejercicios/Avanzado/Local Storage/index.html","studyOrder":29},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"28. Reloj","tag":"Avanzado","desc":"Actualiza una interfaz de reloj.","href":"JAVASCRIPT/Ejercicios/Avanzado/Reloj/index.html","studyOrder":30},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"29. Texturizador","tag":"Avanzado","desc":"Aplica texturas y comprueba su representación.","href":"JAVASCRIPT/Ejercicios/Avanzado/Texturizador/index.html","studyOrder":31},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"30. Uso de Cookies","tag":"Avanzado","desc":"Practica almacenamiento mediante cookies.","href":"JAVASCRIPT/Ejercicios/Avanzado/Uso de Cookies/index.html","studyOrder":32},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"31. Web Paint","tag":"Avanzado","desc":"Implementa dibujo interactivo en el navegador.","href":"JAVASCRIPT/Ejercicios/Avanzado/Web Paint/index.html","studyOrder":33},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"31A. Medios y Visibilidad","tag":"Avanzado","desc":"Reacciona a preferencias de movimiento, viewport y visibilidad de pestaña.","href":"JAVASCRIPT/Ejercicios/Avanzado/Medios y Visibilidad/index.html","studyOrder":33.1},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"31B. Historial SPA","tag":"Avanzado","desc":"Actualiza ?vista= con history.pushState y restaura el estado en popstate.","href":"JAVASCRIPT/Ejercicios/Avanzado/Historial SPA/index.html","studyOrder":33.2},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"31C. Workers y XSS","tag":"Avanzado","desc":"Procesa cómputo pesado con respaldo seguro y neutraliza marcado HTML.","href":"JAVASCRIPT/Ejercicios/Avanzado/Workers y XSS/index.html","studyOrder":33.3},
    {"courseId":"js","icons":["js.svg"],"cat":"ejercicios","title":"Evaluación de Avanzado","tag":"Avanzado","desc":"Comprueba los conocimientos acumulados y registra evidencia práctica.","href":"JAVASCRIPT/Evaluaciones/avanzado.html","studyOrder":34},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"01. Calculator Pro","tag":"Fundamentos","desc":"Resuelve operaciones con teclado e historial.","href":"JAVASCRIPT/Proyectos/Calculator Pro/index.html","studyOrder":1,"exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Resuelve operaciones con teclado e historial.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Calculator Pro/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"02. Object-Oriented RPG","tag":"Fundamentos","desc":"Modela personajes y combates por turnos.","href":"JAVASCRIPT/Proyectos/Object-Oriented RPG/index.html","studyOrder":2,"exhibition":{"level":"fundamentos","label":"Fundamentos","description":"Modela personajes y combates por turnos.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Object-Oriented RPG/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"03. Student Manager","tag":"Intermedio","desc":"Administra estudiantes y sus calificaciones.","href":"JAVASCRIPT/Proyectos/Student Manager/index.html","studyOrder":3,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Administra estudiantes y sus calificaciones.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Student Manager/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"04. Inventory Manager","tag":"Intermedio","desc":"Controla productos y movimientos de inventario.","href":"JAVASCRIPT/Proyectos/Inventory Manager/index.html","studyOrder":4,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Controla productos y movimientos de inventario.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Inventory Manager/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"05. Finanzas APP","tag":"Intermedio","desc":"Gestor personal de ingresos y gastos con balance dinámico, historial y persistencia.","href":"JAVASCRIPT/Proyectos/Finanzas APP/index.html","studyOrder":5,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Gestor personal de ingresos y gastos con balance dinámico, historial y persistencia.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Finanzas APP/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"06. Appointment Scheduler","tag":"Intermedio","desc":"Administra citas y valida conflictos de horario.","href":"JAVASCRIPT/Proyectos/Appointment Scheduler/index.html","studyOrder":6,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Administra citas y valida conflictos de horario.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Appointment Scheduler/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"07. Quiz Técnico","tag":"Intermedio","desc":"Preguntas cronometradas con setInterval, racha de aciertos y Top 5 guardado.","href":"JAVASCRIPT/Proyectos/Quiz Tecnico/index.html","studyOrder":7,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Preguntas cronometradas con setInterval, racha de aciertos y Top 5 guardado.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Quiz Tecnico/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"08. Algorithm Visualizer","tag":"Intermedio","desc":"Visualiza los pasos de ordenamiento y búsqueda.","href":"JAVASCRIPT/Proyectos/Algorithm Visualizer/index.html","studyOrder":8,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Visualiza los pasos de ordenamiento y búsqueda.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Algorithm Visualizer/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"09. Mini E-Commerce","tag":"Intermedio","desc":"Catálogo con búsqueda, filtros por categoría y carrito persistente en localStorage.","href":"JAVASCRIPT/Proyectos/Mini Ecommerce/index.html","studyOrder":9,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Catálogo con búsqueda, filtros por categoría y carrito persistente en localStorage.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Mini Ecommerce/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"10. Buscador de Películas","tag":"Intermedio","desc":"Buscador interactivo con tarjetas dinámicas, filtros y consumo de datos asíncronos.","href":"JAVASCRIPT/Proyectos/Buscador de Peliculas/index.html","studyOrder":10,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Buscador interactivo con tarjetas dinámicas, filtros y consumo de datos asíncronos.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Buscador de Peliculas/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"11. GitHub Profile Explorer","tag":"Intermedio","desc":"Consulta perfiles y repositorios públicos de GitHub.","href":"JAVASCRIPT/Proyectos/GitHub Profile Explorer/index.html","studyOrder":11,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Consulta perfiles y repositorios públicos de GitHub.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/GitHub Profile Explorer/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"12. Data Analytics Studio","tag":"Intermedio","desc":"Importa datos tabulares y explora sus resultados.","href":"JAVASCRIPT/Proyectos/Data Analytics Studio/index.html","studyOrder":12,"exhibition":{"level":"intermedio","label":"Intermedio","description":"Importa datos tabulares y explora sus resultados.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Data Analytics Studio/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"13. Tablero Kanban","tag":"Avanzado","desc":"Organizador visual de tareas por columnas con arrastrar y soltar y estado persistente.","href":"JAVASCRIPT/Proyectos/Tablero Kanban/index.html","studyOrder":13,"exhibition":{"level":"avanzado","label":"Avanzado","description":"Organizador visual de tareas por columnas con arrastrar y soltar y estado persistente.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Tablero Kanban/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"14. Notes Workspace","tag":"Avanzado","desc":"Organiza notas con almacenamiento local.","href":"JAVASCRIPT/Proyectos/Notes Workspace/index.html","studyOrder":14,"exhibition":{"level":"avanzado","label":"Avanzado","description":"Organiza notas con almacenamiento local.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Notes Workspace/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"15. Spreadsheet Lite","tag":"Avanzado","desc":"Edita celdas y calcula fórmulas con referencias.","href":"JAVASCRIPT/Proyectos/Spreadsheet Lite/index.html","studyOrder":15,"exhibition":{"level":"avanzado","label":"Avanzado","description":"Edita celdas y calcula fórmulas con referencias.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Spreadsheet Lite/index.html"}]}},
    {"courseId":"js","icons":["js.svg"],"cat":"proyectos","title":"16. Offline Productivity PWA","tag":"Avanzado","desc":"Mantén una lista de tareas disponible tras precargar la aplicación.","href":"JAVASCRIPT/Proyectos/Offline Productivity PWA/index.html","studyOrder":16,"exhibition":{"level":"avanzado","label":"Avanzado","description":"Mantén una lista de tareas disponible tras precargar la aplicación.","actions":[{"label":"Abrir proyecto","href":"JAVASCRIPT/Proyectos/Offline Productivity PWA/index.html"}]}}
);
// Las secuencias se construyen desde los recursos registrados, no desde listas duplicadas.
const jsEntries = category => resources.filter(item => item.courseId === 'js' && item.cat === category && item.studyOrder && item.kind !== 'exhibition')
    .sort((a,b) => a.studyOrder-b.studyOrder)
    .map(item => ({ route:item.href.slice('JAVASCRIPT/'.length), label:item.title, icon:'js.svg' }));
activitySequences.js = {
    activities: { indexRoute:'Ejercicios/index.html', indexLabel:'Índice de ejercicios', items:jsEntries('ejercicios') },
    projects: { indexRoute:'Proyectos/index.html', indexLabel:'Índice de proyectos', items:jsEntries('proyectos') },
    laboratories: { indexRoute:'Laboratorios/index.html', indexLabel:'Índice de laboratorios', items:resources.filter(item => item.courseId === 'js' && item.href.startsWith('JAVASCRIPT/Laboratorios/') && item.studyOrder && item.href.endsWith('/index.html')).sort((a,b)=>a.studyOrder-b.studyOrder).map(item=>({route:item.href.slice('JAVASCRIPT/'.length),label:item.title,icon:'ui-lab.svg'})) }
};
// Los recursos reales de Node.js participan en la navegación común.
resources.push(
    {"courseId":"node","icons":["ui-lab.svg"],"title":"Lab 01 · Entorno y terminal","tag":"Fundamentos","href":"NODE/Laboratorios/Fundamentos/01-entorno-y-cli/index.html","cat":"node","desc":"Comprueba instalación y directorio de trabajo.","studyOrder":1},
    {"courseId":"node","icons":["ui-lab.svg"],"title":"Lab 02 · Lectura y validación JSON","tag":"Intermedio","href":"NODE/Laboratorios/Intermedio/02-lectura-validacion-json/index.html","cat":"node","desc":"Lee archivos y distingue errores de acceso, sintaxis y estructura.","studyOrder":2},
    {"courseId":"node","icons":["ui-lab.svg"],"title":"Lab 03 · Salud y disponibilidad","tag":"Avanzado","href":"NODE/Laboratorios/Avanzado/03-salud-y-disponibilidad/index.html","cat":"node","desc":"Comprueba salud y disponibilidad con HTTP real local.","studyOrder":3},
    {"courseId":"node","icons":["node.svg"],"title":"01. Primer programa","tag":"Fundamentos","href":"NODE/Ejercicios/Fundamentos/01-primer-programa/index.html","cat":"ejercicios","desc":"Ejecuta un programa real en la terminal."},
    {"courseId":"node","icons":["node.svg"],"title":"01A. Módulos y exportaciones","tag":"Fundamentos","href":"NODE/Ejercicios/Fundamentos/01A-modulos-y-exportaciones/index.html","cat":"ejercicios","desc":"Contrasta CommonJS y ESM, predice fallos de exportación y recupera ambos programas."},
    {"courseId":"node","icons":["node.svg"],"title":"Evaluación de Fundamentos","tag":"Evaluación","href":"NODE/Evaluaciones/fundamentos.html","cat":"ejercicios","desc":"Comprueba el aprendizaje del nivel."},
    {"courseId":"node","icons":["node.svg"],"title":"02. Resultados asíncronos","tag":"Intermedio","href":"NODE/Ejercicios/Intermedio/02-resultados-asincronos/index.html","cat":"ejercicios","desc":"Conserva resultados parciales con Promise.allSettled."},
    {"courseId":"node","icons":["node.svg"],"title":"Evaluación de Intermedio","tag":"Evaluación","href":"NODE/Evaluaciones/intermedio.html","cat":"ejercicios","desc":"Comprueba el aprendizaje del nivel."},
    {"courseId":"node","icons":["node.svg"],"title":"03. Pruebas de validación","tag":"Avanzado","href":"NODE/Ejercicios/Avanzado/03-pruebas-validacion/index.html","cat":"ejercicios","desc":"Comprueba contratos y errores con node:test."},
    {"courseId":"node","icons":["node.svg"],"title":"Evaluación de Avanzado","tag":"Evaluación","href":"NODE/Evaluaciones/avanzado.html","cat":"ejercicios","desc":"Comprueba el aprendizaje del nivel."},
    {"courseId":"node","icons":["node.svg"],"title":"01. Informe de inventario","tag":"Fundamentos","href":"NODE/Proyectos/Fundamentos/informe-inventario/index.html","cat":"proyectos","desc":"Genera un informe de existencias a partir de un archivo JSON de ejemplo, utilizando módulos y npm."},
    {"courseId":"node","icons":["node.svg"],"title":"02. API de catálogo","tag":"Intermedio","href":"NODE/Proyectos/Intermedio/api-catalogo/index.html","cat":"proyectos","desc":"Publica una API HTTP local de productos con rutas, parámetros, respuestas JSON y códigos de estado."},
    {"courseId":"node","icons":["node.svg"],"title":"03. Gestor de tareas","tag":"Avanzado","href":"NODE/Proyectos/Tareas/public/index.html","cat":"proyectos","desc":"Proyecto integrador de HTTP y persistencia.","exhibition":{"level":"avanzado"}}
);
activitySequences.node = {
    activities: {indexRoute:'Ejercicios/index.html',indexLabel:'Índice de ejercicios',items:[
        {route:'Ejercicios/Fundamentos/01-primer-programa/index.html',label:'01. Primer programa · Fundamentos',icon:'node.svg'},
        {route:'Ejercicios/Fundamentos/01A-modulos-y-exportaciones/index.html',label:'01A. Módulos y exportaciones · Fundamentos',icon:'node.svg'},
        {route:'Evaluaciones/fundamentos.html',label:'Evaluación de Fundamentos',icon:'ui-clipboard.svg'},
        {route:'Ejercicios/Intermedio/02-resultados-asincronos/index.html',label:'02. Resultados asíncronos · Intermedio',icon:'node.svg'},
        {route:'Evaluaciones/intermedio.html',label:'Evaluación de Intermedio',icon:'ui-clipboard.svg'},
        {route:'Ejercicios/Avanzado/03-pruebas-validacion/index.html',label:'03. Pruebas de validación · Avanzado',icon:'node.svg'},
        {route:'Evaluaciones/avanzado.html',label:'Evaluación de Avanzado',icon:'ui-clipboard.svg'}
    ]},
    projects: {indexRoute:'Proyectos/index.html',indexLabel:'Índice de proyectos',items:[{route:'Proyectos/Fundamentos/informe-inventario/index.html',label:'01. Informe de inventario · Fundamentos',icon:'ui-folder.svg'},{route:'Proyectos/Intermedio/api-catalogo/index.html',label:'02. API de catálogo · Intermedio',icon:'ui-folder.svg'},{route:'Proyectos/Tareas/public/index.html',label:'03. Gestor de tareas · Avanzado',icon:'ui-folder.svg'}]},
    laboratories: {indexRoute:'Laboratorios/index.html',indexLabel:'Índice de laboratorios',items:[
        {route:'Laboratorios/Fundamentos/01-entorno-y-cli/index.html',label:'Entorno y terminal · Fundamentos',icon:'ui-lab.svg'},
        {route:'Laboratorios/Intermedio/02-lectura-validacion-json/index.html',label:'Lab 02 · Lectura y validación JSON · Intermedio',icon:'ui-lab.svg'},
        {route:'Laboratorios/Avanzado/03-salud-y-disponibilidad/index.html',label:'Lab 03 · Salud y disponibilidad · Avanzado',icon:'ui-lab.svg'}
    ]}
};
// Equivalencias históricas para restaurar avances sin perder datos.
const legacyRoutes = { git: {
        '01. Introduccion y Configuracion/index.html': 'Fundamentos/01-introduccion-y-configuracion/index.html',
        '02. Primer Repositorio y Commits/index.html': 'Fundamentos/02-primer-repositorio-y-commits/index.html',
        '03. Repositorios Remotos y GitHub/index.html': 'Fundamentos/03-repositorios-remotos-y-github/index.html',
        '04. Ramas y Merge/index.html': 'Fundamentos/04-ramas-y-merge/index.html',
        '05. Resolucion de Conflictos/index.html': 'Intermedio/05-resolucion-de-conflictos/index.html',
        '06. Deshacer Cambios y Stash/index.html': 'Intermedio/06-deshacer-cambios-y-stash/index.html',
        '07. Rebase e Historial Limpio/index.html': 'Intermedio/07-rebase-e-historial-limpio/index.html',
        '08. Pull Requests y Colaboracion/index.html': 'Intermedio/08-pull-requests-y-colaboracion/index.html',
        '09. Flujos de Trabajo y Versionado/index.html': 'Intermedio/09-flujos-de-trabajo-y-versionado/index.html',
        '10. Git Avanzado/index.html': 'Avanzado/10-git-avanzado/index.html',
        '11. Seguridad y Buenas Practicas/index.html': 'Avanzado/11-seguridad-y-buenas-practicas/index.html',
        '12. GitHub Actions y CI/index.html': 'Avanzado/12-github-actions-y-ci/index.html',
        '13. Funcionamiento Interno/index.html': 'Avanzado/13-funcionamiento-interno/index.html',
        'Ejercicios/01. Simulador Terminal Git/index.html': 'Ejercicios/Fundamentos/03-simulador-terminal-git/index.html',
        'Ejercicios/02. Resuelve el Conflicto/index.html': 'Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html',
        'Ejercicios/03. Rescate con Stash y Reset/index.html': 'Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html',
        'Ejercicios/04. Rebase y Pull Request/index.html': 'Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html',
        'Ejercicios/05. Cherry-Pick y Git Bisect/index.html': 'Ejercicios/Avanzado/16-cherry-pick-y-git-bisect/index.html',
        'Ejercicios/06. Diagnostico e Internos Git/index.html': 'Ejercicios/Avanzado/20-diagnostico-de-staging-remoto-y-worktree/index.html',
        'Ejercicios/07. Configuración de Git/index.html': 'Ejercicios/Fundamentos/01-configuracion-de-git/index.html',
        'Ejercicios/08. Dominio del Staging Area/index.html': 'Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html',
        'Ejercicios/09. Archivos Ignorados y Rastreados/index.html': 'Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html',
        'Ejercicios/12. Ramas Divergentes/index.html': 'Ejercicios/Intermedio/08-ramas-divergentes/index.html',
        'Ejercicios/13. Fetch Pull y Push/index.html': 'Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html',
        'Ejercicios/14. Estrategias de Merge/index.html': 'Ejercicios/Intermedio/07-estrategias-de-merge/index.html',
        'Ejercicios/18. Investigación con Blame y Grep/index.html': 'Ejercicios/Avanzado/15-investigacion-con-blame-y-grep/index.html',
        'Ejercicios/19. Comparación de Versiones/index.html': 'Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html',
        'Ejercicios/20. Conventional Commits y SemVer/index.html': 'Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html',
        'Ejercicios/21. Protección de Secretos/index.html': 'Ejercicios/Avanzado/17-proteccion-de-secretos/index.html',
        'Ejercicios/22. Diagnóstico de GitHub Actions/index.html': 'Ejercicios/Avanzado/18-diagnostico-de-github-actions/index.html',
        'Ejercicios/23. Rechazo de Push/index.html': 'Ejercicios/Intermedio/10-rechazo-de-push/index.html',
        'Ejercicios/24. Objetos Internos de Git/index.html': 'Ejercicios/Avanzado/19-objetos-internos-de-git/index.html',
        'Ejercicios/evaluacion-final.html': 'Evaluaciones/avanzado.html',
        'Proyectos/02. Simulador de Git Flow/index.html': 'Proyectos/Intermedio/03-simulador-de-git-flow/index.html',
        'Proyectos/03. Inspector de .gitignore y Conventional Commits/index.html': 'Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html',
        'Proyectos/04. Centro de Laboratorios Git/index.html': 'Laboratorios/index.html',
        'Proyectos/05. GitHub Team Collaboration Studio/index.html': 'Proyectos/Intermedio/04-github-team-collaboration-studio/index.html',
        'Proyectos/06. Git Rescue Center/index.html': 'Proyectos/Avanzado/05-git-rescue-center/index.html',
        'Proyectos/Flujo GitHub Completo/index.html': 'Proyectos/Avanzado/06-flujo-github-completo/index.html'
    } };
// Escenarios de decisiones guiadas; cada curso aporta sus propios contenidos.
const guidedLessons = { git: [
        {
            // Módulo 01: jerarquía de configuración local vs global y origen efectivo.
            title: 'Confirma el origen de la identidad',
            initial: 'Global: Ana · Local: sin valor',
            steps: [
                ['Muestra el origen del nombre actual', 'Leer configuración con origen', 'Origen: global · Valor: Ana', 'Consultar el origen distingue la configuración efectiva de la identidad de GitHub.'],
                ['Configura el nombre solo para este repositorio', 'Guardar nombre local', 'Global: Ana · Local: Equipo Lab', 'Un valor local puede prevalecer sobre el global.'],
                ['Comprueba el valor efectivo', 'Verificar configuración efectiva', 'Origen: local · Valor: Equipo Lab', 'El cambio queda limitado al repositorio.']
            ],
            distractors: [['Modificar el nombre global', 'Cambiaría la identidad de otros repositorios.'], ['Cambiar la URL de origin', 'La URL del remoto no cambia la identidad de los commits.']]
        },
        {
            // Módulo 02: preparación selectiva de un archivo en el índice sin incluir el segundo.
            title: 'Prepara únicamente la portada',
            initial: 'Disco: index.html y app.js editados · Índice: vacío · HEAD: base',
            steps: [
                ['Selecciona un solo archivo para el próximo commit', 'Preparar index.html', 'Índice: index.html · Disco: app.js sigue editado', 'El índice registra una copia de la portada en el momento de prepararla.'],
                ['Verifica el próximo snapshot', 'Comparar HEAD con el índice', 'Preparado: M index.html', 'El diff preparado separa el cambio que vas a confirmar del cambio pendiente.'],
                ['Crea el snapshot preparado', 'Confirmar el índice', 'HEAD: portada · Cambio sin preparar: app.js', 'El segundo archivo permanece disponible para otro commit.']
            ],
            distractors: [['Preparar todos los archivos', 'Incluiría app.js, que pertenece a otra tarea.'], ['Comparar solo el disco con el índice', 'Eso describe los cambios que seguirán fuera del commit.']]
        },
        {
            // Módulo 03: separación entre fetch, merge y push cuando el remoto avanzó.
            title: 'Integra un remoto que avanzó',
            initial: 'main: A–B · origin/main local: A · remoto: A–C',
            steps: [
                ['Actualiza las referencias de seguimiento sin alterar tus commits', 'Descargar con fetch', 'main: A–B · origin/main local: A–C', 'Fetch actualiza la referencia de seguimiento; dos puntas siguen divergiendo.'],
                ['Conserva ambos linajes antes de publicar', 'Integrar origin/main mediante merge', 'main: M, con padres B y C', 'La integración conserva ambos linajes.'],
                ['Publica cuando el remoto sea ancestro', 'Enviar main al remoto simulado', 'main y remoto apuntan a M', 'El remoto puede avanzar desde C hasta M.']
            ],
            distractors: [['Enviar con force', 'Esta operación podría sustituir el trabajo que el remoto guarda en C.'], ['Ejecutar pull --ff-only', 'Las ramas divergen y esta modalidad rechaza la integración.']]
        },
        {
            // Módulo 04: merge explícito (--no-ff) para conservar el punto de integración con dos padres.
            title: 'Conserva un punto de integración',
            initial: 'main: A · feature: A–B–C',
            steps: [
                ['Identifica la base desde la que creció feature', 'Consultar merge-base', 'Base común: A', 'A es ancestro de ambas puntas.'],
                ['Crea un commit de integración aunque main pueda avanzar directamente', 'Integrar con --no-ff', 'main: M · Padres de M: A y C', 'El commit conserva el punto de integración del trabajo.'],
                ['Comprueba los padres del resultado', 'Mostrar padres de HEAD', 'M tiene dos padres: A y C', 'La topología confirma que se registró un merge.']
            ],
            distractors: [['Integrar con --ff-only', 'Avanzaría main a C sin crear un punto de integración.'], ['Integrar con --squash', 'El commit posterior tendría un solo padre.']]
        },
        {
            // Módulo 05: inspección de etapas 1, 2, 3, preparación de la resolución y cierre del merge.
            title: 'Resuelve un choque de configuración',
            initial: 'conflicto en config.txt · Base: timeout=10 · Ours: timeout=15 · Theirs: timeout=20',
            steps: [
                ['Inspecciona las etapas del índice', 'Consultar archivos sin resolver', 'Etapas presentes: 1, 2, 3', 'Git conserva las tres versiones para compararlas.'],
                ['El equipo acordó 20. Prepara y verifica esa resolución.', 'Guardar timeout=20 y preparar config.txt', 'Índice: config.txt resuelto · Pendientes: 0', 'Preparar la ruta sustituye las etapas de conflicto por una versión resuelta.'],
                ['Finaliza el merge', 'Continuar la fusión', 'Merge completado · timeout=20', 'El merge se puede cerrar cuando no quedan rutas sin resolver.']
            ],
            distractors: [['Conservar timeout=15', 'Incumple el valor acordado para la integración.'], ['Quitar solo los marcadores', 'Aún debes decidir el contenido y preparar la ruta.']]
        },
        {
            // Módulo 06: respaldo temporal de archivos rastreados y no rastreados con stash -u y apply.
            title: 'Cambia de tarea y recupera el borrador',
            initial: 'Disco: app.js modificado y notas.txt nuevo · Stash: vacío',
            steps: [
                ['Guarda los dos archivos y despeja el árbol', 'Guardar stash incluyendo no rastreados', 'Disco limpio · Stash: app.js y notas.txt', 'La opción -u incorpora notas.txt.'],
                ['Comprueba que la entrada contiene ambos archivos', 'Inspeccionar la entrada de stash', 'Entrada de respaldo disponible', 'Revisar la entrada permite identificar qué se recuperará.'],
                ['Recupera el borrador conservando respaldo', 'Aplicar stash sin retirarlo', 'Disco: ambos cambios · Stash: conservado', 'Apply permite verificar el resultado antes de retirar el respaldo.']
            ],
            distractors: [['Guardar stash sin -u', 'Dejaría notas.txt fuera del respaldo.'], ['Descartar cambios con reset --hard', 'Puede perder el contenido rastreado que aún no se guardó.']]
        },
        {
            // Módulo 07: limpieza de rama privada con rama de respaldo, rebase con fixup y diff final.
            title: 'Ordena una rama privada',
            initial: 'main: A–D · tema: A–B–C · C corrige B',
            steps: [
                ['Conserva una referencia desde la que comparar', 'Crear rama de respaldo', 'Respaldo: C · tema: C', 'La referencia vieja facilita la recuperación.'],
                ['Coloca el cambio sobre D y reúne la corrección de B', 'Reproducir B y absorber C con fixup', 'main: D · tema: D–B′', 'El commit recreado tiene como padre D y conserva ambos cambios.'],
                ['Comprueba la equivalencia de los cambios', 'Comparar las series de commits', 'Serie nueva validada · Respaldo disponible', 'Compara los cambios, no solo los mensajes o los hashes.']
            ],
            distractors: [['Descartar C con drop', 'La corrección de B se perdería.'], ['Reescribir directamente una rama compartida', 'Los colaboradores podrían tener el historial anterior en sus copias.']]
        },
        {
            // Módulo 08: ciclo de revisión en Pull Request diferenciando resolver conversación de aprobar.
            title: 'Atiende una revisión antes de integrar',
            initial: 'PR borrador · Check pendiente · Sin revisión',
            steps: [
                ['Entrega un cambio comprobable al revisor', 'Añadir evidencia y solicitar revisión', 'PR abierto · Solicitud de cambios: falta prueba de borde', 'Una revisión puede detectar requisitos que CI todavía no cubre.'],
                ['Responde a la solicitud con evidencia nueva', 'Añadir prueba y resolver conversación', 'Checks correctos · Conversación resuelta · Aprobación pendiente', 'Resolver la conversación no equivale a obtener aprobación.'],
                ['Cumple la protección antes de integrar', 'Recibir aprobación y fusionar', 'PR integrado · Checks y revisión registrados', 'El equipo conserva evidencia del criterio aplicado.']
            ],
            distractors: [['Fusionar el borrador', 'El cambio no está listo y aún no cumple las verificaciones.'], ['Marcar aprobado como autor', 'El rol de autor no sustituye la revisión requerida.']]
        },
        {
            // Módulo 09: incremento SemVer PATCH, tag anotado y preparación de Release.
            title: 'Publica una corrección compatible',
            initial: 'Versión estable: v1.2.0 · Contenido: corrección compatible',
            steps: [
                ['Elige el incremento acorde con el contrato público', 'Seleccionar PATCH 1.2.1', 'Próxima versión: 1.2.1', 'La corrección no agrega ni rompe funcionalidad pública.'],
                ['Fija la revisión comprobada', 'Crear tag anotado v1.2.1', 'Tag v1.2.1 apunta al commit verificado', 'El tag identifica el contenido reproducible.'],
                ['Registra el lanzamiento con su información para usuarios', 'Preparar notas y artefacto del lanzamiento', 'Release preparado para v1.2.1', 'La etiqueta y las notas son piezas separadas del lanzamiento.']
            ],
            distractors: [['Incrementar MAJOR', 'El caso no presenta una ruptura de compatibilidad.'], ['Dar por publicado el Release solo por etiquetar', 'El tag no crea automáticamente las notas ni publica los artefactos.']]
        },
        {
            // Módulo 10: búsqueda binaria con bisect sin culpar a la última edición de blame.
            title: 'Aísla una regresión sin culpar por una línea',
            initial: 'Historial A–B–C–D–E · A pasa · E falla',
            steps: [
                ['Empieza por una revisión intermedia', 'Probar C', 'C pasa · Candidatos: D o E', 'Los límites ahora quedan entre C y E.'],
                ['Prueba la revisión que distingue los candidatos', 'Probar D', 'D falla · Primer defecto reproducible: D', 'El intervalo se reduce a un candidato comprobable.'],
                ['Devuelve la copia de práctica a la rama de partida', 'Cerrar sesión de bisect', 'Rama original restaurada · Hallazgo documentado: D', 'Puedes investigar D sin seguir en la sesión temporal.']
            ],
            distractors: [['Atribuir el defecto por el autor de blame', 'La última edición de una línea no demuestra qué introdujo el fallo.'], ['Marcar bueno un commit no evaluable', 'Un skip conserva la incertidumbre; no cambia artificialmente el límite bueno.']]
        },
        {
            // Módulo 11: contención de credenciales expuestas (revocar primero, auditar y excluir .env).
            title: 'Contén una exposición de credenciales ficticia',
            initial: 'Marcador ficticio detectado en un commit publicado · Credencial simulada activa',
            steps: [
                ['Elimina la utilidad de la credencial comprometida', 'Revocar la credencial y rotarla', 'Credencial vieja inválida · Sustitución gestionada', 'Retirar el archivo no revoca un valor que ya se copió.'],
                ['Identifica el alcance y los accesos', 'Revisar historial y registros de uso', 'Referencias afectadas documentadas', 'La investigación determina qué referencias y accesos deben revisarse.'],
                ['Corrige el flujo del repositorio', 'Excluir .env y añadir plantilla sin secretos', 'Reglas verificadas · Respuesta documentada', 'Un ejemplo inofensivo permite arrancar sin compartir credenciales.']
            ],
            distractors: [['Agregar .gitignore y dar por resuelto', 'El historial publicado aún puede contener el valor.'], ['Reescribir el remoto sin coordinación', 'Puede romper clones y dejar otras copias intactas.']]
        },
        {
            // Módulo 12: diagnóstico de CI leyendo el primer fallo y reproduciendo con permisos mínimos.
            title: 'Diagnostica el primer fallo del pipeline',
            initial: 'PR externo · Checkout correcto · Verificación de enlaces con salida 1',
            steps: [
                ['Inspecciona el primer paso fallido', 'Leer el log del verificador', 'Causa: ruta interna inexistente', 'El código de salida delimita el problema a la comprobación.'],
                ['Reproduce el fallo con los permisos actuales', 'Ejecutar el verificador en una copia local', 'Fallo reproducido sin credenciales', 'La ejecución local distingue los datos del fallo de infraestructura.'],
                ['Corrige el origen y repite el flujo', 'Arreglar la ruta y repetir las pruebas', 'Salida 0 · Check correcto', 'Mantener permisos mínimos ayuda a conservar el límite de confianza.']
            ],
            distractors: [['Dar acceso de escritura al token', 'La causa es una ruta y no necesita permisos extra.'], ['Ejecutar el código externo en un job privilegiado', 'Combina entradas no confiables con permisos innecesarios.']]
        },
        {
            // Módulo 13: trazado interno HEAD -> rama -> commit -> tree -> blob deduplicado.
            title: 'Recorre un snapshot hasta sus blobs',
            initial: 'HEAD → main → C · C apunta al árbol T',
            steps: [
                ['Consulta la rama que identifica HEAD', 'Inspeccionar referencia simbólica', 'HEAD → refs/heads/main · main → C', 'HEAD registra una referencia simbólica en una rama activa.'],
                ['Localiza las entradas del snapshot', 'Enumerar el árbol de C', 'T: a.txt → B · b.txt → B', 'El árbol guarda los dos nombres y el mismo identificador de contenido.'],
                ['Explica por qué se reutiliza almacenamiento', 'Inspeccionar B como blob', 'B contiene los bytes compartidos por ambas rutas', 'La identidad de un blob depende del contenido y su representación.']
            ],
            distractors: [['Buscar los nombres dentro del blob', 'Los nombres se registran en el árbol.'], ['Equiparar el índice al árbol de HEAD', 'El índice puede contener cambios preparados para otro snapshot.']]
        }
    ], html: [
        {
            // Introducción: distingue el documento local, su publicación y la inspección del navegador.
            title: 'Publica e inspecciona tu primera página local',
            initial: 'Carpeta de práctica vacía; navegador y editor disponibles.',
            steps: [
                ['Crea el documento de entrada con un encabezado visible.', 'Guardar index.html con un h1', 'index.html guardado con un encabezado.', 'HTML estructura el contenido; el nombre index.html es una convención de entrada.'],
                ['Comprueba el documento mediante un servidor local ya configurado.', 'Abrir la URL local del servidor', 'El navegador solicita index.html y muestra el encabezado.', 'HTTP permite solicitar recursos al servidor; abrir un archivo directamente no usa HTTP.'],
                ['Identifica el encabezado sin modificar el archivo original.', 'Inspeccionar el h1 en DevTools', 'El panel de elementos muestra el nodo h1.', 'DevTools permite inspeccionar el DOM; los cambios temporales no se guardan automáticamente en el archivo.']
            ],
            distractors: [['Guardar únicamente estilos.css', 'CSS no sustituye el documento HTML de entrada.'], ['Cambiar el DOM y cerrar sin guardar el archivo', 'Los cambios temporales del inspector no modifican el archivo original.']]
        }
,
        // Escenario HTML 02: Sintaxis y estructura HTML.
        {
            title: 'Estructura válida de un documento HTML5',
            initial: 'Archivo nuevo sin <!doctype>, sin idioma declarado ni separación head/body.',
            steps: [
                ['Activa el modo estándar del navegador y declara el idioma del documento.', 'Declarar <!doctype html> y <html lang="es">', 'Modo estándar activo e idioma español declarado.', 'El doctype evita el modo quirks y lang="es" orienta a lectores de pantalla y buscadores.'],
                ['Define los metadatos esenciales en la cabecera invisible del documento.', 'Añadir <head> con <meta charset="utf-8"> y <title>', 'Codificación UTF-8 y título de pestaña definidos.', 'head agrupa metadatos; charset="utf-8" evita errores en tildes y eñes.'],
                ['Coloca el contenido visible respetando el anidamiento de etiquetas.', 'Añadir <body> con <h1> y <p> correctamente cerrados', 'Documento válido con jerarquía head/body intacta.', 'Todo contenido visible pertenece a body y cada etiqueta se cierra en orden inverso al de apertura.']
            ],
            distractors: [
                ['Colocar el <h1> dentro de <head>', 'El encabezado visible pertenece a body; head solo contiene metadatos.'],
                ['Omitir <!doctype html> para ahorrar líneas', 'Sin doctype el navegador puede aplicar el modo quirks y alterar el diseño.']
            ]
        },
        // Escenario HTML 03: Textos y listas.
        {
            title: 'Jerarquía de textos y listas semánticas',
            initial: 'Pasos de una receta escritos en texto plano sin encabezados ni listas.',
            steps: [
                ['Define el título principal del documento y separa los bloques explicativos.', 'Usar <h1> para el título y <p> para los párrafos', 'Título principal y párrafos diferenciados en el árbol del documento.', 'Los encabezados y párrafos comunican estructura, no solo tamaño visual.'],
                ['Agrupa los ingredientes sin exigir un orden fijo de lectura.', 'Listar los ingredientes con <ul> y <li>', 'Lista no ordenada con cada ingrediente en su <li>.', 'ul representa una colección donde el orden no cambia el significado.'],
                ['Representa la secuencia de preparación donde el orden sí importa.', 'Agrupar los pasos numerados en <ol> con <li>', 'Secuencia ordenada del paso 1 al paso final.', 'ol expresa una progresión estricta de pasos.']
            ],
            distractors: [
                ['Separar todos los pasos usando <br>', 'Los saltos de línea no crean una lista navegable por tecnologías de asistencia.'],
                ['Saltar de <h1> a <h4> por tamaño de letra', 'La jerarquía de encabezados debe ser consecutiva; el tamaño visual se ajusta con CSS.']
            ]
        },
        // Escenario HTML 04: Enlaces y rutas.
        {
            title: 'Navegación con rutas relativas portables',
            initial: 'Sitio con index.html en la raíz y paginas/contacto.html en una subcarpeta.',
            steps: [
                ['Crea un enlace desde la portada hacia la página dentro de la subcarpeta.', 'Enlazar href="paginas/contacto.html" con texto descriptivo', 'Navegación funcional hacia contacto sin depender de la unidad de disco.', 'Las rutas relativas se resuelven desde la ubicación del documento actual.'],
                ['Permite volver a la portada desde paginas/contacto.html.', 'Usar href="../index.html" en el enlace de regreso', 'El enlace sube un nivel y abre la portada correctamente.', '.. retrocede una carpeta en la jerarquía del proyecto.'],
                ['Comprueba que el texto del enlace describe el destino por sí solo.', 'Sustituir "haz clic aquí" por "Ir a contacto"', 'Destino comprensible incluso leyendo los enlaces fuera de contexto.', 'Los lectores de pantalla listan enlaces de forma aislada; el texto debe ser autónomo.']
            ],
            distractors: [
                ['Usar C:\\sitio\\index.html en href', 'Las rutas absolutas del disco local se rompen al publicar en otro equipo o servidor.'],
                ['Usar <button> sin enlace ni formulario para navegar', 'La navegación entre documentos corresponde a <a href="...">, no a botones decorativos.']
            ]
        },
        // Escenario HTML 05: HTML semántico.
        {
            title: 'Regiones semánticas y contenido autónomo',
            initial: 'Página maquetada íntegramente con <div> genéricos sin regiones identificables.',
            steps: [
                ['Delimita la cabecera y los enlaces principales de navegación.', 'Agrupar el menú en <header> y <nav aria-label="Principal">', 'Región de navegación anunciada por tecnologías de asistencia.', 'nav identifica bloques de enlaces de navegación principales.'],
                ['Marca el bloque único que contiene el propósito central de la página.', 'Envolver el contenido central en un único <main>', 'Atajo directo al contenido principal disponible.', 'Cada página debe tener un único main visible sin anidarlo dentro de article o aside.'],
                ['Estructura una noticia independiente reutilizable con su propio título.', 'Usar <article> con encabezado y <aside> para notas complementarias', 'Contenido principal autónomo separado de información tangencial.', 'article representa una pieza independiente y aside aporta contexto secundario.']
            ],
            distractors: [
                ['Repetir <main> en cada sección de la página', 'Solo debe existir un main principal visible por documento.'],
                ['Usar <section> para envolver una sola palabra o botón', 'section agrupa bloques temáticos con encabezado; para agrupar estilos basta div.']
            ]
        },
        // Escenario HTML 06: Imágenes y figuras.
        {
            title: 'Imágenes accesibles y figuras con leyenda',
            initial: 'Diagrama de arquitectura sin alt, sin figcaption y sin dimensiones declaradas.',
            steps: [
                ['Proporciona una alternativa textual equivalente para el diagrama informativo.', 'Añadir alt con la descripción precisa del diagrama', 'Lectores de pantalla e imágenes no cargadas comunican la información clave.', 'El atributo alt debe transmitir el propósito de la imagen; solo se deja vacío en imágenes decorativas.'],
                ['Asocia la imagen con su pie explicativo visible mediante semántica nativa.', 'Agrupar <img> y <figcaption> dentro de <figure>', 'Relación semántica explícita entre ilustración y leyenda.', 'figure vincula el recurso gráfico con su figcaption sin depender solo de la cercanía visual.'],
                ['Reserva el espacio de renderizado antes de que termine la descarga.', 'Declarar width y height reales en <img>', 'Cero saltos bruscos de diseño (CLS) al cargar la página.', 'Conocer la proporción intrínseca permite al navegador reservar el área exacta.']
            ],
            distractors: [
                ['Usar alt="" en un diagrama que explica el flujo del sistema', 'Un alt vacío oculta información esencial a quien no puede ver la imagen.'],
                ['Escribir "imagen1.png" como texto alternativo', 'El nombre de archivo no describe el contenido ni el propósito de la figura.']
            ]
        },
        // Escenario HTML 07: Audio, vídeo e integración.
        {
            title: 'Multimedia accesible con pistas de subtítulos',
            initial: 'Vídeo local flores.mp4 incrustado sin controles ni subtítulos.',
            steps: [
                ['Habilita la reproducción y pausa accesibles por ratón y teclado.', 'Declarar <video controls> con <source src="flores.mp4" type="video/mp4">', 'Controles nativos disponibles para reproducir, pausar y ajustar volumen.', 'controls expone una interfaz estándar compatible con teclado sin scripts propios.'],
                ['Añade subtítulos sincronizados en español para personas sordas o entornos sin audio.', 'Incluir <track kind="subtitles" src="flores-es.vtt" srclang="es" label="Español" default>', 'Pista WebVTT seleccionable desde el reproductor.', 'track vincula texto sincronizado externo al vídeo en el idioma indicado.'],
                ['Ofrece acceso alternativo al contenido cuando el entorno o usuario lo requiera.', 'Añadir un enlace o bloque de transcripción textual junto al reproductor', 'Contenido comprensible incluso sin reproducción multimedia.', 'La transcripción complementa los subtítulos y facilita la lectura o búsqueda.']
            ],
            distractors: [
                ['Activar autoplay sin controls para forzar la reproducción', 'Imposibilita pausar o controlar el audio y suele ser bloqueado por el navegador.'],
                ['Incrustar un iframe externo sin title ni alternativa local', 'Un iframe sin title carece de nombre accesible y falla en entornos offline.']
            ]
        },
        // Escenario HTML 08: Tablas de datos.
        {
            title: 'Tabla de datos con encabezados relacionados',
            initial: 'Matriz de ventas por producto y mes sin caption ni alcance de encabezados.',
            steps: [
                ['Identifica el propósito de la tabla antes de sus filas.', 'Añadir <caption> con el título descriptivo dentro de <table>', 'Contexto claro al navegar hasta la tabla.', 'caption es el título nativo asociado a una tabla de datos.'],
                ['Declara los encabezados de columna dentro de la cabecera de tabla.', 'Colocar <th scope="col"> dentro de <thead>', 'Cada columna queda identificada para todas sus filas.', 'scope="col" indica explícitamente que el encabezado aplica a la columna inferior.'],
                ['Identifica cada fila por su producto y separa los totales.', 'Usar <th scope="row"> en cada producto y <tfoot> para totales', 'Lectores de pantalla anuncian fila y columna al leer cada celda <td>.', 'La relación explícita entre th y td evita confusiones al recorrer datos numéricos.']
            ],
            distractors: [
                ['Usar <table> para maquetar el menú y las columnas de la página', 'Las tablas están reservadas para datos tabulares; la distribución visual corresponde a CSS.'],
                ['Usar <td> con negrita en lugar de <th>', 'El formato visual no crea la relación semántica entre encabezado y celda.']
            ]
        },
        // Escenario HTML 09: Formularios y controles.
        {
            title: 'Formulario con etiquetas vinculadas y tipos semánticos',
            initial: 'Campo de correo con placeholder solamente y botón sin tipo explícito.',
            steps: [
                ['Asocia de forma programática la etiqueta visible con su campo.', 'Vincular <label for="correo"> con <input id="correo">', 'Pulsar la etiqueta enfoca el campo y el lector anuncia su nombre.', 'for e id idénticos garantizan la asociación accesible.'],
                ['Configura el tipo de entrada y el nombre de envío del dato.', 'Asignar type="email" y name="correo" al <input>', 'Teclado adaptado en móvil y clave de envío definida.', 'type="email" habilita comprobación básica y name identifica el parámetro enviado.'],
                ['Define la acción clara de envío dentro del formulario.', 'Añadir <button type="submit">Enviar registro</button>', 'Acción de envío reconocible y activable con Enter.', 'Un botón de texto descriptivo comunica qué ocurre al enviarlo.']
            ],
            distractors: [
                ['Usar solo placeholder="Correo" sin <label>', 'El placeholder desaparece al escribir y no reemplaza a una etiqueta persistente.'],
                ['Usar un <div> con clic simulado como botón de envío', 'Pierde la activación nativa por teclado y la semántica de envío de formulario.']
            ]
        },
        // Escenario HTML 10: Envío y validación nativa.
        {
            title: 'Validación nativa y contrato de envío seguro',
            initial: 'Formulario de registro que acepta envíos vacíos y usa método GET por defecto.',
            steps: [
                ['Evita envíos incompletos o formatos claramente inválidos en el navegador.', 'Añadir required y type="email" en el campo obligatorio', 'El navegador bloquea el envío vacío y avisa el error al usuario.', 'La validación nativa reduce errores tempranos sin JavaScript adicional.'],
                ['Elige el método HTTP adecuado para enviar datos de registro.', 'Configurar method="post" en la etiqueta <form>', 'Los datos viajan en el cuerpo de la petición y no en la URL.', 'GET expone los datos en el historial y barra de direcciones; POST es el estándar para envíos de registro.'],
                ['Garantiza que la seguridad no dependa únicamente del navegador.', 'Documentar y aplicar la misma validación en el servidor receptor', 'Contrato completo frente a peticiones manipuladas fuera del formulario.', 'La validación HTML ayuda a la experiencia de usuario, pero el servidor siempre debe verificar los datos.']
            ],
            distractors: [
                ['Confiar solo en required para proteger el servidor', 'Cualquier cliente puede desactivar o eludir los atributos HTML antes de enviar.'],
                ['Enviar contraseñas o registros por method="get"', 'Expone información sensible en la URL, registros de servidor e historial.']
            ]
        },
        // Escenario HTML 11: Interacción nativa.
        {
            title: 'Controles interactivos nativos sin JavaScript innecesario',
            initial: 'Bloque de preguntas frecuentes oculto mediante CSS sin control accesible.',
            steps: [
                ['Implementa el despliegue usando elementos HTML nativos.', 'Crear <details> con un <summary> descriptivo', 'Resumen visible que actúa como disparador accesible.', 'details y summary gestionan estado abierto/cerrado de forma nativa.'],
                ['Verifica la operatividad completa sin ratón.', 'Probar apertura y cierre con Tab, Enter y Espacio', 'El estado expandido cambia y se anuncia correctamente.', 'Los controles nativos ya incluyen manejo de teclado y foco.'],
                ['Aplica el mismo principio para ventanas modales o ayudas contextuales.', 'Preferir <dialog> o <details> antes de recrear widgets con <div>', 'Menor complejidad de código y mejor compatibilidad con lectores de pantalla.', 'HTML nativo reduce errores de foco atrapado y roles ARIA incompletos.']
            ],
            distractors: [
                ['Usar <div onclick="..."> para mostrar y ocultar texto', 'Un div no recibe foco con Tab ni responde a Enter o Espacio por defecto.'],
                ['Ocultar contenido importante solo con color o opacidad cero', 'Permanece en el árbol de accesibilidad y confunde al navegar con teclado.']
            ]
        },
        // Escenario HTML 12: Accesibilidad integral.
        {
            title: 'Auditoría de teclado, foco visible y nombres accesibles',
            initial: 'Formulario con botón de solo icono sin etiqueta y outline: none en CSS.',
            steps: [
                ['Asegura que todo botón o control interactivo tenga un nombre claro.', 'Añadir texto visible o aria-label descriptivo y marcar el icono con aria-hidden="true"', 'El árbol de accesibilidad expone la acción exacta del botón.', 'Sin nombre accesible, el lector anuncia simplemente "botón".'],
                ['Garantiza que el usuario de teclado sepa en qué elemento se encuentra.', 'Conservar un indicador :focus-visible con contraste suficiente', 'El anillo de foco es claramente visible al avanzar con Tab.', 'Eliminar outline sin reemplazo deja a ciegas a quien navega por teclado.'],
                ['Comprueba el recorrido completo y la relación entre texto y fondo.', 'Recorrer la vista con Tab/Shift+Tab y verificar contraste mínimo', 'Orden lógico sin trampas de teclado y lectura legible.', 'La navegación secuencial debe seguir el orden visual y permitir salir de cualquier componente.']
            ],
            distractors: [
                ['Usar outline: none global para limpiar la estética', 'Impide identificar el elemento activo al navegar con teclado.'],
                ['Confiar solo en el color rojo para indicar un error', 'Las personas con daltonismo o lectores de pantalla necesitan texto o icono explícito.']
            ]
        },
        // Escenario HTML 13: Metadatos y SEO.
        {
            title: 'Metadatos descriptivos y coherencia editorial',
            initial: 'Documento con <title>Inicio</title> genérico y sin meta description.',
            steps: [
                ['Identifica de forma única la página en pestañas y resultados de búsqueda.', 'Definir un <title> específico con tema y contexto del sitio', 'Título único que distingue esta página de las demás.', 'Un title genérico dificulta orientarse entre varias pestañas abiertas.'],
                ['Redacta un resumen claro del propósito de la página.', 'Añadir <meta name="description" content="..."> conciso y fiel al contenido', 'Resumen útil disponible para buscadores y vistas previas.', 'La descripción resume qué encontrará el visitante sin rellenar palabras repetidas.'],
                ['Alinea los metadatos con el encabezado principal y el contenido real.', 'Comprobar que <h1>, <title> y el primer párrafo tratan el mismo tema', 'Coherencia entre la promesa del metadato y el documento.', 'Los metadatos solo funcionan bien cuando reflejan fielmente el contenido visible.']
            ],
            distractors: [
                ['Repetir la misma lista de palabras clave en title y description', 'Empeora la legibilidad para personas y no mejora el posicionamiento.'],
                ['Usar el mismo <title> genérico en todas las páginas del curso', 'Impide diferenciar lecciones en el historial, marcadores y resultados.']
            ]
        },
        // Escenario HTML 14: Rendimiento y buenas prácticas.
        {
            title: 'Carga eficiente de imágenes y recursos estáticos',
            initial: 'Galería con imágenes pesadas fuera de pantalla y sin dimensiones declaradas.',
            steps: [
                ['Optimiza el peso y la reserva de espacio desde el marcado.', 'Elegir dimensiones acordes al diseño y declarar width y height reales', 'Menor transferencia innecesaria y layout estable al cargar.', 'Servir una imagen de 4000 px para un hueco de 300 px desperdicia ancho de banda.'],
                ['Difiere únicamente las imágenes que están debajo del pliegue inicial.', 'Aplicar loading="lazy" solo a imágenes secundarias fuera de pantalla', 'Las miniaturas inferiores no compiten con los recursos críticos iniciales.', 'El navegador pospone la descarga hasta que el usuario se acerca al bloque.'],
                ['Protege la carga del elemento principal visible desde el primer instante.', 'Mantener la imagen principal (hero/LCP) sin loading="lazy" y medir en Network', 'Primer pintado rápido comprobado en herramientas de red.', 'Diferir la imagen principal retrasa la percepción de carga de la página.']
            ],
            distractors: [
                ['Aplicar loading="lazy" a todas las imágenes incluida la portada', 'Retrasa la descarga de la imagen más visible al abrir la página.'],
                ['Omitir width y height para que CSS decida el tamaño al cargar', 'Provoca desplazamientos de contenido (CLS) cuando llega la imagen.']
            ]
        },
        // Escenario HTML 15: Validación y publicación web.
        {
            title: 'Validación previa y comprobación real tras publicar',
            initial: 'Sitio local funcionando en carpeta personal, listo para publicar en GitHub Pages.',
            steps: [
                ['Detecta errores de marcado y rutas antes de subir cambios.', 'Validar el HTML y verificar todos los enlaces relativos localmente', 'Cero errores de sintaxis y cero rutas rotas hacia recursos locales.', 'La validación previa evita publicar errores estructurales básicos.'],
                ['Comprueba el sitio en el entorno público real tras el despliegue.', 'Abrir la URL de GitHub Pages y revisar Network y Console en DevTools', 'Todos los documentos, estilos e imágenes responden con estado 200 OK.', 'El servidor público distingue mayúsculas/minúsculas y rutas base que en local pueden ocultarse.'],
                ['Verifica la navegación completa entre módulos, ejercicios y proyectos.', 'Probar enlaces anteriores, siguientes, índice y funcionamiento offline aplicable', 'Itinerario íntegro confirmado en el sitio publicado.', 'Una publicación válida exige confirmar tanto los activos como los recorridos del estudiante.']
            ],
            distractors: [
                ['Dar por válido el despliegue solo porque funciona abriendo file://', 'El sistema de archivos local no detecta rutas sensibles a mayúsculas ni problemas de servidor.'],
                ['Ignorar errores 404 en consola si la página parece verse bien', 'Un recurso ausente puede romper estilos, scripts o medios en otras secciones.']
            ]
        }
    ], css: [
        {
            // CSS 01: Introducción a CSS.
            title: 'Vincula y depura una hoja de estilos externa',
            initial: 'index.html muestra estilos del navegador (user agent stylesheet); estilos.css aún no está conectado.',
            steps: [
                ['Conecta la hoja externa desde la cabecera del documento HTML.', 'Añadir <link rel="stylesheet" href="estilos.css"> en <head>', 'estilos.css carga con estado 200 OK y aplica reglas al documento.', 'El elemento link en head descarga la hoja antes de pintar la página.'],
                ['Distingue las reglas de autor de las predeterminadas del navegador.', 'Inspeccionar h1 en DevTools → Elements → Styles', 'Styles muestra las declaraciones de estilos.css sobre user agent.', 'Las reglas del navegador actúan como base; las de autor las sobrescriben.'],
                ['Comprueba el valor final resultante tras aplicar la hoja.', 'Verificar color y font-size en el panel Computed', 'Valores calculados coinciden con la hoja externa.', 'Computed refleja el valor definitivo tras resolver la cascada.']
            ],
            distractors: [
                ['Escribir style="..." en cada etiqueta HTML', 'Duplica estilos en el marcado y dificulta el mantenimiento del sitio.'],
                ['Usar <script src="estilos.css">', 'script carga JavaScript, no hojas de estilo CSS.']
            ]
        },
        {
            // CSS 02: Selectores y combinadores.
            title: 'Selecciona objetivos sin afectar elementos vecinos',
            initial: 'Menú <nav> con enlaces directos y un enlace adicional dentro de un <div>.',
            steps: [
                ['Aplica estilos únicamente a los enlaces hijos directos de <nav>.', 'Usar el combinador hijo directo nav > a', 'Solo los enlaces de primer nivel reciben el estilo.', 'El combinador > limita la selección a hijos directos, excluyendo nietos.'],
                ['Estiliza los párrafos con aviso sin usar identificadores únicos.', 'Usar selector de tipo y clase p.aviso', 'Todos los párrafos .aviso comparten la regla reutilizable.', 'Las clases agrupan múltiples elementos; los ID deben ser únicos.'],
                ['Destaca únicamente el párrafo inmediatamente posterior al h2.', 'Aplicar el combinador adyacente h2 + p', 'Solo el primer hermano posterior cambia; los previos quedan intactos.', 'El combinador + selecciona exclusivamente al hermano inmediato siguiente.']
            ],
            distractors: [
                ['Usar nav a cuando quieres excluir enlaces anidados', 'El combinador descendiente (espacio) alcanza cualquier nivel de profundidad.'],
                ['Repetir el mismo id="aviso" en varios párrafos', 'Un id debe ser único en el documento; usa una clase para repetir estilos.']
            ]
        },
        {
            // CSS 03: Cascada, especificidad y herencia.
            title: 'Resuelve un conflicto de cascada sin !important',
            initial: 'Un párrafo .mensaje hereda color del padre y compite con una regla #aviso.',
            steps: [
                ['Compara el peso de los selectores en conflicto.', 'Calcular especificidad (ID, clase, tipo) de #aviso vs p.mensaje', '#aviso (1,0,0) supera a p.mensaje (0,1,1).', 'Una sola columna de ID pesa más que cualquier número de clases.'],
                ['Elimina la dependencia del ID para mantener la especificidad baja.', 'Sustituir #aviso por una clase de variante .mensaje--alerta', 'Ambos selectores quedan en nivel de clase (0,1,0).', 'Mantener especificidad plana evita escaladas con !important.'],
                ['Ordena las reglas para que la variante prevalezca limpiamente.', 'Colocar .mensaje--alerta después de .mensaje', 'A igual especificidad, gana la última declaración.', 'El orden de aparición desempata reglas equivalentes en la misma capa.']
            ],
            distractors: [
                ['Añadir !important en todas las reglas del proyecto', 'Rompe la cascada natural y vuelve impredecible el mantenimiento.'],
                ['Confiar en la herencia del padre cuando el hijo tiene regla directa', 'Una declaración directa sobre el elemento siempre prevalece sobre la herencia.']
            ]
        },
        {
            // CSS 04: Colores y unidades.
            title: 'Escala tipografía y garantiza contraste accesible',
            initial: 'Texto gris claro sobre fondo blanco con font-size en px fijos.',
            steps: [
                ['Define tamaños tipográficos relativos a la raíz del documento.', 'Cambiar font-size del texto a 1.125rem', 'El texto escala proporcionalmente si el usuario cambia la base.', 'rem depende de html, manteniendo coherencia sin efecto cascada de em.'],
                ['Ajusta la opacidad solo del fondo sin atenuar el texto interior.', 'Usar rgba(...) o hsla(...) en background-color', 'El fondo es translúcido y el texto conserva opacidad completa.', 'opacity afecta a toda la caja e hijos; el canal alfa solo al color declarado.'],
                ['Verifica la legibilidad cumpliendo WCAG 2.2.', 'Comprobar relación de contraste >= 4.5:1 en DevTools', 'Contraste aprobado para texto normal.', 'Un contraste suficiente asegura lectura en pantallas y baja visión.']
            ],
            distractors: [
                ['Usar opacity: 0.4 en toda la tarjeta para aclarar el fondo', 'Reduce también la opacidad del texto y rompe el contraste.'],
                ['Fijar width: 600px sin max-width en móvil', 'Provoca desbordamiento horizontal en pantallas de 320 px.']
            ]
        },
        {
            // CSS 05: Modelo de caja.
            title: 'Controla el ancho total con box-sizing: border-box',
            initial: 'Tarjeta con width: 300px, padding: 20px y border: 2px que mide 344px y desborda.',
            steps: [
                ['Cambia el modelo de cálculo para incluir relleno y borde en width.', 'Aplicar box-sizing: border-box', 'El ancho exterior pasa de 344px a 300px exactos.', 'border-box resta padding y border dentro del ancho declarado.'],
                ['Inspecciona las cuatro capas de la caja en el navegador.', 'Revisar diagrama Box Model en DevTools', 'Content: 256px, padding: 20px, border: 2px, margin fuera.', 'margin separa cajas vecinas y nunca forma parte de width.'],
                ['Evita cortes cuando el usuario amplía la fuente.', 'Sustituir height fijo por min-height y max-width: 100%', 'La tarjeta crece verticalmente sin recortar el texto.', 'Las alturas fijas rompen el diseño al hacer zoom de texto.']
            ],
            distractors: [
                ['Reducir width a ojo con content-box cada vez que cambia el padding', 'Obliga a recalcular manualmente cada modificación de borde o relleno.'],
                ['Usar padding negativo para compensar el borde', 'CSS no admite valores negativos en padding.']
            ]
        },
        {
            // CSS 06: Tipografía.
            title: 'Configura jerarquía tipográfica legible y offline',
            initial: 'Párrafos largos de lado a lado con line-height: 1 y fuente única sin respaldo.',
            steps: [
                ['Añade una pila de fuentes segura y local.', 'Declarar font-family con respaldo genérico sans-serif', 'Si falla la fuente principal, el texto sigue legible en sans-serif.', 'Las pilas de respaldo evitan depender de redes externas.'],
                ['Mejora el ritmo vertical y la longitud máxima de línea.', 'Aplicar line-height: 1.6 y max-width: 65ch', 'Líneas cómodas de lectura sin apretamiento vertical.', 'line-height sin unidad escala proporcionalmente con cada tamaño de texto.'],
                ['Comprueba qué tipografía dibujó realmente el navegador.', 'Consultar Rendered Fonts en DevTools → Computed', 'Confirma la fuente activa en uso.', 'Permite detectar si una regla @font-face falló o cargó el respaldo.']
            ],
            distractors: [
                ['Fijar line-height: 16px para títulos de 32px', 'El interlineado fijo menor que la fuente hace que las líneas se monten.'],
                ['Usar font-display: block sin respaldo en fuentes grandes', 'Oculta el texto durante la carga (FOIT).']
            ]
        },
        {
            // CSS 07: Fondos, bordes y sombras.
            title: 'Estiliza superficies con respaldo sólido y foco visible',
            initial: 'Tarjeta con gradiente sin color base y outline: none en enlaces.',
            steps: [
                ['Garantiza legibilidad si el gradiente no se renderiza.', 'Declarar background-color sólido antes de background-image', 'El texto mantiene contraste sobre el color sólido de respaldo.', 'El fondo sólido actúa como red de seguridad ante fallos o alto contraste.'],
                ['Añade profundidad sin alterar las medidas del layout.', 'Aplicar border-radius y box-shadow sutil', 'La tarjeta gana relieve sin desplazar vecinos.', 'box-shadow no ocupa espacio en el Box Model.'],
                ['Restaura el indicador accesible de teclado.', 'Usar :focus-visible con outline contrastado y outline-offset', 'El foco es nítido al navegar con Tab.', 'Nunca debe ocultarse el foco sin una alternativa visible de >= 3:1.']
            ],
            distractors: [
                ['Eliminar outline globalmente porque "se ve un recuadro"', 'Deja sin orientación a quienes navegan por teclado.'],
                ['Usar text-shadow fuerte sobre texto pequeño de bajo contraste', 'Emborrona los caracteres y empeora la lectura.']
            ]
        },
        {
            // CSS 08: Flujo y display.
            title: 'Diagnostica cajas en flujo y evita recortes por overflow',
            initial: 'Un <span> intenta usar width: 200px sin efecto y un panel con overflow: hidden recorta texto.',
            steps: [
                ['Identifica por qué un elemento en línea ignora dimensiones.', 'Cambiar display: inline a inline-block (o block)', 'El elemento acepta width, height y padding vertical.', 'Las cajas inline puras fluyen en el renglón e ignoran width/height.'],
                ['Corrige el recorte de contenido largo en pantallas estrechas.', 'Sustituir overflow: hidden por overflow-x: auto y max-width: 100%', 'El panel permite desplazarse sin perder texto.', 'overflow: hidden oculta contenido desbordado de forma irrecuperable.'],
                ['Elige correctamente entre ocultar visualmente y retirar del árbol.', 'Usar display: none solo cuando no deba anunciarse ni ocupar espacio', 'Visibilidad coherente con el lector de pantalla.', 'visibility: hidden oculta visualmente pero conserva el hueco en el flujo.']
            ],
            distractors: [
                ['Usar float: left sin clear para crear columnas modernas', 'Descoloca el contenedor padre y complica el flujo; usa Flex o Grid.'],
                ['Aplicar visibility: hidden esperando que desaparezca el espacio vacío', 'visibility: hidden mantiene intacto el espacio ocupado en el layout.']
            ]
        },
        {
            // CSS 09: Posicionamiento.
            title: 'Ancla una insignia y corrige un solapamiento de z-index',
            initial: 'Insignia con position: absolute que salta a la esquina de la página y queda detrás de un encabezado.',
            steps: [
                ['Fija el bloque contenedor de referencia en la tarjeta padre.', 'Añadir position: relative en la tarjeta padre', 'La insignia se posiciona dentro de los límites de la tarjeta.', 'absolute busca el ancestro posicionado más cercano.'],
                ['Ubica la insignia usando propiedades lógicas.', 'Aplicar inset-block-start: 12px e inset-inline-end: 12px', 'Queda alineada en la esquina superior final.', 'inset-* sustituye top/right adaptándose a la dirección de lectura.'],
                ['Resuelve el apilamiento sin inflar números arbitrarios.', 'Ajustar z-index dentro del mismo contexto de apilamiento', 'La insignia queda visible sobre la imagen sin tapar modales.', 'z-index solo ordena elementos dentro del mismo stacking context.']
            ],
            distractors: [
                ['Poner z-index: 999999 sin comprobar el contexto padre', 'Si el padre tiene z-index menor en otro contexto, el hijo no lo superará.'],
                ['Poner overflow: hidden en un ancestro de un elemento sticky', 'Bloquea el desplazamiento pegajoso de position: sticky.']
            ]
        },
        {
            // CSS 10: Pseudoclases y pseudoelementos.
            title: 'Construye estados interactivos y selectores de baja especificidad',
            initial: 'Enlace sin foco de teclado y selector largo que cuesta sobrescribir.',
            steps: [
                ['Destaca el foco únicamente al navegar con teclado.', 'Aplicar :focus-visible con outline de alto contraste', 'Aparece con Tab y no molesta al hacer clic con ratón.', ':focus-visible distingue interacción de teclado de puntero.'],
                ['Reduce el peso de estilos base reutilizables.', 'Agrupar selectores base dentro de :where(...)', 'Especificidad 0 fácil de personalizar después.', 'A diferencia de :is(), :where() nunca suma peso de especificidad.'],
                ['Añade un adorno visual sin ensuciar el HTML.', 'Usar ::after con content: "" y estilo decorativo', 'Decoración puramente CSS sin texto esencial oculto.', 'Los pseudoelementos requieren content para renderizarse y no deben alojar contenido crítico.']
            ],
            distractors: [
                ['Omitir content en ::before esperando ver el elemento', 'Sin la propiedad content, el navegador no genera el pseudoelemento.'],
                ['Usar :hover antes de :visited rompiendo el orden LVFHA', 'Invertir el orden hace que :visited oculte el estado :hover.']
            ]
        },
        {
            // CSS 11: Flexbox.
            title: 'Alinea una barra de navegación adaptable con Flexbox',
            initial: 'Ítems en fila que se aplastan y desbordan a 320 px porque no envuelven.',
            steps: [
                ['Activa el contenedor flexible y permite saltos de línea.', 'Declarar display: flex; flex-wrap: wrap; gap: 0.75rem', 'Los botones pasan a la siguiente fila cuando falta espacio.', 'flex-wrap: wrap evita el aplastamiento horizontal en móvil.'],
                ['Distribuye el espacio en ambos ejes.', 'Usar justify-content: space-between y align-items: center', 'Marca a la izquierda, acciones a la derecha y alineación vertical.', 'justify-content actúa sobre el eje principal y align-items sobre el cruzado.'],
                ['Evita que un hijo con texto largo fuerce el ancho mínimo.', 'Añadir min-width: 0 en los ítems flexibles', 'El contenido largo se ajusta sin ensanchar la barra.', 'Por defecto los ítems flex tienen min-width: auto.']
            ],
            distractors: [
                ['Usar order: -1 para cambiar el orden visual de lectura importante', 'Altera el orden visual pero no el orden de Tab en el DOM.'],
                ['Añadir márgenes externos en lugar de gap', 'Complica los extremos de cada fila al envolver.']
            ]
        },
        {
            // CSS 12: Grid.
            title: 'Diseña una rejilla bidimensional adaptable sin media queries',
            initial: 'Rejilla de 3 columnas fijas repeat(3, 1fr) que se vuelve ilegible en 320 px.',
            steps: [
                ['Configura columnas automáticas con límite mínimo seguro.', 'Declarar grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr))', 'Las tarjetas pasan de 3 columnas a 1 columna fluida en móvil.', 'min(240px, 100%) impide desbordar si el viewport es menor a 240 px.'],
                ['Separa filas y columnas de forma uniforme.', 'Añadir gap: 1rem', 'Espaciado consistente en ambos ejes sin márgenes colapsados.', 'gap solo separa pistas internas sin añadir margen exterior.'],
                ['Controla la altura de filas generadas dinámicamente.', 'Definir grid-auto-rows: minmax(120px, auto)', 'Las filas implícitas mantienen altura mínima y crecen si hay más texto.', 'Evita filas recortadas cuando el contenido varía.']
            ],
            distractors: [
                ['Usar grid-template-columns: repeat(3, 300px) fijos', 'Desborda pantallas por debajo de 900 px.'],
                ['Colocar alturas fijas height: 150px en cada celda', 'Corta el texto al hacer zoom o en títulos largos.']
            ]
        },
        {
            // CSS 13: Estilos de formularios.
            title: 'Estiliza controles nativos conservando teclado y validación',
            initial: 'Inputs con fuente diminuta del sistema y checkbox gris sin estado visible.',
            steps: [
                ['Hereda la tipografía legible del documento.', 'Aplicar font: inherit a input, textarea, select y button', 'Todos los controles igualan fuente y tamaño del sitio.', 'Por defecto los controles de formulario ignoran font-family del body.'],
                ['Personaliza controles nativos sin destruir su accesibilidad.', 'Aplicar accent-color con el azul del tema', 'Checkboxes y radios adoptan el acento conservando foco y lector.', 'Evita reimplementar controles nativos desde cero.'],
                ['Marca errores solo después de la interacción real.', 'Combinar :focus-visible claro con :user-invalid (o respaldo)', 'El usuario ve el error tras editar, no al cargar la página.', ':invalid puro marca rojo antes de que el usuario empiece a escribir.']
            ],
            distractors: [
                ['Usar appearance: none sin redibujar foco ni estados checked', 'Hace invisible el estado seleccionado y el foco de teclado.'],
                ['Reducir la altura de los inputs a 24px', 'Dificulta el toque en pantallas táctiles (mínimo recomendado 44px).']
            ]
        },
        {
            // CSS 14: Responsive Design.
            title: 'Aplica enfoque Mobile First con imágenes fluidas',
            initial: 'Diseño pensado para 1440 px con max-width negativos e imágenes que desbordan en 320 px.',
            steps: [
                ['Parte de una sola columna limpia para pantallas estrechas.', 'Definir flujo base de 1 columna y max-width: 100% en imágenes', 'Cero desplazamiento horizontal a 320 px.', 'Mobile First evita sobrescribir estilos complejos de escritorio.'],
                ['Amplía la rejilla usando puntos de ruptura basados en contenido.', 'Añadir @media (min-width: 48rem) cuando las tarjetas lo pidan', 'Pasa a dos columnas solo donde el texto respira bien.', 'Usar rem/em en media queries respeta el zoom de fuente del usuario.'],
                ['Evita deformar fotografías dentro de marcos con proporción fija.', 'Aplicar aspect-ratio y object-fit: cover en la imagen', 'Encuadre limpio sin estirar ni aplastar píxeles.', 'object-fit controla cómo se ajusta la imagen a su caja.']
            ],
            distractors: [
                ['Crear breakpoints exactos para cada modelo de teléfono', 'Los dispositivos cambian constantemente; el punto de ruptura lo dicta el contenido.'],
                ['Fijar width: 400px y height: 200px sin object-fit', 'Deforma la relación de aspecto original de la fotografía.']
            ]
        },
        {
            // CSS 15: Variables y funciones CSS.
            title: 'Crea una escala fluida con Custom Properties y clamp()',
            initial: 'Títulos con 4vw (ilegibles en móvil) y colores repetidos en diez reglas.',
            steps: [
                ['Centraliza los valores en variables CSS con respaldo.', 'Definir :root { --acento: #38bdf8; } y usar var(--acento, #0284c7)', 'Un solo punto de cambio actualiza todo el tema.', 'El segundo parámetro de var() actúa como respaldo si falta la variable.'],
                ['Sustituye el tamaño de viewport puro por una función acotada.', 'Usar clamp(1.4rem, 1rem + 2vw, 2.4rem)', 'Escala suavemente sin bajar del mínimo ni exceder el máximo.', 'Incluir rem junto a vw garantiza que el zoom del navegador siga funcionando.'],
                ['Reutiliza el alcance local de las variables en una variante.', 'Redefinir --acento dentro de .tarjeta--destacada', 'Solo esa tarjeta y sus hijos adoptan el nuevo acento.', 'Las custom properties participan en la cascada y herencia.']
            ],
            distractors: [
                ['Usar font-size: 4vw sin mínimo ni base rem', 'Impide que el zoom del usuario amplíe el texto y queda diminuto en móvil.'],
                ['Escribir calc(10px+2rem) sin espacios', 'En CSS, + y - dentro de calc() requieren espacios a ambos lados.']
            ]
        },
        {
            // CSS 16: Transformaciones.
            title: 'Aplica transformaciones sin desplazar el layout vecino',
            initial: 'Tarjeta que al pasar el cursor cambia margin-top, haciendo vibrar toda la página.',
            steps: [
                ['Sustituye desplazamientos de layout por transformación visual.', 'Aplicar transform: translateY(-4px) en hover/focus', 'La tarjeta se eleva suavemente sin mover el resto de cajas.', 'transform opera en composición visual sin recalcular el flujo normal.'],
                ['Ajusta el punto de pivote antes de rotar un icono.', 'Declarar transform-origin: center center antes de rotate(90deg)', 'El giro ocurre sobre su centro exacto.', 'transform-origin define el eje de rotación o escalado.'],
                ['Combina funciones en el orden correcto.', 'Escribir transform: translateX(12px) rotate(8deg)', 'Traslada primero y gira en su nueva posición.', 'El orden de funciones en transform altera el resultado final.']
            ],
            distractors: [
                ['Animar top o margin-left en lugar de transform', 'Obliga al navegador a recalcular el layout en cada fotograma.'],
                ['Escalar una tarjeta a scale(1.4) cerca del borde de 320px', 'Puede provocar desbordamiento horizontal al salirse del viewport.']
            ]
        },
        {
            // CSS 17: Transiciones y animaciones.
            title: 'Anima con rendimiento y respeta prefers-reduced-motion',
            initial: 'Animación infinita que anima width y no se detiene con preferencia reducida.',
            steps: [
                ['Limita la transición a propiedades rápidas de composición.', 'Declarar transition: transform 0.2s ease, opacity 0.2s ease', 'Transición fluida sin tirones de layout.', 'Evita transition: all que anima propiedades costosas por accidente.'],
                ['Crea una secuencia reutilizable con @keyframes.', 'Definir @keyframes aparecer con opacity y transform', 'Animación controlada con duración y curva definidas.', '@keyframes describe los estados intermedios de la animación.'],
                ['Respeta la sensibilidad al movimiento del usuario.', 'Añadir @media (prefers-reduced-motion: reduce) { animation: none; }', 'El contenido sigue visible y utilizable sin movimiento continuo.', 'WCAG 2.2 exige alternativa cuando el usuario solicita movimiento reducido.']
            ],
            distractors: [
                ['Ocultar el elemento completo dentro de prefers-reduced-motion', 'Debe desactivarse o simplificarse el movimiento, nunca la información.'],
                ['Usar transition: all 0.5s en todos los elementos', 'Genera animaciones no deseadas al cambiar tema o tamaño de ventana.']
            ]
        },
        {
            // CSS 18: Filtros, máscaras y efectos.
            title: 'Aplica backdrop-filter con respaldo legible mediante @supports',
            initial: 'Panel casi transparente con backdrop-filter que deja el texto ilegible si no hay soporte.',
            steps: [
                ['Establece primero un fondo sólido o casi opaco legible.', 'Declarar background: rgba(15, 23, 42, 0.94)', 'El texto supera el contraste mínimo en cualquier navegador.', 'La regla base garantiza legibilidad sin depender del efecto.'],
                ['Activa el desenfoque de fondo solo cuando el navegador lo soporte.', 'Envolver backdrop-filter: blur(10px) en @supports (backdrop-filter: blur(10px))', 'Mejora progresiva limpia en navegadores compatibles.', '@supports permite degradación elegante sin romper la interfaz.'],
                ['Recorta una figura manteniendo la legibilidad interior.', 'Aplicar clip-path o mask sin cortar texto esencial', 'Silueta limpia conservando márgenes interiores.', 'Comprueba que el recorte no invada texto o botones interactivos.']
            ],
            distractors: [
                ['Usar background: rgba(255,255,255,0.05) sin respaldo @supports', 'Si backdrop-filter falla, el texto queda casi invisible sobre el fondo.'],
                ['Aplicar filter: blur(4px) sobre el contenedor con texto', 'filter desenfoca también el texto hijo; usa backdrop-filter para el fondo.']
            ]
        },
        {
            // CSS 19: Container Queries.
            title: 'Adapta un componente al ancho de su contenedor real',
            initial: 'Tarjeta en barra lateral estrecha que usa @media (min-width: 900px) y se rompe.',
            steps: [
                ['Declara el contenedor padre como contexto consultable.', 'Aplicar container-type: inline-size; container-name: tarjeta', 'El padre habilita consultas por ancho inline.', 'inline-size permite que la altura siga fluyendo con el contenido.'],
                ['Sustituye la media query de ventana por una consulta de contenedor.', 'Escribir @container tarjeta (min-width: 28rem) { ... }', 'En barra lateral queda vertical; en cuerpo amplio pasa a 2 columnas.', 'Dos instancias del mismo componente pueden verse distintas a la vez.'],
                ['Ajusta tipografía o relleno con unidades del contenedor.', 'Usar unidades cqi donde corresponda con respaldo clamp()', 'Proporción armónica dentro de cualquier hueco.', 'cqi representa el 1 % del tamaño inline del contenedor.']
            ],
            distractors: [
                ['Poner container-type: size sin altura fija', 'Colapsa la altura del contenedor a 0 si no tiene tamaño explícito.'],
                ['Consultar el mismo elemento en su propio @container', '@container siempre consulta a un ancestro contenedor, nunca a sí mismo.']
            ]
        },
        {
            // CSS 20: CSS moderno.
            title: 'Incorpora propiedades lógicas, color-mix() y 100dvh con respaldo',
            initial: 'Barra lateral con border-left fija y altura 100vh cortada en navegador móvil.',
            steps: [
                ['Reemplaza lados físicos por propiedades lógicas.', 'Cambiar border-left por border-inline-start', 'El borde sigue automáticamente el inicio del texto en LTR y RTL.', 'Las propiedades lógicas preparan la interfaz para múltiples idiomas.'],
                ['Evita cortes por la barra de direcciones móvil.', 'Declarar min-height: 100vh seguido de min-height: 100dvh', 'Usa viewport dinámico donde exista y 100vh como respaldo.', 'La segunda declaración válida sobrescribe a la primera si es soportada.'],
                ['Mezcla tintes dinámicos con respaldo sólido.', 'Declarar fondo base sólido y mejorar con color-mix() en @supports', 'Misma legibilidad en navegadores antiguos y modernos.', 'La mejora progresiva evita pantallas rotas por sintaxis nueva.']
            ],
            distractors: [
                ['Eliminar el respaldo sólido al introducir color-mix()', 'Si un navegador antiguo no entiende color-mix(), ignora la regla y queda sin fondo.'],
                ['Usar 100dvh sin min-height', 'Puede recortar contenido si la página crece más que la pantalla.']
            ]
        },
        {
            // CSS 21: Arquitectura CSS.
            title: 'Organiza estilos por capas con @layer y nomenclatura clara',
            initial: 'Hoja con conflictos entre utilidades, componentes y un selector ID difícil de anular.',
            steps: [
                ['Declara la jerarquía explícita de capas al inicio del CSS.', 'Escribir @layer base, componentes, utilidades;', 'El orden de precedencia queda fijado sin importar el orden de archivos.', 'Las capas posteriores ganan a las anteriores sin depender de especificidad.'],
                ['Ubica cada bloque dentro de su capa correspondiente.', 'Envolver reglas en @layer componentes y @layer utilidades', 'Una utilidad en capa superior vence a un selector complejo inferior.', 'Evita peleas de especificidad y uso de !important.'],
                ['Nombra variantes siguiendo una convención predecible.', 'Usar BEM (.tarjeta__titulo, .tarjeta--destacada) y nesting acotado', 'Código legible con alcance claro y bajo acoplamiento.', 'Limita el anidamiento a 2–3 niveles para no inflar selectores.']
            ],
            distractors: [
                ['Dejar estilos globales sueltos fuera de @layer esperando que pierdan', 'Las reglas sin capa tienen siempre mayor prioridad que cualquier @layer.'],
                ['Anidar selectores a 6 niveles de profundidad', 'Crea alta especificidad difícil de mantener y acopla el CSS al DOM.']
            ]
        },
        {
            // CSS 22: Design Systems.
            title: 'Diseña tokens semánticos reutilizables y dos temas accesibles',
            initial: 'Colores literales (--azul-1, #fff) dispersos y tema claro con enlaces de bajo contraste.',
            steps: [
                ['Separa tokens primitivos de tokens semánticos por rol.', 'Definir --superficie-tarjeta y --texto-principal desde primitivos', 'Los componentes solo consumen tokens semánticos.', 'Permite cambiar paletas completas sin tocar las reglas de cada componente.'],
                ['Implementa el tema alternativo redefiniendo tokens semánticos.', 'Declarar [data-tema="claro"] con sus valores contrastados', 'Ambos temas cambian de forma uniforme.', 'No dupliques estilos de componentes por cada tema.'],
                ['Audita contraste y foco en todos los estados del componente.', 'Verificar :hover, :focus-visible y :disabled en ambos temas', 'Todos los estados cumplen WCAG 2.2.', 'Un sistema de diseño exige consistencia accesible en cada estado.']
            ],
            distractors: [
                ['Usar el nombre --fondo-negro como token semántico', 'Pierde sentido lógico si el tema claro cambia ese fondo a blanco.'],
                ['Omitir :focus-visible en el tema claro', 'El anillo blanco del tema oscuro desaparece sobre fondo claro.']
            ]
        },
        {
            // CSS 23: Rendimiento y calidad.
            title: 'Optimiza estabilidad visual (CLS) y audita CSS sin romper consumidores',
            initial: 'Galería sin aspect-ratio que salta al cargar y reglas marcadas como no usadas en Coverage.',
            steps: [
                ['Reserva el espacio de medios antes de la carga.', 'Añadir aspect-ratio y dimensiones intrínsecas en contenedores de imagen', 'CLS cercano a 0 sin saltos del título inferior.', 'Evita que el navegador recalcule el layout cuando llegan los activos.'],
                ['Interpreta correctamente el informe Coverage de DevTools.', 'Verificar si reglas "no usadas" aplican a móvil, :hover u otras páginas', 'Evitas borrar estilos activos en otros estados o vistas.', 'Coverage solo registra el recorrido concreto ejecutado en esa sesión.'],
                ['Valida calidad integral en múltiples anchos y teclado.', 'Comprobar 320–1920 px, foco visible, contraste y fuentes locales', 'Calidad técnica y accesible verificada.', 'La optimización nunca debe sacrificar accesibilidad ni legibilidad.']
            ],
            distractors: [
                ['Borrar automáticamente todo el CSS rojo de Coverage', 'Romperá estados :hover, modales, vistas móviles u otras rutas del sitio.'],
                ['Animar height y width en lugar de transform', 'Genera recálculos costosos de layout (reflow) en cada cuadro.']
            ]
        },
        {
            // CSS 24: Publicación web.
            title: 'Prepara rutas CSS portables y verifica el despliegue en HTTPS',
            initial: 'Sitio con url("/assets/bg.png") que funciona en raíz local pero da 404 en GitHub Pages.',
            steps: [
                ['Corrige rutas relativas tomando como origen la hoja CSS.', 'Cambiar url("/assets/...") por url("../assets/...") desde css/', 'El recurso resuelve correctamente bajo cualquier subruta (/repo/).', 'En CSS, url() es relativo a la ubicación del archivo .css, no del HTML.'],
                ['Verifica exactitud de nombres en servidores Linux.', 'Comprobar minúsculas exactas en archivos y referencias', 'Cero errores 404 por diferencia de mayúsculas.', 'Windows ignora mayúsculas en nombres, pero GitHub Pages (Linux) no.'],
                ['Comprueba la entrega real tras publicar.', 'Abrir DevTools → Network y Console en la URL HTTPS publicada', 'HTML, CSS, fuentes e imágenes responden 200 OK sin errores.', 'Confirma en producción que estilos calculados y navegación funcionan.']
            ],
            distractors: [
                ['Usar rutas absolutas C:\\Proyecto\\estilos.css', 'Fallan inmediatamente fuera de tu equipo local.'],
                ['Asumir que funciona en GitHub Pages porque abrió con file://', 'Solo un servidor HTTP bajo subruta revela fallos de barra inicial / o CORS.']
            ]
        }
    ] };
// Resuelve las conexiones entre etapas a partir de los cursos realmente publicados.
function stageDestination(id, stage) {
    const own = resources.filter(item => item.courseId === id); // Limita la búsqueda al curso actual.
    const home = own.find(item => item.tag === 'Índice'); // Identifica la raíz del curso.
    if (!home) return null; // No inventa rutas para cursos inexistentes.
    const base = home.href.slice(0, home.href.lastIndexOf('/') + 1); // Obtiene el prefijo del curso.
    const sequences = activitySequences[id]; // Recupera las listas de actividades declaradas.
    const first = section => (Array.isArray(section) ? section : section?.items)?.[0]; // Admite ambos formatos registrados.
    const firstResource = section => { // Convierte una actividad local en destino del registro.
        const item = first(section); // Selecciona el primer paso pedagógico.
        return item ? { href: base + (item.route || item.path), title: item.label } : null; // Conserva su ruta real.
    };
    if (stage === 'activities') return firstResource(sequences?.activities); // Continúa desde el último módulo.
    if (stage === 'laboratories') return firstResource(sequences?.laboratories); // Comienza las prácticas reales.
    if (stage === 'projects') return own.find(item => item.kind === 'exhibition') || null; // Abre la exhibición.
    if (stage === 'firstProject') return firstResource(sequences?.projects); // Inicia la construcción guiada.
    if (stage === 'nextCourse') {
        const ids = navigation.filter(item => item.group === 'courses').map(item => item.id); // Respeta el orden curricular.
        const index = ids.indexOf(id); // Localiza el curso actual.
        if (index < 0) return null; // No continúa desde identificadores desconocidos.
        const nextId = ids[index + 1]; // Selecciona exclusivamente el curso inmediatamente posterior.
        return resources.find(item => item.courseId === nextId && item.kind === 'module') || null; // No enlaza cursos aún no publicados.
    }
    return null; // Ignora etapas no reconocidas.
}
// Convierte una transición registrada a ruta relativa desde la raíz del curso.
function stageRoute(id, stage) {
    const destination = stageDestination(id, stage); // Obtiene un destino existente.
    const home = resources.find(item => item.courseId === id && item.tag === 'Índice'); // Localiza el portal del curso.
    if (!destination || !home) return null; // No crea enlaces vacíos.
    const base = home.href.slice(0, home.href.lastIndexOf('/') + 1); // Obtiene la carpeta registrada.
    const route = destination.href.startsWith(base) ? destination.href.slice(base.length) : '../' + destination.href; // Resuelve transiciones internas y entre cursos.
    return { route, path: route, label: destination.title }; // Compatibilidad con los dos consumidores históricos.
}
// El nivel curricular precede al identificador histórico; las rutas y claves no cambian.
function curricularLevel(item) {
    const route = item.href || item.path || item.route || ''; // Usa la ruta declarada del recurso.
    const level = route.match(/(?:^|\/)(Fundamentos|Intermedio|Avanzado)(?:\/|$)/i)?.[1]?.toLowerCase(); // Extrae el nivel de su carpeta.
    const declared = item.exhibition?.level || (item.courseId === 'js' && item.kind === 'module' ? item.tag.toLowerCase() : level); // La etiqueta de exhibición debe coincidir con la carpeta.
    return ({fundamentos:0,intermedio:1,avanzado:2})[declared] ?? -1; // Las entradas generales preceden a los niveles.
}
function curricularCompare(a,b) {
    const level = curricularLevel(a) - curricularLevel(b); // Primero se estudian los fundamentos.
    if (level) return level;
    const position = item => item.studyOrder ?? (Number.parseInt(item.title || item.label,10) || 0); // Orden explícito dentro del nivel.
    return position(a) - position(b); // Conserva el identificador como desempate por defecto.
}
// El portal y la navegación utilizan el mismo itinerario, incluidas las evaluaciones.
function activityCompare(a,b) {
    const courseOrder = navigation.findIndex(item=>item.id===a.courseId) - navigation.findIndex(item=>item.id===b.courseId); // Agrupa por tecnología.
    if (courseOrder) return courseOrder; // No mezcla números de cursos distintos.
    const section = activitySequences[a.courseId]?.activities; // Recupera el itinerario oficial.
    const entries = Array.isArray(section) ? section : section?.items || []; // Admite ambos formatos.
    const position = item => entries.findIndex(entry=>item.href.endsWith('/'+(entry.path || entry.route))); // Conserva rutas históricas.
    const left = position(a), right = position(b); // Una evaluación tiene su posición exacta dentro del nivel.
    return (left < 0 ? Number.MAX_SAFE_INTEGER : left) - (right < 0 ? Number.MAX_SAFE_INTEGER : right); // Los accesos generales quedan al final.
}
// Las prácticas individuales conservan su registro para navegación y progreso, pero pertenecen al centro.
function isLaboratoryCenter(item) {
    return /(?:^|\/)Laboratorios\/index\.html$/i.test(item.href || ''); // Solo el índice principal es una tarjeta del portal.
}
function isLaboratoryChild(item) {
    return /(?:^|\/)Laboratorios\//i.test(item.href || '') && !isLaboratoryCenter(item); // Incluye fichas y subíndices.
}
// Resuelve referencias pedagógicas por nombre y nivel, sin modificar identificadores internos.
function moduleReferenceLabel(courseId, number) {
    const module = resources.find(item => item.courseId === courseId && item.kind === 'module' && Number.parseInt(item.title,10) === Number(number));
    return module ? module.title.replace(/^\d+\.\s*/, '') + ' (' + module.tag + ')' : null;
}
function describeModuleReferences(courseId, text) {
    return text.replace(/\bM(\d{2})(?:[–-]M?(\d{2}))?\b/g, (original,first,last) => {
        const start = moduleReferenceLabel(courseId,first);
        const end = last ? moduleReferenceLabel(courseId,last) : null;
        return start && (!last || end) ? (last ? start + ' a ' + end : start) : original;
    });
}
// El catálogo público muestra nombres y niveles, manteniendo rutas y claves.
for (const item of resources) {
    if (item.desc) item.desc = describeModuleReferences(item.courseId,item.desc);
    if (item.exhibition?.description) item.exhibition.description = describeModuleReferences(item.courseId,item.exhibition.description);
}
window.ACADEMY_PORTAL_REGISTRY = { courseFamilies, moduleReferenceLabel, describeModuleReferences, isLaboratoryCenter, isLaboratoryChild, resources, navigation, activitySequences, legacyRoutes, guidedLessons, stageDestination, stageRoute, curricularLevel, curricularCompare, activityCompare };
})();

// Completa los pictogramas de navegación desde la misma biblioteca local de todos los cursos.
(() => {
    if (typeof document === 'undefined' || typeof window.addEventListener !== 'function') return;
    const script = document.currentScript;
    if (!script?.src) return;
    const root = new URL('../../',script.src); // Resuelve rutas incluso al estudiar sin conexión.
    const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const mount = () => {
        const tech = document.body?.dataset.courseId || document.body?.dataset.tech;
        const registry = window.ACADEMY_PORTAL_REGISTRY; // Lee el registro exportado, no window.navigation.
        const brand = registry.navigation.find(item=>item.id===tech)?.icons?.[0]; // Marca oficial del curso.
        const selectors = '.academy-pill-nav a, .academy-practice-menu a, .jr-top-nav .jr-nav-link, .academy-module-dock a, .academy-hud a, .topbar .git-flex-row a.btn';
        for (const link of document.querySelectorAll(selectors)) {
            if (link.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol')) continue; // No duplica iconos ya homologados.
            const text = link.textContent.trim();
            const label = normalize(text);
            let icon;
            if (/anterior/.test(label)) icon='ui-left.svg';
            else if (/siguiente|continuar|comenzar/.test(label)) icon='ui-right.svg';
            else if (/portal principal|^portal$/.test(label)) icon='ui-home.svg';
            else if (/portal del curso|portal (git|html|css|javascript|node)|indice del curso|^curso /.test(label)) icon=brand;
            else if (/documentacion|apuntes|guia/.test(label)) icon='ui-book.svg';
            else if (/laboratorio/.test(label)) icon='ui-lab.svg';
            else if (/evaluacion|ejercicio/.test(label)) icon='ui-clipboard.svg';
            else if (/proyecto|exhibicion/.test(label)) icon='ui-folder.svg';
            if (!icon) continue; // No modifica controles de simulación ni enlaces sin función reconocida.
            const clean = text.replace(/^(?:🏠|📚|📘|🧩|🧪|✅|🚀|📋|⬅️?|←)\s*/u,'').replace(/\s*(?:➡️?|→)$/u,'');
            link.textContent = clean; // El nombre accesible queda libre de emojis redundantes.
            if (icon===brand) {
                const image=document.createElement('img');
                image.src=new URL('RESOURCES%20COURSE/assets/icons/'+icon,root).href;
                image.alt=''; image.width=18; image.height=18;
                image.className='academy-card-icon course-tech-mark';
                link.prepend(image);
            } else {
                const mark=document.createElement('span');
                mark.className='academy-nav-symbol';
                mark.setAttribute('aria-hidden','true');
                mark.style.setProperty('--academy-nav-mask','url("'+new URL('RESOURCES%20COURSE/assets/icons/'+icon,root).href+'")');
                link.prepend(mark);
            }
        }
        // Sustituye referencias aisladas en textos de navegación y centros, nunca en código o identificadores.
        for (const node of document.querySelectorAll('[data-academy-lab-index] p, .academy-practice-description, .academy-card-description, .course-module-grid h2, .academy-pill-nav a, .academy-practice-header > a')) {
            for (const child of node.childNodes) if (child.nodeType===3) child.nodeValue=registry.describeModuleReferences(tech,child.nodeValue);
        }
    };
    document.addEventListener('DOMContentLoaded',()=>queueMicrotask(mount),{once:true});
    window.addEventListener('load',mount,{once:true}); // Incluye barras montadas por otros controladores.
})();
