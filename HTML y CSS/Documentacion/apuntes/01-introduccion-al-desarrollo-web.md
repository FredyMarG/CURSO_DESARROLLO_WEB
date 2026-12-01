# 01. Introducción al desarrollo web

- **Nivel:** Fundamentos (Módulo 01 de 18)
- **Prerrequisitos:** Manejo básico de archivos y carpetas en el sistema operativo; nociones básicas de terminal y editor de texto (opcional haber cursado `Git y GitHub` para respaldar avances).
- **Entorno:** Offline para lectura; navegador moderno + VS Code + servidor HTTP local (`python -m http.server` o `npx serve` o Live Server) para prácticas.

---

## 1. Objetivos de aprendizaje

Al finalizar este módulo podrás:
1. Diferenciar **Internet** (infraestructura de red) de la **World Wide Web** (servicio de documentos y aplicaciones sobre HTTP/HTTPS).
2. Explicar los roles de **frontend** y **backend** dentro de la arquitectura **cliente-servidor**.
3. Describir cómo se resuelven **dominios**, **DNS** y **direcciones IP** antes de abrir una conexión.
4. Descomponer cualquier **URL** en sus partes (`esquema`, `host`, `puerto`, `ruta`, `query`, `fragmento`).
5. Interpretar peticiones y respuestas **HTTP/HTTPS**, métodos básicos (`GET`, `POST`) y familias de códigos de estado (`2xx`, `3xx`, `4xx`, `5xx`).
6. Explicar el flujo interno del **navegador** y su **proceso de renderizado** (`DOM` → `CSSOM` → `Render Tree` → `Layout` → `Paint`).
7. Distinguir las responsabilidades de **HTML** (estructura), **CSS** (presentación) y **JavaScript** (comportamiento).
8. Organizar la estructura de archivos de un sitio web, configurar **VS Code**, inspeccionar peticiones con **DevTools** y servir tu primera página web por **HTTP local** diferenciándolo de `file://`.

---

## 2. Definiciones y explicaciones detalladas

### 2.1 Internet vs World Wide Web
- **Internet:** es la red física y lógica mundial de computadoras y enrutadores interconectados mediante protocolos como **TCP/IP**. Sobre Internet viajan múltiples servicios: correo electrónico (SMTP/IMAP), transferencia de archivos (FTP/SFTP), mensajería y también la Web.
- **World Wide Web (WWW):** es el sistema de documentos hipertexto y aplicaciones interconectadas mediante enlaces y **URLs**, transmitidos principalmente usando **HTTP** o **HTTPS** sobre Internet.
- **Analogía:** Internet es la red de carreteras y autopistas del país; la Web es el servicio de paquetería que circula por esas carreteras usando direcciones postales (URLs) y reglas de entrega (HTTP).

### 2.2 Frontend, Backend y Arquitectura Cliente-Servidor
- **Cliente:** el programa que inicia la comunicación solicitando un recurso (normalmente tu **navegador web**: Chrome, Firefox, Edge, Safari).
- **Servidor:** computadora o programa que permanece escuchando peticiones, procesa lógica/datos cuando corresponde y devuelve una respuesta.
- **Frontend:** todo lo que se ejecuta y muestra en el dispositivo del usuario (HTML, CSS, JavaScript en el navegador, accesibilidad, diseño responsive).
- **Backend:** la lógica, almacenamiento y seguridad que se ejecutan en el servidor (bases de datos, autenticación, APIs, reglas de negocio).

```mermaid
flowchart LR
    C["Cliente (Navegador)"] -->|"1. Petición HTTP(S) GET /index.html"| S["Servidor Web"]
    S -->|"2. Respuesta 200 OK + HTML/CSS/JS"| C
```

### 2.3 Dominios, DNS y Direcciones IP
- Las máquinas se identifican en la red mediante **direcciones IP** numéricas (IPv4 como `93.184.216.34` o IPv6 como `2606:4700::6810:85e5`).
- Los **nombres de dominio** (como `developer.mozilla.org`) existen para que las personas puedan recordar direcciones legibles.
- **DNS (Domain Name System):** actúa como la agenda telefónica de Internet; traduce el nombre de dominio a la dirección IP real del servidor antes de enviar la petición HTTP.

### 2.4 Estructura de una URL
Una **URL (Uniform Resource Locator)** localiza un recurso exacto en la Web:

