# Construye Git Professional Workflow

El objetivo es entrega reproducible tras revisión, verificación y etiquetado. Necesitas Git básico, HTML semántico, eventos de JavaScript, objetos y arreglos. Usa un editor y un navegador. Node.js sirve para verificar los modelos sin cargar la interfaz.

## 1. Comienza con una estructura navegable

Crea una carpeta de práctica con `index.html`, `delivery.css` y `kit.js`. En `index.html` añade un encabezado con el propósito, un formulario para armar el kit del repositorio y una región para el escenario de entrega. Usa los [modelos compartidos](../../../../Recursos/JS/git-workflow.js) para estudiar las reglas de entrega sin reescribir Git.

```html
<link rel="stylesheet" href="../../../Recursos/CSS/git-practice.css">
<link rel="stylesheet" href="delivery.css">
<script src="../../../Recursos/JS/git-simulator.js" defer></script>
<script src="../../../Recursos/JS/git-workflow.js" defer></script>
<script src="kit.js" defer></script>
<section class="git-practice" data-git-workflow="delivery" aria-label="Escenario"></section>
```

Con el componente cargado deben aparecer los selectores de rol y acción. Añade un `textarea` con etiqueta para previsualizar cada archivo del kit. En `delivery.css` usa `display: flex; flex-wrap: wrap` en la barra de acciones y `white-space: pre-wrap` en los bloques de evidencia. Así el código conserva las líneas y los botones pasan a la fila siguiente en una pantalla estrecha.

## 2. Modela el estado y valida una operación

Inicia, abre una rama y registra un cambio con feat. Después provoca un check fallido, corrige el archivo, prepara el índice y vuelve a confirmar y publicar. Integra solo con revisión y check correctos.

Desde un archivo de prueba situado dentro de `scripts/`, ejecuta este primer control sobre el modelo ya disponible. El modelo devuelve un objeto nuevo o el estado original con una explicación de fallo.

```js
const project = require("../GIT y GITHUB/Recursos/JS/git-workflow.js");
const baseline = project.initial();
const result = project.operate(baseline, { role: "Líder", action: "init" });
if (!result.ok) throw new Error(result.message);
console.log(result.state.repo.branches.main);
```

La primera rama apunta a `c001`. Abre [las pruebas del flujo](../../../../../scripts/git-course.test.cjs) y sigue la transición de publicación. En tu modelo separa tres identificadores.

1. `pr.tip` identifica lo que revisa CI.
2. `tags[version]` identifica el commit integrado.
3. `release.active` identifica la versión en uso, que puede cambiar durante un rollback sin tocar commits.

Antes de etiquetar, recorre los commits propios del PR hasta su base. Usa MAJOR para una ruptura, MINOR para una función compatible y PATCH para una corrección. Guarda cada lanzamiento con tag y notas para que el rollback pueda encontrar el anterior.

## 3. Conecta el modelo con el DOM

Construye el kit en `kit.js`. Lee el nombre del proyecto en el evento `input`, genera los archivos como texto y escribe el contenido en la propiedad `value` de cada previsualización. Usa la misma función para copiar y para mostrar.

```js
function kit(name) {
    // Si el campo está vacío, la plantilla sigue teniendo un encabezado comprensible.
    const title = name.trim() || "Mi proyecto";
    return {
        readme: "# " + title + "\n\n## Ejecutar\n\nAbre index.html.\n",
        ignore: ".env\nnode_modules/\n",
        pullRequest: "## Qué cambia\n\n## Evidencia de pruebas\n- [ ] Verifiqué el cambio\n",
    };
}
```

Aplica a cada área un botón de copia que espere el resultado de la API. Si la escritura al portapapeles falla, selecciona el texto y anuncia la opción de copiar manualmente. Prueba que escribir un título con los caracteres `<` y `>` modifica el texto del README sin insertar un elemento HTML. Como reto, agrega una sección de prueba manual a la plantilla de PR.

## 4. Conserva o reinicia según el tipo de práctica

Guarda acciones válidas en una lista con una clave separada por proyecto. Al recargar, valida y vuelve a ejecutar cada acción desde el estado inicial. Reiniciar borra solo el diario del escenario.

Usa `try/catch` en las operaciones con almacenamiento o portapapeles. Conserva el escenario en memoria si el navegador bloquea esas capacidades. Comprueba que reiniciar devuelve el estado original. Como reto, prueba en una ventana privada.

## 5. Verifica el resultado y depura

Comprueba que el valor de entrega activa cambia y que el ID de main queda intacto tras rollback.

Ejecuta `node --test scripts/git-course.test.cjs` desde la raíz para las pruebas del modelo y `node --test scripts/git-labs.test.cjs` para comparar los conceptos con Git real. Si se rompe una transición, revisa el desfase entre estado anterior, acción y precondición. Para verificar el diseño, abre el escenario a 320, 375, 768, 1024 y 1440 px y comprueba que los controles y el resultado siguen legibles.

## Ampliación y criterios

Para probar un hotfix, publica primero `v1.1.0`. Desde el rol de entrega abre un nuevo ciclo, registra el defecto y asígnalo. Conserva `const version = 2;` y agrega `const estable = true;` al archivo. Confirma con `fix:`, publica, abre el PR y repite revisión, CI e integración. El modelo exige `v1.1.1` como etiqueta. Al simular un rollback, comprueba que se vuelve a la entrega anterior y que la rama main conserva el hotfix.

Introduce un segundo caso que obligue a escoger una política distinta. Define primero su resultado esperado y después su interfaz.

Califica desde cero usando los criterios verificables de la [rúbrica](../rubrica.json).
