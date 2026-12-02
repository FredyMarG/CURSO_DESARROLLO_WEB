# Plantilla Maestra del Curso (`RESOURCES COURSE/plantilla/`)

Carpeta centralizada y reutilizable para crear **cualquier curso, módulo, centro de documentación o ejercicio nuevo** manteniendo el 100% del diseño, navegación, temas y optimización del proyecto.

---

## Contenido de la plantilla

| Archivo | Para qué sirve |
|---|---|
| `modulo-template.html` | Base de diapositivas adaptable a las competencias (Portada, Teoría, Buenas Prácticas, Simulador, Quiz y Laboratorio) |
| `documentacion-template.html` | Lector de **3 columnas** con tablas, `<ol>`, Mermaid, búsqueda y `docs-switcher.js` |
| `guia-apuntes-template.md` | Estructura estándar de cada guía Markdown (Teoría, Analogía + Mermaid, pruebas apropiadas al nivel, Ejercicios y Checklist) |
| `ejercicio-template.html` | Base limpia para ejercicios o proyectos conectados a `exercises/ejercicios-neon.*` |
| `docs-data-generator.js` | Script CLI para generar `docs-data.js` automáticamente desde `apuntes/*.md` |
| `slides-engine.css/js` | Motor compartido de diapositivas, quiz, copia de código y laboratorio en vivo |
| `course-polish.css/js` | Temas neón, barra superior/inferior, retos prácticos, favicon temático y enlace `?doc=` |
| `docs-switcher.js` | Selector cruzado, barra de lectura, ScrollSpy, Modo Enfoque, `↑ Subir`, atajos `/` / `Ctrl+K` y numeración uniforme `01.` / `01.1` |
| `course-layout.css` | Superficies, tarjetas, campos, foco de teclado y categorías compartidas para índices y presentaciones |
| `course-deck.js` | Navegación y avance para presentaciones nuevas con láminas en HTML. Conserva los registros anteriores. |
| `curso-index-template.html` | Modelo de índice con ruta separada, tarjetas numeradas y accesos a recursos auxiliares |

---

## Cómo crear un curso nuevo en 5 pasos

1. **Crear la estructura del curso:**
   ```text
   NUEVO_CURSO/
   ├── Modulo01/index.html              (copia de modulo-template.html)
   └── Documentacion/
       ├── index.html                   (copia de documentacion-template.html)
       ├── docs-data.js                 (generado con docs-data-generator.js)
       └── apuntes/
           └── 01_TEMA.md               (copia de guia-apuntes-template.md)
   ```
2. **Generar `docs-data.js` automáticamente:**
   ```powershell
   node "RESOURCES COURSE/plantilla/docs-data-generator.js" NUEVO_CURSO/Documentacion
   ```
3. **Registrar el curso en `course-polish.js`:**
   - Añadir su configuración en `courseMeta`, sus carpetas en `COURSE_MODULES` y el mapa `?doc=` si aplica.
4. **Registrar el visor en `docs-switcher.js`:**
   - Añadir la nueva entrada en `DOC_CENTERS` y su color en `THEME_BY_ID`.
5. **Publicar en el portal (`index.html` y `RESOURCES COURSE/portal/app.js`):**
   - Agregar el paso en `.learning-path`, el botón en `.toolbar` y las tarjetas numeradas (`01.`, `02.`, ...) en `modules`.

## Adoptar el estándar en un curso

1. Copia `curso-index-template.html` como `index.html` del curso. Ajusta las rutas del CSS y del script compartidos a `../RESOURCES COURSE/plantilla/`. La ruta de aprendizaje explica primero las dependencias. La lista de módulos solo contiene módulos, en orden consecutivo. Documentación, ejercicios, laboratorios, proyectos y evaluaciones se enlazan desde la navegación.
2. Clasifica cada módulo con `Fundamentos`, `Intermedio` o `Avanzado`. Usa `class="course-level"` y `data-level` con el nombre en minúsculas. Incluye motivo, requisitos previos, primer ejemplo, práctica y siguiente paso en su presentación. La cantidad de láminas pertenece al contador de la presentación.
3. Prepara dos recursos por módulo. La presentación introduce y permite predecir. La guía Markdown explica mecanismos, casos límite, alternativas, laboratorio y solucionario. Relaciónalos con enlaces en ambos sentidos y regenera el paquete de datos. En presentaciones nuevas se puede usar `course-deck.js` con el patrón de los módulos avanzados de Git.
4. Para un ejercicio, abre una carpeta propia y declara la competencia y su requisito. Comprueba el resultado, separa pistas de la solución y permite recuperar el estado inicial. Registra el ejercicio y su guía de referencia en el catálogo con un identificador estable.
5. Para un proyecto, crea su punto de entrada, separa el modelo de la interfaz si la complejidad lo justifica y enlaza la guía de construcción. Define pruebas de resultado, accesibilidad y funcionamiento local. Los proyectos del curso Git se pueden practicar sin aprender JavaScript antes; la construcción de su simulador es un recurso de ingeniería para más adelante.
6. Comprueba enlaces, catálogo, sintaxis y pruebas desde el README raíz. Prueba en navegador que cada módulo abre su guía, conserva progreso y que los controles se pueden usar con teclado. Mantén los estilos nuevos en componentes optativos para que otros cursos los adopten en su fase.

El índice puede leer avance mediante `data-course-progress`. El valor es la misma ruta que identifica el módulo en el portal. Mantén esa clave aunque cambie el título. Los lectores pueden completar una presentación, mientras que una competencia solo se verifica al cumplir su práctica.

## Componentes de academia reutilizables

- `academy-card-labels.css`: tipografía local, cabeceras, iconos, descripciones y cápsulas.
- `academy-portal.css`: índices, superficies, navegación, tarjetas y estados planificados.
- `academy-practice.css`: presentación de ejercicios, laboratorios, proyectos y evaluaciones.

Las clases `academy-*` son alias reutilizables de las clases históricas `hc-*`. Las hojas hc conservan sus rutas como adaptadores; no copiar sus reglas a otros cursos. Cargar los tokens de tech-themes.css y seleccionar data-tech. Mantener los simuladores y datos específicos en el curso correspondiente. Conservar las claves internas de progreso y mostrar números sencillos (01, 02...).

Esta extracción es una primera etapa: Git conserva sus hojas aprobadas hasta comparar reglas y validar equivalencia visual. No afirmar todavía que todos los cursos consumen una única implementación. Antes de retirar adaptadores, comprobar referencias, capturas comparativas, accesibilidad, navegación, funcionamiento offline y CI del commit exacto. Las plantillas existentes de diapositivas, documentación y ejercicios siguen siendo la base; no duplicarlas.
