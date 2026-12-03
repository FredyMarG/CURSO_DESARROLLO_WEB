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
    markdown.js             # Analizador común del lector y la guía integrada de los módulos
    clipboard.js            # Selección comprobada para copia manual
    scroll-controls.js      # Comportamiento compartido del botón Subir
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
    exhibition.html        # Exhibidor de proyectos compartido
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
   - Módulos desde `templates/module.html`. `data-academy-slide-controls` monta la navegación inferior y el mapa. El valor `shortcuts` muestra la guía de atajos.
   - Documentación desde `templates/documentation.html`. Reemplaza la muestra por el paquete generado con `node "RESOURCES COURSE/js/docs-data-generator.js" <Curso>/Documentacion` y carga `config/courses.js` antes del lector. Con `data-course-id` el lector obtiene el índice del registro. `data-docs-diagrams` permite declarar un renderizador específico ya cargado.
   - Prácticas desde `templates/practice.html` configurando `data-tech`, `data-course-route` y pistas progresivas.
4. **Validar**: ejecuta `check-links.cjs`, `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `academy.test.cjs`.


## Centro universal de laboratorios

Los índices de Git y HTML utilizan el mismo montaje de `academy.js`. Cada índice conserva sus enlaces pedagógicos y declara una portada mediante `data-academy-lab-header`, `data-lab-title`, `data-lab-badge` y `data-lab-description`. El contenedor `data-academy-lab-index` agrupa secciones `data-lab-level` con listas ordenadas de enlaces, títulos y descripciones. El motor genera la navegación, la cabecera, la rejilla y las etiquetas compartidas sin solicitar recursos externos. Git conserva sus fragmentos y comandos; HTML conserva sus páginas individuales. La validación de ambos recorridos de navegador es obligatoria antes de cerrar la migración.

## Modelo obligatorio para los siguientes cursos: portal y exhibición

Referencia visual aprobada: portales de Git y HTML, especialmente la matriz de competencias al final de `HTML/index.html` y el exhibidor de `HTML/Proyectos/index.html`.

- Cada portal incluye, después de los módulos, una matriz de competencias que vincula guías, módulos, ejercicios, laboratorios, proyectos y evaluaciones reales. Agrupar por competencias y niveles según el currículo, no copiar contenido de otra tecnología.
- Cerrar el portal con una explicación del alcance de las prácticas, sus límites y las condiciones de trabajo offline o con conexión.
- Registrar un recurso `kind: "exhibition"`, `cat: "proyectos"` por curso. Mostrarlo después del centro de laboratorios en la misma cuadrícula del portal y en el filtro general Proyectos.
- El exhibidor reutiliza tarjetas con título, icono tecnológico, nivel, descripción y acciones independientes debajo de cada tarjeta. Las acciones ocupan todo el ancho disponible, con separación de 8 px entre botones y 10 px respecto de la tarjeta, altura mínima de 44 px y adaptación móvil. Ofrecer solamente recursos existentes: práctica, demostración o solución, rúbrica y guía según corresponda.
- Usar `academy.css` y los controladores compartidos; no duplicar estilos por tecnología. Mantener naranja Git, naranja HTML, azul CSS, amarillo JavaScript y verde Node.js.
- Mantener la navegación inferior centrada con título de actividad sin icono y destinos secuenciales reales. Portal del curso usa la marca tecnológica; módulos usan libros y laboratorios el matraz temático.
- Verificar enlaces, navegación, contraste, adaptación de 320 a 1920 px y funcionamiento offline antes de aprobar cada curso. No considerar la migración cerrada solo por publicar el código.


## Referencias aprobadas para homologación transversal

La selección se mantiene fija durante la migración y no amplía el Estándar Maestro V1.0. Se conserva el contenido, las rutas, las claves de progreso y la funcionalidad específica de cada curso.

| Componente | Referencia | Aplicación |
|---|---|---|
| Portal y matriz de competencias | Git | Misma estructura; competencias propias de cada tecnología. |
| Presentaciones y teoría | Git | Progresión, ejemplos explicados, práctica integrada y quiz con retroalimentación. |
| Laboratorios individuales | HTML | Cabecera común, tarjetas horizontales, navegación y contenido específico. |
| Ejercicios interactivos | Git | Enunciado, práctica, pistas, solución y comprobación apropiada al tema. |
| Exhibición y visor de soluciones | HTML | Tarjetas, acciones distribuidas y demostraciones reales cuando existan. |
| Navegación inferior | Git + HTML | Título contextual sin icono y cápsula centrada universal. |
| Botones | HTML | Diseño aprobado, distribución uniforme y acento de tecnología. |

### Exhibidor compartido en integración

`templates/exhibition.html?course=git` y `templates/exhibition.html?course=html` consumen el mismo montaje de `academy.js` y las entradas `exhibition` de `config/courses.js`. Cada recurso de proyecto declara nivel, descripción y acciones con rutas reales relativas al repositorio. Los exhibidores históricos se conservan hasta verificar equivalencia visual, navegación, enlaces y ejecución offline. No se declara cerrada la migración mientras no se complete esa verificación.

Para los siguientes cursos se registrarán datos nuevos, no copias del motor ni del diseño. La lógica de un simulador, el código de una solución y las actividades específicas del currículo permanecen independientes.

### Contrato visual compartido de módulos

Los módulos Git y HTML usan `academy.js` y `academy.css`, Outfit, ancho máximo 1220 px y márgenes laterales de 24 px (16 px en móvil). El fondo usa el único SVG local `assets/constellation.svg`, con intensidad por tipo de actividad y color según `data-tech`. La cabecera superior, insignias, títulos, descripciones, controles y navegación inferior mantienen el mismo modelo; la longitud del contenido puede modificar la altura. No duplicar estilos por curso ni crear nuevos archivos CSS para variantes cromáticas. La prueba de equivalencia en `scripts/browser-smoke.cjs --git --html` recorre el registro real a siete resoluciones. La conformidad final requiere resultados efectivos de Chrome, no únicamente revisión del código.

## Base funcional V1.0 para continuar con CSS (2026-12-03)

La referencia visual de la barra inferior es HTML anterior a la homologación; los constructores `createAcademyDock` y `createAcademyHudLink` comparten su estructura y botones. El atributo `data-tech` selecciona el acento sin cambiar geometría: Git #f05032, HTML #f97316, CSS #38bdf8, JS #facc15, Node #10b981. No copiar CSS ni controladores para nuevos cursos. Instanciar las cinco plantillas existentes, declarar rutas y contenido en el registro y utilizar validadores específicos cuando corresponda. Para CSS usar `data-tech="css"` y `data-course-id="css"` en las vistas de curso, con rutas reales registradas antes de publicar; usar el exhibidor con el curso registrado. Mantener recursos locales y ejecutar las pruebas existentes. Las refactorizaciones internas sin impacto funcional se aplazan; los errores demostrados se corrigen durante el avance pedagógico.

Evidencia de la base anterior: `9df5162`, CI #497 (Windows, Ubuntu, Chrome y despliegue aprobados), Git 1587/1587, HTML 539/539, recorrido conjunto 2467/2467, sin errores ni recursos faltantes. La corrección de scrollbars y su nueva prueba requieren la CI del commit posterior.

## Continuidad curricular entre cursos
`stageDestination` y `stageRoute` del registro resuelven las fronteras entre módulos, actividades, laboratorios, exhibición y curso siguiente. Las portadas de proyectos y la plantilla comparten la navegación de continuación. Registrar el nuevo curso en orden curricular, con módulos y secuencias reales; no añadir rutas a cursos inexistentes. Mantener el acceso libre a proyectos y sus guías, sin confundir navegación con aprobación.
