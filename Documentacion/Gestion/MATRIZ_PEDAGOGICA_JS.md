# Matriz pedagógica — JavaScript

Base de inventario: `1c9716876bf4a53e3ebccdeae56c6f04b222fd6e`. Roles: IA pedagógica y auditora. Estándar Maestro V1.0 sin cambios. Las competencias proceden del registro curricular; prerrequisitos y evidencias son propuestas iniciales a verificar contra contenido real, no certificaciones. Duraciones del catálogo estimadas. La evidencia humana y la precisión semántica permanecen pendientes. El orden lógico vigente prevalece sobre las carpetas históricas; no se modifican rutas ni claves de progreso en esta fase.

## Módulos, competencias y evidencia propuesta

| Nº | Nivel | Módulo | Competencia registrada | Prerrequisitos propuestos | Evidencia de aprendizaje propuesta |
|---:|---|---|---|---|---|
| 01 | Fundamentos | Variables, scope y tipos | Prueba en vivo const, let, var, la Temporal Dead Zone (TDZ), el operador typeof y la diferencia entre copia por valor y por referencia. | HTML y CSS aprobados | Predecir tipos, alcance y mutación; justificar una declaración con const o let. |
| 02 | Fundamentos | Operadores | Experimenta con asignación compuesta, igualdad estricta (===), Nullish Coalescing (??), Optional Chaining (?.) y asignación lógica. | 01 | Resolver expresiones y explicar coerción, comparación y cortocircuito. |
| 03 | Fundamentos | Concatenación | Compara el operador +, .concat(), Array.join() y los modernos Template Literals, además de cómo prevenir vulnerabilidades XSS al mostrar texto en el DOM. | 01, 02 | Construir un mensaje con interpolación y mostrar texto sin interpretar HTML. |
| 04 | Fundamentos | Consola y depuración | Inspecciona valores y errores de ejecución. | 01 | Inspeccionar valores y localizar el origen de un error mediante la consola. |
| 05 | Fundamentos | Modo estricto | Comprende las restricciones del modo estricto. | 01, 04 | Comparar un fallo silencioso con su excepción en modo estricto; separar el contenido avanzado. |
| 06 | Fundamentos | Condicionales | Resuelve decisiones con if, else y condiciones. | 02 | Validar una entrada con if/else y probar límites. |
| 07 | Fundamentos | Switch | Selecciona casos con switch. | 06 | Elegir un caso, usar break y verificar default. |
| 08 | Fundamentos | Operador ternario | Expresa decisiones sencillas con el ternario. | 06 | Comparar ternario e if/else en una decisión simple. |
| 09 | Fundamentos | Arrays | Trabaja con colecciones y sus elementos. | 01 | Crear, consultar y actualizar una colección sin perder elementos. |
| 10 | Fundamentos | Bucles | Repite operaciones con bucles. | 06, 09 | Predecir iteraciones y detener un bucle correctamente. |
| 11 | Fundamentos | For | Controla iteraciones con for. | 10 | Recorrer índices y valores y justificar la estructura elegida. |
| 12 | Fundamentos | Funciones | Declara y reutiliza funciones. | 01, 06 | Escribir una función con parámetros, retorno y casos de prueba. |
| 13 | Fundamentos | Funciones flecha | Utiliza funciones flecha y sus diferencias de contexto. | 12 | Convertir una función simple a flecha y explicar el retorno; reservar this avanzado hasta objetos. |
| 14 | Fundamentos | Cadenas y métodos | Procesa texto con métodos de cadenas. | 03 | Transformar y buscar texto con métodos apropiados. |
| 15 | Fundamentos | Objeto Math | Aplica operaciones matemáticas. | 02, 12 | Calcular y redondear valores, comprobando casos límite. |
| 16 | Fundamentos | Programación orientada a objetos | Modela objetos, clases y métodos. | 09, 12 | Crear objetos y clases con responsabilidades definidas. |
| 17 | Fundamentos | Herramientas DevTools | Inspecciona elementos, consola, fuentes y red. | 04 | Inspeccionar una página y localizar una instrucción en Sources. |
| 18 | Fundamentos | DOM | Selecciona y modifica el documento. | 03, 12, 16 | Crear, actualizar y eliminar nodos sin interpretar datos no confiables. |
| 19 | Intermedio | Eventos | Responde a eventos del usuario. | 18 | Escuchar eventos y explicar propagación y delegación. |
| 20 | Intermedio | Prototipos | Comprende la cadena de prototipos. | 16 | Inspeccionar la cadena de prototipos y distinguir propiedad propia y heredada. |
| 21 | Intermedio | Objeto Date | Manipula fechas y tiempos. | 12, 16 | Formatear una fecha y probar un límite temporal. |
| 22 | Intermedio | Try/catch y errores | Diagnostica y captura excepciones. | 06, 12 | Capturar una excepción y conservar una salida útil para el usuario. |
| 23 | Intermedio | Expresiones regulares | Busca y valida patrones de texto. | 14 | Validar entradas con patrones y casos positivos/negativos. |
| 24 | Intermedio | Window | Comprende el objeto global del navegador. | 18 | Distinguir APIs del objeto global y del documento. |
| 25 | Intermedio | Location | Consulta y modifica la URL. | 24 | Leer y construir una URL sin perder parámetros. |
| 26 | Intermedio | Screen y Scroll | Consulta dimensiones y desplazamiento. | 24, 18 | Medir desplazamiento y dimensiones sin confundir referencias. |
| 27 | Intermedio | Objeto Screen | Consulta características de pantalla. | 26 | Comparar dimensiones de pantalla y viewport. |
| 28 | Intermedio | Navigator | Consulta capacidades del navegador. | 24 | Detectar una capacidad y ofrecer alternativa. |
| 29 | Intermedio | Objetos Barprop | Identifica propiedades históricas de las barras del navegador. | 24 | Reconocer limitaciones de propiedades históricas sin asumir que permiten controlar la interfaz. |
| 30 | Intermedio | Resize y Move | Comprende las restricciones de redimensionado y movimiento. | 24, 27 | Demostrar restricciones de resize/move y una alternativa. |
| 31 | Intermedio | Temporizadores | Programa tareas diferidas y periódicas. | 12, 24 | Programar y cancelar una tarea diferida y una periódica. |
| 32 | Intermedio | Callbacks | Pasa funciones como argumentos. | 12, 19 | Recibir una función como argumento y controlar el flujo de resultados. |
| 33 | Intermedio | Promesas | Encadena resultados asincrónicos. | 32, 22 | Resolver y rechazar promesas; encadenar resultados. |
| 34 | Intermedio | Async y await | Consume promesas con sintaxis async/await. | 33 | Capturar errores de await y gestionar estados de carga. |
| 35 | Intermedio | Datos estructurados (JSON) | Serializa y analiza datos JSON. | 09, 16 | Serializar y analizar JSON con manejo de entrada inválida. |
| 36 | Intermedio | Peticiones HTTP | Comprende métodos, cabeceras y estados HTTP. | 25, 35 | Distinguir métodos, estados y cabeceras HTTP. |
| 37 | Intermedio | Fetch | Consume recursos HTTP con fetch. | 33, 34, 36 | Consumir un recurso y distinguir error HTTP de error de red. |
| 38 | Intermedio | Ajax (XMLHttpRequest) | Compara solicitudes XMLHttpRequest con alternativas modernas. | 36, 19 | Comparar una solicitud XHR con Fetch y su ciclo de vida. |
| 39 | Intermedio | Librería Axios | Comprende solicitudes mediante una biblioteca externa. | 37 | Realizar una petición con Axios y documentar su dependencia. |
| 40 | Intermedio | Código obsoleto | Reconoce patrones heredados y alternativas modernas. | 37, 38 | Identificar un patrón heredado y migrarlo con pruebas. |
| 41 | Avanzado | Memoización | Almacena resultados de cálculos reutilizables. | 12, 16 | Medir repetición de cálculos y comprobar claves de caché. |
| 42 | Avanzado | matchMedia | Reacciona a condiciones de medios. | 19, 24 | Actualizar interfaz al cambiar una consulta de medios. |
| 43 | Avanzado | Visibility Change | Detecta cambios de visibilidad del documento. | 19, 24 | Pausar y reanudar una tarea según visibilidad. |
| 44 | Avanzado | Historial | Gestiona el historial de navegación. | 25, 19 | Navegar con historial y restaurar estado. |
| 45 | Avanzado | Geolocalización | Solicita ubicación con permisos. | 28, 22 | Solicitar ubicación con consentimiento y manejar denegación. |
| 46 | Avanzado | Drag & Drop | Implementa arrastre y colocación. | 19, 18 | Arrastrar un elemento y ofrecer alternativa de teclado. |
| 47 | Avanzado | File Reader | Lee archivos seleccionados por el usuario. | 46, 22 | Leer un archivo seleccionado y validar tipo/tamaño. |
| 48 | Avanzado | Canvas | Dibuja gráficos en un lienzo. | 18, 19 | Dibujar y actualizar el lienzo con coordenadas verificables. |
| 49 | Avanzado | Local Storage | Persiste datos locales simples. | 35, 22 | Guardar y restaurar JSON manejando datos inválidos. |
| 50 | Avanzado | Cookies | Comprende cookies y sus restricciones. | 36 | Distinguir atributos y límites de cookies sin almacenar secretos. |
| 51 | Avanzado | IndexedDB | Persiste datos estructurados en IndexedDB. | 34, 35, 49 | Crear y consultar registros con manejo de errores de transacción. |
| 52 | Avanzado | Intersection Observer | Observa intersecciones con el viewport. | 18, 19, 26 | Observar entradas/salidas y gestionar el ciclo de observación. |
| 53 | Avanzado | APIs | Integra capacidades del navegador y servicios. | 37, 28 | Integrar una API con manejo de errores, permisos y límites. |
| 54 | Avanzado | Notifications | Solicita permisos y muestra notificaciones. | 53, 22 | Solicitar permiso y manejar los estados de notificación. |
| 55 | Avanzado | Web Workers | Ejecuta tareas fuera del hilo principal. | 34, 22 | Ejecutar una tarea en worker y comunicar resultado y error. |
| 56 | Avanzado | Cache | Comprende almacenamiento de respuestas en caché. | 37, 35 | Almacenar y recuperar respuestas con estrategia explícita. |
| 57 | Avanzado | Service Workers | Gestiona solicitudes y funcionamiento sin conexión. | 55, 56 | Registrar un service worker y verificar actualización y funcionamiento offline. |

