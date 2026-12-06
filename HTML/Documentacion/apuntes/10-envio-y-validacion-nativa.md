# 10. Envío y validación nativa

- **Nivel:** Intermedio
- **Prerrequisitos:** Módulo 09 (formularios y controles).
- **Conexión:** 100 % offline; inspeccionable en local con Live Server + DevTools.

## Objetivos de aprendizaje
1. Configurar el envío del formulario mediante `action`, `method` (`GET` y `POST`) y `enctype`.
2. Aplicar restricciones de validación nativa en HTML: `required`, `pattern`, `minlength`, `maxlength`, `min`, `max`, `step`.
3. Inspeccionar en DevTools qué datos envía el navegador en `GET` (URL) frente a `POST` (cuerpo de la petición).
4. Comprender las **limitaciones de la validación HTML** y por qué el servidor siempre debe volver a validar.

> En este módulo trabajamos **exclusivamente validación nativa HTML**, sin JavaScript ni programación de servidor.

## `action`, `method` (`GET` vs `POST`) y `enctype`
| Atributo / Método | Cuándo usarlo | Dónde viajan los datos |
| --- | --- | --- |
| `method="get"` | Búsquedas, filtros, consultas sin cambios | En la barra de direcciones (`?q=html&nivel=1`) |
| `method="post"` | Altas, registros, contraseñas, envíos con efecto | En el cuerpo de la petición HTTP |
| `enctype="multipart/form-data"` | Obligatorio cuando el formulario incluye `<input type="file">` | En partes codificadas dentro del cuerpo `POST` |

## Atributos de validación nativa
```html
<form action="recibido.html" method="get">
    <label for="usuario">Usuario (solo letras minúsculas, 4 a 12 caracteres)</label>
    <input id="usuario" name="usuario" type="text"
           required minlength="4" maxlength="12" pattern="[a-z]+">

    <label for="edad">Edad (14 a 99, múltiplos de 1)</label>
    <input id="edad" name="edad" type="number" required min="14" max="99" step="1">

    <button type="submit">Comprobar y enviar</button>
</form>
```

## Matriz reproducible de validación

Guarda el formulario anterior como formulario.html y crea recibido.html con un título y un encabezado de confirmación. Sirve ambos por HTTP local. Abre la pestaña Red antes de cada intento y escribe los valores manualmente.

| Usuario | Edad | Resultado esperado |
| --- | --- | --- |
| vacío | 20 | required impide envío |
| ab | 20 | minlength impide envío |
| Ana1 | 20 | pattern impide envío |
| anaweb | 13 | min impide envío |
| anaweb | 100 | max impide envío |
| anaweb | 20.5 | step impide envío |
| anaweb | 20 | consulta GET al destino |

maxlength normalmente limita la escritura. pattern comprueba el valor completo de un campo no vacío. Prueba novalidate únicamente en tu copia y restáuralo. POST no cifra datos: HTTPS protege el transporte. Un servidor estático puede rechazar POST; registra la solicitud y su respuesta sin afirmar que se almacenaron datos.

## Limitaciones de HTML frente a validación en servidor
1. **El usuario puede modificar o desactivar el HTML en DevTools** (`novalidate`, borrar `required`, cambiar `max`).
2. **Alguien puede enviar peticiones directas al servidor** sin pasar por tu formulario.
3. **Conclusión:** la validación nativa HTML es una ayuda de usabilidad inmediata; **la seguridad real siempre vive en el servidor**.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Enviar registros o contraseñas con `method="get"`, exponiendo datos en la URL y el historial.
- **Error frecuente 2:** Usar `<input type="file">` sin `enctype="multipart/form-data"` ni `method="post"`.
- **Error frecuente 3:** Confiar en `required` o `pattern` como única barrera de seguridad sin validar en el servidor.

## Laboratorio, ejercicio y cierre de Intermedio
- **Laboratorio 10:** `HTML/Laboratorios/Intermedio/10-lab-inspeccion-get-post-y-restricciones/index.html`
- **Ejercicio 10:** `HTML/Ejercicios/Intermedio/10-validacion-nativa-sin-javascript/index.html`
- **Evaluación de Nivel 2:** `HTML/Evaluaciones/intermedio.html`
- **Proyecto 02:** `HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/index.html`

## Actividad de transferencia

Prueba un formulario GET con un dato ficticio. Envía primero el campo obligatorio vacío y luego con un valor aceptado. Carga directamente la URL del destino con un valor que el campo rechazaría.

**Evidencia de dominio.** Registra cuándo aparece una solicitud en Red. Explica por qué el destino debe comprobar los datos aunque la interfaz ya aplique restricciones.

## Hoja de referencia

`method` determina dónde viajan los datos, `enctype` define cómo se codifican y las restricciones HTML intervienen antes de un envío ordinario.

## Comprobación práctica

Ejecuta los casos válidos e inválidos del laboratorio. Presenta el campo rechazado y la causa. Compara la consulta GET con el cuerpo POST usando datos ficticios en HTTP local.

Contrasta el resultado con la solución separada del laboratorio o ejercicio vinculado arriba.

## Solucionario separado

- **Validación en cliente:** mientras un campo `required` esté vacío o incumpla `min`/`max`/`pattern`, el navegador bloquea el envío y no dispara petición en la pestaña Red.
- **Petición directa:** si se abre la URL de destino añadiendo `?edad=5` manualmente, el navegador realiza la petición igualmente; por eso el servidor debe rechazar valores fuera de rango.

## Referencias oficiales
- MDN — Validación de formularios del lado del cliente: https://developer.mozilla.org/es/docs/Learn/Forms/Form_validation
