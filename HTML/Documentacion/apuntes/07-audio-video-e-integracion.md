# 07. Audio, vídeo e integración

- **Nivel:** Intermedio
- **Prerrequisitos:** Módulos 04 y 06 (rutas relativas y multimedia básico).
- **Conexión:** 100 % offline con archivos locales; los `<iframe>` a sitios externos requieren red.

## Objetivos de aprendizaje
1. Integrar audio y vídeo nativos con `<audio>`, `<video>` y múltiples `<source>`.
2. Configurar controles y reproducción: `controls`, `muted`, `loop`, `preload`, `poster`.
3. Añadir **subtítulos** y accesibilidad mediante `<track kind="subtitles">` (WebVTT) y transcripciones.
4. Incrustar contenido externo o aislado de forma segura con `<iframe>`, `title`, `sandbox` y `allow`.

## Vídeo y audio accesibles

Guarda la página de práctica junto a la presentación del módulo 07. Las rutas de este ejemplo se resuelven desde esa carpeta y el vídeo y su pista se prueban por HTTP local.

```html
<video controls preload="metadata" width="480" height="270">
    <source src="../../Recursos/Media/flores.mp4" type="video/mp4">
    <track src="../../Recursos/Media/flores-es.vtt" kind="subtitles" srclang="es" label="Español (demo)" default>
    <p><a href="../../Recursos/Media/flores.mp4">Descarga el vídeo</a>.</p>
</video>

<audio controls preload="none">
    <source src="../../Recursos/Media/dos-tonos.wav" type="audio/wav">
    <p><a href="../../Recursos/Media/dos-tonos.wav">Descarga el audio</a>.</p>
</audio>
```
- **`controls`:** muestra los controles nativos accesibles por teclado.
- **`preload`:** expresa una preferencia. `none` pide evitar la precarga, `metadata` pide obtener información como duración y dimensiones y `auto` permite precargar el archivo. El navegador puede ajustar la descarga según su política y la conexión.
- **`muted` y `loop`:** silencian o repiten en bucle. `autoplay` solicita reproducir automáticamente y puede prevalecer sobre `preload`. Con sonido suele requerir interacción previa o permiso. Silenciar el medio facilita su reproducción automática, sujeta a las políticas del navegador.
- **WebVTT y origen:** sirve el HTML, el vídeo y la pista desde el mismo origen por HTTP local. Con `file://` o dentro de un marco con `sandbox=""` la pista puede quedar bloqueada por el origen opaco. Los subtítulos representan diálogo. Las pistas `captions` incluyen además sonidos relevantes e identifican hablantes cuando hace falta.
- **Transcripción:** añade debajo del reproductor un `<details>` con la transcripción textual para personas sordas o entornos sin audio.

## Integración segura con `<iframe>`
```html
<iframe srcdoc="&lt;p&gt;Nota local&lt;/p&gt;"
        title="Nota aislada"
        sandbox="">
</iframe>
```
- **`title`:** obligatorio para que los lectores de pantalla identifiquen el contenido del marco.
- **`sandbox`:** restringe capacidades peligrosas (sin valor bloquea scripts, formularios y popups; concede solo permisos mínimos como `allow-scripts` o `allow-forms` si son imprescindibles).

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Usar `autoplay` sin `controls` ni `muted`. Muchos navegadores bloquean la reproducción automática con sonido y el usuario no puede pausar.
- **Error frecuente 2:** Omitir `title` en `<iframe>`, dejando el marco sin nombre accesible.
- **Error frecuente 3:** Probar archivos `<track>` mediante `file://` o dentro de un `iframe` con `sandbox=""` sin `allow-same-origin`: el origen opaco bloquea la carga de la pista WebVTT.

## Laboratorio y ejercicio asociados
- **Laboratorio 07:** `HTML/Laboratorios/Intermedio/07-lab-medios-locales-y-pistas-vtt/index.html`
- **Ejercicio 07:** `HTML/Ejercicios/Intermedio/07-reproductor-multimedia-y-subtitulos/index.html`

## Actividad de transferencia

Abre el ejemplo de reproducción del proyecto integrador desde un servidor local. Prueba activar y desactivar la pista. Cambia temporalmente el nombre del archivo VTT en una copia y observa la solicitud en Red.

**Evidencia de dominio.** Identifica por separado la carga del vídeo y la de la pista. Explica por qué una ruta de subtítulos incorrecta puede afectar a la accesibilidad aunque la reproducción continúe.

## Hoja de referencia

`source` identifica el archivo del medio, `track` enlaza texto sincronizado y `details` permite consultar la transcripción independientemente de la reproducción.

## Comprobación práctica

Activa la pista en la página servida por HTTP, cambia su nombre en una copia y observa qué sigue funcionando. Justifica la diferencia entre un error de ruta y un bloqueo de origen en un marco aislado.

Contrasta el resultado con la solución separada del laboratorio o ejercicio vinculado arriba.

## Solucionario separado

- **Error de ruta (404):** en la pestaña Red aparece la petición al `.vtt` con estado `404`; el vídeo se reproduce, pero el selector de subtítulos queda sin pistas activas.
- **Bloqueo de origen (`sandbox=""` o `file://`):** el marco aislado asigna un origen opaco que impide leer la pista WebVTT por política de mismo origen incluso cuando el archivo existe.

## Referencias oficiales
- WHATWG — Elementos multimedia y pistas: https://html.spec.whatwg.org/multipage/media.html
- MDN — Contenido de vídeo y audio: https://developer.mozilla.org/es/docs/Learn/HTML/Multimedia_and_embedding/Video_and_audio_content
