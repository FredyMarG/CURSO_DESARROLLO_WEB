# GUÍA COMPLETA — FileReader API en JavaScript

> **Nivel:** Avanzado · Web APIs del navegador  
> **Objetivo:** Dominar el procesamiento asíncrono de archivos locales en el cliente mediante el objeto nativo `FileReader`, comprendiendo la lectura en texto plano (`readAsText`), la codificación en Base64 (`readAsDataURL`), el ciclo de vida de sus eventos de carga (`progress`, `loadend`) y su integración con interfaces dinámicas y la API de Drag & Drop.

# Conceptos Complementarios: `readAsArrayBuffer()`, `abort()` y Alternativas Modernas

### 1. Lectura binaria con `readAsArrayBuffer()` y cancelación con `abort()`
* **`reader.readAsArrayBuffer(file)`:** Lee archivos binarios crudos (audio, PDF, binarios) para procesarlos con `Uint8Array` o enviarlos a un Web Worker.
* **`reader.abort()`:** Si el lector está en `LOADING`, cancela la lectura, pasa a `DONE`, pone `result` en `null` y emite `abort`; `loadend` finaliza la operación cancelada salvo que otro manejador ya haya iniciado una nueva. Si no hay lectura en curso, no se emite un evento de cancelación.

### 2. Alternativas modernas más concisas (ES2020+)
Hoy en día, para casos simples, existen métodos directos sobre `File` / `Blob` que evitan crear un `FileReader`:
```javascript
// Leer texto moderno en una sola línea (Promesa)
const texto = await archivo.text();

// Vista previa instantánea de imagen/video sin codificar a Base64
const urlTemporal = URL.createObjectURL(archivo);
img.src = urlTemporal;
```
*(Recuerda liberar `URL.revokeObjectURL(urlTemporal)` cuando ya no necesites la vista previa).*

---

# Ejercicios

## Nivel 1
Escucha el evento `change` de un `<input type="file" id="input-txt">` y lee el contenido de un archivo `.txt` usando `FileReader.readAsText()`, mostrándolo en consola al terminar (`load`).

## Nivel 2
Lee una imagen seleccionada con `readAsDataURL()` y asígnala como `src` de una etiqueta `<img id="preview">`, validando primero que `archivo.type.startsWith("image/")` como filtro orientativo y manejando también el fallo de decodificación del elemento `img`.

