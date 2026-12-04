# Guía de construcción — 01. Tarjeta de presentación

**Tecnología:** CSS · **Nivel:** Fundamentos · **Modalidad:** autónoma, sin conexión.
**Prerrequisitos:** HTML semántico y los siete módulos de Fundamentos CSS.

## Objetivo y entregables

Construir una tarjeta de perfil reutilizable, con tres variantes de color, sin Flexbox, Grid ni JavaScript. Usa perfiles ficticios. Entrega tu propia carpeta, no una modificación de la plantilla de la academia.

```text
tarjeta-presentacion/
├── index.html
├── style.css
└── evidencias.md
```

## Construcción guiada

1. Abre la carpeta en VS Code. Crea index.html con doctype, html lang="es", head, charset, viewport y title. Dentro de head enlaza style.css mediante link rel="stylesheet". Abre el HTML directamente en el navegador; Live Server es opcional.
2. Dentro de main añade un h1 que describa la página y un article con clase profile-card. El article representa una unidad independiente. Usa h2 para el nombre, p para cargo y biografía y un enlace a una sección de contacto ficticio del mismo documento. Si usas href="#contacto", crea una sección con id="contacto".
3. Añade una segunda tarjeta con las mismas clases y profile-card--coral. No repitas identificadores. Selecciona el componente por clase; limita las reglas del título al componente cuando corresponda.
4. Construye la caja: box-sizing: border-box, width: 100%, max-width: 20rem, margin: 1rem auto, padding: 1rem y border: 1px solid. Con raíz de 16px, el máximo declarado es 320px incluyendo relleno y borde. Si el espacio disponible es menor, width: 100% limita la caja a ese espacio.
5. Define una familia system-ui, sans-serif, texto base de 1rem e interlineado 1.6. Diferencia nombre y cargo mediante tamaño y peso. Mantén subrayado y foco nativo del enlace.
6. Define fondo oscuro y texto claro; añade radio y sombra. En las variantes modifica solo el fondo y el color del borde. Explica por qué una regla de variante de igual especificidad puede ganar al declararse después.
7. Crea la tercera tarjeta por tu cuenta y usa una biografía de varias líneas. Comprueba la fuente raíz, los valores calculados y las dimensiones a 320px, 768px y 1366px; amplía el zoom al 200%.
8. Prueba sin conexión, navega con Tab y verifica que no hay recursos locales ausentes. Anota qué corregiste y por qué.

## Solución de referencia y diagnóstico

- [Demostración publicada](../index.html).
- [Hoja educativa comentada línea por línea](../style.css).
- [Rúbrica ponderada](../rubrica.json).

La hoja educativa muestra la clase base y las variantes; sirve como referencia para tu propia hoja externa, no como dependencia adicional de la interfaz de la academia. Inspecciona el HTML de referencia, pero reconstruye el documento de entrega con la estructura mínima descrita arriba.

Si no carga el CSS, revisa href y el nombre de archivo; si una variante no cambia, inspecciona las reglas ganadoras; si la tarjeta desborda, comprueba ancho disponible, padding y box-sizing. No ocultes el problema con overflow:hidden ni con una altura fija para el texto.

## Evidencia por competencia

| Módulo | Entrega verificable |
|---|---|
| Introducción a CSS | Hoja externa vinculada y diagnóstico de carga |
| Selectores y combinadores | Clase base, selectores de descendiente y variantes sin efectos colaterales |
| Cascada, especificidad y herencia | Regla ganadora explicada y color heredado comprobado |
| Colores y unidades | Contraste y cálculo de rem con dos tamaños de raíz |
| Modelo de caja | Captura Box Model y cálculo de contenido/relleno/borde |
| Tipografía | Jerarquía, interlineado proporcional, respaldo y zoom |
| Fondos, bordes y sombras | Fondo sólido, radio y sombra; comparación antes/después |

## Modalidades semiguiada y autónoma

Semiguiada: añade una tercera variante sin copiar reglas de la clase base. Autónoma: diseña otra tarjeta para un perfil ficticio desde cero, explica decisiones y conserva las mismas siete competencias. La apariencia no tiene que ser idéntica a la referencia.

## Evaluación

Aplica la rúbrica de 100 puntos. Guarda capturas y una tabla con medidas, contraste y reglas ganadoras en evidencias.md. En la ficha del proyecto registra las comprobaciones que realmente realizaste. La autoevaluación y el resultado teórico no certifican por sí solos la entrega.
