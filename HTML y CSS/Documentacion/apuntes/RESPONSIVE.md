# 📱 Diseño Responsive — Guía Completa y Profesional (Versión Súper Extendida)

Autor: Fredy Leonardo Martinez Galeano

---

# 1️⃣ ¿Qué es el Diseño Responsive?

El **Diseño Web Responsive (RWD - Responsive Web Design)** es una metodología de desarrollo que busca que una interfaz web se adapte de forma fluida a distintos tamaños de pantalla, resoluciones, orientaciones y tipos de dispositivo (móvil, tablet, laptop, desktop, TV, etc.).  
El objetivo no es solo que “se vea bien en celular”, sino que el contenido sea **usable**, accesible y legible en cualquier contexto de visualización.

Un diseño responsive bien planteado ajusta:

- Layout (disposición de columnas, barras laterales, etc.).
- Tipografía (tamaños, alturas de línea, espaciados, contraste).
- Imágenes y multimedia (tamaños, formatos, recortes, densidad de píxeles).
- Navegación (menús, barras de herramientas, accesos rápidos).
- Interacciones táctiles (áreas táctiles, gestos, estados activos visibles).

Además, debe considerar:

- Jerarquía visual adaptable: qué se ve primero y qué puede ocultarse o colapsarse.
- Espaciados proporcionales que no se rompan al cambiar el ancho.
- Componentes escalables y reutilizables (botones, cards, secciones).
- Optimización de recursos (peso de imágenes, scripts, fuentes).
- Accesibilidad (tamaños mínimos tocables, contraste, soporte para zoom). 

---

# 2️⃣ Bloques y Multimedia Flexible

La base técnica del responsive es **no depender de valores rígidos** y preferir unidades relativas para que el contenido fluya según el ancho disponible.

## 🔹 Bloques Flexibles

Evita valores fijos en píxeles para contenedores principales.

### ❌ Incorrecto

```css
.container {
  width: 1200px;
}
```

Esto asume siempre un ancho mínimo de 1200px y rompe en pantallas más pequeñas.

### ✅ Correcto

```css
.container {
  width: 90%;
  max-width: 1200px;
  margin: auto;
}
```

Explicación:

- `width: 90%` → El contenedor se adapta al ancho disponible del viewport o del padre.
- `max-width: 1200px` → Evita que el contenido se expanda demasiado en pantallas muy grandes.
- `margin: auto` → Centra el contenedor horizontalmente en la página.

En layouts modernos también es común combinar esto con `display: flex` o `display: grid` para generar estructuras complejas que igual siguen siendo fluidas. 

### 📌 Unidades recomendadas

| Unidad | Uso                           |
|--------|-------------------------------|
| %      | Relativa al contenedor padre. |
| em     | Relativa al font-size del padre. |
| rem    | Relativa al font-size del `html` (root). |
| vw     | 1% del ancho del viewport.    |
| vh     | 1% del alto del viewport.     |


Notas importantes:

- `rem` es ideal para tipografía coherente en toda la app, porque todos los tamaños dependen de un único valor base.
- `vw` y `vh` permiten layouts que ocupan el ancho/alto completo de la ventana, útiles para secciones fullscreen o hero banners.

---

## 🔹 Multimedia Flexible

Las imágenes y videos también deben ser **flexibles**, para no desbordar su contenedor.

```css
img,
video {
  max-width: 100%;
  height: auto;
  display: block;
}
```

- `max-width: 100%` → Garantiza que la imagen nunca será más ancha que su contenedor.
- `height: auto` → Mantiene la proporción original, evitando distorsiones.
- `display: block` → Elimina espacios extra bajo la imagen (alineación de inline elements). 

En casos más avanzados puedes usar:

```css
img {
  object-fit: cover;   /* recorta para llenar el contenedor */
  object-position: center;
}
```

Esto es muy útil en banners o cards donde te importa más la composición visual que ver el 100% de la imagen. 

---

# 3️⃣ SRCSET y SIZES

Para optimizar imágenes en dispositivos con distintos anchos y densidades de pantalla se usa `srcset` y `sizes`.

```html
<img 
  src="imagen-800.jpg"
  srcset="imagen-400.jpg 400w,
          imagen-800.jpg 800w,
          imagen-1200.jpg 1200w"
  sizes="(max-width: 600px) 90vw, 800px"
  alt="Producto">
```