| 58 | Avanzado | Actualización inmutable de objetos | Desestructuración, rest, spread e identidad de referencias anidadas. | 01, 09, 12, 16 | Actualizar un pedido sin modificar el historial ni perder propiedades. |
| 59 | Avanzado | Módulos ES y cierres léxicos | Importación nombrada, fábrica y estado léxico independiente. | 12, 13, 32 | Separar lógica y vista y comprobar dos contadores independientes. |
| 60 | Avanzado | Pruebas de comportamiento y dependencias | Inyección de funciones y expectativas independientes para casos normales, límites y fallos. | 12, 22, 59 | Probar un cálculo con un proveedor de precio controlado sin red. |

## Actividades registradas y vinculación inicial

La vinculación es una propuesta de preparación mínima basada en los títulos y competencias registradas. Validar las actividades completas y sus prerrequisitos antes del cierre. Se marca offline=false conservadoramente en actividades hasta probar su ejecución sin red; no implica que todas requieran Internet.

| Tipo | Nivel | Actividad | Módulo de referencia propuesto |
|---|---|---|---|
| Ejercicio | Fundamentos | 01. Helados y Precios | 06 |
| Ejercicio | Fundamentos | 02. Fiesta y Entrada | 06 |
| Ejercicio | Fundamentos | 03. Asistencia | 09 |
| Ejercicio | Fundamentos | 04. Calculadora Básica | 12 |
| Ejercicio | Fundamentos | 05. Celular Nuevo | 16 |
| Ejercicio | Fundamentos | 06. Apps Celular Nuevo | 16 |
| Ejercicio | Fundamentos | 07. Calculadora Avanzada | 12 |
| Ejercicio | Fundamentos | 08. Materias y Profesores | 16 |
| Ejercicio | Fundamentos | 09. Inscripción de Materias | 09 |
| Ejercicio | Fundamentos | 10. Nota Final Consola | 09 |
| Ejercicio | Fundamentos | 11. Ordenar Tareas | 11 |
| Ejercicio | Fundamentos | 12. La Llave Correcta | 18 |
| Ejercicio | Intermedio | 13. Comprar Computador | 28 |
| Ejercicio | Intermedio | 14. Mostrar Datos Web | 25 |
| Ejercicio | Intermedio | 15. Materia Pendiente | 22 |
| Ejercicio | Intermedio | 16. Recuperacion de Materia por Docente | 22 |
| Ejercicio | Intermedio | 17. Promedio de Notas Corrección | 09 |
| Ejercicio | Intermedio | 18. Metodos de Arrays e Inmutabilidad | 09 |
| Ejercicio | Intermedio | 19. Notas de Cofla | 33 |
| Ejercicio | Intermedio | 20. Compañeros de Cofla Htdocs | 37 |
| Ejercicio | Intermedio | 21. Delegacion de Eventos y Closest | 19 |
| Ejercicio | Intermedio | 22. Fetch y Estados de UI | 37 |
| Ejercicio | Avanzado | 23. Drag & Drop File Reader | 47 |
| Ejercicio | Avanzado | 24. Galeria Dinamica | 47 |
| Ejercicio | Avanzado | 25. IndexedDB | 51 |
| Ejercicio | Avanzado | 26. Intersection Objects Lazyload | 52 |
| Ejercicio | Avanzado | 27. Local Storage | 49 |
| Ejercicio | Avanzado | 28. Reloj | 21 |
| Ejercicio | Avanzado | 29. Texturizador | 46 |
| Ejercicio | Avanzado | 30. Uso de Cookies | 50 |
| Ejercicio | Avanzado | 31. Web Paint | 48 |
| Laboratorio | Fundamentos | Lab 01 · Variables y tipos | 01 |
| Laboratorio | Fundamentos | Lab 02 · Condiciones y colecciones | 12 |
| Laboratorio | Fundamentos | Lab 03 · DOM y construcción segura | 18 |
| Laboratorio | Intermedio | Lab 05 · Eventos y entradas | 19 |
| Laboratorio | Intermedio | Lab 06 · Promesas, JSON y fetch | 37 |
| Laboratorio | Avanzado | Lab 09 · Persistencia con Local Storage | 49 |
| Proyecto | Fundamentos | 01. Calculator Pro | 12 |
| Proyecto | Fundamentos | 02. Object-Oriented RPG | 16 |
| Proyecto | Intermedio | 03. Student Manager | 19 |
| Proyecto | Intermedio | 04. Inventory Manager | 35 |
| Proyecto | Intermedio | 05. Finanzas APP | 35 |
| Proyecto | Intermedio | 06. Appointment Scheduler | 21 |
| Proyecto | Intermedio | 07. Quiz Técnico | 19 |
| Proyecto | Intermedio | 08. Algorithm Visualizer | 11 |
| Proyecto | Intermedio | 09. Mini E-Commerce | 37 |
| Proyecto | Intermedio | 10. Buscador de Películas | 37 |
| Proyecto | Intermedio | 11. GitHub Profile Explorer | 37 |
| Proyecto | Intermedio | 12. Data Analytics Studio | 35 |
| Proyecto | Avanzado | 13. Tablero Kanban | 49 |
| Proyecto | Avanzado | 14. Notes Workspace | 49 |
| Proyecto | Avanzado | 15. Spreadsheet Lite | 49 |
| Proyecto | Avanzado | 16. Offline Productivity PWA | 57 |
| Evaluación | Fundamentos | Evaluación de Fundamentos | 18 (acumulativa del nivel) |
| Evaluación | Intermedio | Evaluación de Intermedio | 40 (acumulativa del nivel) |
| Evaluación | Avanzado | Evaluación de Avanzado | 60 (acumulativa del nivel) |
| Ejercicio | Fundamentos | 12A. Configuración Segura (?? y ?.) | 02 |
| Ejercicio | Intermedio | 22A. Herencia por Prototipos | 20 |
| Ejercicio | Intermedio | 22B. Temporizadores Seguros | 31 |
| Ejercicio | Avanzado | 31A. Medios y Visibilidad | 42, 43 |
| Ejercicio | Avanzado | 31B. Historial SPA | 44 |
| Ejercicio | Avanzado | 31C. Workers y XSS | 55 |
| Laboratorio | Fundamentos | Lab 04 · Operadores y coerción | 02, 12 |
| Laboratorio | Intermedio | Lab 07 · Validación RegExp | 23 |
| Laboratorio | Intermedio | Lab 08 · Migración XHR a Fetch | 31, 37, 38, 40 |
| Laboratorio | Avanzado | Lab 10 · Memoización y rendimiento | 41 |
| Laboratorio | Avanzado | Lab 11 · Canvas y archivos | 47, 48 |
| Laboratorio | Avanzado | Lab 12 · Caché y Service Worker | 51, 56, 57 |

