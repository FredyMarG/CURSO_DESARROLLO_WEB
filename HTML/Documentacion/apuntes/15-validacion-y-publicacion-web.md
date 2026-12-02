# 15. Validación y publicación web

- **Nivel:** Avanzado
- **Prerrequisitos:** Módulos 01–14 y conocimientos básicos de Git y GitHub.
- **Conexión:** Auditoría local y organización 100 % offline; **publicación en GitHub Pages y validador online W3C requieren conexión a Internet**.

## Objetivos de aprendizaje
1. Validar sintaxis HTML y detectar errores estructurales antes de publicar.
2. Comprobar enlaces rotos, rutas relativas, accesibilidad y navegación por teclado.
3. Preparar la estructura final de un proyecto estático y publicarlo por **HTTPS** en **GitHub Pages**.
4. Verificar el sitio publicado y planificar su mantenimiento continuo.

## Lista de comprobación previa a publicación
1. **Sintaxis HTML:** `<!doctype html>`, `lang="es"`, `<meta charset="utf-8">`, `<meta name="viewport">`, sin etiquetas sin cerrar ni `id` duplicados (puedes validar en línea con *W3C Nu Html Checker* o en local con extensiones de VS Code).
2. **Enlaces y activos:** `index.html` en la raíz del sitio, nombres en minúsculas sin espacios y rutas relativas verificadas.
3. **Accesibilidad:** teclado funcional (`Tab`), un solo `<main>`, jerarquía `h1`–`h3` continua, `alt` en imágenes y `label` en formularios.
4. **Metadatos y rendimiento:** `<title>`, `description`, `width`/`height` en imágenes y `loading="lazy"` fuera del *hero*.

## Publicación estática en GitHub Pages (requiere Internet)
1. Sube tu carpeta de proyecto HTML a un repositorio en GitHub con `index.html` en la raíz.
2. En el repositorio, abre **Settings → Pages**.
3. En **Source**, selecciona *Deploy from a branch*, elige `main` y carpeta `/ (root)`, y pulsa **Save**.
4. Espera 1–2 minutos, abre la URL `https://<usuario>.github.io/<repositorio>/` y verifica que el candado **HTTPS** está activo y todas las rutas cargan con estado `200`.

## Laboratorio, ejercicio y cierre del curso HTML
- **Laboratorio 15:** `HTML/Laboratorios/Avanzado/15-lab-auditoria-final-y-github-pages/index.html`
- **Ejercicio 15:** `HTML/Ejercicios/Avanzado/15-validacion-y-preparacion-publicacion/index.html`
- **Evaluación de Nivel 3:** `HTML/Evaluaciones/avanzado.html`
- **Proyecto 03:** `HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/index.html`
- **Proyecto Integrador Final:** `HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/index.html`

## Referencias oficiales
- GitHub Docs — Quickstart for GitHub Pages: https://docs.github.com/es/pages/quickstart
- W3C Nu Html Checker: https://validator.w3.org/nu/
