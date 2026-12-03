# Infraestructura Universal — `RESOURCES COURSE/`

Arquitectura modular, mínima y 100 % compatible offline (`http://` y `file://`) para todos los cursos de `CURSO_DESARROLLO_WEB`.

## Estructura definitiva

```text
RESOURCES COURSE/
  css/
    academy.css             # Única hoja de estilos general (temas por tecnología, layout, tarjetas, portal, lector Markdown y presentaciones)
  js/
    academy.js              # Motor central: progreso (CursoProgress), reanudación, HUD secuencial, panel de aprendizaje y composición de módulos
    slides.js               # Motor de diapositivas interactivas y presentaciones embebidas ([data-course-deck])
    documentation.js        # Visor Markdown seguro offline, tabla de contenidos, buscador, copiado y selector de centros
    portal.js               # Motor del portal principal (renderizado, buscador, filtros, barra lateral y progreso)
    docs-data-generator.js  # Herramienta CLI independiente para empaquetar apuntes/*.md en docs-data.js
  config/
    courses.js              # Fuente única de verdad (window.ACADEMY_PORTAL_REGISTRY): cursos, módulos, rutas, temas, iconos y guías
    catalog.json            # Catálogo pedagógico validado (documentación, ejercicios, proyectos)
    coverage-matrix.json    # Matriz de cobertura curricular
  templates/
    course.html             # Plantilla maestra de índice de curso
    module.html             # Plantilla maestra de módulo interactivo
    documentation.html      # Plantilla maestra de visor de documentación
    practice.html           # Plantilla maestra configurable para ejercicios, laboratorios, proyectos y evaluaciones
    docs-example.js         # Datos de ejemplo offline para documentation.html
    guia-apuntes-template.md # Estructura pedagógica estándar para apuntes Markdown
  assets/
    fonts/                  # Tipografía local Outfit (outfit-latin.woff2 + licencia OFL-Outfit.txt)
    icons/                  # Iconos SVG locales por tecnología y navegación
```

## Cómo añadir un curso nuevo sin duplicar infraestructura

1. **Declarar el curso en `config/courses.js`**: añade su objeto en `navigation` (`id`, `theme`, `icons`, `badge`, `docs`, `resumeKey`) y sus módulos/actividades en `resources`.
2. **Registrar entradas en `config/catalog.json`**: añade los documentos, ejercicios y proyectos para validación automática (`node scripts/validate-catalog.cjs`).
3. **Instanciar las plantillas de `templates/`**:
   - Portada del curso desde `templates/course.html` ajustando `data-tech="<id>"` y `data-course-id="<id>"`.
   - Módulos desde `templates/module.html` (heredan color de `academy.css`, navegación de `config/courses.js` y motor `js/slides.js` + `js/academy.js`).
   - Documentación desde `templates/documentation.html` + `node "RESOURCES COURSE/js/docs-data-generator.js" <Curso>/Documentacion`.
   - Prácticas desde `templates/practice.html` configurando `data-tech`, `data-course-route` y pistas progresivas.
4. **Validar**: ejecuta `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `academy.test.cjs`.


## Centro universal de laboratorios

Los índices de Git y HTML utilizan el mismo montaje de `academy.js`. Cada índice conserva sus enlaces pedagógicos y declara una portada mediante `data-academy-lab-header`, `data-lab-title`, `data-lab-badge` y `data-lab-description`. El contenedor `data-academy-lab-index` agrupa secciones `data-lab-level` con listas ordenadas de enlaces, títulos y descripciones. El motor genera la navegación, la cabecera, la rejilla y las etiquetas compartidas sin solicitar recursos externos. Git conserva sus fragmentos y comandos; HTML conserva sus páginas individuales. La validación de ambos recorridos de navegador es obligatoria antes de cerrar la migración.