```text
https://academia.ejemplo:443/curso/m01.html?nivel=fundamentos#http
└─┬─┘   └───────┬──────┘ └┬┘└──────┬──────┘└────────┬───────┘└─┬─┘
esquema       host      puerto   ruta          query       fragmento
```

| Parte | Ejemplo | Función |
|---|---|---|
| **Esquema** | `https://` | Indica el protocolo de comunicación (`http`, `https`). |
| **Host / Dominio** | `academia.ejemplo` | Servidor destino (nombre DNS o IP como `127.0.0.1`). |
| **Puerto** | `:443` | Puerta lógica del servidor (`80` por defecto en HTTP, `443` en HTTPS). |
| **Ruta (Path)** | `/curso/m01.html` | Ubicación del recurso o archivo dentro del servidor. |
| **Query String** | `?nivel=fundamentos` | Pares `clave=valor` separados por `&` enviados al servidor. |
| **Fragmento** | `#http` | Marcador interno del documento; el navegador **no lo envía** al servidor. |

### 2.5 HTTP, HTTPS, Métodos y Códigos de Estado
- **HTTP (Hypertext Transfer Protocol):** protocolo de texto basado en pares **petición → respuesta**.
- **HTTPS:** HTTP cifrado mediante **TLS** con certificados digitales. Protege confidencialidad, integridad y autenticidad frente a escuchas o manipulaciones en la red.
- **Métodos fundamentales:**
  - `GET`: solicita un recurso sin modificar estado en el servidor.
  - `POST`: envía datos al servidor (por ejemplo, un formulario) para procesarlos o crear un recurso.
  - `PUT` / `PATCH`: reemplaza o actualiza parcialmente un recurso.
  - `DELETE`: elimina un recurso; `HEAD`: solicita solo cabeceras sin cuerpo.