- `src` → Imagen por defecto, usada como fallback.
- `srcset` → Lista de versiones de la misma imagen con su ancho intrínseco (`400w`, `800w`, `1200w`).
- `sizes` → Le dice al navegador cuánto espacio (en CSS) ocupará la imagen en distintos anchos de viewport.

El navegador calcula qué archivo es más eficiente según:

- Ancho real que tendrá la imagen en el layout.
- Densidad de pixeles del dispositivo (1x, 2x, 3x).

Beneficios:

- Mejor rendimiento (descarga la imagen más pequeña necesaria).
- Menor consumo de datos en redes móviles.
- SEO mejorado al tener tiempos de carga más rápidos.

### 📌 Variante usando densidad (x)

```html
<img
  src="imagen-1x.jpg"
  srcset="imagen-1x.jpg 1x,
          imagen-2x.jpg 2x"
  alt="Icono">
```

Esto indica versiones para pantallas normales (1x) y pantallas retina/HD (2x).

---

# 4️⃣ Picture y Media (Art Direction)

El elemento `<picture>` permite cambiar **la composición** o incluso el **formato** de la imagen según el dispositivo, no solo el tamaño.

```html
<picture>
  <source media="(max-width: 600px)" srcset="banner-mobile.jpg">
  <source media="(max-width: 1024px)" srcset="banner-tablet.jpg">
  <source type="image/webp" srcset="banner-desktop.webp">
  <img src="banner-desktop.jpg" alt="Banner principal">
</picture>
```

Usos típicos:

- Mostrar un recorte vertical en móvil y uno horizontal en desktop.
- Cambiar el formato para optimizar (por ejemplo WebP en navegadores que lo soporten). 
- Cambiar una imagen de fondo compleja por una versión simplificada en pantallas pequeñas. 

Explicación:

- Cada `<source>` define una condición (`media` o `type`) y la imagen correspondiente.
- El navegador evalúa de arriba hacia abajo y usa la primera que cumpla la condición. 
- El `<img>` final actúa como fallback si ninguna condición se cumple.

---

# 5️⃣ Media Queries

Las **Media Queries** permiten aplicar CSS condicional según características del dispositivo o del entorno (ancho, alto, orientación, tipo de medio, preferencias de usuario, etc.).

### 📌 Media queries básicas por ancho

```css
@media (max-width: 768px) {
  .menu {
    flex-direction: column;
  }
}
```

- Se aplica cuando el viewport tiene un ancho máximo de 768px.
- Útil para reorganizar elementos cuando “bajamos” a tablet/móvil.

También puedes usar:

```css
@media (min-width: 1024px) {
  .layout {
    display: grid;
    grid-template-columns: 1fr 3fr;
  }
}
```

- Se aplica solo a partir de 1024px hacia arriba.

### 📌 Sintaxis típica

```css
@media screen and (min-width: 768px) and (max-width: 1024px) {
  /* estilos para tablet en orientación horizontal */
}
```

- `screen` → Tipo de medio (pantalla). 
- Operadores `and`, `not` y `only` permiten condiciones más expresivas. 

---

## 🖨 Media Query para Print (`@media print`)

Además de pantallas, CSS permite definir estilos específicos para **impresión**. 

```css
@media print {
  /* Quitar elementos que no tienen sentido en papel */
  nav,
  .sidebar,
  .boton-compra,
  .anuncio {
    display: none;
  }

  /* Ajustar tipografía y colores para impresión */
  body {
    font-size: 12pt;
    line-height: 1.4;
    color: #000;
    background: #fff;
  }

  a::after {
    content: " (" attr(href) ")";
    font-size: 10pt;
  }
}
```

Usos comunes:

- Ocultar menús, anuncios, carousels y elementos interactivos. 
- Asegurar texto oscuro sobre fondo claro para ahorrar tinta y mejorar legibilidad. 
- Añadir la URL de los enlaces como texto al lado, para que tengan sentido en papel. 

También puedes combinar tipos de medio:

```css
/* Estilos para pantalla */
@media screen {
  body {
    background: #0f172a;
    color: #e5e7eb;
  }
}

/* Estilos para impresión */
@media print {
  body {
    background: #fff;
    color: #000;
  }
}
```

Esto te permite tener una versión oscura en pantalla y una versión optimizada en impresora sin cambiar el HTML. 

---

## ⚙️ Otras media features útiles

