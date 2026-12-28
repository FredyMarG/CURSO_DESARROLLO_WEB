# Guía de construcción — 16. Offline Productivity PWA

**Tecnología:** JavaScript · **Nivel:** Avanzado · **Proyecto integrador**

## 1. Propósito, objetivos y prerrequisitos

Construye una lista de tareas que conserve los datos al recargar y una aplicación que pueda abrirse desde su precarga cuando el origen no esté disponible. Completa tareas, usa el temporizador Pomodoro de 25 minutos y comprueba el estado de conexión sin confundirlo con disponibilidad de red real.

Al terminar podrás:

- diferenciar persistencia de datos en el cliente, respuestas HTTP en caché, registro, instalación, activación, control e instalación como aplicación;
- implementar y comprobar una estrategia Cache-First limitada a rutas y cachés propias, con gestión de versiones;
- validar entradas, conservar datos previos ante fallos, actualizar el DOM mediante nodos y texto, y recuperar el foco;
- medir el temporizador mediante una fecha límite y distinguirlo del almacenamiento persistente;
- justificar cuándo conviene esta estrategia y cuándo una alternativa de red (Network-First) o IndexedDB sería más apropiada.

**Prerrequisitos:** DOM, formularios y eventos; promesas, async/await y fetch; temporizadores; almacenamiento local, IndexedDB (M51), Cache API (M56), Service Workers (M57), y modularidad y pruebas (M59–60). No necesitas servidor de aplicaciones, npm, framework ni base de datos externa. IndexedDB se estudió en el laboratorio 12; para una lista pequeña de cadenas el almacenamiento local es suficiente.

## 2. Conceptos y arquitectura

Un manifest describe nombre, iconos, ruta de inicio, alcance y modo de presentación. No ejecuta código ni garantiza que aparezca un aviso de instalación. Un Service Worker es un script cuyo ciclo de vida controla el navegador y que puede interceptar peticiones de sus clientes; no puede manipular su DOM. CacheStorage almacena pares petición/respuesta y se comparte por origen, no por carpeta. Cada búsqueda y retirada debe limitarse a nombres propios exactos. localStorage guarda cadenas asociadas al origen y no guarda los archivos HTTP.

Analogía: la lista de tareas es un cuaderno; CacheStorage es una vitrina de copias del material; el worker es quien decide si entrega una copia o solicita el original. El manifest es la tarjeta de presentación. Vaciar la vitrina no borra el cuaderno.

```text
Formulario -> validar texto -> localStorage (curso_pwa_tasks_v1)
                          -> estado confirmado -> DOM (textContent)
Temporizador -> deadline - Date.now() -> MM:SS (memoria de la pestaña)
Navegación / petición GET controlada -> SW
  URL conocida -> caché exacta curso-pwa-v2 -> HIT
                                           -> MISS -> red (o 503 explícito)
  URL ajena o método distinto de GET -> comportamiento normal del navegador
Manifest -> nombre, iconos locales y lanzamiento desde navegador compatible
```

### Archivos reales del proyecto

- [index.html](../index.html): estructura semántica de cabecera, estado, formulario, lista y controles. Las etiquetas enlazan sus campos mediante `for/id`; los estados usan `role="status"`; el contador usa `role="timer"` para no anunciar todos los segundos.
- [app.js](../app.js): controlador de estado, operaciones de almacenamiento, renderizado seguro del DOM, temporizador y ciclo de vida mediante controles explícitos.
- [manifest.json](../manifest.json): metadatos con alcance e inicio relativos, iconos [192](../assets/icon-192.png) y [512](../assets/icon-512.png), obtenidos del icono JavaScript local de la academia.
- [sw.js](../sw.js): lista exacta de recursos necesarios, sonda y estrategia Cache-First; espera a la instalación y activación, no fuerza una nueva versión en clientes antiguos.
- [rubrica.json](../rubrica.json): criterios observables y ponderaciones. El CSS, catálogo, configuración, fuentes, iconos y navegación compartidos proceden de RESOURCES COURSE; no se duplican.
- La clave histórica de datos permanece `curso_pwa_tasks_v1`; la nueva caché `curso-pwa-v2` reemplaza únicamente a `curso-pwa-v1` cuando se activa normalmente.