## Conciliación de rutas físicas y curriculares

Migración ejecutada en `8841153e` conservando `progressKey` históricos, enlaces relativos, `JAVASCRIPT/index.html`, `courses.js`, `catalog.json`, mapeo en `check-template-contract.cjs` y vistas de compatibilidad con `legacy-route.js` en las nueve ubicaciones anteriores. `JAVASCRIPT/Documentacion/docs-data.js` se regeneró con las `70` guías `.md`.

| Módulo | Ruta histórica (con enlace `legacy-route.js`) | Ruta canónica vigente |
|---|---|---|
| 05 | `JAVASCRIPT/Avanzado/01. Modo Estricto/index.html` | `JAVASCRIPT/Fundamentos/01. Modo Estricto/index.html` |
| 07 | `JAVASCRIPT/Intermedio/07. Switch/index.html` | `JAVASCRIPT/Fundamentos/07. Switch/index.html` |
| 08 | `JAVASCRIPT/Avanzado/02. Operador Ternario/index.html` | `JAVASCRIPT/Fundamentos/02. Operador Ternario/index.html` |
| 13 | `JAVASCRIPT/Avanzado/03. Funciones Flecha/index.html` | `JAVASCRIPT/Fundamentos/03. Funciones Flecha/index.html` |
| 17 | `JAVASCRIPT/Intermedio/20. Pestañas DevTools/index.html` | `JAVASCRIPT/Fundamentos/20. Pestañas DevTools/index.html` |
| 20 | `JAVASCRIPT/Avanzado/04. Prototipos/index.html` | `JAVASCRIPT/Intermedio/04. Prototipos/index.html` |
| 21 | `JAVASCRIPT/Avanzado/06. Objeto Date/index.html` | `JAVASCRIPT/Intermedio/06. Objeto Date/index.html` |
| 27 | `JAVASCRIPT/Avanzado/07. Objeto Screen/index.html` | `JAVASCRIPT/Intermedio/07. Objeto Screen/index.html` |
| 28 | `JAVASCRIPT/Avanzado/08. Navigator/index.html` | `JAVASCRIPT/Intermedio/08. Navigator/index.html` |