## Nivel 3
Implementa un lector con seguimiento de progreso (`progress`) que actualice el porcentaje `Math.round((e.loaded / e.total) * 100)` en pantalla mientras lee un archivo grande, solo si `lengthComputable` y `total > 0`; si no hay progreso cuantificable, muestra un estado indeterminado.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
document.getElementById("input-txt").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => console.log(reader.result));
    reader.readAsText(file);
});
```

## Solución Nivel 2
```javascript
const previsualizarImagen = (file) => {
    if (!file.type.startsWith("image/")) return console.warn("No es una imagen");
    const reader = new FileReader();
    reader.onload = () => {
        document.getElementById("preview").src = reader.result;
    };
    reader.readAsDataURL(file);
};
```

## Solución Nivel 3
```javascript
const leerConProgreso = (file, barraEl) => {
    const reader = new FileReader();
    reader.addEventListener("progress", (e) => {
        if (e.lengthComputable && e.total > 0) {
            const pct = Math.round((e.loaded / e.total) * 100);
            barraEl.style.width = `${pct}%`;
        }
    });
    reader.readAsDataURL(file);
};
```

---

# Hoja de Trucos (Cheatsheet)

| Método / Evento | Propósito | Resultado |
| :--- | :--- | :--- |
| `readAsText(file)` | Lee archivos de texto/JSON/CSV | String en `reader.result` |
| `readAsDataURL(file)` | Codifica imágenes/medios en Base64 | Data URL lista para `src` |
| `readAsArrayBuffer(file)` | Lee bytes binarios crudos | `ArrayBuffer` |
| `progress` / `load` / `error` | Eventos del ciclo de lectura | Porcentaje, éxito o fallo |


---

## Alternativa Moderna con Promesas (`File` / `Blob` API)

Además de los eventos clásicos de `FileReader`, los navegadores modernos permiten leer archivos directamente con `async/await`:

```js
inputFile.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  // Validación previa de tipo y tamaño (máx 2 MB)
  if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
    alert('Solo imágenes menores a 2 MB');
    return;
  }

  // Para previsualizar imágenes es más rápido createObjectURL que DataURL
  const previewUrl = URL.createObjectURL(file);
  imgPreview.src = previewUrl;
  // Revoca previewUrl cuando retires o sustituyas la vista previa.
});
```

### Lectura directa de texto o binarios (dentro de una función `async`)
```js
const texto = await file.text();            // Reemplaza readAsText
const buffer = await file.arrayBuffer();    // Reemplaza readAsArrayBuffer
```

---

## ❌ Errores Comunes con FileReader

1. **Leer archivos enormes con `readAsDataURL()`:** Convierte a Base64 (cada tres bytes se codifican como cuatro caracteres Base64, además del prefijo y del coste de memoria de las cadenas) y puede bloquear la pestaña; usa `URL.createObjectURL(file)` para previsualizaciones de imagen/video.
2. **No liberar `ObjectURL` con `URL.revokeObjectURL()`:** Provoca fugas de memoria en SPAs si el usuario carga muchos archivos.
3. **No validar `file.type` ni `file.size`:** Confiar solo en `accept="image/*"` del HTML no impide que el usuario seleccione cualquier archivo.
4. **Intentar leer `reader.result` de forma síncrona:** La lectura es asíncrona: antes de `load` el resultado no está disponible. Después de una lectura exitosa permanece en `result` hasta otra lectura o una cancelación que lo limpie. `await reader.readAsText(file)` no espera la lectura: el método retorna `undefined`; usa los eventos o una promesa de `Blob.text()`.

---

## ✅ Buenas Prácticas

- Usa `URL.createObjectURL(file)` para vistas previas multimedia y `await file.text()` para JSON/CSV/TXT.
- Muestra barras de progreso usando `reader.onprogress` (`e.loaded / e.total`) para archivos pesados.
- Maneja siempre `reader.onerror` y `reader.onabort` para notificar fallos de permisos o cancelaciones.

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA COMPLETA — FileReader API en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Eventos y archivos.

Lee un texto y compara result antes de la lectura y durante load.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Antes vale null. En load contiene el texto si la lectura tuvo éxito.


## Alcance y laboratorio de diagnóstico

**Prerrequisitos:** eventos del DOM, promesas y manejo de errores, Blob/File, Drag & Drop (módulo anterior). **Objetivos:** escoger representación de bytes, distinguir lectura de decodificación y controlar la vida útil del dato local.

El navegador no entrega acceso arbitrario al disco: el usuario selecciona un archivo o lo suelta. `FileReader` inicia operaciones asíncronas sobre `File` o `Blob`; `result` es texto, Data URL o `ArrayBuffer` según el método. Cuando `readyState` es LOADING no puede iniciar otra lectura con el mismo lector; tras DONE sí puede reutilizarlo. Para lecturas independientes en paralelo se usa un lector por archivo. El MIME y la extensión orientan la elección, pero no verifican que el medio se pueda decodificar. Los nombres y contenidos de archivo se presentan con `textContent`, no con `innerHTML`.

```javascript
// Ejecuta en la consola del navegador. El Blob es local y no contiene datos personales.
const archivo = new Blob(["<b>hola</b>"], {type:"text/plain"});
const lector = new FileReader();
lector.addEventListener("loadstart", () => console.log("Inicio", lector.readyState));
lector.addEventListener("progress", e => {
    if (e.lengthComputable && e.total > 0) console.log(Math.round(e.loaded/e.total*100));
});
lector.addEventListener("load", () => console.log("Texto literal:", lector.result));
lector.addEventListener("error", () => console.log("Fallo:", lector.error?.name));
lector.addEventListener("abort", () => console.log("Cancelada"));
lector.addEventListener("loadend", () => console.log("Fin de operación", lector.readyState));
lector.readAsText(archivo);
```

Comprueba que el texto conserva las etiquetas como datos. En una segunda ejecución, llama a `lector.abort()` inmediatamente después de iniciar la lectura (si está LOADING). Observa que terminar no es lo mismo que haber leído con éxito. No uses un temporizador como garantía de cancelación: un archivo pequeño puede terminar antes. `progress` no garantiza pasos intermedios ni precisión fija del tiempo; no hay upload al servidor.

**Prueba de concurrencia:** abre las arenas de File Reader, elige dos archivos de texto seguidos, después pulsa el demo. Solo la selección vigente debe modificar la vista. En la lista múltiple, inicia un lote y pulsa Limpiar; no deben reaparecer resultados antiguos. Introduce un fichero cuyo texto sea `<img src=x onerror=alert(1)>`: el visor muestra caracteres, nunca markup. El límite de 20 MiB en total por lote y 20 archivos es una decisión didáctica, no una limitación universal de la API.

**Reto y evaluación:** elige entre `file.text()` (texto simple), `FileReader` (eventos de progreso/abort) o URL de objeto (vista multimedia sin recodificar). Justifica memoria, errores y cancelación. Si sustituyes una URL de objeto libera la anterior al retirar la vista; no confíes en `loadend` para acreditar éxito ni decodificación. En la práctica File Reader vinculada se implementa lectura, último archivo y revocación.

Referencias: [W3C File API](https://www.w3.org/TR/FileAPI/), [MDN FileReader loadend](https://developer.mozilla.org/en-US/docs/Web/API/FileReader/loadend_event), [abort](https://developer.mozilla.org/en-US/docs/Web/API/FileReader/abort) y [revocación de URL](https://developer.mozilla.org/en-US/docs/Web/API/URL/revokeObjectURL_static).

## Modelo mental y ayudas del reto

Imagina una solicitud en una biblioteca: entregar la ficha del libro (un File o Blob) no significa que ya tengas el contenido. La ficha identifica bytes seleccionados; el lector tramita la operación de forma asíncrona y anuncia el desenlace. El flujo real es:

```text
EMPTY (0) → readAsText / readAsDataURL / readAsArrayBuffer → LOADING (1)
  loadstart → progress (puede no haber eventos intermedios)
  ├─ load  → resultado disponible
  ├─ error → reader.error indica el motivo
  └─ abort → resultado descartado
