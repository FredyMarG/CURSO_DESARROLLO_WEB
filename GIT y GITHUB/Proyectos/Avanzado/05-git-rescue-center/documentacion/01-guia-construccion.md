# Construye Git Rescue Center

Construirás un centro de diagnóstico que conserva dos evidencias: un estado inicial reproducible y el resultado después de ejecutar comandos en un modelo local. Necesitas distinguir disco, índice, historial y referencias, y conocer eventos y objetos de JavaScript.

## 1. Construye la interfaz en una copia de práctica

Crea `index.html` y `rescue.css`. Añade `git-practice.css` y enlaza los scripts con `defer` en el encabezado. [El simulador](../../../../Recursos/JS/git-simulator.js) procesa los comandos y [el módulo de rescate](../../../../Recursos/JS/git-rescue.js) define los incidentes y conecta las transiciones con el DOM. Usa una terminal con longitud acotada, dos áreas de evidencia, un editor de app.js y un mensaje de estado.

```html
<main class="git-practice">
    <h1>Centro de recuperación Git</h1>
    <label for="incident">Incidente</label><select id="incident"></select>
    <p id="incident-goal"></p>
    <section aria-label="Evidencia del incidente">
        <h2>Estado inicial</h2><pre id="incident-initial"></pre>
        <h2>Estado actual</h2><pre id="incident-current"></pre>
    </section>
    <label for="incident-file">Texto de app.js</label><textarea id="incident-file"></textarea>
    <button id="incident-edit" type="button">Guardar cambio en disco</button>
    <form id="incident-form">
        <label for="incident-command">Comando Git</label><input id="incident-command" required maxlength="240">
        <label><input id="incident-discard" type="checkbox"> Acepto descartar cambios rastreados</label>
        <button type="submit">Ejecutar</button>
        <button id="incident-reset" type="button">Reiniciar</button>
    </form>
    <pre id="incident-feedback" role="status"></pre><p id="incident-history"></p>
    <details><summary>Pista</summary><p id="incident-hint"></p></details>
    <details><summary>Solución</summary><p id="incident-solution"></p></details>
</main>
```

En `rescue.css`, permite que el contenedor de evidencias se apile en móvil. Usa `white-space: pre-wrap` para conservar el formato y `overflow-wrap: anywhere` para rutas que puedan ocupar más ancho. Conserva los estados escritos cerca del formulario para recibir retroalimentación sin depender del color.

**Prueba:** recorre el formulario con Tab. Si solo un color muestra el error, añade texto explícito. **Reto:** comprueba que pulsar Enter en el comando activa el formulario sin recargar.

## 2. Separa el estado de la comprobación

Usa una función que construya cada repositorio de partida. La condición de éxito observa el índice, referencias y archivos al final. Para una eliminación preparada comprueba que la ruta vuelve al índice pero conserva el contenido modificado en disco.

```js
const git = require("../GIT y GITHUB/Recursos/JS/git-simulator.js");
const { cases } = require("../GIT y GITHUB/Recursos/JS/git-rescue.js");
let repo = cases.staged.init();
const result = git.execute(repo, "git restore --staged -- app.js");
if (!result.ok) throw new Error(result.message);
repo = result.state;
console.log(cases.staged.check(repo)); // true
```

Ejecuta esta prueba desde un archivo situado en `scripts/`. Si aceptas una secuencia que pierde la edición física, incluye esa edición en el criterio de aceptación. **Reto:** agrega una variante con dos archivos preparados y exige recuperar solo uno.

## 3. Conecta recuperación, mensajes y progreso

En el submit, entrega únicamente el texto al intérprete. Si se solicita un reset hard, pide confirmación explícita dentro del simulador. Pinta con `textContent`; muestra HEAD, referencias, reflog y el contenido de disco e índice. Reiniciar el caso reconstruye la evidencia, y el registro local conserva solo identificadores válidos de incidentes completados.

```js
const outcome = git.execute(repo, command.value);
repo = outcome.state;
feedback.textContent = outcome.message;
if (scenario.check(repo)) feedback.textContent += " Objetivo verificado.";
```

**Prueba:** ejecuta primero un push divergente y comprueba que las referencias no cambian. Después integra y verifica el resultado. Si al importar datos guardados el modo deja de cargar, valida los IDs y usa una lista vacía ante datos inválidos. **Reto:** bloquea localStorage y confirma que la sesión sigue funcionando.

## 4. Ejecuta y revisa el proyecto completo

Abre el proyecto desde la galería y alterna dos incidentes. Revisa la evidencia inicial antes de resolver. Usa `node --test scripts/git-course.test.cjs` y `node scripts/browser-smoke.cjs --git`. Comprueba los anchos de 320 a 1440 px y verifica que la evidencia con líneas largas se ajuste. El proyecto simula un subconjunto concreto. Git real puede tener más opciones y otros estados de índice.

**Aceptación:** verifica la recuperación de una referencia, la resolución de una fusión y el push después de sincronizar. Justifica las operaciones con la [rúbrica](../rubrica.json). Como ampliación, reproduce un rebase conflictivo en el Centro de Laboratorios y decide qué evidencia necesitaría representar un modelo de recuperación.
