# Mapa de dependencias — fase de inventario

Base: 4c290e5c659ee9ce03fdccc65be0dfbd4e37cb6f.

## Raíces y responsabilidades verificadas en código
- index.html → RESOURCES COURSE/config/courses.js → registro de portal, secuencias, enlaces; portal.js y academy.css.
- Presentaciones → courses.js, slides.js, markdown.js, academy.js, academy.css; apuntes y docs-data.js por curso; scripts educativos cuando corresponda.
- Índices/actividades → courses.js, academy.js, academy.css; rutas secuenciales y recursos específicos.
- Validadores → scripts/check-links.cjs (Page, cssRefs), validate-catalog.cjs, check-frontend-syntax.cjs, suites de navegador.
- Backend Gestor de tareas → public/app.js, public/styles.css, src/server.js; preservar límites de publicación y API real.
- check-links.cjs excluye NODE/ explícitamente. El validador de sintaxis reutiliza su inventario. No cambiar esa política en silencio; ampliar cobertura mediante auditoría separada y corregir después con pruebas.

## Generación reproducible
El nuevo script audit-infrastructure.cjs usa git ls-files -z, no el inventario excluyente anterior. Emite JSON de todas las rutas, referencias estáticas HTML/CSS y módulos JS, archivos locales, candidatos de estilos, referencias sin resolver y rutas registradas. La CI almacena el informe. Los resultados son inventario diagnóstico, no prueba de ausencia de dependencias dinámicas. Rutas runtime, cadenas generadas, imports calculados, CSS de demostración y assets LFS requieren revisión adicional. No retirar archivos basándose solo en ausencia de referencias estáticas.

Estado: mapa de familias verificado; mapa por archivo pendiente de ejecución del nuevo informe y revisión de candidatos. No declarar fase cerrada antes de esa evidencia.

## Actualización #884 — compatibilidad Node y familias

El inventario de `609a631` confirma 1132 archivos, 5537 referencias, 94 por clasificar y 157 entradas de catálogo existentes. El contrato registra 341 rutas, 0 regresiones y 0 deuda estructural. Las 17 presentaciones históricas `NODE/NN. Tema/index.html` cargaban motores retirados; los bloques de texto y ejemplos y los scripts inline de las 17 versiones se comprobaron contra sus equivalentes canónicas en Fundamentos, Intermedio y Avanzado. Las rutas antiguas se mantienen como enlaces de compatibilidad con un único controlador global; los archivos de práctica y datos se conservan. CI debe verificar la preservación antes de aprobar. Se detectaron 24 grupos de blobs idénticos; son candidatos, no autorización de borrado.

Familias lógicas del registro: Herramientas y fundamentos (Git), Frontend (HTML, CSS, JS), Backend (Node). Los cinco cursos comparten plantilla; los motores de prácticas educativas son específicos cuando corresponde. No se cambian rutas físicas canónicas ni claves de progreso.

## Retirada de copias Node y uso de CSS

La preauditoría #888 distingue hojas cargadas (link rel=stylesheet) de enlaces de estudio. 49 hojas totales, cero hojas locales activas tras migración HTTP. Los originales comentados se conservan como material educativo, no como dependencias de interfaz. Se clasifican las 26 referencias pendientes: 25 ejemplos Markdown y una prueba negativa. La familia se obtiene de courseFamilies en courses.js. Los archivos históricos Node retirados se mapean a sus rutas canónicas en AUDITORIAS.md, sin perder contenido ni conservar rutas CLI antiguas sin uso detectado.
