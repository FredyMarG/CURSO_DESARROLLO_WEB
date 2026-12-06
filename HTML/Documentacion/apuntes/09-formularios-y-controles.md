# 09. Formularios y controles

- **Nivel:** Intermedio
- **Prerrequisitos:** Módulos 05 y 08 (semántica y agrupación).
- **Conexión:** 100 % offline.

## Objetivos de aprendizaje
1. Construir formularios accesibles con `<form>`, `<label for="...">`, `<input>`, `<textarea>`, `<select>`, `<option>`, `<optgroup>`, `<datalist>` y `<button>`.
2. Elegir el tipo adecuado de `<input>`: `text`, `email`, `password`, `number`, `tel`, `url`, `date`, `checkbox`, `radio`, `file`, `search`, `hidden`.
3. Agrupar controles relacionados con `<fieldset>` y `<legend>`.
4. Dominar atributos esenciales: `name`, `value`, `placeholder`, `autocomplete`, `disabled` y `readonly`.

## Asociación de etiquetas y agrupación
```html
<form action="/registro" method="post">
    <fieldset>
        <legend>Datos de acceso</legend>
        <label for="nombre">Nombre completo</label>
        <input id="nombre" name="nombre" type="text" autocomplete="name" placeholder="Ej. Ana López">

        <label for="correo">Correo electrónico</label>
        <input id="correo" name="correo" type="email" autocomplete="email">
    </fieldset>

    <fieldset>
        <legend>Preferencias del curso</legend>
        <label for="nivel">Nivel inicial</label>
        <select id="nivel" name="nivel">
            <optgroup label="Ruta principal">
                <option value="fundamentos">Fundamentos</option>
                <option value="intermedio">Intermedio</option>
            </optgroup>
        </select>

        <label for="ciudad">Ciudad</label>
        <input id="ciudad" name="ciudad" list="ciudades">
        <datalist id="ciudades">
            <option value="Madrid">
            <option value="Bogotá">
            <option value="Ciudad de México">
        </datalist>

        <label for="notas">Comentarios</label>
        <textarea id="notas" name="notas" rows="4"></textarea>
    </fieldset>

    <button type="submit">Enviar inscripción</button>
    <button type="reset">Limpiar</button>
</form>
```

### Diferencias clave
- **`placeholder` NO reemplaza a `<label>`:** el `placeholder` desaparece al escribir y no sirve como nombre accesible fiable.
- **`disabled` vs `readonly`:** `disabled` bloquea edición, foco y **no envía** el campo al servidor; `readonly` impide editar pero **sí permite** enfocar, copiar y enviar el valor.
- **`name`:** sin atributo `name`, el navegador **no envía** el dato del control.

## Selección de controles y valores

| Tipo | Uso y límite |
| --- | --- |
| text | Texto general. |
| email | Formato básico de correo; no verifica existencia. |
| password | Oculta visualmente el texto; no cifra el envío. |
| number | Cantidades, no identificadores. |
| tel | Teléfono; no impone formato universal. |
| url | Dirección URL con validación de formato. |
| date | Fecha mediante control nativo. |
| checkbox | Opciones independientes; las no marcadas no se envían. |
| radio | Una opción por grupo del mismo name. |
| file | Selección de archivo; requiere servidor para recibirlo. |
| search | Texto de búsqueda. |
| hidden | Dato no visible, modificable y no confiable. |

select limita las opciones; datalist sugiere valores sin restringirlos por sí solo. value determina el valor enviado. autocomplete orienta el autocompletado. readonly solo se aplica a los controles compatibles, no a select ni checkbox.

## Prueba local sin backend

El destino POST /registro del ejemplo es hipotético. Para observar el envío sin backend, guarda el ejemplo como encuesta.html, cambia action a encuesta.html y method a get. Sirve el archivo mediante HTTP local, introduce datos ficticios y observa la consulta en la barra de direcciones. No uses contraseñas ni archivos en esta prueba. Cambia name, deshabilita un campo y compara los parámetros. El resultado demuestra serialización, no almacenamiento.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Sustituir `<label>` por `placeholder`. Al escribir desaparece la pista visual y el control pierde su nombre accesible persistente.
- **Error frecuente 2:** Usar distinto `name` en botones `radio` que deberían ser excluyentes.
- **Error frecuente 3:** Olvidar `name` en un control esperando recibir su valor al enviar el formulario.

## Laboratorio y ejercicio asociados
- **Laboratorio 09:** `HTML/Laboratorios/Intermedio/09-lab-encuesta-con-fieldset-y-datalist/index.html`
- **Ejercicio 09:** `HTML/Ejercicios/Intermedio/09-formulario-de-registro-semantico/index.html`

## Actividad de transferencia

Crea una encuesta con dos opciones excluyentes y una pregunta de respuesta abierta. Haz clic en las etiquetas y recorre el formulario con Tab. Usa el mismo nombre solo para las opciones que deben formar un grupo.

**Evidencia de dominio.** Verifica que cada etiqueta activa su control, que las opciones se excluyen y que cada respuesta tiene un nombre para el envío.

## Hoja de referencia

`id` identifica el control para su etiqueta, `name` nombra el dato enviado y `fieldset` reúne controles bajo una misma leyenda.

## Comprobación práctica

Cambia el `id` de un campo sin actualizar la etiqueta y prueba el clic. Corrige la relación y luego cambia `name`. Compara el foco y la consulta GET de la encuesta.

Contrasta el resultado con la solución separada del laboratorio o ejercicio vinculado arriba.

## Solucionario separado

- **Asociación de etiqueta:** al cambiar `id="correo"` sin actualizar `for="correo"`, hacer clic en la etiqueta deja de enfocar el campo; igualar ambos atributos restaura el comportamiento.
- **Envío de datos:** cambiar `name="correo"` modifica el nombre del parámetro enviado en la consulta GET o cuerpo POST.

## Referencias oficiales
- MDN — Tu primer formulario: https://developer.mozilla.org/es/docs/Learn/Forms/Your_first_form
