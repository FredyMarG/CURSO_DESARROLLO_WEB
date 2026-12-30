# GUÍA DE ESTUDIO — APIs Modernas, Observers y Seguridad Frontend

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Avanzado · Material complementario posterior a M53

**Prerrequisitos:** DOM (M18), eventos (M19), promesas y async/await (M33–34), HTTP y Fetch (M36–37), y observación de intersección (M52). La sección sobre Service Workers es una referencia posterior a M57, no un requisito previo de M53.

**Objetivos:** distinguir APIs de eventos, observación y promesas; seleccionar la herramienta apropiada, implementar y desmontar observadores, mantener una alternativa de teclado, manejar soporte y permisos, y reconocer los límites de seguridad de HTML dinámico, CSV, Web Crypto y Service Workers.

Una API es un contrato que expone operaciones con reglas de entrada y salida. Aquí no necesitamos servicios externos: Pointer Events representa dispositivos de entrada; los observadores notifican cambios; Clipboard y Web Crypto ofrecen operaciones asíncronas locales. No todas las APIs web son HTTP. Estas ampliaciones no son prerrequisitos de Fetch ni de Node.js.

## 1. Pointer Events vs Mouse y Touch

`pointerdown`, `pointermove` y `pointerup` unifican ratón, pantalla táctil y lápiz óptico bajo una sola API (`e.pointerId`, `e.pointerType`, `e.pressure`), evitando duplicar listeners. `pointercancel` anuncia que la secuencia se interrumpió (por ejemplo, el navegador comenzó un gesto de desplazamiento). `setPointerCapture(id)` permite que los eventos de un puntero activo sigan dirigidos al elemento capturador aunque salga de sus límites; la captura también termina al levantar o cancelar el puntero. No captura el teclado. Para activar una acción ordinaria usa un botón nativo y su evento click, sin ejecutar dos veces la misma acción en pointerdown y click.

Analogía: varios dispositivos envían avisos al mismo receptor; el identificador permite saber a qué interacción corresponde cada aviso. No bloquees el desplazamiento de toda la página para detectar un puntero.

## 2. ResizeObserver y MutationObserver

- `ResizeObserver`: observa el tamaño de la caja de un elemento, no solo la ventana; `contentRect.width` mide su caja de contenido. Si el callback provoca otro cambio de tamaño en el elemento que observa, puede producir un ciclo. En el ejemplo, el indicador externo también clasifica la caja como compacta cuando su ancho es inferior a 420 px; el umbral es una decisión del ejemplo, no de la API.
- `MutationObserver`: recibe registros de cambios del DOM según opciones como `childList`, `attributes` y `subtree`. No observa directamente el tamaño calculado ni todo el aspecto visual. Actualiza un resultado situado fuera del nodo observado para evitar realimentación.
- La llamada a `observe(elemento)` inicia la observación; `disconnect()` la detiene. Limpia cuando desmontes la vista y al destruir sus referencias, no automáticamente en cada redimensionamiento. Si usas `pagehide`, recuerda que una página conservada por el navegador podría necesitar reactivar sus observadores al volver.

```text
Cambio de contenido DOM → MutationObserver → registros → indicador externo
Cambio de caja CSS      → ResizeObserver   → medidas   → indicador externo
Puntero activo          → PointerEvent     → datos     → indicador de entrada
```

Caso real: un panel puede cambiar de ancho al abrir una barra lateral sin que cambie el tamaño de la ventana. Para adaptar el diseño normalmente basta CSS; observarlo con JS tiene sentido si una operación funcional necesita conocer dimensiones (por ejemplo, redibujar un canvas).

## 3. Clipboard API

`navigator.clipboard.writeText(texto)` devuelve una promesa que se cumple al escribir el texto. Requiere contexto seguro (HTTPS o localhost según el navegador), soporte, permisos y en muchos entornos una interacción explícita. `readText()` también es asíncrono y puede exigir permisos o mostrar confirmación; no se necesita leer el portapapeles para copiar. Usa un botón, no escribas al cargar la página y no leas automáticamente contenido privado. Si no se concede acceso, permite seleccionar el texto y copiarlo manualmente con Ctrl+C.

El ejemplo del laboratorio copia únicamente datos ficticios cuando el estudiante pulsa Copiar. No uses información real ni contraseñas.

## 4. Seguridad Frontend (reglas esenciales)

