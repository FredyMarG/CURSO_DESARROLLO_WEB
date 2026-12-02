# 05. HTML semántico

- **Nivel:** Fundamentos
- **Prerrequisitos:** Módulos 01–04 (estructura, textos, listas y enlaces).
- **Conexión:** 100 % offline.

## Objetivos de aprendizaje
1. Comprender qué es la **semántica HTML** y por qué separa estructura de presentación visual.
2. Utilizar con criterio las regiones estructurales: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` y `<address>`.
3. Distinguir cuándo usar etiquetas semánticas frente a contenedores genéricos (`<div>` y `<span>`).
4. Organizar páginas completas respetando la jerarquía documental y los *landmarks* (regiones accesibles).

## ¿Qué es HTML semántico?
Escribir HTML semántico consiste en elegir cada etiqueta por **el significado y función del contenido**, no por cómo se ve en pantalla. Los navegadores, lectores de pantalla y buscadores usan estas regiones para orientar al usuario.

```text
+-------------------------------------------------------+
| <header> Cabecera del sitio + <nav> Menú principal    |
+-------------------------------------------------------+
| <main> Contenido principal único de la página         |
|   +-------------------------------+ +---------------+ |
|   | <article> Entrada / Producto  | | <aside>       | |
|   |   <section> Subtema 1 </...>  | | Enlaces extra | |
|   |   <section> Subtema 2 </...>  | +---------------+ |
|   +-------------------------------+                   |
+-------------------------------------------------------+
| <footer> Pie de página + <address> Contacto del autor |
+-------------------------------------------------------+
```

## Guía rápida de etiquetas semánticas
| Etiqueta | Propósito real | Regla importante |
| --- | --- | --- |
| `<header>` | Cabecera de la página o de un `<article>`/`<section>` | Contiene título, logo o introducción |
| `<nav>` | Bloque principal de enlaces de navegación | Resérvalo para navegación clave; usa `aria-label` si hay más de uno |
| `<main>` | Contenido principal único del documento | **Solo un `<main>` visible por página**; no lo metas dentro de `<article>` o `<aside>` |
| `<section>` | Agrupación temática de contenido | Debe tener normalmente su propio encabezado (`<h2>`–`<h6>`) |
| `<article>` | Contenido autónomo y redistribuible | Noticia, entrada de blog, tarjeta de producto o comentario independiente |
| `<aside>` | Contenido complementario o tangencial | Barra lateral, glosario relacionado, notas al margen |
| `<footer>` | Pie de la página o de una sección | Autoría, derechos, enlaces legales |
| `<address>` | Información de contacto del autor/propietario | Para correo, dirección o teléfono del responsable; no para fechas |
| `<div>` / `<span>` | Contenedores neutros (bloque / en línea) | Úsalos **solo** cuando no exista etiqueta semántica adecuada |

## Ejemplo aplicado: estructura semántica completa
```html
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Revista Web — Artículo semántico</title>
</head>
<body>
    <header>
        <h1>Revista de Estándares Web</h1>
        <nav aria-label="Navegación principal">
            <ul>
                <li><a href="index.html">Inicio</a></li>
                <li><a href="archivo.html">Archivo</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <article>
            <header>
                <h2>Por qué importa la semántica en HTML5</h2>
                <p>Publicado el <time datetime="2026-12-02">2 de diciembre de 2026</time></p>
            </header>
            <section>
                <h3>Beneficios para accesibilidad</h3>
                <p>Los lectores de pantalla permiten saltar directamente al bloque main o nav.</p>
            </section>
            <footer>
                <address>Contacto editorial: <a href="mailto:edicion@ejemplo.com">edicion@ejemplo.com</a></address>
            </footer>
        </article>

        <aside aria-label="Lecturas relacionadas">
            <h2>Artículos recomendados</h2>
            <ul>
                <li><a href="rutas.html">Guía de rutas relativas</a></li>
            </ul>
        </aside>
    </main>

    <footer>
        <p>Academia personal de desarrollo web.</p>
    </footer>
</body>
</html>
```

## Buenas prácticas y errores frecuentes
- **Error frecuente 1 (*divitis*):** Escribir `<div class="header">`, `<div class="nav">` y `<div class="footer">` en lugar de `<header>`, `<nav>` y `<footer>`.
- **Error frecuente 2:** Usar `<section>` solo como caja vacía de diseño sin encabezado ni unidad temática.
- **Error frecuente 3:** Colocar dos `<main>` visibles en el mismo documento.

## Laboratorio, ejercicio y cierre de Fundamentos
- **Laboratorio 05:** `HTML/Laboratorios/Fundamentos/05-lab-landing-semantica-accesible/index.html`
- **Ejercicio 05:** `HTML/Ejercicios/Fundamentos/05-maquetado-semantico-completo/index.html`
- **Evaluación de Nivel 1:** `HTML/Evaluaciones/fundamentos.html`
- **Proyecto 01 (Sitio informativo personal):** `HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/index.html`

## Actividad de transferencia

Esboza un boletín con dos notas independientes, una navegación y enlaces de lectura relacionada. Usa el árbol de accesibilidad para encontrar regiones y encabezados. Decide qué parte podría republicarse por separado.

**Evidencia de dominio.** Explica cuándo elegiste `article`, cuándo elegiste `aside` y cuándo usarías un contenedor sin significado propio.

## Referencias oficiales
- MDN — Estructura de documentos y sitios web: https://developer.mozilla.org/es/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure
