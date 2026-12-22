# Inventario de rutas canónicas Node.js

Migración autorizada el 2026-12-22, rol IA ejecutora/técnica. Base: `4c0a613996a2a851249b810f0adc728384cf62e0`.

| Nivel | Módulos | Ubicación |
| --- | ---: | --- |
| Principiante | 8 (01–08) | `NODE/Principiante/` |
| Intermedio | 6 (09–14) | `NODE/Intermedio/` |
| Avanzado | 3 (15–17) | `NODE/Avanzado/` |

Las 17 presentaciones canónicas se registran en `RESOURCES COURSE/config/courses.js` con sus 17 guías. El catálogo JSON de actividades y documentación conserva sus rutas porque no se movieron esos recursos. La matriz [COBERTURA_129.md](COBERTURA_129.md) apunta a las presentaciones vigentes.

Las ocho carpetas del nivel Principiante se trasladan completas (16 archivos: 8 presentaciones y 8 auxiliares). Las claves de progreso `NODE/Fundamentos/…/index.html` se conservan, incluso en la portada. Los 17 índices históricos de la raíz de NODE y los 8 índices del antiguo nivel Fundamentos son exclusivamente páginas de compatibilidad, con enlace accesible y redirección que conserva consulta y fragmento. Desde la segunda entrega del 22 de diciembre se eliminan las 25 páginas del árbol versionado: `scripts/node-legacy-routes.cjs` las genera únicamente en el paquete temporal de GitHub Pages, con bytes idénticos a los de la revisión anterior. Los enlaces históricos publicados siguen funcionando; una ruta antigua de file:// o un servidor local que sirva el árbol sin generar el paquete requiere la nueva dirección canónica. No se modifica el progreso guardado. Para ejecutar scripts locales del nivel inicial, utilizar su nueva carpeta Principiante. No se modifican actividades ni sus identificadores.

Pruebas: contraste exacto de los 16 archivos con la base, 59 índices HTML de Node (508 referencias locales, ninguna ausente), catálogo, sintaxis, contrato de plantilla y 84 pruebas Node. Chromium local no ejecutable (ausente binario); prueba remota de navegador y Pages pendientes del SHA publicado. No acredita validación humana ni certificación V1.0.

## Limpieza física aprobada por el propietario · 2026-12-22

Base `e0f953b07bc7e2452d770e6c2a3425c18cb8ff7b` (CI y Pages exitosas). Raíz NODE: Principiante, Intermedio, Avanzado, Documentacion, Ejercicios, Evaluaciones, Laboratorios, Proyectos e index.html. Sin carpetas numeradas sueltas ni Fundamentos redundante. 38 HTML, 427 referencias locales verificadas sin faltantes, 85 pruebas locales aprobadas, 25 redirecciones generadas idénticas. CI y Pages del nuevo SHA pendientes; no acredita certificación humana.