1. **No uses `eval()` ni `new Function()` en el origen de la aplicación** sobre entradas del usuario (por ejemplo, fórmulas de hojas de cálculo); usa un analizador explícito o expresiones permitidas. El editor educativo de M53 ejecuta código solicitado en un marco con origen aislado y conexiones restringidas, no es aislamiento completo de recursos ni entorno para ejecutar código desconocido.
2. **Trata datos externos como texto** (`textContent`) en lugar de `innerHTML` para insertar texto en el DOM. No vuelve seguros otros contextos como URLs, atributos de evento o JavaScript. Valida cada contexto; una política CSP es defensa adicional y no sustituye separar datos de código.
3. **CSV:** separa el escapado de comillas/separadores de la prevención de fórmulas. Nunca prometas que anteponer un apóstrofo garantiza seguridad en todas las hojas de cálculo. El software puede reinterpretar celdas que empiezan con `=`, `+`, `-`, `@`, controles o variantes Unicode; también puede quitar protecciones al volver a guardar. Para texto libre no confiable, considera exportación JSON o una política restrictiva explícita. El ejercicio inferior rechaza posibles fórmulas antes de construir cualquier CSV, y escapa las comillas. No modifica silenciosamente el dato.
4. **Web Crypto (`crypto.subtle`)** permite operaciones criptográficas, como calcular SHA-256 en contexto seguro. Un hash sin una referencia de confianza no autentica la procedencia: quien cambia el contenido también puede cambiar el hash mostrado. No reemplaza autenticación, autorización, validación del servidor ni almacenamiento especializado de contraseñas.
5. **Service Workers:** después de M57, registra únicamente scripts de confianza con alcance limitado a su carpeta para evitar controlar otras páginas. El alcance normal se limita al directorio del script (una cabecera del servidor puede ampliarlo). No registres desde la raíz compartida para probar un módulo ni elimines registros/cachés ajenos. Verifica `registration.scope` y trabaja en localhost aislado. No se registra ningún worker en este laboratorio.

## 5. Laboratorio paso a paso · panel de observación y seguridad

**Entorno:** crea una carpeta desechable separada de la academia. Guarda los tres archivos de esta práctica como `index.html`, `estilos.css` y `app.js`. Abre el HTML local para DOM, eventos, observadores y CSV. Para Clipboard y Web Crypto, desde Git Bash en esa carpeta ejecuta `python -m http.server 8765 --bind 127.0.0.1` solo si ya tienes Python instalado (alternativamente, usa un servidor HTTP local ya configurado; no instales una herramienta nueva para esta práctica) y abre `http://localhost:8765/` en el navegador; no necesita Internet. Si el servidor no está disponible, prueba las APIs restantes en file:// y registra la limitación. No uses el editor sandbox de M53 para comprobar permisos del portapapeles.

Primero crea la estructura, sin copiar todavía la solución JS.

```html
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Panel de observación · práctica local</title>
    <link rel="stylesheet" href="estilos.css">
    <link rel="icon" href="data:,">
    <script src="app.js" defer></script>
</head>
<body>
    <main>
        <h1>Panel de observación local</h1>
        <button id="lienzo" type="button">Probar entrada</button>
        <p id="puntero" role="status">Sin entrada</p>
        <button id="ancho" type="button">Cambiar ancho</button>
        <section class="panel-observado" aria-label="Panel observado">
            <p id="contenido">Texto inicial</p>
        </section>
        <p id="medida" role="status">Sin medida</p>
        <button id="agregar" type="button">Añadir elemento</button>
        <p id="cambio" role="status">Sin cambios</p>
        <button id="desmontar" type="button">Detener observación</button>
        <label for="texto">Texto ficticio para previsualizar y copiar</label>
        <textarea id="texto" rows="3">abc</textarea>
        <button id="mostrar" type="button">Mostrar texto</button>
        <pre id="vista" aria-label="Texto mostrado"></pre>
        <button id="copiar" type="button">Copiar texto</button>
        <button id="hash" type="button">Calcular SHA-256</button>
        <button id="csv" type="button">Preparar celda CSV</button>
        <p id="estado" role="status">Esperando acción</p>
        <pre id="resultado" aria-label="Resultado de huella o celda"></pre>
    </main>
</body>
</html>
```

La cabecera declara idioma, codificación y viewport; la hoja externa limita el ancho de los campos y permite leer una huella larga sin desplazamiento horizontal. El script defer espera que existan los nodos. Los botones nativos admiten teclado sin recrear su semántica; la etiqueta está vinculada al textarea mediante for/id. Los mensajes role="status" anuncian los cambios de estado; los resultados son texto consultable, no controles.

Guarda esta hoja como `estilos.css` en la carpeta desechable, no como CSS del portal.

```css
body {
    font-family: system-ui, sans-serif; /* Fuente local disponible sin descargar recursos. */
    margin: 1rem; /* Separa el contenido de los bordes de la pantalla. */
}
textarea {
    display: block; /* Mantiene la etiqueta y el campo en líneas distintas. */
    max-width: 100%; /* Impide que el campo sobrepase su contenedor estrecho. */
    box-sizing: border-box; /* Incluye padding y borde dentro del ancho permitido. */
}
.panel-observado {
    width: 100%; /* Tamaño inicial referido al ancho del contenedor. */
}
.panel-observado.compacto {
    width: 50%; /* Cambia el tamaño observado sin redimensionar la ventana. */
}
pre {
    white-space: pre-wrap; /* Conserva saltos de línea y permite reajustar texto largo. */
    overflow-wrap: anywhere; /* La huella hexadecimal y el texto sin espacios caben en 320 px. */
}
```

1. Predice qué eventos debe recibir un botón al pulsarlo con ratón o teclado. Implementa un indicador de puntero y una acción accesible con click.
2. Cambia el ancho del panel y añade contenido; separa el indicador de medida del de mutaciones. Detén la observación y comprueba que los indicadores ya no se actualizan.
3. Escribe `<b>hola</b>`: debe mostrarse literalmente y no crear una etiqueta. Prueba una celda CSV con comillas, separador y luego un texto que comienza con `=1+2`: este último se rechaza; no abras fórmulas en una hoja real.
4. Prueba Clipboard y SHA-256 con la cadena ficticia abc. Si falta soporte o permiso, informa al usuario y conserva la alternativa manual. No afirmes que un hash verifica autenticidad.

### Ayudas progresivas

1. Conceptual: la API apropiada observa el origen del cambio y expone los datos, pero el estado visible debe estar separado del observado.
2. Herramienta: `addEventListener`, `ResizeObserver`, `MutationObserver`, `textContent`, `navigator.clipboard`, `crypto.subtle.digest`.
3. Procedimiento: localiza los nodos después de cargar el HTML; comprueba soporte, conecta acciones, separa indicadores, desconecta al terminar, captura rechazos y valida antes de exportar.
4. Solucionario: contrasta tu implementación con las dos operaciones de observación, los botones accesibles y los resultados verificables de la referencia.

### Solución razonada · app.js

```javascript
// Propósito: practicar observadores y APIs del navegador, sin red ni cambios de persistencia.
// Dependencias: index.html, estilos.css y APIs nativas detectadas por capacidad.
// Referencias locales: el script defer se ejecuta después de analizar el HTML.
const zona = document.querySelector("#lienzo"); // Botón que recibe eventos de entrada.
const panel = document.querySelector(".panel-observado"); // Elemento cuya caja e hijos se observan.
const puntero = document.querySelector("#puntero"); // Indicador independiente de la acción de entrada.
const medida = document.querySelector("#medida"); // Resultado de ResizeObserver fuera de la caja observada.
const cambio = document.querySelector("#cambio"); // Resultado de MutationObserver fuera del árbol observado.
const texto = document.querySelector("#texto"); // Entrada ficticia, permanece editable ante un fallo.
const vista = document.querySelector("#vista"); // Destino donde el navegador muestra texto literal.
const resultado = document.querySelector("#resultado"); // Destino de los resultados de hash o CSV.
const estado = document.querySelector("#estado"); // Aviso accesible de lo ocurrido.

// El puntero aporta información; click por separado activa la acción (también mediante teclado).
zona.addEventListener("pointerdown", evento => {
    zona.setPointerCapture(evento.pointerId); // El puntero está activo al recibir pointerdown.
    puntero.textContent = "Puntero: " + evento.pointerType; // No confunde el tipo de dispositivo con una acción de negocio.
    console.log(evento.pointerId, evento.clientX, evento.pressure); // Datos del evento; la presión depende del dispositivo.
});
zona.addEventListener("pointercancel", () => {
    puntero.textContent = "Puntero cancelado"; // No conserva una interacción interrumpida.
});
zona.addEventListener("click", evento => {
    if (evento.detail === 0) puntero.textContent = "Activación sin puntero"; // Clic sin contador de puntero (por ejemplo, teclado).
});

let ro = null; // Conserva la instancia para desmontarla.
if ("ResizeObserver" in window) {
    ro = new ResizeObserver(entradas => {
        for (const entrada of entradas) {
            // El indicador queda fuera del panel y no cambia el tamaño observado.
            const ancho = Math.round(entrada.contentRect.width); // Medida entera para el indicador de la práctica.
            medida.textContent = ancho + " px";
            medida.dataset.compacto = String(ancho < 420); // Clasifica en el indicador sin cambiar la caja.
        }
    });
    ro.observe(panel); // Solicita medición inicial y las posteriores notificaciones.
} else {
    medida.textContent = "ResizeObserver no disponible";
}

let mo = null; // Conserva el observador para desconectarlo sin perder la referencia.
if ("MutationObserver" in window) {
    mo = new MutationObserver(registros => {
        cambio.textContent = "Registros: " + registros.length; // No modifica el nodo observado.
    });
    mo.observe(panel, {childList:true}); // Observa únicamente hijos directos.
} else {
    cambio.textContent = "MutationObserver no disponible";
}
let compacto = false; // El ancho inicial de CSS es 100%.
document.querySelector("#ancho").addEventListener("click", () => {
    compacto = !compacto; // Alterna un estado local para reproducir cambios de tamaño.
    panel.classList.toggle("compacto", compacto); // Delega las dimensiones a la hoja local.
});
document.querySelector("#agregar").addEventListener("click", () => {
    const item = document.createElement("p"); // Nodo de texto, no HTML externo.
    item.textContent = "Elemento añadido";
    panel.append(item);
});
document.querySelector("#desmontar").addEventListener("click", () => {
    ro?.disconnect(); // Deja de solicitar medidas si se creó una instancia.
    mo?.disconnect(); // Deja de recibir cambios del DOM si se creó una instancia.
    estado.textContent = "Observación detenida";
});

document.querySelector("#mostrar").addEventListener("click", () => {
    vista.textContent = texto.value; // No interpreta la entrada como marcado.
});
document.querySelector("#copiar").addEventListener("click", async () => {
    try {
        if (!navigator.clipboard?.writeText) throw new Error("No disponible"); // La ausencia de la API sigue el camino de error.
        await navigator.clipboard.writeText(texto.value); // Solo tras acción explícita.
        estado.textContent = "Texto copiado"; // Solo después de que la promesa se cumpla.
    } catch {
        texto.focus(); // Devuelve el foco al campo conservando su contenido.
        texto.select(); // Alternativa accesible: el usuario decide copiar manualmente.
        estado.textContent = "No se pudo copiar; usa Ctrl+C";
    }
});
let operacionResultado = 0; // Controla si otra operación reemplazó la solicitud de resultado.
document.querySelector("#hash").addEventListener("click", async () => {
    const turno = ++operacionResultado; // Identifica la última petición de hash o CSV.
    try {
        if (!globalThis.crypto?.subtle) throw new Error("No disponible"); // Detecta capacidad antes de usarla.
        const bytes = new TextEncoder().encode(texto.value); // Codificación UTF-8.
        const digest = await crypto.subtle.digest("SHA-256", bytes); // Calcula la huella de la entrada en el instante del clic.
        if (turno !== operacionResultado) return; // Una respuesta tardía no tapa otro resultado.
        resultado.textContent = Array.from(new Uint8Array(digest), b =>
            b.toString(16).padStart(2, "0")).join(""); // Hexadecimal de 64 caracteres.
        estado.textContent = "Huella calculada, no identidad verificada";
    } catch {
        if (turno !== operacionResultado) return; // Tampoco limpia el resultado más reciente si falla una petición vieja.
        resultado.textContent = ""; // Evita mostrar un resultado anterior como actual.
        estado.textContent = "No se pudo calcular la huella";
    }
});

// Política restrictiva para una celda de texto libre: detecta variantes de fórmula
// y controles iniciales. NFKC solo sirve para detectar; no modifica la salida original.
function celdaCsv(valor) {
    const original = String(valor); // Conserva el texto de entrada para la salida.
    const inspeccion = original.normalize("NFKC"); // Detecta variantes Unicode equivalentes para esta política.
    // Incluye espacios/control iniciales, signos de fórmula y controles en cualquier posición.
    if (/^[\s\p{Cf}]*[=+\-@]/u.test(inspeccion) || /[\u0000-\u001f\u007f\p{Cf}]/u.test(inspeccion)) {
        throw new Error("Texto no admitido para CSV; conserva el original en JSON");
    }
    return '"' + original.replaceAll('"', '""') + '"'; // Comillas dobles y campo delimitado.
}
document.querySelector("#csv").addEventListener("click", () => {
    ++operacionResultado; // Invalida una huella todavía pendiente.
    try {
        resultado.textContent = celdaCsv(texto.value); // Muestra la celda, no descarga.
        estado.textContent = "Celda preparada";
    } catch (error) {
        resultado.textContent = "";
        estado.textContent = error.message;
    }
});
```

### Resultados esperados y errores frecuentes

- Con ratón, el indicador informa `Puntero: mouse`; la consola muestra el identificador, la coordenada X y presión. Tab hasta el botón y Enter muestra `Activación sin puntero`. La medida cambia al alternar el ancho antes de detener la observación. En DevTools inspecciona también data-compacto del indicador: true bajo 420 px medidos, false desde 420 px. Al añadir un elemento, aparecen registros; tras detener, los indicadores se conservan.
- `abc` produce la huella `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`. Un texto diferente cambia la huella. No implica autenticación.
- `Ana,"Luis"` se representa como `"Ana,""Luis"""`. El texto `=1+2`, `  +1` o un control de tabulación se rechaza. La política no es una garantía universal de seguridad CSV; no cubre todas las interpretaciones, dialectos ni transformaciones en hojas de cálculo. Para intercambio exacto de entradas libres es preferible JSON.
- No observes el nodo que modificas en respuesta al callback sin analizar ciclos; no uses `innerHTML` con texto recibido; no requieras permisos de Clipboard para estudiar observadores. Si una API no está disponible, comprueba el mensaje de alternativa, no marques la operación como exitosa.

## 6. Ejercicio, reto y evaluación

**Ejercicio guiado:** comprueba los cinco resultados (entrada por ratón/teclado, observación de tamaño, mutación, texto literal, validación CSV) y el desmontaje. **Reto semiguiado:** agrega un botón para volver a conectar las mismas instancias sin crear duplicados; usa `observe` con las opciones originales y registra un cambio posterior. **Reto autónomo:** justifica cuándo CSS o un evento ordinario es suficiente; compara JSON y CSV para conservar texto libre y explica cómo verificar una huella contra una referencia de confianza.

**Evaluación:** entrega predicción, entrada, salida observada, código y explicación propia de cada caso. Incluye un camino de error (permiso de portapapeles negado o no disponible) y comprueba que conserva la entrada. Explica el límite entre un modelo local, una API real del navegador y un permiso concedido. Un resultado copiado no demuestra dominio.

## Resumen

Elige cada API por la señal que necesitas, no por moda. En el panel el DOM, la caja, la entrada y el resultado son elementos distintos; las promesas pueden fallar o llegar después. La seguridad requiere datos tratados según contexto, permisos explícitos y una referencia de confianza, no una llamada aislada.

## Hoja de referencia

| API o técnica | Señal/resultado | Límite |
| --- | --- | --- |
| Pointer Events | Evento con identificador y tipo | No reemplaza teclado |
| ResizeObserver | Tamaño de caja | No mide toda la apariencia |
| MutationObserver | Registros DOM | No observa cambios CSS calculados |
| Clipboard.writeText | Promesa | Permisos y contexto seguro |
| textContent | Texto literal | No sanea URLs u otros contextos |
| SHA-256 | Huella | No verifica identidad por sí sola |
| Service Worker | Registro y alcance | M57, mismo origen y contexto seguro |

## Referencias oficiales

- [MDN · Pointer Events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)
- [MDN · ResizeObserver](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver)
- [MDN · MutationObserver](https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver)
- [MDN · Clipboard.writeText](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)
- [MDN · SubtleCrypto.digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest)
- [MDN · ServiceWorkerContainer.register](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register)
- [MDN · Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [OWASP · CSV Injection](https://owasp.org/www-community/attacks/CSV_Injection)
