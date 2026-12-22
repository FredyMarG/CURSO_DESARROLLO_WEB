# Inventario de rutas canónicas Node.js

Migración autorizada el 2026-12-22, rol IA ejecutora/técnica. Base: `4c0a613996a2a851249b810f0adc728384cf62e0`.

| Nivel | Módulos | Ubicación |
| --- | ---: | --- |
| Principiante | 8 (01–08) | `NODE/Principiante/` |
| Intermedio | 6 (09–14) | `NODE/Intermedio/` |
| Avanzado | 3 (15–17) | `NODE/Avanzado/` |

Las 17 presentaciones canónicas se registran en `RESOURCES COURSE/config/courses.js` con sus 17 guías. El catálogo JSON de actividades y documentación conserva sus rutas porque no se movieron esos recursos. La matriz [COBERTURA_129.md](COBERTURA_129.md) apunta a las presentaciones vigentes.

Las ocho carpetas del nivel Principiante se trasladan completas (16 archivos: 8 presentaciones y 8 auxiliares). Las claves de progreso `NODE/Fundamentos/…/index.html` se conservan, incluso en la portada. Los 17 índices históricos de la raíz de NODE y los 8 índices del antiguo nivel Fundamentos son exclusivamente páginas de compatibilidad, con enlace accesible y redirección que conserva consulta y fragmento. Se mantienen físicamente porque Pages y file:// requieren una ruta existente; no contienen presentaciones duplicadas. Para ejecutar scripts locales del nivel inicial, utilizar su nueva carpeta Principiante. No se modifican actividades ni sus identificadores.

Pruebas: contraste exacto de los 16 archivos con la base, 59 índices HTML de Node (508 referencias locales, ninguna ausente), catálogo, sintaxis, contrato de plantilla y 84 pruebas Node. Chromium local no ejecutable (ausente binario); prueba remota de navegador y Pages pendientes del SHA publicado. No acredita validación humana ni certificación V1.0.
