# Matriz pedagógica HTML y CSS — alcance V1.0

Rol: IA pedagógica. Base: a60344b5aeebec4dc0dd93bef2aed03af5c2d98c. Alcance acordado en conversación del 2026-12-01. Git permanece cerrado. Esta matriz fija el itinerario, no certifica la implementación ni sustituye la verificación específica de fuentes.

| Módulo | Nivel | Competencias y contenidos | Evidencia práctica |
|---|---|---|---|
| M01 Introducción web | Fundamentos | Cliente-servidor, HTTP, DNS, URL, navegador, renderizado, VS Code, DevTools | Crear y servir una página mínima, inspeccionar una petición |
| M02 HTML básico | Fundamentos | Doctype, etiquetas, atributos, anidamiento, metadatos, comentarios, rutas, validación | Documento válido con rutas locales |
| M03 HTML semántico | Fundamentos | Encabezados, textos, listas, enlaces, landmarks, artículos, accesibilidad, SEO básico | Sitio semántico navegable por teclado |
| M04 Multimedia y tablas | Fundamentos | Imágenes, SVG básico, audio, vídeo, subtítulos, figure, iframe, tablas accesibles | Página multimedia y tabla con encabezados |
| M05 Fundamentos CSS | Fundamentos | Sintaxis, selectores, combinadores, cascada, especificidad, herencia, resets, variables básicas | Predecir y depurar estilos en conflicto |
| M06 Modelo de caja y unidades | Fundamentos | Padding, margin, border, box-sizing, dimensiones, unidades relativas, tamaños intrínsecos, colapso de márgenes | Calcular y comprobar dimensiones |
| M07 Tipografía y estilos visuales | Fundamentos | Font-face, pesos, line-height, alineación, colores, fondos, gradientes, sombras, contraste | Estilizar sitio personal |
| M08 Formularios accesibles | Intermedio | Inputs, labels, fieldset, legend, select, textarea, autocomplete, métodos HTTP, validación nativa | Formulario accesible sin JS |
| M09 Flujo y posicionamiento | Intermedio | Display, flujo normal, float, clear, position, stacking context, z-index, overflow, object-fit | Diagnosticar solapamientos |
| M10 Selectores avanzados | Intermedio | Pseudoclases, pseudoelementos, focus-visible, nth-child, is, where, has | Estados de componentes sin JS |
| M11 Flexbox | Intermedio | Ejes, dirección, wrap, flow, alineación, gap, grow, shrink, basis, order, shorthand, tamaños mínimos | Navegación y tarjetas flexibles |
| M12 Grid | Intermedio | Tracks, líneas, áreas, fr, repeat, minmax, auto-fit, auto-fill, grid implícito, subgrid, alineación | Composición bidimensional |
| M13 Responsive | Intermedio | Mobile first, breakpoints, media queries, srcset, sizes, picture, layouts fluidos | Sitio comercial adaptable |
| M14 CSS moderno y funciones | Avanzado | Custom properties, calc, min, max, clamp, @property, colores modernos, filtros, máscaras, clip-path | Componentes fluidos y temas |
| M15 Transformaciones y animaciones | Avanzado | Transform, transition, keyframes, timing, rendimiento, reduced-motion, animaciones CSS modernas | Animación con alternativa accesible |
| M16 Responsive avanzado | Avanzado | Container queries, unidades de contenedor y viewport, supports, propiedades lógicas, mejora progresiva | Componentes adaptables al contenedor |
| M17 Arquitectura CSS y Design Systems | Avanzado | BEM, nesting, cascade layers, tokens, componentes, temas, escalabilidad | Biblioteca de componentes |
| M18 Calidad y publicación | Avanzado | Validación, accesibilidad, compatibilidad, optimización, Core Web Vitals, hosting estático, HTTPS, despliegue | Publicar y verificar sitio estático |

## Progresión y evaluación

Evaluación 01 tras M07: sitio personal semántico y estilizado. Evaluación 02 tras M13: sitio comercial adaptable. Evaluación 03 tras M18: interfaz profesional publicada. Portafolio acumulativo M01–M18. Cada módulo incluye objetivos, prerrequisitos, guía, ejemplos comentados, laboratorio, ejercicios, pistas progresivas, soluciones separadas, aplicación, evaluación, resumen y referencias. No imponer cantidades arbitrarias. Aplicar AGENTS.md y Estándar Maestro V1.0.

## Migración

HTML básico → M02/M03/M08; HTML avanzado → M02/M03/M04/M08; CSS básico → M05/M06/M07; CSS avanzado → M05/M09/M10/M15/M17; Formularios → M08; Flexbox → M11; Grid → M12; Animaciones → M15; Funciones avanzadas → M14/M15/M16; Responsive → M13/M16; Hosting → M01/M18. Conservar rutas hasta verificar referencias. Separar APIs JavaScript (DOM, FormData, Intersection Observer, Web Animations, View Transitions mediante JS) como referencias a cursos posteriores, sin editar esos cursos ahora.

## Fuentes para verificación durante implementación

- https://developer.mozilla.org/en-US/curriculum/
- https://html.spec.whatwg.org/
- https://www.w3.org/Style/CSS/
- https://web.dev/learn/
- https://www.w3.org/TR/WCAG22/

Registrar por concepto la fuente específica, compatibilidad cuando corresponda, ejemplo probado y evidencia de competencia. No confundir índice de apuntes con cobertura acreditada. Los 18 módulos están planificados, ninguno certificado aún.

## Implementación

Primero estructura común basada en Git (HTML naranja, CSS azul, recursos locales, navegación y accesibilidad); después M01 modelo y validación antes de avanzar secuencialmente. Resolver HC-001–HC-014 de AUDITORIAS.md durante las fases correspondientes; HC-015/016 opcionales. Mantener portal aprobado y cursos posteriores intactos. Verificar CI del SHA exacto, pruebas locales y navegador antes de cerrar cada fase. No ampliar alcance sin aprobación.
