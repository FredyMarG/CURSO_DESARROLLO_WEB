# 11. Interacción nativa

- **Nivel:** Avanzado
- **Prerrequisitos:** Módulos 05 y 09 (semántica y controles nativos).
- **Conexión:** 100 % offline.

## Objetivos de aprendizaje
1. Implementar acordeones y reveladores nativos con `<details>` y `<summary>` (incluido `open` y `name` para acordeones exclusivos).
2. Comprender la API declarativa **Popover** (`popover`, `popovertarget`, `popovertargetaction`).
3. Conocer `<dialog>` y distinguir claramente qué funciona **solo con HTML** frente a qué requiere **JavaScript**.

## Frontera entre HTML puro y JavaScript
| Componente | Funciona solo con HTML | Requiere JavaScript |
| --- | --- | --- |
| `<details>` + `<summary>` | Abrir, cerrar, acordeón exclusivo (`name="..."`), teclado y foco | Solo si quieres animar o sincronizar lógica compleja |
| `popover` + `popovertarget` | Abrir/cerrar/alternar tarjeta flotante en capa superior sin JS | Solo lógica personalizada adicional |
| `<dialog>` | Mostrar inicialmente sin modalidad con `open`. Abrir como modal con `commandfor` y `command="show-modal"` en navegadores compatibles. | Abrir por lógica de aplicación con `showModal()` o implementar una alternativa en navegadores que no admiten los comandos HTML. |

### Diálogo modal desde un botón

```html
<!-- commandfor apunta al id del diálogo y show-modal selecciona la acción. -->
<button type="button" commandfor="confirmar" command="show-modal">Ver confirmación</button>
<dialog id="confirmar" aria-labelledby="titulo-confirmar">
    <h2 id="titulo-confirmar">Confirmación</h2>
    <p>Comprueba cómo el diálogo limita la interacción al panel mientras está abierto.</p>
    <!-- method="dialog" cierra el diálogo sin enviar datos al servidor. -->
    <form method="dialog"><button>Cerrar</button></form>
</dialog>
```

Prueba Tab, Esc y el botón Cerrar. Verifica si el foco regresa al control que abrió el diálogo. Si la apertura falla en un navegador antiguo, comprueba la compatibilidad de los comandos. Para contenido informativo que puede quedar dentro del documento, prueba también `details`.

```html
<!-- 1. Acordeón nativo 100% HTML -->
<details name="faq" open>
    <summary>¿Necesita JavaScript este acordeón?</summary>
    <p>No. El navegador gestiona apertura, cierre y teclado automáticamente.</p>
</details>

<!-- 2. Popover declarativo 100% HTML -->
<button type="button" popovertarget="ayuda-pop">Mostrar ayuda rápida</button>
<div id="ayuda-pop" popover>
    <p>Este panel flotante se cierra con Escape o haciendo clic fuera.</p>
</div>

<!-- 3. Dialog: abierto inicialmente con open; cierre nativo con method="dialog" -->
<dialog open>
    <p>Aviso del sistema.</p>
    <form method="dialog">
        <button type="submit">Cerrar aviso</button>
    </form>
</dialog>
```

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Simular acordeones con `<div onclick>` sin soporte de `Tab`, `Enter` o `aria-expanded`.
- **Error frecuente 2:** Usar `<dialog open>` esperando comportamiento modal bloqueante; `open` muestra el diálogo en modo no modal.
- **Buena práctica:** Usar `<details>` para explicaciones en el flujo del documento y `popover` para notas flotantes ligeras que se cierran con `Esc`.

## Laboratorio y ejercicio asociados
- **Laboratorio 11:** `HTML/Laboratorios/Avanzado/11-lab-acordeon-dialog-y-popover-nativos/index.html`
- **Ejercicio 11:** `HTML/Ejercicios/Avanzado/11-componentes-interactivos-nativos/index.html`

## Actividad de transferencia

Diseña dos ayudas para un formulario. Usa `details` para ampliar una explicación en el flujo y `popover` para una nota breve que se pueda cerrar sin cambiar de página.

**Evidencia de dominio.** Compara qué ocurre con el contenido vecino, el foco y la tecla Esc en ambos controles. Justifica qué patrón conviene en cada caso.

## Hoja de referencia

`details` revela contenido en el flujo, `popover` aparece en la capa superior y `dialog` modal impide interactuar con el resto de la página mientras está abierto.

## Comprobación práctica

Recorre el ejemplo del laboratorio sin ratón. Anota el foco al abrir y cerrar el diálogo. Elige un patrón para preguntas frecuentes y otro para confirmar una inscripción y justifica la decisión.

Contrasta el resultado con la solución separada del laboratorio o ejercicio vinculado arriba.

## Solucionario separado

- **`details` vs `popover`:** `details` empuja el contenido vecino dentro del flujo normal; `popover` flota en la capa superior sin desplazar el resto de la página y se cierra con `Esc`.
- **`dialog`:** para preguntas frecuentes conviene `details`; para confirmar una acción crítica conviene `dialog` modal que retenga el foco hasta cerrar.

## Comparación reproducible de interacción

```html
<details name="ayuda"><summary>Envío</summary><p>Revisa los datos.</p></details>
<details name="ayuda"><summary>Privacidad</summary><p>Usa datos ficticios.</p></details>
<button type="button" popovertarget="nota" popovertargetaction="show">Abrir nota</button>
<div id="nota" popover>
  <p>Ayuda breve.</p>
  <button type="button" popovertarget="nota" popovertargetaction="hide">Cerrar nota</button>
</div>
```

El nombre compartido permite exclusión en navegadores compatibles. show abre, hide cierra y toggle alterna. Compara con el diálogo modal anterior: registra foco inicial, Tab, Escape, cierre y retorno del foco. Si una función no está soportada, registra navegador y versión; una ayuda no modal no sustituye una confirmación modal.

## Referencias oficiales
- MDN — Popover API: https://developer.mozilla.org/es/docs/Web/API/Popover_API
- MDN — `<details>` y `<dialog>`: https://developer.mozilla.org/es/docs/Web/HTML/Element/details
- WHATWG — `button`, `command` y `commandfor`: https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element
