# 13. Estilos de formularios

Nivel: Intermedio. Prerrequisitos: módulos 01–12.

## Objetivo
Aplica estilos a controles nativos sin perder etiquetas, foco ni validación accesible.

## Conceptos
### Controles nativos
Aplica font:inherit para respetar la tipografía y box-sizing:border-box para dimensionar controles. Conserva label asociado, name y tipos semánticos de HTML.

### Estados y foco
:focus-visible muestra foco cuando procede; :disabled distingue controles desactivados; :checked refleja selección. accent-color personaliza algunos controles nativos conservando su comportamiento.

### Validación y mensajes
:valid e :invalid reflejan restricciones HTML; un campo obligatorio vacío puede ser inválido desde el inicio. :user-invalid permite indicar error después de interacción cuando está disponible. El color no debe ser la única señal; explica el error en texto.

### Accesibilidad y mantenimiento
Evita appearance:none si no puedes reconstruir estados, foco y accesibilidad. Asegura contraste, etiquetas persistentes y espacio suficiente. CSS no sustituye la validación del servidor.

## Laboratorio paso a paso
1. Crea un HTML válido con lang, meta viewport y una hoja CSS externa vinculada.
2. Dentro de body, añade el fragmento de práctica. Los elementos se eligen por su significado; class permite seleccionar sin alterar la semántica.

```html
<form><label for="correo">Correo de prueba (obligatorio)</label><input id="correo" name="correo" type="email" required><label><input type="checkbox" name="aviso"> Recibir avisos</label><button type="submit">Comprobar</button></form>
```

3. Copia las reglas en la hoja externa.

```css
form {
  max-width: 26rem; /* Limita el ancho de lectura. */
  display: grid; /* Organiza los controles por filas. */
  gap: .75rem; /* Separa etiquetas y campos. */
}
input, button {
  font: inherit; /* Conserva la tipografía. */
  box-sizing: border-box; /* Incluye borde y relleno. */
  padding: .6rem; /* Facilita la interacción. */
}
input[type='checkbox'] {
  accent-color: #075985; /* Personaliza el control nativo. */
}
:focus-visible {
  outline: 3px solid #075985; /* Muestra el foco del teclado. */
  outline-offset: 3px; /* Separa el indicador. */
}
input:user-invalid {
  border: 2px solid #b91c1c; /* Refuerza el error tras interacción cuando existe soporte. */
}
```

4. Abre DevTools, inspecciona los estilos computados y cambia una declaración a la vez.
5. Recorre los campos con Tab, prueba un correo incorrecto y revisa la respuesta nativa. No envíes datos personales reales.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica cada regla.
2. Predice el resultado del reto del laboratorio, compruébalo y explica las diferencias.
3. Aplica el concepto al portafolio HTML sin cambiar el orden de lectura ni ocultar información esencial.

## Pistas y solución razonada
1. Identifica la propiedad que controla la distribución o estado.
2. Inspecciona la caja y las reglas aplicadas.
3. Cambia una declaración por vez y registra el resultado.
4. accent-color mantiene el control nativo mientras personaliza su acento. En el reto abierto, comprueba el comportamiento en dos anchos y justifica la solución con evidencias.

## Autoevaluación
¿Qué propiedad permite personalizar el color de ciertos controles nativos?

Respuesta: accent-color. accent-color mantiene el control nativo mientras personaliza su acento.

## Evidencia
Conserva HTML, CSS y capturas, verifica teclado, zoom y ausencia de contenido perdido.

## Referencias
- [Lab 13 · Validación nativa y foco de un formulario](../../Laboratorios/Intermedio/13-lab-estilos-de-formularios/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** `accent-color` cambia la pintura del volante nativo sin desmontar la dirección; `appearance: none` desmonta el aspecto nativo para redibujarlo, lo que exige reconstruir foco, contraste y estados manualmente.
- **Ejemplo comentado línea por línea:**
```css
input, textarea, select {
  font: inherit;           /* Hereda la tipografía legible del documento en controles nativos. */
  accent-color: #38bdf8;   /* Tiñe checkbox/radio nativos conservando teclado y lector. */
}
input:user-invalid {
  border-color: #f87171;   /* Marca error solo tras interacción real del usuario. */
}
```
- **Buenas prácticas, compatibilidad y errores frecuentes:** evita `outline: none` en `:focus-visible`; recuerda que `:invalid` marca errores incluso antes de que el usuario empiece a escribir, por lo que `:user-invalid` mejora la experiencia donde sea compatible (`@supports selector(:user-invalid)` o `:focus:invalid`). Mantén áreas táctiles mínimas de `44px` de alto en botones e inputs. **Hoja de consulta y solucionario:** usa `font: inherit` + `accent-color` + `box-sizing: border-box` + `:focus-visible` antes de recurrir a `appearance: none`.
