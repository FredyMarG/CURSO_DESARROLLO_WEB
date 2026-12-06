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
4. Verifica que el despliegue terminó correctamente. Abre la URL indicada en **Settings → Pages**, comprueba el esquema `https://` y recorre las rutas desde allí. En DevTools, abre **Red** y recarga para confirmar que las páginas y sus recursos se entregan correctamente.

### Diagnóstico de una ruta que funciona en local y falla al publicar

1. Abre el enlace problemático y copia la URL solicitada en la pestaña **Red**.
2. Compara la URL con la ruta real y comprueba mayúsculas, extensión y prefijo del repositorio. Un enlace que empieza por `/` se resuelve desde el origen, así que puede omitir el prefijo de un sitio de proyecto en GitHub Pages.
3. Corrige la ruta y repite la prueba desde el directorio de publicación local. Después del despliegue, confirma que el enlace lleva a la página esperada y registra la URL y el commit desplegado.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Usar rutas absolutas de disco (`C:\...`) o rutas que empiezan por `/` en sitios alojados bajo subdirectorios (`usuario.github.io/repo/`).
- **Error frecuente 2:** Enlazar archivos con mayúsculas/minúsculas distintas a las reales; puede funcionar en Windows, pero devolver `404` en Linux/GitHub Pages.
- **Buena práctica:** Validar sintaxis HTML, probar bajo un prefijo HTTP local y revisar Red y Consola en la URL publicada.

## Laboratorio, ejercicio y cierre del curso HTML
- **Laboratorio 15:** `HTML/Laboratorios/Avanzado/15-lab-auditoria-final-y-github-pages/index.html`
- **Ejercicio 15:** `HTML/Ejercicios/Avanzado/15-validacion-y-preparacion-publicacion/index.html`
- **Evaluación de Nivel 3:** `HTML/Evaluaciones/avanzado.html`
- **Proyecto 03:** `HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/index.html`
- **Proyecto Integrador Final:** `HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/index.html`

## Actividad de transferencia

Toma una copia del integrador y modifica una ruta, un identificador y una etiqueta. Diagnostica por separado con Red, el DOM y un validador de HTML. Devuelve la copia a un estado funcional.

**Evidencia de dominio.** Conserva para cada fallo el síntoma, la herramienta que lo detectó, la corrección y el resultado de la nueva prueba. Indica qué queda por verificar en el alojamiento público.

## Hoja de referencia

Valida la estructura HTML y la respuesta HTTP por separado. Una ruta puede ser sintácticamente válida y devolver 404 si el nombre o el prefijo son incorrectos.

## Comprobación práctica

Sirve el ejemplo bajo un prefijo y reproduce un 404 cambiando mayúsculas en una copia. Corrige el vínculo y registra los dos estados de Red. Si publicas, conserva la URL y el SHA del despliegue.

Contrasta el resultado con la solución separada del laboratorio o ejercicio vinculado arriba.

## Solucionario separado

- **Diagnóstico de 404 bajo prefijo:** en la pestaña Red, un enlace a `Flores.jpg` cuando el archivo es `flores.jpg` devuelve `404 Not Found`; igualar el nombre exacto en minúsculas corrige la petición a `200 OK`.
- **Validación estructural:** el validador detecta etiquetas sin cerrar o `id` duplicados antes de subir los cambios al repositorio.

## Evidencias para el cierre del proyecto

| Comprobación | Evidencia |
| --- | --- |
| Estructura | Resultado del validador e identificadores únicos |
| Rutas | HTTP local desde raíz y prefijo |
| Accesibilidad | Resultados automáticos y manuales separados |
| Versión | git status y git rev-parse HEAD |
| Despliegue | URL de ejecución y SHA publicado |
| Sitio público | HTTPS, rutas, recursos y consola |
| Mantenimiento | Corrección y repetición de pruebas |

Si falla el despliegue, revisa el registro y la carpeta configurada. Ante un 404, comprueba prefijo y nombre exacto en un entorno sensible a mayúsculas. No declares verificado el sitio público sin abrirlo. No publiques secretos ni datos personales. Conserva evidencia del nuevo resultado tras cada corrección.

## Referencias oficiales
- GitHub Docs — Quickstart for GitHub Pages: https://docs.github.com/es/pages/quickstart
- W3C Nu Html Checker: https://validator.w3.org/nu/
