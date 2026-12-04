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