### Apuntes trasladados

| Módulo | Ruta histórica | Ruta canónica vigente |
|---|---|---|
| 05 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/MODO ESTRICTO.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/MODO ESTRICTO.md` |
| 07 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/SWITCH.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/SWITCH.md` |
| 08 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/OPERADOR TERNARIO.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/OPERADOR TERNARIO.md` |
| 11 | `JAVASCRIPT/Documentacion/apuntes/FOR.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/FOR.md` |
| 13 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/FUNCIONES FLECHA.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES FLECHA.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA CONSOLA.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA CONSOLA.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA ELEMENTS.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA ELEMENTS.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA SOURCES.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA SOURCES.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA NETWORK.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA NETWORK.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA TIMELINE.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA TIMELINE.md` |
| 17 | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA APPLICATION.md` | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/PESTAÑA APPLICATION.md` |
| 20 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/PROTOTIPOS.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/PROTOTIPOS.md` |
| 21 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO DATE.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO DATE.md` |
| 27 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO SCREEN.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO SCREEN.md` |
| 28 | `JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO NAVIGATOR.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO NAVIGATOR.md` |
| 31 | `JAVASCRIPT/Documentacion/apuntes/TEMPORIZADORES.md` | `JAVASCRIPT/Documentacion/apuntes/Intermedio/TEMPORIZADORES.md` |

## Estado de hallazgos (Histórico vs Corregido vs Pendiente)

- **Inventario verificado:** `57` módulos (`18` Fundamentos, `22` Intermedio, `17` Avanzado), `70` apuntes asociados en `docs-data.js` (todos con referencias oficiales MDN/ECMAScript), `37` ejercicios (`4` niveles `<details>` individualizados), `12` laboratorios (`4` Fundamentos, `4` Intermedio, `4` Avanzado, con pasos en Git Bash y `4` niveles `<details>`), `16` proyectos (`rubrica.json` + `documentacion/` con modalidades `Guiada`, `Semiguiada` y `Autónoma`) y `3` evaluaciones (`21` + `25` + `20` = `66` preguntas incluyendo lectura de código, predicción y diagnóstico).
- **Corregido:**
  - Reorganización física de los `9` módulos y `16` apuntes manteniendo `progressKey` y rutas `legacy-route.js` (`8841153e`).
  - Retirados los `18` CSS locales sin dependencias activas (`8841153e`).
  - Documentados los `133` archivos `.js` propios con equivalencia de tokens JS, sincronizados `6` conteos de diapositivas (`13`) y eliminados `37` comentarios obsoletos de audio (`fe9f4e29`, `40c972df`, `fbe72a7b`).
  - Añadidas notas de alcance progresivo en `01. Modo Estricto`, `03. Funciones Flecha` y `03. Concatenacion` (`ee8a24e5`).
  - Corregida la lógica y pistas de los ejercicios `02 Fiesta y Entrada`, `03 Asistencia` (`10 %` = `3` faltas máx. en `30` días), `14 Mostrar Datos Web` (vinculado a M25 `Location`) y `17 Promedio de Notas` (`3` notas), con pruebas de regresión en `scripts/academy.test.cjs` (`788ac962`).
  - Enriquecidas las `5` guías breves y regenerado `docs-data.js` (`40c972df`).
- **Pendiente exclusivamente humano:** Aceptación visual final, verificación con Narrador de Windows y confirmación manual por el propietario en GitHub Pages.

## Conciliación del objetivo histórico de 60 módulos — 2026-12-12

En `3bfec4f22fc1ebc7f6d3eecff4f61940392fdae0`, `JAVASCRIPT/index.html` contiene 57 tarjetas con claves de progreso (18 Fundamentos, 22 Intermedio, 17 Avanzado), coincidentes con el inventario de esta matriz. El objetivo histórico de 60 no equivale a tres módulos identificados como ausentes: queda pendiente contrastar el inventario original, las rutas de compatibilidad y las competencias no cubiertas. No se inventan módulos para alcanzar una cifra. No se declara cerrado el hallazgo.

## Contraste de competencias candidatas — 2026-12-12

Rol: IA pedagógica y auditora. Base `094423350b5469b7726cc59b2567c3db8322abea`. Se conserva V1.0 y el objetivo histórico de 60 módulos, sin equiparar apuntes a módulos publicados.

| Competencia | Evidencia documental existente | Decisión provisional | Evidencia práctica requerida |
|---|---|---|---|
| Módulos ES | `JAVASCRIPT/Documentacion/apuntes/Intermedio/MODULOS ES Y ESTADO.md` | Reutilizar contenido, determinar ubicación tras funciones y objetos | Importar/exportar funciones desde archivos distintos; comprobar errores de ruta y separación de estado y vista |
| Desestructuración, spread y rest | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/OBJETOS Y DESESTRUCTURACION.md` y `FUNCIONES.md` | Reutilizar contenido tras arrays y objetos | Predecir mutación de referencias anidadas, distinguir copia superficial y parámetros rest |
| Closures y alcance léxico | `JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES.md`, sección 5 | Profundizar tras funciones; contrastar alcance y contexto sin confundir closure con this | Crear dos contadores independientes y explicar persistencia del entorno léxico |

