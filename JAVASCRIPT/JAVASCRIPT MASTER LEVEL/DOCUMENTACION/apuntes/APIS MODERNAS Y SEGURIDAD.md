# GUÍA DE ESTUDIO — APIs Modernas, Observers y Seguridad Frontend

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** JavaScript Master Level  
**Objetivo:** Dominar Pointer Events, ResizeObserver, Clipboard, límites de Web Crypto y prácticas esenciales de seguridad frontend (XSS, fórmulas CSV, aislamiento de Service Workers).

## 1. Pointer Events vs Mouse/Touch

`pointerdown`, `pointermove` y `pointerup` unifican ratón, pantalla táctil y lápiz óptico bajo una sola API (`e.pointerId`, `e.pressure`).

## 2. ResizeObserver y MutationObserver

- `ResizeObserver`: detecta cambios de tamaño en un elemento concreto sin depender de `window.resize`.
- `MutationObserver`: observa inserciones o cambios de atributos en el DOM; desconecta siempre con `.disconnect()` cuando ya no se necesite.

## 3. Seguridad Frontend (reglas de oro)

1. **Nunca uses `eval()` ni `new Function()`** sobre entradas del usuario (por ejemplo, fórmulas de hojas de cálculo).
2. **Trata datos externos como texto** (`textContent`) para prevenir XSS.
3. **Al exportar CSV**, neutraliza celdas que inicien con `=`, `+`, `-`, `@` anteponiendo `'` si provienen de texto libre.
4. **Web Crypto (`crypto.subtle`)** sirve para hashes e integridad, pero nunca sustituye la autenticación en servidor.
5. **Service Workers:** registra con `scope` restringido a su propia carpeta para no interceptar otros módulos.
