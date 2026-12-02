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
```html
<video controls preload="metadata" poster="recursos/portada.png" width="640" height="360">
    <source src="recursos/leccion.webm" type="video/webm">
    <source src="recursos/leccion.mp4" type="video/mp4">
    <track src="recursos/subtitulos-es.vtt" kind="subtitles" srclang="es" label="Español" default>
    <p>Tu navegador no reproduce vídeo HTML5. <a href="recursos/leccion.mp4">Descarga el vídeo</a>.</p>
</video>

<audio controls preload="none">
    <source src="recursos/podcast.ogg" type="audio/ogg">
    <source src="recursos/podcast.mp3" type="audio/mpeg">
    <p>Tu navegador no reproduce audio HTML5. <a href="recursos/podcast.mp3">Descargar audio</a>.</p>
</audio>
```
- **`controls`:** muestra los controles nativos accesibles por teclado.
- **`preload`:** `none` (no descarga nada hasta reproducir), `metadata` (descarga duración y dimensiones, recomendado), `auto`.
- **`muted` y `loop`:** silencian o repiten en bucle. (Los navegadores bloquean `autoplay` con sonido).
- **Transcripción:** añade debajo del reproductor un `<details>` con la transcripción textual para personas sordas o entornos sin audio.

## Integración segura con `<iframe>`
```html
<iframe src="vista-aislada.html"
        title="Vista previa de ejemplo interactivo"
        width="600"
        height="320"
        sandbox="allow-forms"
        loading="lazy">
</iframe>
```
- **`title`:** obligatorio para que los lectores de pantalla identifiquen el contenido del marco.
- **`sandbox`:** restringe capacidades peligrosas (sin valor bloquea scripts, formularios y popups; concede solo permisos mínimos como `allow-scripts` o `allow-forms` si son imprescindibles).

## Laboratorio y ejercicio asociados
- **Laboratorio 07:** `HTML/Laboratorios/Intermedio/07-lab-medios-locales-y-pistas-vtt/index.html`
- **Ejercicio 07:** `HTML/Ejercicios/Intermedio/07-reproductor-multimedia-y-subtitulos/index.html`

## Actividad de transferencia

Abre el ejemplo de reproducción del proyecto integrador desde un servidor local. Prueba activar y desactivar la pista. Cambia temporalmente el nombre del archivo VTT en una copia y observa la solicitud en Red.

**Evidencia de dominio.** Identifica por separado la carga del vídeo y la de la pista. Explica por qué una ruta de subtítulos incorrecta puede afectar a la accesibilidad aunque la reproducción continúe.

## Referencias oficiales
- MDN — Contenido de vídeo y audio: https://developer.mozilla.org/es/docs/Learn/HTML/Multimedia_and_embedding/Video_and_audio_content