DONE (2) → loadend si no se inició una lectura nueva en los manejadores
```

**Caso real:** un gestor de recibos acepta un CSV de muestra y genera una previsualización; otro archivo seleccionado reemplaza al anterior. No se modifica el archivo original ni se sube a un servidor por leerlo. No confíes en el nombre, MIME ni contenido para autorizar una operación.

**Pistas progresivas del reto autónomo:** (1) Representación y estado son conceptos separados; una selección pudo quedar obsoleta. (2) Usa un contador de solicitud, `FileReader`, `load`/`error` y `abort`, o `Blob.text()` si no necesitas eventos. (3) Incrementa el contador antes de iniciar una nueva lectura, captura su valor y actualiza el DOM solo cuando siga siendo el vigente; cancela la operación anterior si admite cancelación. (4) Contrasta con el ejemplo razonado del laboratorio; la versión siguiente utiliza promesas para texto, no promete abortar la lectura de `Blob.text()`:

```javascript
let revision = 0;
async function mostrarTexto(archivo, salida) {
    const actual = ++revision; // Invalida todas las solicitudes anteriores.
    salida.textContent = "Leyendo…";
    try {
        const texto = await archivo.text();
        if (actual === revision) salida.textContent = texto;
    } catch (error) {
        if (actual === revision) salida.textContent = "No se pudo leer: " + error.name;
    }
}
```

Ejecuta en navegador con dos Blob de texto y un elemento de salida. Comprueba que vence la segunda llamada, aunque la primera termine después. Cambia el orden y predice la salida. La solución evita inyección de marcado, no cancela las promesas anteriores ni verifica el formato CSV; ambas responsabilidades son independientes. Si necesitas cancelación o progreso en bytes elige FileReader y conserva asimismo el control de vigencia.

**Resumen:** File/Blob representan datos; FileReader informa resultados asíncronos; una URL de objeto sirve para previsualizar sin convertir a Base64; la decodificación multimedia, la validez de un formato y la seguridad del contenido requieren comprobaciones independientes.
