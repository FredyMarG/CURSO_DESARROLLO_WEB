# 04. Enlaces y rutas

- **Nivel:** Fundamentos
- **Prerrequisitos:** Módulos 01–03 (organización de carpetas, sintaxis y textos).
- **Conexión:** 100 % offline para navegación local entre archivos; los enlaces externos requieren red al abrirlos.

## Objetivos de aprendizaje
1. Dominar la etiqueta `<a>` y su atributo `href`, necesario para crear un hipervínculo.
2. Construir **rutas relativas** correctas (`archivo.html`, `carpeta/pagina.html`, `../index.html`) frente a **rutas absolutas**.
3. Implementar navegación interna mediante **fragmentos** (`#seccion`) e identificadores `id`.
4. Configurar enlaces externos seguros (`target="_blank"` + `rel="noopener noreferrer"`), enlaces de correo (`mailto:`), teléfono (`tel:`) y descarga (`download`).
5. Redactar textos de enlace descriptivos y accesibles.

## Rutas relativas vs rutas absolutas

```text
proyecto/
├── index.html
├── contacto.html
└── cursos/
    ├── html.html
    └── guias/
        └── enlaces.html
```
- Desde `index.html` hacia `html.html`: `href="cursos/html.html"` (baja a `cursos/`).
- Desde `cursos/html.html` hacia `index.html`: `href="../index.html"` (`../` sube un nivel).
- Desde `cursos/guias/enlaces.html` hacia `contacto.html`: `href="../../contacto.html"` (sube dos niveles).
- **Ruta absoluta:** incluye esquema y dominio completos (`https://developer.mozilla.org/es/`). Para esta academia, prefiere rutas relativas en los enlaces internos para que funcione tanto en GitHub Pages como en local sin conexión.

## Tipos de enlaces y atributos clave
```html
<!-- 1. Enlace interno a otro documento del mismo proyecto -->
<a href="cursos/html.html">Explorar el temario de HTML5</a>

<!-- 2. Enlace de fragmento dentro de la misma página (salta al elemento con id="resumen") -->
<a href="#resumen">Ir al resumen del módulo</a>

<!-- 3. Enlace externo seguro en nueva pestaña -->
<a href="https://developer.mozilla.org/es/" target="_blank" rel="noopener noreferrer">
    Consultar MDN Web Docs (abre en nueva pestaña)
</a>

<!-- 4. Enlaces de correo, teléfono y descarga local -->
<a href="mailto:hola@academia.ejemplo">Escribir al equipo docente</a>
<a href="tel:+34900112233">Llamar a secretaría</a>
<a href="recursos/temario-html.pdf" download="temario-html5.pdf">Descargar temario PDF</a>
```

### Seguridad básica: por qué usar `rel="noopener noreferrer"`
Cuando abres un enlace externo con `target="_blank"`, `noopener` impide que la nueva pestaña manipule tu página original mediante `window.opener`, y `noreferrer` evita enviar la cabecera `Referer` en esa navegación.

## Accesibilidad en enlaces
- **Evita** textos genéricos como *«Haz clic aquí»* o *«Leer más»*. Un lector de pantalla lista todos los enlaces fuera de contexto; *«Descargar guía de rutas relativas»* se entiende por sí solo.
- Si un enlace abre en nueva pestaña (`target="_blank"`), indícalo en el texto visible o mediante una indicación accesible que no contradiga el texto visible.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Escribir rutas locales absolutas del disco (`C:\Users\...\index.html`). Solo funcionan en tu PC y fallan al publicar.
- **Error frecuente 2:** Repetir el mismo `id` en dos elementos de la misma página. Los `id` deben ser **únicos** por documento.
- **Error frecuente 3:** Usar `<a>` sin `href` como si fuera un botón interactivo. Si no navega a ningún destino, corresponde `<button>`.

## Laboratorio y ejercicio asociados
- **Laboratorio 04:** `HTML/Laboratorios/Fundamentos/04-lab-sitio-multipagina-enlazado/index.html`
- **Ejercicio 04:** `HTML/Ejercicios/Fundamentos/04-navegacion-y-rutas-relativas/index.html`

## Actividad de transferencia

Crea `index.html` y `guias/tema.html`. Desde la portada enlaza a un fragmento de la guía y vuelve desde allí. Sirve el directorio dentro de una carpeta real del servidor y repite el recorrido.

**Evidencia de dominio.** Comprueba que el fragmento llega al elemento esperado. Conserva las dos URL resueltas y explica qué rompería un enlace que empieza por una barra.

## Resolución de URLs y diagnóstico de errores

Una referencia relativa se resuelve desde la URL base del documento, normalmente su ubicación. El elemento base href puede modificarla; evítalo en estos laboratorios. Una ruta que comienza con / se resuelve desde la raíz del origen HTTP, no desde la carpeta del repositorio. Por ejemplo, si publicas en https://ejemplo.invalid/curso/index.html, /guias/tema.html apunta fuera de /curso/. Usa guias/tema.html para conservar la portabilidad.

El fragmento #resumen identifica un destino dentro del documento y no se envía al servidor. La consulta ?nivel=1 sí forma parte de la URL solicitada. No confundas los dos. Usa nombres de archivo consistentes, en minúsculas y con guiones; los servidores Linux suelen distinguir mayúsculas de minúsculas. Los espacios pueden codificarse como %20 en la URL. Usa /, no la barra invertida de Windows.

## Laboratorio adicional: navegación ida y vuelta

Crea index.html en la raíz y guias/tema.html en una subcarpeta. En el cuerpo de la portada escribe:

```html
<nav aria-label="Temario">
  <a href="guias/tema.html#resumen">Consultar resumen del tema</a>
</nav>
```

En la guía añade:

```html
<main>
  <h1>Guía del tema</h1>
  <h2 id="resumen">Resumen</h2>
  <p>Contenido del módulo.</p>
  <a href="../index.html">Volver al temario</a>
</main>
```

Abre la portada desde Live Server y desde el explorador de archivos. Navega con Tab y Enter. Cambia temporalmente tema.html a otro nombre y observa el error; restáuralo. Un servidor puede responder 404 y un archivo local mostrar un error de archivo inexistente. Inspecciona el href en DevTools y comprueba la URL resuelta.

## Ejercicios con solución

1. Desde guias/tema.html, ¿cómo enlazas contacto.html en la raíz? Solución: ../contacto.html.
2. ¿Cómo llegas al id resumen de la misma guía? Solución: #resumen.
3. ¿Qué ocurre si usas /guias/tema.html en GitHub Pages de proyecto? Solución: el enlace se resuelve desde la raíz del origen y puede omitir la carpeta del repositorio.
4. ¿Qué etiqueta usarías para abrir un diálogo sin navegar? Solución: button; a con href representa una navegación. El comportamiento del diálogo se estudia más adelante.

El atributo download expresa una intención de descarga; su funcionamiento depende del origen, del navegador y de las cabeceras de respuesta. mailto y tel requieren aplicaciones capaces de manejar esos esquemas.

## Referencias oficiales
- MDN — Creación de hipervínculos: https://developer.mozilla.org/es/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks
