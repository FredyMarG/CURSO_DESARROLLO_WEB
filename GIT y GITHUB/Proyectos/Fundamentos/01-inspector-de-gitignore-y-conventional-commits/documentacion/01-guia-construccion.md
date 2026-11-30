# Construye Inspector de exclusiones y commits

Construirás una herramienta que explica qué regla afecta una ruta y comprueba si un mensaje representa un cambio compatible. Necesitas distinguir archivos rastreados y no rastreados, leer una regla de exclusión y manejar formularios HTML. El [analizador](../../../../Recursos/JS/git-inspector.js) proporciona el subconjunto de patrones que estudia el proyecto.

## 1. Comienza con una estructura navegable

Crea `index.html`, `inspector.css` e `inspector-ui.js` en una carpeta de práctica. Usa un `main` con dos secciones, una para exclusiones y una para mensajes. Empieza por el caso de la raíz.

```html
<link rel="stylesheet" href="../../../Recursos/CSS/git-practice.css">
<link rel="stylesheet" href="inspector.css">
<script src="../../../Recursos/JS/git-inspector.js" defer></script>
<script src="inspector-ui.js" defer></script>
<section class="git-practice" aria-labelledby="titulo">
    <h1 id="titulo">Inspector de exclusiones y commits</h1>
    <label for="rules">Reglas de la raíz</label>
    <textarea id="rules" rows="5">*.log</textarea>
    <p id="estado" role="status"></p>
</section>
```

En `inspector.css`, usa Grid para las dos secciones, deja `min-width: 0` a los elementos que muestran mensajes largos y asigna `max-width: 100%` a los campos. Para comunicar el resultado de una ruta usa una palabra como «Rastreado», «Ignorado» o «Visible» junto al color, de modo que la decisión siga comprensible en alto contraste.

## 2. Modela el estado y valida una operación

Compila el texto de cada archivo por separado, conserva número de línea y aplica el orden de reglas de raíz y de src. Evalúa ancestros antes del archivo; una carpeta ignorada impide recuperar un archivo hijo con una negación aislada.

Desde un archivo de prueba situado dentro de `scripts/`, ejecuta este primer control sobre el modelo ya disponible. El modelo devuelve un objeto nuevo o el estado original con una explicación de fallo.

```js
const inspector = require("../GIT y GITHUB/Recursos/JS/git-inspector.js");
const rules = inspector.compile("*.log\n!important.log");
console.log(inspector.inspect("important.log", rules));
```

La decisión de `important.log` tiene `ignored: false` porque la segunda línea lo reincorpora. Agrega a la prueba un archivo rastreado como `debug.log` y pásale `true` como tercer parámetro. Observa que la regla sigue apareciendo como evidencia y el estado rastreado prevalece. Como reto, añade una regla `build/` y una negación para una ruta hija. Después cambia el patrón para conservar accesible el directorio y verifica por qué la negación puede aplicarse.

## 3. Conecta el modelo con el DOM

Representa cada archivo con `path` y `tracked`. Compila las reglas en orden de alcance y usa el resultado para dibujar una línea por archivo.

```js
const { compile, inspect } = window.CursoGitInspector;
const rootRules = document.querySelector("#rules");
const output = document.querySelector("#estado");
const files = [
    { path: "debug.log", tracked: true },
    { path: "build/result.log", tracked: false },
];

function renderIgnore() {
    // Compila una vez por edición y reutiliza el resultado para todas las rutas.
    const rules = compile(rootRules.value);
    output.textContent = files.map(file => {
        const result = inspect(file.path, rules, file.tracked);
        const status = result.tracked ? "Rastreado" : result.ignored ? "Ignorado" : "Visible";
        return file.path + ": " + status + (result.line ? " · regla " + result.line : "");
    }).join(" | ");
}
rootRules.addEventListener("input", renderIgnore);
renderIgnore();
```

Resultado esperado: Muestra la regla que se aplicó. Conserva el estado rastreado de debug.log aunque coincida con *.log. Una ruptura declara MAJOR y cada exportación descarga texto. Un fallo frecuente es regenerar con HTML los textos que introdujo el estudiante. No los interpretes como marcado. Como reto, prueba la interfaz usando solo el teclado.

## 4. Conserva o reinicia según el tipo de práctica

Añade un campo de texto para las reglas de `src` y pasa `[...compile(raiz), ...compile(textoSrc, "src")]` a `inspect`. Comprueba que las reglas de `src` solo afectan rutas que contienen ese prefijo de directorio.

En la segunda sección, crea campos para tipo, ámbito, descripción e incompatibilidad. Envía esos cuatro valores a `generateCommit` en cada cambio. Muestra el mensaje, los errores y el incremento SemVer cuando corresponda. Un mensaje sin descripción debe impedir la descarga. Para un reporte válido, genera un `Blob` de texto, crea una URL de objeto, úsala en un enlace con `download` y libera la URL tras pedir la descarga. Esta interacción conserva el reporte como archivo local.

## 5. Verifica el resultado y depura

En un repositorio temporal compara con git check-ignore -v --no-index. Aplica la negación sobre una ruta no rastreada y comprueba que cambia solo esa decisión.

Ejecuta `node --test scripts/git-course.test.cjs` desde la raíz para las pruebas del modelo y `node --test scripts/git-labs.test.cjs` para comparar los conceptos con Git real. Si se rompe una transición, revisa el desfase entre estado anterior, acción y precondición. Para verificar el diseño, abre el escenario a 320, 375, 768, 1024 y 1440 px y comprueba que los controles y el resultado siguen legibles.

## Ampliación y criterios

Amplía el conjunto de rutas con dos nombres iguales en distintos directorios. Comprueba qué cambia al añadir una barra inicial a la regla. Si amplías la gramática de patrones, añade primero un caso esperado con Git real y después implementa el reconocimiento.

Califica desde cero usando los criterios verificables de la [rúbrica](../rubrica.json).
