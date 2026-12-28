# Guía de construcción — 09. Mini E-Commerce

**Tecnología:** JavaScript · **Nivel:** Intermedio

## Objetivos y prerrequisitos

Construye un catálogo de seis productos tecnológicos con búsqueda, categorías, orden por precio, reserva de stock en el carrito y resumen de compra simulada. Distingue estado, vista, cálculo y almacenamiento local. No es una tienda real: no cobra dinero, no tiene servidor ni inventario global.

Prerrequisitos: [arreglos](../../../Documentacion/apuntes/Fundamentos/ARRAYS.md), [métodos](../../../Documentacion/apuntes/Fundamentos/ARRAYS_METHODS.md), [objetos](../../../Documentacion/apuntes/Fundamentos/OBJETOS%20Y%20DESESTRUCTURACION.md), [funciones](../../../Documentacion/apuntes/Fundamentos/FUNCIONES.md), [DOM](../../../Documentacion/apuntes/Fundamentos/DOM.md) y [eventos](../../../Documentacion/apuntes/Intermedio/EVENTOS.md). El adaptador de [JSON](../../../Documentacion/apuntes/Intermedio/DATOS%20ESTRUCTURADOS%20%28JSON%29.md) y [LocalStorage avanzado](../../../Documentacion/apuntes/Avanzado/LOCALSTORAGE.md) ya está suministrado: estudia primero el carrito en memoria.

## Archivos y estado

- [index.html](../index.html): filtros, catálogo, carrito, cupón y mensajes.
- [app.js](../app.js): catálogo, validación, estado, eventos, renderizado y persistencia; clave histórica `curso_mini_ecommerce_cart_v1`.
- Ilustraciones: [teclado](../img/teclado.svg), [mouse](../img/mouse.svg), [monitor QHD](../img/monitor-qhd.svg), [monitor curvo](../img/monitor-curvo.svg), [SSD NVMe](../img/ssd-nvme.svg), [SSD externo](../img/ssd-externo.svg).
- [Rúbrica](../rubrica.json) y [CSS global](../../../../RESOURCES%20COURSE/css/academy.css).

Los productos tienen ID estable, nombre, precio entero en USD, stock de ejemplo y categoría. Al añadir una unidad, el stock mostrado baja, pero el catálogo original no cambia. Retirar la unidad libera esa reserva temporal. El carrito guarda una selección, no es fuente de precios ni disponibilidad fiables. Al restaurar, se validan IDs y cantidades, se agrupan duplicados y se recuperan nombre, imagen y precio desde el catálogo.

## Modalidad guiada

En Git Bash, en una copia separada:

```bash
mkdir -p "JAVASCRIPT/Proyectos/Mini Ecommerce/documentacion" "JAVASCRIPT/Proyectos/Mini Ecommerce/img"
cd "JAVASCRIPT/Proyectos/Mini Ecommerce"
touch index.html app.js rubrica.json documentacion/01-guia-construccion.md
```

1. Declara el catálogo con IDs únicos y cantidades enteras. Copia las seis ilustraciones desde el proyecto. Crea una función que reste a cada stock las unidades del carrito; nunca muestres números negativos.
2. Filtra una copia a partir de categoría y texto. Ordena únicamente el resultado, no el catálogo base.
3. Usa un manejador por contenedor y `closest()` para identificar botones aun al pulsar sus iconos. Mantén una fila por ID, incrementa solo hasta stock disponible, elimina al llegar a cero o pulsar eliminar.
4. Deriva unidades y subtotal con reduce. El cupón DEV10 aplica 10 %, redondeado al dólar entero; resta descuento, calcula un IVA simulado de 19 % sobre esa base (redondeado) y suma el resultado. El curso no implementa cálculo fiscal real.
5. Construye elementos DOM con texto y propiedades, no con datos almacenados interpolados en HTML. Tras reconstruir un botón enfocado, restaura el foco al equivalente disponible o al control de cantidad/búsqueda.
6. Guarda el carrito después de modificarlo. Captura JSON inválido, objetos en vez de listas y cantidades inválidas. Si hay registros incompatibles, recupera unidades admisibles en memoria y conserva el original sin escribir; informa de la sesión. Si falla la escritura, conserva el estado en memoria. La vista, los filtros y el cupón no escriben el carrito. Vaciar reinicia la compra y el cupón; finalizar simula confirmación y restablece stock. No se conserva el cupón entre recargas.

### Ejemplo reproducible en consola

```javascript
const carrito = [{precio: 89, cantidad: 2}, {precio:54,cantidad:1}];
const subtotal = carrito.reduce((total,item)=>total+item.precio*item.cantidad,0);
const descuento = Math.round(subtotal*0.10);
const base = subtotal-descuento;
const iva = Math.round(base*0.19);
console.log(subtotal, descuento, iva, base+iva); // 232 23 40 249
```

| Caso | Resultado esperado |
| --- | --- |
| Dos teclados y un mouse, DEV10 | 3 unidades, subtotal 232, descuento 23, IVA 40, total 249 USD |
| Añadir sexto teclado | Impedido; máximo 5 |
| Retirar última unidad | Fila eliminada y stock recuperado |
| Búsqueda de nombre inexistente | Mensaje vacío |
| Pantallas, orden ascendente | 279 antes de 420 |
| Guardar carrito y recargar | Unidades válidas recuperadas, cupón sin aplicar |
| JSON null, objeto, ID inexistente o cantidad negativa | Arranque válido; recupera unidades admisibles y conserva copia original sin sobrescribir |
| Alterar precio u HTML del nombre en localStorage | Se recupera el producto original en memoria; no se confía en el precio ni HTML |
| Vaciar o simular compra | Carrito vacío, descuento 0, stock original |

## Modalidad semiguiada

- **Concepto:** la vista es una proyección del catálogo y carrito, no el estado principal.
- **Herramienta:** filter, sort, find, reduce, Map, JSON, closest y textContent.
- **Procedimiento:** validar entrada → comprobar stock → transición → persistir → recalcular → renderizar y restaurar foco.
- **Solución razonada:** [app.js](../app.js). No uses HTML interpolado para cadenas externas; no copies el precio proporcionado por el almacenamiento.

## Modalidad autónoma

Reconstruye filtros combinados, stock, carrito, cupón y persistencia con los mismos seis productos. Adjunta pruebas con predicciones y resultados. Rúbrica: lógica y límites 35; DOM/eventos/estado/foco 25; recuperación y feedback 20; documentación/código, consola, enlaces y 320, 375, 390, 768, 1024, 1366 y 1920 px 20. Comprueba teclado y lectura de controles. No requiere servicio, base de datos ni pagos.

## Resumen y fuentes

[Array.reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce), [Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat), [Element.closest](https://developer.mozilla.org/en-US/docs/Web/API/Element/closest), [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).
