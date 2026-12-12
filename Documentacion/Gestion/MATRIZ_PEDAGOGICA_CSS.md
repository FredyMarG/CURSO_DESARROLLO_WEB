# Matriz pedagógica — CSS

### Verificación inicial CSS-22-24 (2026-12-10)

| Módulo | Evidencia incorporada | Evidencia humana pendiente |
| --- | --- | --- |
| 22 | Chrome comparó los colores calculados y confirmó que ambas acciones conservan su destino. | Documentar contraste y foco en dos temas y un ejemplo propio. |
| 23 | Chrome comprobó que retirar la proporción elimina la reserva y desplaza el título. | Medir cobertura, red y calidad en una página propia. |
| 24 | Chrome verificó la resolución de la hoja bajo una subruta, el estilo calculado y el destino interno. | Reproducir la publicación autorizada y registrar su URL y revisión. |

### Verificación inicial CSS-19-21 (2026-12-10)

| Módulo | Evidencia incorporada | Evidencia humana pendiente |
| --- | --- | --- |
| 19 | Chrome comprobó la diferencia de pistas y su cambio al reducir solo el contenedor. | Medir el relleno con y sin unidades de contenedor. |
| 20 | Chrome comprobó el lado del borde y el fondo sólido al quitar la condición de mejora. | Probar el viewport dinámico en un navegador móvil real. |
| 21 | Chrome comprobó que la capa de variantes gana al ID y que una regla normal sin capa prevalece. | Refactorizar un componente propio y documentar sus estados. |

### Verificación inicial CSS-16-18 (2026-12-10)

| Módulo | Evidencia incorporada | Evidencia humana pendiente |
| --- | --- | --- |
| 16 | El giro cambia la silueta sin desplazar el texto vecino. | Comparar dos orígenes y registrar el resultado a 320 px. |
| 17 | Chrome comprobó la apertura del detalle y el nombre de la animación conforme a la preferencia activa. | Emular el modo reducido y recorrer con teclado. |
| 18 | Chrome identificó los efectos calculados y el fondo sólido al retirar la mejora condicional. | Comparar la legibilidad y el aspecto con y sin los efectos. |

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

Estado histórico de la propuesta de separación: inicialmente las rutas, actividades y evidencias estaban pendientes de implementación. Consultar las verificaciones posteriores de esta matriz para el estado vigente; la existencia de recursos no acredita por sí sola su funcionamiento ni el dominio del estudiante. Git permanece cerrado.

### Verificación inicial del bloque M01–M03 (2026-12-10)

| Módulo | Recursos localizados | Competencia reforzada | Evidencia pendiente |
| --- | --- | --- | --- |
| 01 | 12 secciones de presentación, guía, ejercicio 01 y laboratorio 01 | Distinguir reglas predeterminadas de las declaraciones de la hoja de autor y diagnosticar su carga | Comparar la hoja vinculada y desactivada en DevTools |
| 02 | 11 secciones de presentación, guía, ejercicio 02 y laboratorio 02 | Seleccionar descendientes, hijos y hermanos, y verificar el alcance mediante estilos calculados | Ejecutar el caso de borde de color incorrecto y la solución en navegador |
| 03 | 12 secciones de presentación, guía, ejercicio 03 y laboratorio 03 | Justificar qué valor resulta al volver al valor inicial de una propiedad o al origen anterior | Reproducir la comparación de pesos de un encabezado con DevTools |

