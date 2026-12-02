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
| `<dialog>` | Mostrar estado inicial con atributo `open` y cerrar un `<form method="dialog">` | Abrir de forma modal (`showModal()`) o abrir desde un botón |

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

## Laboratorio y ejercicio asociados
- **Laboratorio 11:** `HTML/Laboratorios/Avanzado/11-lab-acordeon-dialog-y-popover-nativos/index.html`
- **Ejercicio 11:** `HTML/Ejercicios/Avanzado/11-componentes-interactivos-nativos/index.html`

## Referencias oficiales
- MDN — Popover API: https://developer.mozilla.org/es/docs/Web/API/Popover_API
- MDN — `<details>` y `<dialog>`: https://developer.mozilla.org/es/docs/Web/HTML/Element/details
