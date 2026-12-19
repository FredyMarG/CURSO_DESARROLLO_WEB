# Acta de Validación Manual Humana — Curso JavaScript (Estándar Maestro V1.0)

**Curso:** JavaScript (`60` módulos, `70` guías, `37` ejercicios, `12` laboratorios, `16` proyectos, `3` evaluaciones con `73` preguntas: `23` Fundamentos, `27` Intermedio y `23` Avanzado)
**Sitio desplegado:** <https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/index.html>  
**Nota:** Ninguna casilla debe marcarse como aprobada sin ejecución física real por el propietario. El recuento de 73 preguntas (23/27/23) corresponde al [recorrido de navegador del SHA 3f33a5d](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/actions/runs/50299414072/job/155149347859), aprobado el 18 de diciembre de 2026. El recorrido anterior del SHA a6925fa verificaba 70 preguntas y conservaba un fallo del cajón móvil; no se atribuye ese resultado al SHA posterior. No constituye aceptación humana.

---

## 1. Inspección visual, comparación con HTML/CSS y tema amarillo JS

- [ ] **Portada de JavaScript (`JAVASCRIPT/index.html`):** Comprobar tema amarillo JS (`#facc15`), barra superior con enlace a Portal y catálogo, progreso del curso, tarjetas de `60` módulos ordenadas (`18` Fundamentos, `22` Intermedio, `20` Avanzado) y enlaces a centros de práctica.
  - Enlace: <https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/index.html>
- [ ] **Botón superior `Curso` en presentaciones:** Abrir al menos 1 módulo por nivel ([M01 Variables](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Fundamentos/01.%20Variables/index.html), [M19 Eventos](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Intermedio/06.%20Eventos/index.html), [M57 Service Workers](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Avanzado/24.%20Service%20Workers/index.html)) y confirmar que muestran `🏠 Curso` igual que HTML y CSS, sin recortes en móvil.
- [ ] **Barras inferiores (HUD):** Verificar en presentaciones, documentación, ejercicios, laboratorios, proyectos y evaluaciones que la barra inferior conserva la misma estructura, botones anterior/siguiente e índice que HTML y CSS.
- [ ] **Menú lateral y cajón móvil:** Contraer/expandir el menú lateral en escritorio y probar el cajón en móvil (`<= 768 px`) o al `200 %` de zoom, comprobando dirección de flecha y cierre con `Escape`.

## 2. Responsividad (320 px – 1920 px) y Zoom al 200 %

- [ ] Probar en navegador real con DevTools en `320`, `375`, `390`, `768`, `1024`, `1366`, `1440` y `1920 px` sin desbordamiento horizontal ni botones cortados.
- [ ] Activar **zoom real del navegador al 200 %** (`Ctrl + +` en `1366×768`) en Portada, M01, Ejercicio 03, Lab 01, Evaluación Fundamentos y `Mini Ecommerce` / `Tablero Kanban`, verificando reflujo legible sin texto superpuesto.

## 3. Accesibilidad, teclado y Narrador de Windows / NVDA

- [ ] **Navegación por teclado:** Recorrer controles con `Tab` / `Shift+Tab`, verificar indicador de foco visible (`outline: 2px solid`) y apertura/cierre de `<details>` (`Enter` / `Espacio`).
- [ ] **Narrador de Windows (`Ctrl + Win + Enter`) o NVDA:**
  - Comprobar lectura de encabezados (`h1`–`h3`), botones (`Anterior`, `Siguiente`, `Mapa`, `Modo guía`, `🏠 Curso`), etiquetas de formularios en ejercicios/evaluaciones y retroalimentación `aria-live`.

## 4. Ejecución real de prácticas, offline y conservación de progreso

- [ ] **Presentaciones (modo guía, mapa, laboratorio y autoevaluación):** Ejecutar código en `#labEditor` de M01, M05 (`Modo Estricto`), M13 (`Funciones Flecha`) y M45 (`Geolocalización`), verificar mapa de diapositivas y pantalla completa.
- [ ] **Documentación (`JAVASCRIPT/Documentacion/index.html`):** Abrir el lector, buscar un apunte (ej. `Módulo 17 · DevTools` o `FOR.md`) y confirmar renderizado de bloques de código y tablas sin conexión.
- [ ] **Ejercicios (`37`) y Laboratorios (`12`):** Probar [02 Fiesta y Entrada](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Ejercicios/Fundamentos/02%20Fiesta%20y%20Entrada/index.html), [03 Asistencia](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Ejercicios/Fundamentos/03%20Asistencia/index.html) (verificar `3` faltas = aprueba, `4` faltas = REPROBADO), [12A Configuración Segura](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Ejercicios/Fundamentos/13%20Configuracion%20Segura/index.html), [14 Mostrar Datos Web](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Ejercicios/Intermedio/02%20Mostrar%20Datos%20Web/index.html) (`location.*`), [Lab 01](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Laboratorios/Fundamentos/01-variables-y-tipos/index.html) y [Lab 10](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Laboratorios/Avanzado/10-memoizacion-y-rendimiento/index.html), comprobando los `4` niveles de `<details>`.
- [ ] **Proyectos (`16`):** Probar al menos [Calculator Pro](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Proyectos/Calculator%20Pro/index.html), [Mini Ecommerce](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Proyectos/Mini%20Ecommerce/index.html) (en `320 px` y carrito) y [Tablero Kanban](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Proyectos/Tablero%20Kanban/index.html), confirmando acceso a `Guía` y `Rúbrica`.
- [ ] **Evaluaciones (`3`) y progreso:** Enviar una evaluación vacía (rechazo esperado), responder, recargar la página (verificar persistencia) y probar reinicio; abrir [ruta histórica de M05](https://fredymarg.github.io/CURSO_DESARROLLO_WEB/JAVASCRIPT/Avanzado/01.%20Modo%20Estricto/index.html) para confirmar redirección `legacy-route.js` y conservación de progreso.