Las tres competencias tienen presencia documental comprobada; no se certifica su dominio ni se identifican como los tres módulos históricos ausentes. Pendiente contrastar inventario histórico, presentaciones, prácticas, evaluaciones y navegación. Mantener 57 como recuento registrado hasta verificar el catálogo vigente y resolver la discrepancia. La validación visual y Narrador de Windows requieren evidencia humana; CI y Pages deben corresponder al SHA definitivo. No se autoriza cierre ni pull definitivo con este registro.

## Ampliación de evaluación de competencias — 2026-12-12

Base `25c5ce69920341e589c351666c4f98eaa836db96`. Se incorporan cuatro preguntas acumulativas con retroalimentación: Fundamentos 22 (closures), 23 (copia superficial); Intermedio 26 (importación nombrada), 27 (actualización inmutable). Se preservan las 66 preguntas históricas; nuevo total 70 (23/27/20). Validación estructural local: numeración consecutiva y grupos de respuesta independientes; pendiente CI, navegador y evidencia humana. No cambia el recuento de módulos ni el estándar V1.0.

## Conciliación con temario frontend del propietario — 2026-12-12

Base `16d5d994f6406cefafa609f8f7bff6d5dbbeacb8`. Bloques 11–16 contrastados con el inventario de 57 módulos. No se elimina contenido ni se cierra artificialmente el objetivo histórico de 60.