## 3. Modalidad guiada — construcción y prueba paso a paso

Trabaja desde una copia de aprendizaje, nunca borres datos o registros de otro proyecto. Desde la raíz de una copia local del repositorio, en Git Bash:

```bash
# Comprueba que estás en la raíz de la copia.
pwd
# Solo si Python está disponible: sirve la copia sin publicarla en internet.
python -m http.server 8000 --bind 127.0.0.1
```

La instrucción con Python es solo una alternativa de infraestructura HTTP local, no un requisito de aprendizaje de Python; si ya usas Apache/XAMPP o un servidor estático de VS Code, sirve la misma raíz. Se necesita **localhost o HTTPS** para el worker. Navega a `http://127.0.0.1:8000/JAVASCRIPT/Proyectos/Offline%20Productivity%20PWA/index.html` con ese servidor. Detén el proceso con Ctrl+C. El HTML en file:// puede mostrar la interfaz, pero no registra el worker y el comportamiento de localStorage depende del navegador.

Para reconstruir sin copiar código completo, prepara una carpeta temporal de trabajo con la **misma estructura relativa** del repositorio y los recursos compartidos. En Git Bash, desde la raíz de esa copia:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Offline Productivity PWA/documentacion" "JAVASCRIPT/Proyectos/Offline Productivity PWA/assets"
cd "JAVASCRIPT/Proyectos/Offline Productivity PWA"
touch index.html app.js manifest.json sw.js rubrica.json documentacion/01-guia-construccion.md
```

`touch` no borra archivos existentes. Los iconos PNG locales pueden reutilizarse desde la solución con atribución al icono local de JavaScript; no son dependencias remotas. No uses esta carpeta en el repositorio real para escribir a ciegas sobre la solución publicada.

1. **Estructura:** crea un main, cabecera, navegación, estado de red, controles SW, formulario con etiqueta visible, lista, estado de operaciones y contador. Carga la hoja común y el registro antes del motor, y el controlador con `defer`. Prueba Tab, Enter, espacio y los nombres de los botones. La clave del proyecto debe permanecer con su ruta.
2. **Datos:** lee `localStorage.getItem(clave)`, si devuelve null representa una lista vacía. Parsea JSON dentro de try/catch y acepta un arreglo de cadenas no vacías. Si los datos están dañados, no los sobrescribas: conserva el texto original y muestra recuperación. En submit, `preventDefault()`, recorta espacios, limita datos nuevos a 160 caracteres; crea un arreglo nuevo, llama `setItem`, solo después cambia la vista. Si falla, conserva la nota introducida y el estado anterior.
3. **DOM:** crea un li y un botón por tarea; usa textContent y un nombre accesible que identifique la tarea. Completar exige filtrar por posición, no eliminar todas las tareas que se llamen igual. Al eliminar una fila, enfoca la siguiente (o anterior si era la última) o el campo. No uses innerHTML con datos de entrada ni estilos dinámicos.
4. **Temporizador:** declara el tiempo inicial de 1500 segundos y un identificador de intervalo o null. Al iniciar, define una fecha límite con `Date.now() + segundos * 1000`. En cada tick, usa `Math.max(0, Math.ceil((deadline - Date.now()) / 1000))`; presenta minutos/segundos. Si llega a cero, cancela el intervalo. Al pausar, actualiza y conserva el restante; al reiniciar, deja 25:00. El estado del temporizador no se persiste al recargar.
5. **Manifest:** define name, short_name, id, start_url y scope relativos, display standalone, colores e iconos 192 y 512; comprueba en Application → Manifest. La posibilidad de instalar depende del navegador y sus criterios.
6. **Worker:** calcula el alcance desde self.registration.scope. Declara una versión y URLs conocidas a precargar (incluido HTML, JS, manifest, guía, rúbrica, iconos, CSS y recursos compartidos que realmente monta la página). Usa `event.waitUntil` con `cache.addAll` y la sonda. Si una precarga falla, no anuncies éxito. Durante activate, solo borra el nombre anterior conocido y espera `clients.claim()`. No uses un borrado por prefijo ni skipWaiting. Para fetch, filtra GET y URL exacta; `caches.match(request, {cacheName: version})`, devuelve HIT, busca en red un recurso real ausente y muestra 503 si no hay red. No conviertas cualquier URL en una clave de caché.
7. **Registro:** solo por acción explícita y en contexto seguro. Comprueba `getRegistration(scope)`: puede devolver uno superior. Verifica scope y scriptURL de cada worker; no modifiques un registro ajeno. Si la app ya está registrada, solicita actualización; espera la activación normal. Distingue existente/esperando/controlador y caché. La sonda devuelve un texto y encabezado únicos que compruebas en la respuesta.
8. **Verificación real:** agrega una tarea, recarga y comprueba el dato. Prepara la precarga, consulta estado hasta controlador sí y caché v2 sí, y solicita la sonda (HIT). En DevTools → Network activa Offline, recarga, usa el temporizador, agrega una segunda tarea y recarga de nuevo. Comprueba la lista, estilo, iconos y navegación local del proyecto. Restaura la conexión. Otras páginas del curso no están anunciadas como precargadas. Retira registro y cachés propias por el botón (espera a que finalice instalación), navega de nuevo con conexión y comprueba que las tareas permanecen. El registro no se confunde con instalación de la PWA en el sistema operativo.
9. **Documenta evidencia:** anota SHA, navegador, entorno, salida de control y sonda, resultado de recarga offline, persistencia, foco, errores esperados y capturas o registro de consola. Comprueba los siete anchos 320, 375, 390, 768, 1024, 1366 y 1920. No marques dominio solo por abrir la vista.

### Casos reproducibles y diagnóstico

| Caso | Acción | Resultado verificable |
| --- | --- | --- |
| Entrada vacía / espacios | Escribir espacios y enviar | No crear tarea; mensaje y foco en campo. |
| Texto literal | Escribir `<b>Leer</b>` | Se ve como texto, nunca un elemento b. |
| Historial | Guardar dos tareas iguales y completar una | Solo una desaparece; la otra persiste tras recarga. |
| Estado inválido | En el perfil temporal, guarda el valor literal `{"mal":true}` en la clave histórica y recarga | Error de recuperación, edición deshabilitada; no se reemplaza el dato. Exporta el valor antes de restaurar/sacar la clave de la prueba. |
| Acceso a almacenamiento denegado | Configurar un contexto restringido o prueba con doble de setItem que lanza | No indica éxito; conserva el dato anterior y la entrada. |
| Otra pestaña | Editar en una segunda pestaña y luego intentar editar desde el estado antiguo | Advierte si detecta cambio; recarga antes de editar. Esto no es una transacción multi-pestaña. |
| Temporizador | Iniciar, pausar, reiniciar, iniciar de nuevo (o simular tiempo en prueba) | Etiquetas correctas, valor no negativo, un único intervalo. |
| Registro separado del control | Consultar y solicitar sonda antes de registrar | No hay controlador; se informa error, no se crea caché. |
| Caché ajena | En perfil temporal, crea otra caché con una respuesta distinta a la misma URL de sonda | La respuesta propia prevalece; no se borra la caché ajena en retirada. |
| Sin red | Tras activar, bloquear origen y recargar | La interfaz precargada y tareas siguen disponibles; sonda HIT. |
| Fallo de instalación | Quitar un recurso en una copia de práctica, registrar | Instalación falla, no declarar listo; revisar Network y corregir URL. |
| Actualización | Cambiar versión exacta en copia temporal y modificar archivo | Espera activación normal; la versión nueva funciona y limpia solo la anterior conocida. |

## 4. Modalidad semiguiada — requisitos y pistas

Parte del esqueleto de la copia, no de la solución. Produce una página accesible con lista persistente y temporizador; conserva respuestas de la aplicación en una caché versionada sin afectar otras rutas. Demuestra con ejemplos por qué `navigator.onLine` y la existencia del registro no bastan para afirmar offline. Aplica las pruebas de la tabla.

- **Pista conceptual:** separa cuaderno de tareas, interfaz, reloj y respuestas HTTP. Define qué estado debe sobrevivir recarga.
- **Pista de herramienta:** JSON.parse/stringify, textContent, localStorage, Date.now, setInterval/clearInterval, CacheStorage, getRegistration, register/update, controller, waitUntil.
- **Pista de procedimiento:** escribe antes de confirmar el estado; calcula tiempo restante desde fecha límite; precarga lista de URLs exactas; verifica alcance; controla antes de solicitar sonda.
- **Solución razonada:** consulta los archivos [app.js](../app.js), [sw.js](../sw.js) y [manifest.json](../manifest.json) únicamente después de intentar; compara cada responsabilidad con el diagrama y ejecuta cada caso de error. Una alternativa válida es IndexedDB para datos estructurados o un volumen mayor, sin que sustituya el cache de respuestas. Para contenido dinámico puede convenir Network-First con fallback, evitando confundir datos caducados con actuales.

## 5. Modalidad autónoma — reto profesional y evaluación

Un estudiante debe gestionar tareas de estudio aunque pierda la red mientras viaja. Entrega una versión reconstruida desde cero que permita agregar y completar tareas, iniciar/pausar/reiniciar sesión, preparar la aplicación sin red y retirar su precarga sin afectar a otras aplicaciones. Justifica privacidad local, alcance de caché y actualización. Entrega un registro de dos escenarios nuevos: almacenamiento inaccesible y pérdida de disponibilidad del origen después de activar. Compara alternativas y explica qué ocurre si la app se abre por primera vez sin red (no dispone de precarga previa).

**Criterios:** contrasta los cuatro criterios ponderados de [rubrica.json](../rubrica.json). 35 puntos por lógica, tiempo y persistencia; 25 por DOM, interacción, teclado/foco; 20 por errores, estado/ciclo de vida y aislamiento; 20 por código comentado, comentarios precisos, reproducibilidad, consola, enlaces y reflujo. Una evidencia del controlador o un test técnico no certifica dominio. Predice si Cache-First actualiza automáticamente un archivo modificado (no: cambia la versión/control), qué ocurre si el JSON no es un arreglo (no debe borrarse) y por qué localStorage no sincroniza un servidor.

## 6. Resumen y hoja de referencia

| API | Uso | Resultado o límite |
| --- | --- | --- |
| localStorage.getItem / setItem | Leer / confirmar una cadena JSON por clave | Puede fallar por permisos/cuota; no garantiza sincronización entre pestañas ni servidor. |
| Date.now / setInterval | Fecha límite y repintado periódico | Callback puede retrasarse; el tiempo se calcula, no se cuenta. |
| navigator.serviceWorker.register / getRegistration | Solicitud de registro o búsqueda aplicable | Registro no equivale a controlador. |
| registration.update / unregister | Actualizar en línea o retirar registro propio | Activación/fin de control pueden necesitar cerrar pestañas o navegar. |
| caches.open / addAll / match | Precargar y buscar en una caché | Un nombre exacto evita responder desde otros proyectos. |
| event.waitUntil / respondWith | Extender evento / suministrar respuesta | Coordina ciclo de vida; el worker no manipula el DOM. |
| navigator.onLine | Señal del sistema operativo | No prueba acceso al origen. |
| manifest | Metadatos de instalación | No acredita que el navegador la ofrezca. |

**Buenas prácticas:** conserva la versión anterior hasta que la nueva se active normalmente; nunca borres cachés por prefijo global; renderiza entradas como texto; confirma escrituras antes de mostrar éxito; no dependas de un CDN; documenta qué se puede usar offline y en qué contexto. No guardes secretos en localStorage.

**Referencias oficiales y técnicas (consulta opcional en línea):** [MDN: PWA instalable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable), [Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API), [CacheStorage.match](https://developer.mozilla.org/en-US/docs/Web/API/CacheStorage/match), [waitUntil](https://developer.mozilla.org/en-US/docs/Web/API/ExtendableEvent/waitUntil), [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage), [manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest).