Algunas media features modernas muy útiles:

```css
/* Orientación del dispositivo */
@media (orientation: landscape) { ... }

/* Usuario prefiere menos animaciones */
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none;
    transition: none;
  }
}

/* Usuario prefiere modo oscuro */
@media (prefers-color-scheme: dark) {
  body {
    background: #020617;
    color: #e5e7eb;
  }
}
```

Estas te permiten respetar preferencias de accesibilidad y del sistema operativo. 

---

# 6️⃣ Mobile First

El enfoque **Mobile First** implica diseñar y escribir CSS primero pensando en la experiencia móvil (pantallas pequeñas) y luego ir agregando mejoras para pantallas más grandes usando `min-width`.

```css
/* Estilos base: móviles por defecto */
.card {
  width: 100%;
}

/* Tablet en adelante */
@media (min-width: 768px) {
  .card {
    width: 50%;
  }
}

/* Desktop en adelante */
@media (min-width: 1024px) {
  .card {
    width: 33.33%;
  }
}
```

Ventajas:

- El CSS base suele ser más simple y ligero, ideal para móviles con menos recursos.
- Facilita el **progressive enhancement**: todos los dispositivos reciben algo funcional, los más grandes obtienen mejoras.
- Se alinea mejor con el uso real: el tráfico móvil suele ser mayoritario.

## 📌 Meta viewport (indispensable)

Para que el diseño responsive funcione bien en móviles, es clave el meta viewport. 

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

- `width=device-width` → Ajusta el ancho del viewport al ancho físico del dispositivo.
- `initial-scale=1.0` → Evita que la página se muestre alejada (zoom out) por defecto. 

Sin este meta, muchos móviles simulan un viewport de ~980px y tu CSS responsive no se comporta como esperas.

---

# 7️⃣ Feature Queries (`@supports`)

Las **Feature Queries** permiten verificar si el navegador soporta una característica específica de CSS (por ejemplo `display: grid`) antes de aplicar estilos que la usan.

```css
/* Layout base usando flexbox */
.layout {
  display: flex;
  flex-direction: column;
}

/* Mejora progresiva usando grid si está disponible */
@supports (display: grid) {
  .layout {
    display: grid;
    grid-template-columns: 1fr 3fr;
    gap: 1.5rem;
  }
}
```

Ventajas:

- Permite usar características modernas sin romper navegadores antiguos.
- Facilita estrategias de **progressive enhancement** claras.

También puedes combinar condiciones:

```css
@supports (display: grid) and (aspect-ratio: 16 / 9) {
  .video-wrapper {
    aspect-ratio: 16 / 9;
  }
}
```

Y usar `not`:

```css
@supports not (display: grid) {
  .layout {
    /* fallback cuando NO hay grid */
  }
}
```



---

# 8️⃣ Holy Grail Layout con Flexbox

El **Holy Grail Layout** es un layout clásico: header arriba, footer abajo, contenido principal al centro y sidebar(s) a los lados. Tradicionalmente era complejo con floats, pero con Flexbox se simplifica mucho. 

Estructura HTML básica:

```html
<body>
  <header>Header</header>
  <div class="container">
    <nav>Nav</nav>
    <main>Main content</main>
    <aside>Aside</aside>
  </div>
  <footer>Footer</footer>
</body>
```

Layout desktop con Flexbox:

```css
body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

header,
footer {
  background: #0f172a;
  color: #e5e7eb;
  padding: 1rem;
}

.container {
  flex: 1;
  display: flex;
}

nav {
  width: 200px;
}

main {
  flex: 1;
}

aside {
  width: 250px;
}
```

Adaptación responsive con media queries:

```css
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }

  nav,
  aside {
    width: 100%;
    order: 0;
  }

  main {
    order: 1;
  }
}
```

- En desktop, nav y aside quedan a los lados y main al centro.
- En móvil, todo se apila en una sola columna para maximizar legibilidad.

También puedes convertir el `nav` en un menú hamburguesa con JavaScript y CSS a partir de cierto breakpoint. 

---

# 9️⃣ Container Queries

Las **Container Queries** permiten aplicar estilos en función del tamaño de un contenedor específico, en lugar del tamaño del viewport completo.

```css
.card-container {
  container-type: inline-size; /* crea un contenedor consultable por ancho */
}

@container (min-width: 400px) {
  .card {
    display: flex;
    gap: 1rem;
  }
}
```