| Bloque | Cobertura curricular | Contraste práctico pendiente |
|---|---|---|
| JS básico | 01–04, 02 operadores y coerción | Hola mundo, comentarios, casting explícito, suma, cociente/residuo, precio de venta; comprobar Calculator Pro y ejercicios existentes antes de duplicar |
| Control y arrays | 06–11 | Condiciones anidadas, else-if, switch, ternario, while, break/continue; descuento de restaurante por tramos y recorrido de arrays |
| Funciones | 12–14 | Parámetros/rest/default, retorno, recursión con caso base, palíndromo y primalidad; comprobar ejemplos existentes |
| DOM | 18–19; guía Módulos ES y Estado | Área de cuadrado, separación lógica/vista, patrón módulo y exports, click, minificación como herramienta avanzada |
| POO | 16, 20 | Objetos literales, constructores, clases, herencia, encapsulamiento y estáticos; comparar RPG existente |
| Webpack y Babel | Candidato a ampliación posterior a módulos ES y fundamentos npm | Entradas/salidas, HTML, servidor dev, CSS global, imágenes, modo producción, Babel y objetivos de navegador; laboratorio aislado de la infraestructura de academia |

Webpack/Babel se plantean como herramientas del estudiante, no como dependencias obligatorias de la plataforma. Mantener JavaScript Vanilla; contrastar Vite como alternativa sin sustituir Webpack solicitado. Verificar documentación oficial vigente durante implementación, versiones reproducibles y build real. Mantener todos los temas avanzados existentes y las 70 preguntas actuales. Pendiente identificar si las ampliaciones requieren módulos propios y actualizar registros, catálogo, rutas, evaluaciones y CI. No se certifica el curso por este contraste.

