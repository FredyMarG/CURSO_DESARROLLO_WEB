# Construye Simulador de Git Flow

Construirás una aplicación que compara entregas programadas, integración con PR y cambios pequeños sobre el tronco. Necesitas saber leer un grafo de commits y construir controles HTML con JavaScript. El [modelo de Git](../../../../Recursos/JS/git-simulator.js) sirve como dependencia para centrar la práctica en la representación de políticas.

## 1. Comienza con una estructura navegable

Crea una carpeta de práctica con `index.html`, `flow.css` y `flow.js`. Si mantienes la profundidad de la carpeta original, puedes usar las rutas relativas del ejemplo. Crea un documento HTML con `lang="es"`, codificación UTF-8 y viewport. Pon los enlaces y el script con `defer` en el encabezado y añade los controles dentro de `main`.

```html
<link rel="stylesheet" href="../../../Recursos/CSS/git-practice.css">
<script src="../../../Recursos/JS/git-simulator.js" defer></script>
<link rel="stylesheet" href="flow.css">
<script src="flow.js" defer></script>
<section class="git-practice" aria-labelledby="titulo">
    <h1 id="titulo">Simulador de Git Flow</h1>
    <label for="policy">Política de integración</label>
    <select id="policy">
        <option>Git Flow</option>
        <option>GitHub Flow</option>
        <option>Trunk-Based</option>
    </select>
    <button type="button" id="integrate">Integrar el cambio de práctica</button>
    <pre id="branch-lanes" tabindex="0" aria-label="Ramas y padres"></pre>
    <p id="estado" role="status"></p>
</section>
```

En `flow.css`, usa `display: grid` y `gap` en el área de carriles. Para tarjetas múltiples, `repeat(auto-fit, minmax(min(100%, 15rem), 1fr))` permite una sola columna en pantallas estrechas. Usa `overflow-x: auto` dentro del bloque del grafo, así se puede desplazar con teclado sin ensanchar la página. Comprueba que el foco se ve en los controles.

## 2. Modela el estado y valida una operación

Crea main y develop desde el mismo commit. Registra una feature en su rama y usa un merge con dos padres para integrarla. Para GitHub Flow usa main como base; para trunk aplica un cambio pequeño ya revisado.

Desde un archivo de prueba situado dentro de `scripts/`, ejecuta este primer control sobre el modelo ya disponible. El modelo devuelve un objeto nuevo o el estado original con una explicación de fallo.

```js
const git = require("../GIT y GITHUB/Recursos/JS/git-simulator.js");
let state = git.initial();
for (const command of ['git init', 'git add .', 'git commit -m "base"']) {
    const result = git.execute(state, command);
    if (!result.ok) throw new Error(result.message);
    state = result.state;
}
console.log(git.history(state));
```

El resultado tiene un commit `c001` y la rama `main` apunta a él. Construye las transiciones siguientes en `flow.js`. Acepta una operación completa únicamente cuando todos sus comandos devuelvan `ok`. Llama a `git.edit(repo, ruta, contenido)` para editar antes de preparar y confirmar.

| Política | Base y rama de trabajo | Integración comprobable |
| --- | --- | --- |
| Git Flow | Crea `develop` desde `main` y `feature/pagos` desde `develop`. | Fusiona con `--no-ff` en `develop`. Confirma que el commit tiene dos padres. |
| GitHub Flow | Crea `feat/pagos` desde `main`. | Después de revisión, integra en `main`. Comprueba que `develop` sigue ausente. |
| Trunk-Based | Parte de `main` con un cambio pequeño ya revisado. | Registra el cambio y prueba que no se crea un carril de larga duración. |

Mantén dos estados de negocio además del repositorio: si hay trabajo pendiente de integrar y si queda un cambio por publicar. Así el botón de release puede rechazar una publicación vacía.

## 3. Conecta el modelo con el DOM

Al cambiar el selector, inicializa la política elegida. Conecta el botón a la secuencia de la tabla. Pasa el estado resultante a esta proyección del grafo.

```js
function renderBranches(repo, target) {
    // Cada punta tiene nombre. Los padres determinan si se integró con un merge explícito.
    target.textContent = Object.entries(repo.branches).map(([name, id]) => {
        const commit = repo.commits[id];
        const parents = [commit.parent, commit.mergeParent].filter(Boolean);
        return name + " → " + id + " (padres: " + parents.join(", ") + ")";
    }).join("\n");
}
```

Resultado esperado: Una release requiere una feature integrada. El tag MINOR apunta al commit publicado. Un hotfix agrega PATCH y sincroniza develop si está configurada. Un fallo frecuente es regenerar con HTML los textos que introdujo el estudiante. No los interpretes como marcado. Como reto, prueba la interfaz usando solo el teclado.

## 4. Conserva o reinicia según el tipo de práctica

Crea las acciones de release y hotfix después de poder explicar el grafo. En Git Flow, abre la rama de release desde `develop`, integra en `main` y sincroniza nuevamente `develop`. Abre el hotfix desde `main`, registra la reparación y llévala a ambas ramas. En el objeto de etiquetas, guarda la revisión publicada bajo la versión, por ejemplo `tags["v1.1.0"] = git.head(repo)`. Para el hotfix compatible incrementa PATCH.

Agrega el botón de reinicio al final. Llama al mismo inicializador que usa el selector y limpia los tags del escenario. El simulador conserva sus datos durante la práctica y permite comparar políticas desde la misma base al reiniciar.

## 5. Verifica el resultado y depura

Cambia la política y comprueba que el escenario se reinicia. Prueba publicar antes de integrar y verifica que main y tags no cambian.

Ejecuta `node --test scripts/git-course.test.cjs` desde la raíz para las pruebas del modelo y `node --test scripts/git-labs.test.cjs` para comparar los conceptos con Git real. Si se rompe una transición, revisa el desfase entre estado anterior, acción y precondición. Para verificar el diseño, abre el escenario a 320, 375, 768, 1024 y 1440 px y comprueba que los controles y el resultado siguen legibles.

## Ampliación y criterios

Introduce un segundo caso que obligue a escoger una política distinta. Define primero su resultado esperado y después su interfaz.

Califica desde cero usando los criterios verificables de la [rúbrica](../rubrica.json).