- `container-type: inline-size` → Habilita consultas por el ancho del contenedor.
- `@container (min-width: 400px)` → Aplica estilos solo si el contenedor tiene al menos 400px de ancho.

Ventaja clave:

- Un mismo componente (`.card`) puede adaptarse según dónde se inserte (sidebar estrecha, área principal ancha, modal, etc.), sin depender del tamaño total de la ventana. 

### 🔹 Contenedores nombrados y combinaciones

```css
.sidebar {
  container-name: sidebar;
  container-type: inline-size;
}

@container sidebar (max-width: 300px) {
  .widget {
    font-size: 0.875rem;
  }
}
```

También puedes combinar condiciones:

```css
@container (min-width: 400px) and (max-width: 800px) {
  .card {
    padding: 2rem;
  }
}
```



### 🔹 Unidades de Contenedor (`cqw`, `cqh`, `cqi`, `cqb`) y Shorthand `container`

Cuando defines un contenedor con el atajo `container: nombre / inline-size;`, puedes usar unidades relativas al tamaño de ese contenedor (no del viewport):

```css
.card-wrapper {
  container: card / inline-size;
}

.card__title {
  /* 5% del ancho del contenedor, limitado entre 1rem y 1.75rem */
  font-size: clamp(1rem, 5cqi, 1.75rem);
}
```

- `cqw` / `cqi`: 1% del ancho / tamaño inline del contenedor.
- `cqh` / `cqb`: 1% del alto / tamaño block del contenedor.

---

# 🔟 Nuevas Unidades de Viewport (`dvh`, `svh`, `lvh`) y Media Queries de Interacción

### 🔹 `svh`, `lvh` y `dvh` (Solución al bug de `100vh` en móviles)
En navegadores móviles (iOS Safari, Chrome Android), la barra de direcciones aparece y desaparece al hacer scroll, haciendo que `100vh` quede cortado o provoque saltos:

| Unidad | Significado | Cuándo usarla |
| :--- | :--- | :--- |
| `svh` (*Small Viewport Height*) | Alto mínimo con barras del navegador **visibles** | Hero sections que deben verse completas al cargar |
| `lvh` (*Large Viewport Height*) | Alto máximo con barras del navegador **ocultas** | Fondos decorativos a pantalla máxima |
| `dvh` (*Dynamic Viewport Height*) | Se adapta dinámicamente al mostrarse/ocultarse las barras | Layouts tipo app (`min-height: 100dvh`) y modales |

### 🔹 `@media (hover: hover)` y `(pointer: fine | coarse)`
Evita que los efectos `:hover` queden "pegados" tras tocar la pantalla en dispositivos táctiles, y agranda botones en pantallas táctiles:

```css
/* Solo aplica hover en dispositivos con cursor real (mouse/trackpad) */
@media (hover: hover) and (pointer: fine) {
  .btn:hover {
    transform: translateY(-2px);
  }
}

/* Aumenta el área táctil en pantallas táctiles (dedo) */
@media (pointer: coarse) {
  .btn {
    min-height: 44px;
    padding-inline: 1.25rem;
  }
}
```

---

# 1️⃣1️⃣ Buenas Prácticas y Errores Comunes

### ❌ Errores Comunes
1. **Usar `font-size: 4vw` sin `clamp()`:** En pantallas muy grandes el texto es gigante, en móviles ilegible y bloquea el zoom del usuario (`WCAG`). Usa siempre `clamp(1rem, 0.9rem + 1.5vw, 2rem)`.
2. **Usar `100vh` en lugar de `100dvh` o `100svh`:** Provoca scroll accidental o botones ocultos bajo la barra de navegación en móviles.
3. **Bloquear el zoom con `user-scalable=no` o `maximum-scale=1`:** Es una falla grave de accesibilidad.
4. **Diseñar breakpoints por marcas ("iPhone", "iPad"):** Diseña breakpoints donde el **contenido** lo necesite.

### ✅ Buenas Prácticas

Una estrategia **profesional** de diseño responsive suele seguir estas recomendaciones:

- Usar enfoque **Mobile First** con media queries de `min-width`.
- Definir pocos breakpoints pero bien justificados (en función del diseño, no de modelos de dispositivos específicos).
- Trabajar con un sistema de diseño basado en componentes usando **Container Queries** (`@container`, `cqi`).
- Optimizar imágenes (AVIF/WebP, `srcset`, `sizes`, `<picture>`, `loading="lazy"`).
- Evitar dependencias excesivas en valores fijos (anchos, alturas, font-size en px).
- Probar en dispositivos reales y en distintos navegadores, no solo en el inspector.
- Respetar preferencias del usuario: `prefers-reduced-motion`, `prefers-color-scheme`, `hover: hover`.
- Incluir estilos de impresión básicos mediante `@media print` para documentos que se esperan imprimir (facturas, reportes, artículos).
- Mantener el CSS organizado: agrupar por componentes, usar `@layer` y reutilizar variables (custom properties) para colores, espacios y tipografía.

---

# 📐 Funciones de Comparación (Modern CSS)

Permiten crear diseños ultra-flexibles con menos código y menos media queries.

### 🔹 clamp()
Define un valor mínimo, uno ideal y uno máximo. 
`font-size: clamp(1rem, 5vw, 2.5rem);`
*   Nunca será menor a 1rem.
*   Escalará con el 5% del ancho de pantalla.
*   Nunca superará los 2.5rem.

### 🔹 min() y max()
*   `width: min(90%, 600px);` -> Elige el valor más pequeño. Crea un contenedor que ocupa el 90% pero se detiene en 600px.
*   `width: max(20vw, 200px);` -> Elige el valor más grande. Útil para asegurar que un elemento siempre tenga un tamaño mínimo tocable.

---

# 💻 Responsive Design Mode (DevTools)

Para probar tus diseños, usa el **Device Toolbar** (`CTRL + SHIFT + M`):

1.  **Throttling:** Simula conexiones 3G o 4G lentas para ver cómo cargan tus imágenes pesadas en móviles.
2.  **Media Query Inspector:** Haz clic en las barras de colores que aparecen arriba para saltar directamente a los breakpoints definidos en tu CSS.
3.  **DPR (Device Pixel Ratio):** Simula pantallas Retina o de alta densidad para verificar la nitidez de tus imágenes con `srcset`.

---

# 🧱 Propiedades Lógicas (Logical Properties)

Indispensables para el responsive moderno y la internacionalización. En lugar de direcciones físicas (left/right), usamos el flujo del contenido.

| Tradicional | Lógica |
| :--- | :--- |
| `margin-left` / `margin-right` | `margin-inline-start` / `end` |
| `padding-top` / `padding-bottom` | `padding-block-start` / `end` |
| `width` / `height` | `inline-size` / `block-size` |

Esto asegura que si el sitio se traduce a un idioma que se lee de derecha a izquierda (como el árabe), los márgenes se inviertan automáticamente.

---

# 📌 Conclusión

El diseño responsive moderno combina de forma coherente:

- Layout fluido basado en unidades relativas.
- Imágenes optimizadas con `srcset`, `sizes` y `<picture>`.
- Media Queries bien pensadas, incluyendo `@media print` y preferencias de usuario.
- Enfoque Mobile First y meta viewport correctamente configurado.
- Componentización y, cada vez más, Container Queries para componentes realmente adaptables.

Dominar estos conceptos convierte el responsive en una **base obligatoria** para cualquier desarrollador frontend profesional. 
---

# Hoja de Trucos (Cheatsheet) — Diseño Responsivo

| Regla / Práctica | Propósito |
| :--- | :--- |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0">` | Imprescindible para escalar correctamente en móviles |
| Mobile First (`min-width`) | Diseña primero para móvil y escala hacia pantallas grandes |
| `@container (min-width: 400px)` + `cqi` | Adapta componentes al tamaño de su contenedor padre |
| `100dvh` / `100svh` / `100lvh` | Altos de viewport dinámicos, seguros ante barras móviles |
| `clamp(1rem, 0.9rem + 1.5vw, 2.25rem)` | Tipografía fluida accesible sin media queries |
| `@media (hover: hover)` / `(pointer: coarse)` | Evita hovers pegados en táctil y amplía áreas táctiles |
| `@media (prefers-color-scheme: dark)` | Respeta el tema oscuro del sistema operativo |
| `img { max-width: 100%; height: auto; }` | Evita que las imágenes desborden contenedores pequeños |

## Práctica interactiva recomendada
- Simula viewports y `clamp()` en **Ejercicio 12 — Responsive Media y Clamp** (`HTML y CSS/Ejercicios/08. Responsive Media y Clamp/index.html`).
