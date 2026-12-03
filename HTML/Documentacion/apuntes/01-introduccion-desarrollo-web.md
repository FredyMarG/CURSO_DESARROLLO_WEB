# 01. Introducción al desarrollo web

- **Nivel:** Fundamentos
- **Prerrequisitos:** Manejo básico de carpetas y archivos en tu sistema operativo.
- **Conexión:** Estudio y prácticas locales sin Internet una vez instalados VS Code y Live Server. La instalación inicial de herramientas y las consultas externas requieren conexión. El servidor HTTP local no necesita Internet.

## Objetivos de aprendizaje
1. Diferenciar **Internet** (red mundial de redes interconectadas mediante protocolos comunes) de la **World Wide Web** (sistema de recursos enlazados que utiliza esa infraestructura).
2. Comprender el ciclo **cliente-servidor**, la función del **DNS**, los **dominios**, el **hosting** y la anatomía de una **URL**.
3. Distinguir **HTTP** de **HTTPS** y comprender qué papel cumplen **HTML**, **CSS** y **JavaScript** dentro del navegador.
4. Preparar el entorno profesional con **Visual Studio Code**, **Live Server** y las **Herramientas del desarrollador (DevTools)**.
5. Crear y organizar tu primera carpeta de proyecto web con `index.html`.

## Competencias y criterios de dominio
- Explicar con palabras propias qué ocurre desde que escribes una dirección en el navegador hasta que ves la página.
- Organizar un proyecto web inicial sin espacios problemáticos ni archivos sueltos.
- Abrir una página con Live Server e inspeccionar su código y peticiones de red en DevTools.

## Introducción y definiciones clave

### Internet vs World Wide Web
- **Internet:** infraestructura mundial de redes interconectadas (cables submarinos, fibra óptica, routers, satélites) que transporta datos entre dispositivos mediante protocolos como TCP/IP.
- **World Wide Web (WWW):** servicio que funciona *sobre* Internet y permite consultar documentos hipertexto (páginas web) mediante direcciones URL y el protocolo HTTP/HTTPS.

> **Analogía:** Internet es la red de carreteras y autopistas del mundo; la Web es el servicio de mensajería y escaparates que circula por esas carreteras.

### Cliente, servidor, DNS, dominio y hosting
```text
[ Navegador (Cliente) ]  --- 1. Consulta DNS: ¿IP de ejemplo.com? --->  [ Servidor DNS ]
                         <-- 2. Responde IP: 192.0.2.10 (IP ficticia de documentación) ----------
                         --- 3. Petición HTTPS: GET /index.html ---->  [ Servidor Web (Hosting) ]
                         <-- 4. Respuesta 200 OK + código HTML -------
```
- **Cliente:** el navegador web (Chrome, Firefox, Edge, Safari) que solicita recursos y los dibuja en pantalla.
- **Servidor:** programa o sistema que responde a las peticiones del cliente; puede ejecutarse en tu propio equipo o en un servidor remoto.
- **Dominio:** nombre legible para humanos (por ejemplo, `developer.mozilla.org`) que evita memorizar direcciones IP numéricas.
- **DNS (Domain Name System).** Sistema distribuido que publica datos asociados a nombres. Una consulta puede devolver varias direcciones IPv4 o IPv6. Hay otros tipos de registros, por ejemplo los que indican qué servidores reciben el correo de un dominio.
- **Hosting (Alojamiento):** servicio gratuito o de pago que proporciona recursos en un servidor para guardar tus archivos HTML, imágenes y recursos y hacerlos accesibles las 24 horas.

### Anatomía de una URL y HTTP vs HTTPS
```text
https://academia.ejemplo.com:443/cursos/html/index.html?nivel=basico#tema-1
\___/   \__________________/ \_/ \____________________/ \___________/ \_____/
esquema       dominio       puerto        ruta           parámetros   ancla
```
- **HTTP (Hypertext Transfer Protocol).** Define la semántica de las solicitudes y respuestas. Una conexión mediante el esquema `http://` carece de la protección de TLS. La representación de los mensajes depende de la versión del protocolo.
- **HTTPS (HTTP Secure).** Utiliza TLS para proteger la confidencialidad y la integridad de la comunicación y autenticar al servidor. La validación del certificado ayuda a verificar la identidad del servidor para el nombre solicitado. El fragmento de URL (`#tema-1`) se interpreta en el navegador y no se envía como parte de la petición HTTP. La confiabilidad del contenido requiere una evaluación aparte.

