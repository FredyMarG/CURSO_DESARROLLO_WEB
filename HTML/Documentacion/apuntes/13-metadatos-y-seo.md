# 13. Metadatos y SEO

- **Nivel:** Avanzado
- **Prerrequisitos:** Módulos 02, 04 y 05 (`head`, enlaces y semántica).
- **Conexión:** 100 % offline para redactar y revisar metadatos.

## Objetivos de aprendizaje
1. Redactar `<title>` único y `<meta name="description">` persuasiva y precisa por página.
2. Controlar indexación y duplicados con `<meta name="robots">` y `<link rel="canonical">`.
3. Configurar tarjetas sociales **Open Graph** (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`).
4. Introducir datos estructurados con **JSON-LD** (`<script type="application/ld+json">`) y distinguir SEO técnico de contenido.

## Cabecera SEO completa
```html
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Guía de Metadatos y SEO Técnico | Academia Web</title>
    <meta name="description" content="Aprende a configurar title, description, canonical, robots, Open Graph y JSON-LD en HTML5.">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="https://ejemplo.com/cursos/html/metadatos.html">

    <!-- Open Graph para compartir en redes sociales -->
    <meta property="og:title" content="Guía de Metadatos y SEO Técnico">
    <meta property="og:description" content="Configura indexación y tarjetas sociales en HTML5.">
    <meta property="og:type" content="article">
    <meta property="og:url" content="https://ejemplo.com/cursos/html/metadatos.html">
    <meta property="og:image" content="https://ejemplo.com/recursos/portada-seo.png">

    <!-- Datos estructurados JSON-LD (solo datos, no es código ejecutable JS) -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Guía de Metadatos y SEO Técnico"
    }
    </script>
</head>
```

## SEO técnico vs contenido
- **SEO técnico:** HTML válido, jerarquía `h1`–`h3`, `canonical`, `robots`, velocidad y enlaces descriptivos.
- **SEO de contenido:** responder con claridad y profundidad a la búsqueda real de la persona usuaria.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Usar el mismo `<title>` genérico en todas las páginas del sitio.
- **Error frecuente 2:** Apuntar `canonical` y `og:url` a rutas relativas o contradictorias con parámetros de seguimiento.
- **Error frecuente 3:** Incluir datos en JSON-LD que contradicen el título o contenido visible de la página.

## Laboratorio y ejercicio asociados
- **Laboratorio 13:** `HTML/Laboratorios/Avanzado/13-lab-cabecera-seo-y-datos-estructurados/index.html`
- **Ejercicio 13:** `HTML/Ejercicios/Avanzado/13-metadatos-seo-y-open-graph/index.html`

## Actividad de transferencia

Diseña una URL preferida para dos direcciones que muestran la misma guía: una limpia y otra con un parámetro de seguimiento. Escribe su título, descripción y enlace canónico. Decide qué propiedades Open Graph necesita la vista compartida.

**Evidencia de dominio.** Explica qué se comunica al navegador, al buscador y a la plataforma donde se comparte el enlace. Los datos estructurados ayudan a describir la página. La aparición de resultados enriquecidos depende también del buscador y sus criterios.

## Hoja de referencia

`title` identifica el documento, `canonical` indica la URL preferida y Open Graph aporta datos a las vistas previas al compartir. JSON-LD describe entidades mediante datos estructurados.

## Comprobación práctica

Cambia el titular visible de la solución sin actualizar el JSON-LD. Describe la inconsistencia y corrígela. Verifica el JSON y comprueba que `canonical` y `og:url` coincidan para tu página de prueba.

Contrasta el resultado con la solución separada del laboratorio o ejercicio vinculado arriba.

## Solucionario separado

- **Inconsistencia JSON-LD:** si el `<h1>` cambia pero `headline` en JSON-LD mantiene el título anterior, los buscadores reciben información contradictoria; ambos deben reflejar el mismo documento.
- **URL preferida:** `<link rel="canonical" href="https://ejemplo.com/guia.html">` y `<meta property="og:url" content="https://ejemplo.com/guia.html">` unifican la variante limpia sin `?utm=...`.

## Decisiones y límites de los metadatos

| Elemento | Alcance real |
| --- | --- |
| title y description | El buscador puede reescribir título y fragmento |
| noindex | Solicita no indexar si el rastreador puede leerlo; no protege información privada |
| canonical | Señal de URL preferida, no redirección ni garantía |
| Open Graph | La plataforma decide la vista previa |
| JSON-LD | Describe contenido real; no garantiza resultados enriquecidos |

Las URL de ejemplo son ilustrativas. Sustitúyelas por las reales al publicar. Inspecciona el código fuente, comprueba la sintaxis JSON y verifica que la imagen social responde por HTTP. La prueba local no acredita indexación ni generación de tarjetas sociales.

## Referencias oficiales
- MDN — Metadatos en HTML: https://developer.mozilla.org/es/docs/Learn/HTML/Introduction_to_HTML/The_head_metadata_in_HTML
