# 12. Accesibilidad integral

- **Nivel:** Avanzado
- **Prerrequisitos:** Módulos 05–11 (semántica, imágenes, medios, tablas, formularios e interacción nativa).
- **Conexión:** 100 % offline.

## Objetivos de aprendizaje
1. Aplicar los cuatro principios **WCAG** (Perceptible, Operable, Comprensible, Robusto — POUR).
2. Comprender cómo se calcula el **nombre accesible** y cómo funciona la navegación por **teclado** y el **orden de foco**.
3. Aplicar las reglas de **ARIA**: usar HTML nativo siempre que exista y recurrir a `role` / `aria-*` solo cuando falte semántica nativa.
4. Auditar accesibilidad de formularios, tablas, multimedia y regiones en DevTools.

## Principios WCAG (POUR) y Primera Regla de ARIA
- **Perceptible:** texto alternativo (`alt`), subtítulos (`<track>`), jerarquía real de encabezados.
- **Operable:** todo control interactivo usable con teclado (`Tab`, `Enter`, `Espacio`, `Esc`), sin trampas de foco ni `tabindex > 0`.
- **Comprensible:** `lang="es"`, etiquetas `<label>` claras, mensajes de error comprensibles.
- **Robusto:** HTML válido y compatible con lectores de pantalla.
- **Primera regla de ARIA:** si existe un elemento HTML nativo con la semántica y comportamiento que necesitas (`<button>`, `<nav>`, `<main>`, `<details>`), úsalo en lugar de un `<div>` con `role`.

## Patrones accesibles clave
```html
<!-- Enlace de salto al contenido principal para usuarios de teclado -->
<a href="#contenido-principal">Saltar al contenido principal</a>

<header>
    <nav aria-label="Navegación principal">...</nav>
</header>

<main id="contenido-principal" tabindex="-1">
    <!-- Botón solo con icono necesita nombre accesible mediante aria-label -->
    <button type="button" aria-label="Cerrar panel de ayuda">✕</button>
    <!-- Región viva que anuncia cambios dinámicos sin mover el foco -->
    <p role="status" aria-live="polite">Guardado correctamente.</p>
</main>
```

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Usar `<div onclick="...">` o `<span role="button">` sin soporte de teclado ni foco.
- **Error frecuente 2:** Eliminar el contorno de foco con `outline: none` sin alternativa visible.
- **Error frecuente 3:** Usar `aria-label` innecesario cuando el elemento ya tiene texto visible o `<label for="...">`.

## Laboratorio y ejercicio asociados
- **Laboratorio 12:** `HTML/Laboratorios/Avanzado/12-lab-recorrido-teclado-y-nombres-accesibles/index.html`
- **Ejercicio 12:** `HTML/Ejercicios/Avanzado/12-auditoria-y-correccion-wcag/index.html`

## Actividad de transferencia

En una copia de un formulario sustituye un botón nativo por un `div role="button"`. Compara el nombre y el rol en DevTools y repite la acción usando solo Tab, Enter y Espacio.

**Evidencia de dominio.** Describe qué semántica comunica el rol y cuáles acciones faltan. Restituye el botón y verifica de nuevo. ARIA comunica información de accesibilidad y por sí misma no implementa el comportamiento del botón.

## Hoja de referencia

Prueba nombre accesible y foco por separado. Un control puede aparecer en el árbol accesible y seguir siendo difícil de encontrar por teclado si el indicador de foco es imperceptible.

## Comprobación práctica

Inspecciona el campo del laboratorio, activa el enlace de salto con Enter y registra el orden de foco. Comprueba los anuncios con lector real cuando esté disponible y conserva esa evidencia aparte del árbol de accesibilidad.

Contrasta el resultado con la solución separada del laboratorio o ejercicio vinculado arriba.

## Solucionario separado

- **Con `<div role="button">`:** DevTools muestra el rol `button`, pero el control no recibe foco con `Tab` ni responde a `Enter`/`Espacio` sin JavaScript adicional.
- **Con `<button type="button">`:** el navegador aporta rol, foco con `Tab`, activación con `Enter`/`Espacio` y nombre accesible directo desde el texto.

## Protocolo de auditoría reproducible

| Área | Evidencia que debes registrar |
| --- | --- |
| Regiones y encabezados | Orden lógico y nombres de regiones |
| Teclado | Tab, Shift+Tab, Enter, Espacio y Escape según el control |
| Foco | Indicador visible y ausencia de trampas |
| Formularios | Etiquetas, instrucciones y errores comprensibles |
| Multimedia y tablas | Alternativas, subtítulos y encabezados asociados |
| Presentación | Zoom al 200 %, contraste y acceso al contenido |
| Lector real | Herramienta, versión, acción y anuncio observado |

aria-labelledby referencia identificadores de texto existente; aria-label proporciona un nombre textual directo cuando corresponde. No combines ambos sin motivo. Registra hallazgo, reproducción, corrección y repetición de la prueba. Una auditoría automática o el árbol accesible no acreditan por sí solos conformidad WCAG ni escucha real.

## Referencias oficiales
- W3C WAI — WCAG Overview: https://www.w3.org/WAI/standards-guidelines/wcag/
- MDN — Accesibilidad ARIA: https://developer.mozilla.org/es/docs/Learn/Accessibility/WAI-ARIA_basics