### ¿Qué hace el navegador? HTML vs CSS vs JavaScript
| Tecnología | Analogía arquitectónica | Responsabilidad real |
| --- | --- | --- |
| **HTML** | Estructura, paredes y habitaciones | Define el **significado y jerarquía** del contenido (títulos, párrafos, enlaces, formularios). |
| **CSS** | Pintura, tipografía y distribución visual | Controla la **presentación visual** (colores, tamaños, márgenes, diseño adaptable). |
| **JavaScript** | Instalación eléctrica y automatismos | Aporta **comportamiento dinámico** e interactividad programada. |

> En este curso dominarás **HTML puro** antes de pasar a CSS o JavaScript. Un buen HTML funciona incluso sin CSS ni JS.

## Entorno de trabajo: VS Code, Live Server y DevTools
1. **Visual Studio Code (VS Code):** editor de código gratuito con resaltado de sintaxis, autocompletado Emmet (`!` + `Tab`) y explorador de carpetas.
2. **Extensión Live Server:** levanta un servidor HTTP local (`http://127.0.0.1:5500/...`) y recarga la pestaña automáticamente al guardar.
3. **DevTools (`F12` o clic derecho → Inspeccionar):**
   - Pestaña **Elements / Elementos:** muestra el árbol DOM vivo generado por el navegador.
   - Pestaña **Network / Red:** muestra códigos de estado (`200 OK`, `404 Not Found`), rutas y tiempos de carga.

## Preparación desde cero en Windows

Si todavía no tienes las herramientas, instala Visual Studio Code desde su sitio oficial y, en la vista Extensiones, busca Live Server (Ritwick Dey). Comprueba el publicador antes de instalar. Tras la instalación, no necesitas Internet para este laboratorio.

1. Crea una carpeta de práctica independiente del repositorio del curso. En Git Bash ejecuta `mkdir -p ~/practicas-html/mi-primer-sitio` y luego `cd ~/practicas-html/mi-primer-sitio`. Comprueba la ruta con `pwd`.
2. Abre esa carpeta mediante Archivo → Abrir carpeta en VS Code. Crea `index.html` desde el explorador del editor; verifica que no termine en `.txt`.
3. Guarda el código del ejemplo básico y abre la página con Live Server. Si el puerto 5500 está ocupado, utiliza la dirección que abra realmente el navegador.
4. Abre DevTools → Network, recarga la página y selecciona la solicitud de tipo documento. Lee Request URL, Request Method y Status Code. Una recarga con caché puede mostrar 304; desactiva la caché mientras DevTools esté abierto y vuelve a cargar para observar 200.
5. Detén el servidor al terminar. Abrir el archivo directamente permite ver HTML básico, pero no demuestra una respuesta HTTP.

## Organización inicial de proyectos
```text
mi-primer-sitio/
├── index.html          # Página de entrada principal (siempre en minúsculas)
├── acerca.html         # Páginas secundarias en minúsculas y sin espacios
└── recursos/
    └── imagenes/       # Activos locales organizados por tipo
```

## Ejemplos progresivos

### Básico: primera página funcional
```html
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Mi primera página web</title>
</head>
<body>
    <h1>Hola, mundo desde HTML5</h1>
    <p>Este documento se sirve desde un servidor local.</p>
</body>
</html>
```

### Intermedio: comprobación de rutas limpias y metadatos iniciales
```html
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bitácora de aprendizaje web</title>
</head>
<body>
    <h1>Entorno de desarrollo listo</h1>
    <p>Editor: Visual Studio Code. Servidor: Live Server local.</p>
</body>
</html>
```

### Aplicado: página de bienvenida de un proyecto organizado
```html
<!doctype html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Proyecto 00 — Laboratorio Web</title>
</head>
<body>
    <h1>Laboratorio de desarrollo web</h1>
    <p>Abre DevTools (F12) y observa el estado HTTP 200 en la pestaña Red.</p>
</body>
</html>
```

### Lectura del primer documento

| Fragmento | Qué hace y por qué aparece aquí |
| --- | --- |
| `<!doctype html>` | Declaración que solicita el modo estándar del navegador; no es una etiqueta de contenido. |
| `<html lang="es">` | Elemento raíz e idioma principal, útil para tecnologías de asistencia. |
| `<head>` | Contiene información sobre el documento, no el contenido principal de la página. |
| `<meta charset="utf-8">` | Declara la codificación para interpretar los caracteres cuando el archivo está guardado en UTF-8. |
| `<title>` | Nombre del documento que suele aparecer en la pestaña del navegador. |
| `<body>` | Contiene el contenido del documento mostrado al usuario. |
| `<h1>` y `<p>` | Encabezado principal y párrafo. El módulo 03 profundiza en su uso. |
| `</body>` y `</html>` | Cierran los elementos abiertos; la indentación facilita leer la estructura. |

No memorices toda la sintaxis todavía: en el módulo 02 estudiarás etiquetas, atributos y anidamiento.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Nombrar la página inicial `Inicio.html` o `mi pagina.html`.  
  **Solución:** Usa `index.html` en minúsculas y sin espacios; muchos servidores están configurados para servir `index.html` al solicitar un directorio. No es una obligación del lenguaje HTML. Las mayúsculas y espacios son válidos, pero pueden causar errores por diferencias de nombre o codificación de URL.
- **Error frecuente 2:** Confundir abrir un archivo con `file://` con probarlo bajo `http://` (Live Server).  
  **Solución:** Usa `file://` para lectura rápida, pero usa Live Server para comprobar el comportamiento bajo HTTP; las rutas relativas sencillas también funcionan mediante `file://`.
- **Error frecuente 3:** Mezclar estilos visuales o lógica en HTML antes de dominar la estructura.  
  **Solución:** Céntrate primero en qué *significa* cada bloque del contenido.

## Laboratorio guiado y ejercicios
- **Laboratorio 01:** `HTML/Laboratorios/Fundamentos/01-lab-entorno-vscode-y-live-server/index.html`
- **Ejercicio 01:** `HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html`

## Autoevaluación y solucionario

Intenta responder antes de consultar la solución: ¿puede existir una página local sin Internet? ¿qué diferencia existe entre título y encabezado? ¿qué prueba un 404? ¿qué tecnología utilizarías para modificar el color de un encabezado?

**Solucionario razonado:** sí, una página puede abrirse como archivo o servirse por HTTP local; el título identifica el documento y el encabezado organiza su contenido visible; 404 indica que el servidor no encontró el recurso solicitado, no necesariamente que HTML tenga errores; CSS controla la presentación y se estudiará después.

## Hoja de trucos y glosario
- **Atajo VS Code (`!` + `Tab`):** genera la plantilla HTML5 básica.
- **Atajo DevTools:** `F12` o `Ctrl + Shift + I` (Windows/Linux).
- **HTTP 200:** recurso encontrado y entregado. **HTTP 404:** ruta no encontrada en el servidor.

## Actividad de transferencia

Abre tu primera página como archivo y después por HTTP local. En DevTools, identifica el documento principal. Crea una copia desechable llamada `prueba.html`, ábrela por HTTP y renómbrala como `prueba-renombrada.html`. Solicita de nuevo la URL anterior; comprueba el código real (normalmente 404). Si el servidor devuelve una página alternativa, anota ese comportamiento en vez de inventar un 404. Explica qué parte del resultado pertenece a la URL, cuál a la respuesta y cuál al navegador.

**Evidencia de dominio.** Registra las dos URL y el estado de la solicitud fallida. Puedes explicar por qué el servidor devuelve ese estado y por qué una apertura directa carece de respuesta HTTP.

## Resumen y siguiente paso

Internet transporta datos, la Web utiliza ese medio, el navegador solicita recursos y HTML describe su estructura. Distingue una vista previa del editor de una solicitud HTTP real. Cuando puedas crear el archivo y explicar el diagnóstico, continúa con [Módulo 02: Sintaxis y estructura HTML](02-sintaxis-y-estructura-html.md).

## Referencias oficiales
- MDN Web Docs — Cómo funciona la Web: https://developer.mozilla.org/es/docs/Learn/Getting_started_with_the_web/How_the_Web_works
- WHATWG HTML Living Standard: https://html.spec.whatwg.org/multipage/
