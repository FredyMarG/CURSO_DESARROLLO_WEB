# 01. Introducción al desarrollo web

- **Nivel:** Fundamentos
- **Prerrequisitos:** Manejo básico de carpetas y archivos en tu sistema operativo.
- **Conexión:** Estudio teórico 100 % offline; la comprobación de encabezados HTTP se realiza en local con Live Server (sin Internet).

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
                         <-- 2. Responde IP: 93.184.216.34 ----------
                         --- 3. Petición HTTPS: GET /index.html ---->  [ Servidor Web (Hosting) ]
                         <-- 4. Respuesta 200 OK + código HTML -------
```
- **Cliente:** el navegador web (Chrome, Firefox, Edge, Safari) que solicita recursos y los dibuja en pantalla.
- **Servidor:** ordenador siempre conectado que almacena los archivos del sitio y responde a las peticiones.
- **Dominio:** nombre legible para humanos (por ejemplo, `developer.mozilla.org`) que evita memorizar direcciones IP numéricas.
- **DNS (Domain Name System).** Sistema distribuido que publica datos asociados a nombres. Una consulta puede devolver varias direcciones IPv4 o IPv6. Hay otros tipos de registros, por ejemplo los que indican qué servidores reciben el correo de un dominio.
- **Hosting (Alojamiento):** espacio y servicio contratado en un servidor para guardar tus archivos HTML, imágenes y recursos y hacerlos accesibles las 24 horas.

### Anatomía de una URL y HTTP vs HTTPS
```text
https://academia.ejemplo.com:443/cursos/html/index.html?nivel=basico#tema-1
\___/   \__________________/ \_/ \____________________/ \___________/ \_____/
esquema       dominio       puerto        ruta           parámetros   ancla
```
- **HTTP (Hypertext Transfer Protocol).** Define la semántica de las solicitudes y respuestas. Una conexión mediante el esquema `http://` carece de la protección de TLS. La representación de los mensajes depende de la versión del protocolo.
- **HTTPS (HTTP Secure).** Utiliza TLS para proteger la confidencialidad y la integridad de la comunicación y autenticar al servidor. El certificado ayuda a verificar la identidad del servidor para el dominio solicitado. La confiabilidad del contenido requiere una evaluación aparte.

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

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Nombrar la página inicial `Inicio.html` o `mi pagina.html`.  
  **Solución:** Usa `index.html` en minúsculas y sin espacios; los servidores buscan `index.html` por defecto.
- **Error frecuente 2:** Confundir abrir un archivo con `file://` con probarlo bajo `http://` (Live Server).  
  **Solución:** Usa `file://` para lectura rápida, pero usa Live Server al probar rutas relativas complejas o inspeccionar respuestas HTTP.
- **Error frecuente 3:** Mezclar estilos visuales o lógica en HTML antes de dominar la estructura.  
  **Solución:** Céntrate primero en qué *significa* cada bloque del contenido.

## Laboratorio guiado y ejercicios
- **Laboratorio 01:** `HTML/Laboratorios/Fundamentos/01-lab-entorno-vscode-y-live-server/index.html`
- **Ejercicio 01:** `HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html`

## Hoja de trucos y glosario
- **Atajo VS Code (`!` + `Tab`):** genera la plantilla HTML5 básica.
- **Atajo DevTools:** `F12` o `Ctrl + Shift + I` (Windows/Linux).
- **HTTP 200:** recurso encontrado y entregado. **HTTP 404:** ruta no encontrada en el servidor.

## Actividad de transferencia

Abre tu primera página como archivo y después por HTTP local. En DevTools, identifica el documento principal. Renombra el archivo y vuelve a solicitar la ruta anterior por HTTP. Explica qué parte del resultado pertenece a la URL, cuál a la respuesta y cuál al navegador.

**Evidencia de dominio.** Registra las dos URL y el estado de la solicitud fallida. Puedes explicar por qué el servidor devuelve ese estado y por qué una apertura directa carece de respuesta HTTP.

## Referencias oficiales
- MDN Web Docs — Cómo funciona la Web: https://developer.mozilla.org/es/docs/Learn/Getting_started_with_the_web/How_the_Web_works
- WHATWG HTML Living Standard: https://html.spec.whatwg.org/multipage/
