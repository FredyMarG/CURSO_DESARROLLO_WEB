# 24. Publicación web

Nivel: Avanzado. Prerrequisitos: módulos 01–23.

## Objetivo
Integra y publica un proyecto HTML/CSS con comprobaciones reproducibles.

## Conceptos
### Integración
Conserva HTML semántico, enlaza CSS externo y usa rutas relativas a cada archivo. Las rutas de url() en CSS se resuelven respecto a la hoja.

### Preparación
Comprueba mayúsculas, nombres, index.html y recursos locales. No publiques secretos ni rutas absolutas del equipo.

### Publicación
Usa el flujo Git/GitHub ya estudiado y configura hosting estático. Verifica la URL publicada con HTTPS, recursos y páginas secundarias.

### Entrega
Prueba escritorio, móvil, teclado, contraste y consola; conserva capturas, commit y lista de comprobaciones. El portafolio final será la base de JavaScript.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta" tabindex="0"><h2>Mi portafolio</h2><p>Ejemplo de aplicación CSS.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
.tarjeta {
  max-width: 40rem; /* Limita el ancho del contenido. */
  margin-inline: auto; /* Centra la caja. */
  padding: 1rem; /* Separa el contenido. */
  border: 1px solid #075985; /* Delimita el componente. */
  color: #0c4a6e; /* Mantiene contraste. */
}
```

4. Inspecciona el resultado en DevTools.
5. Copia las reglas a una hoja externa, publica un sitio de prueba y comprueba las rutas desde una página secundaria.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es La hoja CSS. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Respecto a qué archivo se resuelve una ruta relativa dentro de url() de una hoja externa?

Respuesta: La hoja CSS.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 24 · Rutas y verificación de un sitio estático](../../Laboratorios/Avanzado/24-lab-publicacion-web/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** las rutas relativas dentro de `url(...)` en un archivo `.css` se calculan desde la **dirección de la propia hoja CSS**, no desde el archivo HTML que la importó (igual que dar indicaciones desde la estación de tren, no desde tu casa).
- **Ejemplo comentado línea por línea:**
```css
/* Si la hoja vive en css/estilos.css y la fuente en assets/fuentes/outfit.woff2: */
@font-face {
  font-family: "Outfit";
  src: url("../assets/fuentes/outfit.woff2") format("woff2"); /* Sube desde css/ hacia la raíz. */
  font-display: swap;                                         /* Muestra respaldo mientras carga. */
}
```
- **Buenas prácticas, compatibilidad y errores frecuentes:** un error frecuente es escribir `url("/assets/...")` con barra inicial: en un sitio de proyecto en GitHub Pages (`usuario.github.io/repo/`), `/` apunta a la raíz del dominio y devuelve `404`; también revisa mayúsculas/minúsculas exactas porque los servidores Linux distinguen `Estilos.css` de `estilos.css`. **Hoja de consulta y solucionario:** `../` sube desde la carpeta del `.css`; verifica en *DevTools → Network* que CSS, fuentes e imágenes respondan `200 OK` bajo subruta HTTPS.