- **Familias de códigos de estado:**
  - `1xx`: informativos (`100 Continue`).
  - `2xx`: éxito (`200 OK`, `201 Created`).
  - `3xx`: redirección (`301 Moved Permanently`, `302 Found`).
  - `4xx`: error del cliente (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`).
  - `5xx`: error del servidor (`500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`).

### 2.6 El navegador, el proceso de renderizado y los 3 pilares
Cuando el navegador recibe los bytes del HTML:
1. **Parseo HTML → DOM (Document Object Model):** árbol de nodos con la estructura del documento.
2. **Parseo CSS → CSSOM (CSS Object Model):** árbol de reglas visuales (el CSS bloquea el renderizado inicial para evitar destellos sin estilo).
3. **Render Tree:** combina DOM + CSSOM excluyendo elementos ocultos con `display: none`.
4. **Layout (Reflow):** calcula posición exacta y dimensiones de cada caja según el viewport.
5. **Paint:** dibuja píxeles (texto, colores, bordes, sombras) en pantalla.

**Responsabilidades separadas:**
- **HTML:** estructura y significado semántico del contenido (qué es cada cosa).
- **CSS:** presentación visual, colores, tipografía, espaciados y maquetación (cómo se ve).
- **JavaScript:** interactividad, lógica de estado y manipulación dinámica (cómo responde).

### 2.7 Organización de archivos, VS Code, DevTools y `file://` vs HTTP
- **Estructura mínima recomendada:** una carpeta raíz del proyecto con `index.html` en la raíz y subcarpetas ordenadas (`css/`, `js/`, `img/`), sin espacios problemáticos ni tildes en nombres de archivo.
- **VS Code:** activa *Auto Save* (`afterDelay`), sangría de 2 o 4 espacios, formato consistente y extensión Live Server (opcional) o terminal integrada.
- **DevTools (`F12` o `Ctrl+Shift+I`):**
  - *Elements:* inspecciona el DOM real y los estilos aplicados.
  - *Network:* muestra cada petición HTTP, método, código de estado (`200`, `404`), tamaño y tiempo.
  - *Console:* muestra avisos y errores de carga o scripts.
- **`file://` vs servidor HTTP local:** abrir con doble clic (`file:///C:/.../index.html`) omite códigos HTTP reales, rompe rutas absolutas desde raíz (`/css/estilos.css`) y restringe políticas modernas de navegador (CORS, módulos ES). Servir por HTTP (`http://127.0.0.1:8080`) reproduce el entorno real de producción.

---

## 3. Ejemplos ejecutables (PowerShell 5.1 y Git Bash)

### Crear tu primer proyecto web mínimo y servirlo localmente
En **PowerShell 5.1**:
```powershell
New-Item -ItemType Directory -Path "$env:TEMP\mi-primera-web" -Force | Out-Null
Set-Location "$env:TEMP\mi-primera-web"
@'
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Mi primera web</title>
</head>
<body>
  <h1>Hola desde HTTP local</h1>
  <p>Esta página se sirve mediante el protocolo HTTP.</p>
</body>
</html>
'@ | Set-Content -Path "index.html" -Encoding UTF8
python -m http.server 8080
```

En **Git Bash**:
```bash
mkdir -p /tmp/mi-primera-web && cd /tmp/mi-primera-web
cat << 'EOF' > index.html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Mi primera web</title>
</head>
<body>
  <h1>Hola desde HTTP local</h1>
  <p>Esta página se sirve mediante el protocolo HTTP.</p>
</body>
</html>
EOF
python -m http.server 8080
```
- **Resultado esperado:** abre `http://127.0.0.1:8080/` en tu navegador y observa `GET / 200` en la terminal y en DevTools → Network. Detén el servidor con `Ctrl + C`.

---

## 4. Casos reales, errores frecuentes y buenas prácticas

- **Caso real:** un enlace a `/img/logo.png` funciona en producción (`https://misitio.com/img/logo.png`) pero falla al abrir `index.html` con doble clic (`file:///img/logo.png`) porque `file:///` apunta a la raíz del disco, no a la carpeta del proyecto.
- **Errores frecuentes:**
  1. Confundir código `404` (ruta mal escrita o archivo faltante en el cliente) con `500` (fallo interno del servidor).
  2. Guardar páginas iniciales sin `index.html` en la raíz del proyecto, obligando a escribir rutas largas.
  3. Usar espacios o mayúsculas inconsistentes en nombres de archivos web (`Mi Foto.JPG` vs `mi-foto.jpg`).
- **Buenas prácticas:** nombra archivos en minúsculas separados por guiones, mantén `index.html` como punto de entrada, usa rutas relativas coherentes y verifica siempre en DevTools → Network que todas las peticiones devuelvan `200`.

---

## 5. Laboratorio guiado y ejercicios progresivos

Consulta los laboratorios interactivos en [Centro de Laboratorios](../../Laboratorios/index.html) y practica en los ejercicios acotados:
- [Ejercicio 01 · Internet, Web, URL y Roles](../../Ejercicios/Fundamentos/01-introduccion-web/index.html)
- [Ejercicio 02 · HTTP, HTTPS, DevTools y Local vs Servidor](../../Ejercicios/Fundamentos/02-url-http-y-devtools/index.html)
- [Proyecto 01 · Portafolio acumulativo (Entorno inicial)](../../PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/index.html)

---

## 6. Evaluación, pistas y solucionario separado

Acredita los conceptos de este módulo en la [Evaluación de Fundamentos M01](../../Evaluaciones/fundamentos.html), que incluye pistas en 4 niveles y solucionario razonado plegado por separado.

---

## 7. Hoja de trucos rápida (M01)

| Concepto | Clave rápida |
|---|---|
| Red vs Servicio | **Internet** = red TCP/IP · **Web** = documentos HTTP/HTTPS |
| Traductor de nombres | **DNS** convierte `dominio.com` → `IP` |
| Partes de URL | `esquema://host:puerto/ruta?query#fragmento` |
| Códigos HTTP | `2xx` éxito · `3xx` redirección · `4xx` error cliente · `5xx` error servidor |
| Renderizado | `HTML → DOM` + `CSS → CSSOM` → `Render Tree` → `Layout` → `Paint` |
| DevTools | `F12` → *Elements* (DOM), *Network* (HTTP/estados), *Console* (errores) |

---

## 8. Referencias oficiales verificadas (consulta: 2026-12-01)

1. MDN Web Docs — *How the Web works*: `https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works`
2. MDN Web Docs — *What is a URL?*: `https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_URL`
3. MDN Web Docs — *Overview of HTTP*: `https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview`
4. MDN Web Docs — *HTTP request methods* & *HTTP response status codes*: `https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods` y `https://developer.mozilla.org/en-US/docs/Web/HTTP/Status`
5. MDN Web Docs & web.dev — *Populating the page: how browsers work* / *Critical Rendering Path*: `https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work` y `https://web.dev/learn/`
6. WHATWG HTML Living Standard: `https://html.spec.whatwg.org/`