## Conciliación vigente — 2026-12-19

Base `aa861287ed35cc49d2b3cedbe1b9550792ae3c1d`. Las 57 entradas históricas se conservan; las tres ampliaciones publicadas son nuevas competencias, no módulos históricos recuperados. Inventario vigente: 60 (18/22/20), 70 guías y 73 preguntas (23/27/23). Las cifras anteriores se conservan como evidencia histórica.

| Módulo | Ruta canónica y clave de progreso (idénticas) | Guía asociada |
|---|---|---|
| 58 | `JAVASCRIPT/Avanzado/58. Copias y referencias/index.html` | OBJETOS Y DESESTRUCTURACION.md |
| 59 | `JAVASCRIPT/Avanzado/59. Modulos y cierres/index.html` | MODULOS ES Y ESTADO.md |
| 60 | `JAVASCRIPT/Avanzado/60. Pruebas de comportamiento/index.html` | TESTING Y ARQUITECTURA.md |

Rutas y claves contrastadas directamente con el índice y los atributos de las tres presentaciones. [CI #1328](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/50511796650) y [Pages #1055](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/50511796641) aprobadas para la base. Las preguntas avanzadas 21–23 amplían la evaluación; queda pendiente contrastar individualmente su correspondencia semántica. No se acredita dominio, Narrador ni aceptación humana. La revisión semántica V1.0 sigue pendiente.
