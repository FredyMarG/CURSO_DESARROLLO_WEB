# GUÍA DE ESTUDIO — APIs Modernas, Observers y Seguridad Frontend

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Avanzado · Material complementario posterior a M53

**Prerrequisitos:** DOM y eventos para Pointer Events, fundamentos de observadores para las secciones correspondientes y HTTP/seguridad del navegador. No se exige dominar todas estas APIs antes de practicar Fetch.  
**Objetivo:** Dominar Pointer Events, ResizeObserver, MutationObserver, Clipboard API, límites de Web Crypto y prácticas esenciales de seguridad frontend (prevención XSS, fórmulas CSV seguras y aislamiento de Service Workers).

## 1. Pointer Events vs Mouse y Touch

`pointerdown`, `pointermove` y `pointerup` unifican ratón, pantalla táctil y lápiz óptico bajo una sola API (`e.pointerId`, `e.pointerType`, `e.pressure`), evitando duplicar listeners.

```javascript
// Escucha unificada para ratón, toque y stylus sobre un lienzo.
const zona = document.querySelector('#lienzo');
zona?.addEventListener('pointerdown', (evento) => {
  // Captura el puntero para recibir pointermove aunque salga momentáneamente del borde.
  zona.setPointerCapture(evento.pointerId);
  console.log(`Tipo: ${evento.pointerType}, X: ${evento.clientX}, Presión: ${evento.pressure}`);
});
```

## 2. ResizeObserver y MutationObserver

- `ResizeObserver`: detecta cambios reales de tamaño en un elemento concreto sin depender de `window.resize`.
- `MutationObserver`: observa inserciones o cambios de atributos en el DOM; desconecta siempre con `.disconnect()` cuando ya no se necesite para evitar fugas de memoria.

```javascript
// Observa cambios de ancho de un contenedor adaptable.
const panel = document.querySelector('.panel-observado');
if (panel && 'ResizeObserver' in window) {
  const ro = new ResizeObserver((entradas) => {
    for (const entrada of entradas) {
      const ancho = Math.round(entrada.contentRect.width);
      panel.dataset.compacto = ancho < 420 ? 'true' : 'false';
    }
  });
  ro.observe(panel);
  // Al desmontar esta vista, deja de observar el panel.
  window.addEventListener('pagehide', () => ro.disconnect(), { once: true });
}
```

## 3. Seguridad Frontend (reglas esenciales)

1. **No uses `eval()` ni `new Function()` en el origen de la aplicación** sobre entradas del usuario (por ejemplo, fórmulas de hojas de cálculo); usa un analizador explícito o expresiones permitidas. El editor educativo de M53 ejecuta código explícitamente solicitado en un marco de origen aislado con conexiones restringidas; no es un aislamiento completo de recursos ni un entorno para ejecutar código desconocido.
2. **Trata datos externos como texto** (`textContent`) en lugar de `innerHTML` para prevenir XSS.
3. **Al exportar CSV**, neutraliza celdas que inicien con `=`, `+`, `-`, `@` anteponiendo `'` si provienen de texto libre.
4. **Web Crypto (`crypto.subtle`)** sirve para hashes e integridad en cliente, pero nunca sustituye la autenticación ni el secreto en servidor.
5. **Service Workers:** registra con `scope` restringido a su propia carpeta para no interceptar otros módulos.

## 4. Errores frecuentes, buenas prácticas y autoevaluación

- **Error frecuente:** olvidar `ro.disconnect()` o `mo.disconnect()` al desmontar vistas dinámicas.
- **Buena práctica:** comprobar soporte (`'ResizeObserver' in window`, `'clipboard' in navigator`) antes de invocar APIs modernas.
- **Autoevaluación:** ¿Por qué debes usar `textContent` en lugar de `innerHTML` al mostrar datos de usuario? (Porque evita que el navegador interprete cadenas como HTML o scripts ejecutables XSS).

## Referencias oficiales

- MDN Web Docs: Pointer Events, ResizeObserver, MutationObserver, Web Crypto API, Content Security Policy (CSP).