El bloque tiene correcciones locales. Los resultados automatizados disponibles y la publicación pendiente se registran en [AUDITORIAS.md](AUDITORIAS.md#css-fund-01-03).

### Verificación inicial del bloque M04–M06 (2026-12-10)

| Módulo | Recursos localizados | Competencia reforzada | Evidencia pendiente |
| --- | --- | --- | --- |
| 04 | Presentación, guía, ejercicio y laboratorio 04 | Calcular unidades relativas a partir de la raíz y medir porcentajes respecto al contenedor | Capturar estilos calculados a dos tamaños de pantalla y comprobar contraste |
| 05 | Presentación, guía, ejercicio histórico de caja y laboratorio 05 | Calcular la caja en ambos modelos y deducir el efecto de un límite de ancho | Entregar tabla de medidas y captura de Box Model desde archivos propios |
| 06 | Presentación, guía, ejercicio y laboratorio 06 | Identificar la fuente dibujada y diagnosticar el cambio al respaldo | Reproducir carga y fallo con la fuente local y comparar la lectura ampliada |

### Verificación inicial del bloque M07–M09 (2026-12-10)

| Módulo | Evidencia incorporada | Evidencia pendiente |
| --- | --- | --- |
| 07 | Procedimiento para contrastar fondo de respaldo, sombra, dimensiones y foco en la tarjeta | Capturas y comprobación de contraste y teclado |
| 08 | Conceptos de tamaño intrínseco y Lab 08 con aislamientos comprobados en Chrome | Transferencia a un panel propio, prueba de teclado y zoom |
| 09 | Lab 09 con verificación en Chrome de referencia y solapamiento entre contextos | Resolver un contexto nuevo, documentar sus niveles y verificar navegación y zoom |

### Verificación inicial del bloque M10–M12 (2026-12-10)

| Módulo | Evidencia incorporada | Evidencia pendiente |
| --- | --- | --- |
| 10 | Lab 10 para comparar foco, estado marcado, posición estructural y decoración | Recorrido por teclado y transferencia a un formulario propio |
| 11 | Lab 11 con cálculo del espacio libre, reparto y salto de línea | Tabla de medidas y verificación del orden de foco en un portafolio |
| 12 | Lab 12 con medición de pistas vacías y ocupadas | Captura de una fila implícita y elección del patrón en un diseño real |

### Verificación inicial del bloque M13–M15 (2026-12-10)

| Módulo | Evidencia incorporada | Evidencia pendiente |
| --- | --- | --- |
| 13 | Lab 13 con tres resultados de la validación nativa comprobados en Chrome | Documentar el orden y foco por teclado y los mensajes del navegador |
| 14 | Lab 14 con cambio de una a dos columnas comprobado en Chrome | Justificar un nuevo punto de ruptura y comprobar contenido ampliado |
| 15 | Lab 15 con alcance, respaldo, registro y valores calculados | Reproducir sin registro y entregar la tabla de tres anchos |


## Contraste de Fundamentos — 2026-12-04

Se cotejaron las siete guías canónicas y las competencias aprobadas arriba. Las guías contienen ejemplos explicados, laboratorio reproducible, prácticas o solucionario y evidencias; cada módulo cuenta ahora con ejercicio y laboratorio independientes registrados. No se añade un temario nuevo.

| Competencia | Evidencia de documentación | Preguntas de evaluación | Proyecto integrador |
|---|---|---|---|
| 01 Introducción | Sintaxis, hoja externa, DevTools y diagnóstico de carga | 1, 12 | Vinculación y captura de carga |
| 02 Selectores | Tipos, clases, ID, atributos, combinadores y agrupación | 2, 13 | Clase base, alcance y variantes |
| 03 Cascada | Origen, importancia, orden, especificidad, valores globales y reset | 3, 4, 14 | Regla ganadora e herencia |
| 04 Colores y unidades | HEX/RGB/HSL/alfa, contraste, px/rem/em/%/viewport | 5, 6, 15 | Contraste y cálculo con dos raíces |
| 05 Modelo de caja | Dimensiones, border-box, min/max, colapso y medidas | 7, 8, 16 | Cálculo y captura Box Model |
| 06 Tipografía | Familia, fuente local, respaldo, pesos, interlineado y espaciado | 9, 17 | Jerarquía, zoom y respaldo |
| 07 Fondos y bordes | Respaldo, gradientes, radios, box/text-shadow y contornos | 10, 11, 18 | Fondo legible y comparación de sombra |

Proyecto: Tarjeta de presentación existente, ampliado con entrega desde cero, modalidades y rúbrica específica. Evaluación: 18 preguntas, mínimo 80 % y evidencia práctica independiente. No se sustituye la evidencia de dominio por el cuestionario ni se exige Flexbox, Grid o JS. Se preservan resultados históricos; repetir la evaluación ampliada permite obtener una calificación sobre 18 preguntas.

Validación: CI #899 aprobó navegador, incluidos los seis correctores CSS y siete laboratorios, e inventario; detectó dos anclas de ejemplos inexistentes y un contrato de centro demasiado general para Node. Se corrigen ambos problemas. El cierre de Fundamentos exige resultado del nuevo commit y no acredita por sí mismo dominio personal ni pruebas manuales que no se hayan realizado.

## Cobertura práctica, archivos históricos y protocolo Narrador de Windows (2026-12-10)

### Cobertura de ejercicios, laboratorios y presentaciones (`M01`–`M24`)

- **Presentaciones (`24/24`):** `M01`–`M03` (`10–12` diapositivas) y `M04`–`M24` ampliados en 2026-12-10 a `11–19` diapositivas por módulo (`M04`: 12, `M05`: 12, `M06`: 11, `M07`: 11, `M08`: 12, `M09`: 14, `M10`: 14, `M11 Flexbox`: 19, `M12 Grid`: 19, `M13`: 12, `M14`: 14, `M15`: 12, `M16`: 12, `M17`: 16, `M18`: 12, `M19`: 11, `M20`: 14, `M21 Arquitectura CSS`: 15, `M22`: 14, `M23`: 12, `M24`: 11), con código comentado, analogías, errores frecuentes, compatibilidad, referencias oficiales MDN/W3C y autoevaluación de 4 preguntas y 3 opciones.
- **Prácticas guiadas (`24/24`):** Escenarios propios registrados en `RESOURCES COURSE/config/courses.js` (`guidedLessons.css`) y montados mediante `AcademyGuidedLesson`.
- **Ejercicios independientes (`13` carpetas):** Todos incluyen 4 niveles progresivos de ayuda (`<details>`) y solución razonada separada:
  - Fundamentos (`7`): `01-primera-hoja-de-estilos`, `02-selectores-y-combinadores`, `03-cascada-y-herencia`, `04-colores-y-unidades`, `04. Box Model y Especificidad CSS`, `06-tipografia`, `07-fondos-bordes-y-sombras`.
  - Intermedio (`3`): `01. Reto Flexbox y Grid`, `05. Position y Z-Index`, `08. Responsive Media y Clamp`.
  - Avanzado (`3`): `06. Variables CSS y Modo Oscuro`, `07. Transiciones y Keyframes`, `09. Container Queries y Selector Has`.
- **Laboratorios independientes (`24/24`):** Uno por cada módulo (`01`–`24`), cada uno con entorno reproducible, editor/vista previa, restauración, `4`–`5` ayudas `<details>` y reto autónomo.
- **Proyectos integradores (`14/14`):** Todos cuentan con `rubrica.json` verificable (`4`–`5` criterios), guía de construcción, modalidades (guiada, semiguiada, autónoma) y solucionario.
- **Evaluaciones acumulativas (`3/3`):** Fundamentos (`18` preguntas, M01–M07), Intermedio (`14` preguntas, M08–M14), Avanzado (`20` preguntas, M15–M24).

### Clasificación de carpetas educativas históricas

Las carpetas heredadas (`CSS/Fundamentos/` ejemplos originales, `CSS/Intermedio/06. Flexbox/`, `07. Grid/`, `10. Responsive Design/`, y `CSS/Avanzado/` ejemplos originales) se **conservan intencionalmente** porque son referenciadas directamente desde las secciones de ejemplos originales de los módulos canónicos (la numeración puede variar tras la ampliación; verificar cada enlace antes de retirar recursos) como material de contraste histórico y laboratorio comparativo, sin interferir con el diseño de la academia (`academy.css`).

### Protocolo de verificación manual con Narrador de Windows (Pendiente humano)

Para completar la certificación humana de accesibilidad auditiva en Windows (`Win + Ctrl + Enter`), el propietario debe comprobar:

1. **Portada y Guía (`CSS/index.html` y `CSS/Documentacion/index.html`):** Verificar lectura del título principal, navegación por encabezados (`H`), estado de progreso y apertura/cierre de `<details>` en la guía del curso.
2. **Presentaciones (`M01`–`M24`):** Comprobar con `Tab` y flechas el anuncio del botón de avance/retroceso, la lectura de la barra de progreso, los `<details>` de ayuda y los anuncios `aria-live="polite"` de `.quiz-score` y `role="status"` de `.quiz-feedback`.
3. **Prácticas guiadas (`AcademyGuidedLesson`):** Verificar el anuncio del enunciado, la selección de opciones por teclado (`Enter`/`Espacio`), la retroalimentación inmediata y el botón de reinicio.
4. **Ejercicios y Laboratorios:** Probar la apertura secuencial de los 4 niveles de ayuda (`<details>`), el foco visible en el editor (`#labEditor`), los botones «Ejecutar» / «Restaurar» y el anuncio de resultado.
5. **Proyectos y Evaluaciones:** Verificar lectura de la rúbrica, envío de formulario de evidencias, cálculo de puntaje y reinicio de las 3 evaluaciones acumulativas.

## Conciliación con temario frontend del propietario — 2026-12-12

Base `16d5d994f6406cefafa609f8f7bff6d5dbbeacb8`. Bloques 4–10: introducción y estilos (01–10), posicionamiento y float/overflow (08–09), Flexbox (11), Grid (12), responsive (14), variables (15), flujo de escritura y propiedades lógicas (20), animaciones (17), optimización de imágenes (23 y HTML 14). Verificar operadores de rango de media queries, breakpoints por contenido (no tamaños universales), herramientas DevTools, recursos y prácticas.

| Proyecto solicitado | Ubicación propuesta por prerrequisitos | Alcance y decisión |
|---|---|---|
| Clon educativo Google | Tras posicionamiento (09), con mejora responsive tras 14 | Buscador visual, header/main/footer; sin envío de datos ni suplantación; variables avanzadas como ampliación tras 15 |
| Clon educativo Yahoo | Tras Flexbox (11) | Noticias, navegación, tendencias y footer; recursos originales/locales |
| Portafolio personal | Tras Flexbox y responsive (11–14), animaciones tras 17 | Contrastar y ampliar Portafolio editorial y Portafolio animado existentes antes de crear otro; incluir home, acerca de, habilidades, servicios, trabajos y contacto |
| Cafetería | Tras Grid (12), formularios y responsive (13–14) | Productos vendidos/nuevos, menú, galería, ubicación, grid areas y footer |

Conservar los proyectos existentes. Cada ampliación requiere resultado visual, guía, código comentado, rúbrica, rutas y pruebas; las propuestas no son implementaciones. No ampliar V1.0.
