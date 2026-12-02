# Matriz pedagógica — CSS

Rol: IA pedagógica. Propuesta de itinerario para separación autorizada; pendiente de contraste individual con fuentes oficiales y de validación de implementación. Estándar Maestro V1.0 intacto. Ningún módulo se declara cerrado por esta matriz.

| Nº | Nivel | Módulo | Conceptos | Prerrequisito | Evidencia de dominio |
|---|---|---|---|---|---|
| 01 | Fundamentos | Introducción a CSS | sintaxis, reglas, vinculación, DevTools, estilos del navegador | HTML aprobado | Vincular y depurar hoja externa |
| 02 | Fundamentos | Selectores y combinadores | tipo, clase, ID, atributo, descendiente, hijo y hermanos | 01–01 | Seleccionar elementos sin efectos colaterales |
| 03 | Fundamentos | Cascada, especificidad y herencia | origen, importancia, orden, especificidad, inherit/initial/unset/revert, reset | 01–02 | Predecir y resolver conflictos |
| 04 | Fundamentos | Colores y unidades | hex, RGB, HSL, alfa, px, %, em, rem, viewport y contexto | 01–03 | Comparar unidades y contraste |
| 05 | Fundamentos | Modelo de caja | content, padding, border, margin, box-sizing, dimensiones, min/max, colapso | 01–04 | Calcular cajas y verificar medidas |
| 06 | Fundamentos | Tipografía | familias, fuentes locales, font-face, pesos, line-height, espaciado y legibilidad | 01–05 | Crear jerarquía tipográfica |
| 07 | Fundamentos | Fondos, bordes y sombras | background, gradientes, border-radius, box/text-shadow | 01–06 | Estilizar tarjetas sin afectar semántica |
| 08 | Intermedio | Flujo y display | block, inline, inline-block, none, visibility, float/clear, overflow, tamaños intrínsecos | 01–07 | Diagnosticar flujo y desbordamiento |
| 09 | Intermedio | Posicionamiento | static, relative, absolute, fixed, sticky, containing block, z-index y stacking context | 01–08 | Corregir solapamientos |
| 10 | Intermedio | Pseudoclases y pseudoelementos | hover, focus-visible, checked, nth-child, is, where, not, has, before/after, especificidad | 01–09 | Construir estados accesibles |
| 11 | Intermedio | Flexbox | ejes, wrap, alineación, gap, basis/grow/shrink, order y mínimos | 01–10 | Navegación y tarjetas flexibles |
| 12 | Intermedio | Grid | tracks, líneas, fr, repeat, minmax, áreas, implícito, auto-placement, auto-fit/fill, subgrid | 01–11 | Maquetar panel bidimensional |
| 13 | Intermedio | Estilos de formularios | controles nativos, estados de validación, accent-color, focus y mensajes | 01–12 | Formulario accesible estilizado |
| 14 | Intermedio | Responsive Design | mobile first, media queries, breakpoints por contenido, imágenes fluidas, object-fit, Flex/Grid | 01–13 | Sitio comercial adaptable |
| 15 | Avanzado | Variables y funciones CSS | custom properties, fallback, alcance, calc/min/max/clamp, @property | 01–14 | Crear escala fluida y tokens |
| 16 | Avanzado | Transformaciones | translate, rotate, scale, skew, origin, 3D y perspective | 01–15 | Componente transformado sin romper layout |
| 17 | Avanzado | Transiciones y animaciones | transition, timing, keyframes, animation, reduced-motion y rendimiento | 01–16 | Animación con alternativa accesible |
| 18 | Avanzado | Filtros, máscaras y efectos | filter, backdrop-filter, clip-path, mask, degradación progresiva | 01–17 | Efecto visual con respaldo |
| 19 | Avanzado | Container Queries | container-type/name, consultas de tamaño, unidades de contenedor | 01–18 | Tarjeta adaptable al contenedor |
| 20 | Avanzado | CSS moderno | colores modernos, color-mix, propiedades lógicas, viewport dinámico, @supports, funciones y compatibilidad | 01–19 | Mejorar componente con fallback |
| 21 | Avanzado | Arquitectura CSS | organización, BEM, nesting, @layer, alcance y mantenimiento | 01–20 | Refactorizar hojas sin regresiones |
| 22 | Avanzado | Design Systems | tokens, temas, escalas, componentes, estados y documentación | 01–21 | Biblioteca reutilizable accesible |
| 23 | Avanzado | Rendimiento y calidad | DevTools, compatibilidad, contraste, fuentes, imágenes, Core Web Vitals y validación | 01–22 | Auditar y optimizar interfaz |
| 24 | Avanzado | Publicación web | integración HTML/CSS, rutas, hosting estático, HTTPS y pruebas en producción | 01–23 | Publicar portafolio profesional |

## Evaluaciones y práctica

Evaluación acumulativa al finalizar cada nivel (7, 14, 24); teoría más evidencia práctica reproducible. Cada fila exige guía, presentación, laboratorio, ejercicios con cuatro niveles de ayuda, aplicación a proyecto guiado/semiguiado/autónomo y evaluación vinculada a competencias. Cantidades según cobertura, no cuotas. Accesibilidad desde el primer módulo. No exigir JS, Python ni backend. CSS reutiliza el proyecto final de HTML. Las características de compatibilidad limitada son ampliaciones con respaldo, no prerrequisitos obligatorios.

## Fuentes para contraste durante implementación

- https://developer.mozilla.org/en-US/docs/Learn_web_development
- https://html.spec.whatwg.org/
- https://www.w3.org/Style/CSS/
- https://www.w3.org/TR/WCAG22/
- https://web.dev/learn/

## Estado

Rutas, actividades y evidencias propuestas; todavía no implementadas ni verificadas. Conservar matriz combinada e inventario como referencia de migración hasta completar la separación. Git permanece cerrado.
