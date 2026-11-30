# Construye GitHub Team Collaboration Studio

El objetivo es coordinación entre autor, revisor y líder con controles de integración. Necesitas Git básico, HTML semántico, eventos de JavaScript, objetos y arreglos. Usa un editor y un navegador. Node.js sirve para verificar los modelos sin cargar la interfaz.

## 1. Comienza con una estructura navegable

Crea una carpeta de práctica con `index.html` y `team.css`. Usa un formulario y una región de actividad. Elige el modo `team` del [modelo compartido](../../../../Recursos/JS/git-workflow.js) para montar el tablero en el HTML. Una misma función valida acciones de los participantes y el historial restaurado.

```html
<link rel="stylesheet" href="../../../Recursos/CSS/git-practice.css">
<link rel="stylesheet" href="team.css">
<script src="../../../Recursos/JS/git-simulator.js" defer></script>
<script src="../../../Recursos/JS/git-workflow.js" defer></script>
<section class="git-practice" data-git-workflow="team" aria-label="Escenario"></section>
```

En `team.css`, usa un Grid que pueda pasar de dos columnas a una para el formulario y el historial. Asocia una etiqueta a rol, acción y dato. Presenta el estado de cada issue con una palabra breve y conserva el foco en el botón después de aplicar cambios. Comprueba que puedes crear un issue con el teclado aunque la ventana sea estrecha.

## 2. Modela el estado y valida una operación

Asigna un issue como líder. Publica un snapshot como autor; solicita cambios como revisor y utiliza un segundo commit para responder a la conversación.

Desde un archivo de prueba situado dentro de `scripts/`, ejecuta este primer control sobre el modelo ya disponible. El modelo devuelve un objeto nuevo o el estado original con una explicación de fallo.

```js
const assert = require("node:assert/strict");
const project = require("../GIT y GITHUB/Recursos/JS/git-workflow.js");
const initialized = project.operate(project.initial(), { role: "Líder", action: "init" });
assert.equal(initialized.ok, true);
const next = project.operate(initialized.state, {
    role: "Líder", action: "issue", value: "Documentar el primer uso",
});
assert.equal(next.state.issue.id, 1);
// Un autor puede proponer y responder. La revisión pertenece a otro rol.
const denied = project.operate(next.state, { role: "Autor", action: "approve" });
assert.equal(denied.ok, false);
assert.equal(denied.state, next.state);
```

Un caso correcto termina sin error y conserva el estado cuando el rol es incorrecto. Amplía la prueba creando otro issue, asignando el primero y abriendo su rama. Intenta activar el segundo. La rama en curso debe mantenerse hasta que termines la integración. Así detectas si la interfaz desincroniza el tablero y HEAD.

## 3. Conecta el modelo con el DOM

Representa un PR con su punta publicada, una decisión de revisión, un check y una conversación. Al publicar una punta nueva, vuelve a pedir revisión y CI. Para probar el estado completo de la conversación usa una función como esta en tu implementación.

```js
function readyToMerge(state, currentCommit) {
    // Cada condición aporta una evidencia diferente para esta revisión exacta.
    return Boolean(state.pr && !state.pr.merged &&
        state.pr.tip === currentCommit &&
        state.review === "aprobado" &&
        state.check === "correcto" &&
        (!state.conversation || state.conversation.reply));
}
```

Resultado esperado: El PR no se integra hasta tener revisión, respuesta a las solicitudes y CI correctos para el commit publicado. El merge cierra el issue simulado. Un fallo frecuente es regenerar con HTML los textos que introdujo el estudiante. No los interpretes como marcado. Como reto, prueba la interfaz usando solo el teclado.

## 4. Conserva o reinicia según el tipo de práctica

Guarda acciones válidas en una lista con una clave separada por proyecto. Al recargar, valida rol, acción y dato antes de reproducirlos sobre el estado inicial. El diario permite aplicar reglas nuevas a acciones antiguas. Reiniciar debe limpiar el diario del tablero sin afectar el simulador de entrega.

Usa `try/catch` en las operaciones con almacenamiento o portapapeles. Conserva el escenario en memoria si el navegador bloquea esas capacidades. Comprueba que reiniciar devuelve el estado original. Como reto, prueba en una ventana privada.

## 5. Verifica el resultado y depura

Provoca un fallo de CI con TODO. Verifica que el autor no puede aprobar y que publicar otra revisión invalida el check anterior.

Ejecuta `node --test scripts/git-course.test.cjs` desde la raíz para las pruebas del modelo y `node --test scripts/git-labs.test.cjs` para comparar los conceptos con Git real. Si se rompe una transición, revisa el desfase entre estado anterior, acción y precondición. Para verificar el diseño, abre el escenario a 320, 375, 768, 1024 y 1440 px y comprueba que los controles y el resultado siguen legibles.

## Ampliación y criterios

Actividad opcional en GitHub: en un repositorio de práctica propio, abre un issue, crea una rama con un cambio, abre un PR, simula o solicita una revisión autorizada y compara el historial de conversaciones y checks con la aplicación local.

Califica desde cero usando los criterios verificables de la [rúbrica](../rubrica.json).
