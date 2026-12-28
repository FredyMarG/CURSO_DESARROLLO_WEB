# Guía de construcción — 11. GitHub Profile Explorer

**Tecnología:** JavaScript vanilla · **Nivel:** Intermedio

## Objetivos y prerrequisitos

Consulta un perfil público y hasta seis repositorios mediante HTTP; distingue carga, caché de sesión, fallo parcial, error total y muestra local ficticia. Impide que una consulta anterior publique después de otra o después de editar la entrada. Renderiza texto externo sin interpretarlo como HTML.

Repasa [arrays](../../../Fundamentos/05.%20Arrays/index.html), [funciones](../../../Fundamentos/08.%20Funciones/index.html), [DOM](../../../Fundamentos/13.%20Dom/index.html), [eventos](../../../Intermedio/06.%20Eventos/index.html), [promesas](../../../Intermedio/11.%20Promesas/index.html), [async/await](../../../Intermedio/12.%20Async%20y%20Await/index.html), [JSON](../../../Intermedio/13.%20Datos%20Estructurados%20%28JSON%29/index.html), [HTTP](../../../Intermedio/15.%20Peticiones%20HTTP/index.html) y [fetch](../../../Intermedio/17.%20Fetch/index.html). AbortController y Map se explican en el adaptador; no se exige dominar otras APIs avanzadas.

## Archivos y ejecución

- [index.html](../index.html): formulario, entrada etiquetada, región de estado y panel.
- [app.js](../app.js): normalización, cliente HTTP, identidad, caché y render.
- [rubrica.json](../rubrica.json): cuatro criterios ponderados.

Abre la página mediante el servidor habitual de la academia. Sin red aparece la muestra constante de Octocat: no es una consulta actualizada. La búsqueda real necesita Internet y no solicita tokens. Los recursos esenciales son locales.

## Modelo mental y ejemplo reproducible

Como un turno en recepción, solo la solicitud vigente puede publicar. AbortController intenta cancelar trabajo; comprobar identidad tras una espera evita que una entrega tardía modifique la vista si el proveedor ignora el abort.

```javascript
let active = null;
const start = () => (active = {});
const canPublish = job => active === job;
const first = start(), second = start();
console.log(canPublish(first), canPublish(second)); // false true
active = null;
console.log(canPublish(second)); // false
```

Flujo: formulario → validación → caché o solicitudes → normalización → identidad → render. El prefijo de URL es fijo; encodeURIComponent protege el segmento de usuario. El modelo admite letras/números y guiones simples internos. Verifica HTTP, JSON, identidad y tipos. Fallo de repositorios no significa cero repositorios. textContent trata cadenas remotas como texto. Map conserva datos en esta visita, no promete vigencia ni persistencia.

## Laboratorio guiado

1. Abre sin red: comprueba que la muestra se identifica como ficticia.
2. Escribe un usuario válido, pulsa Buscar perfil o Enter. Con red, revisa en DevTools las dos solicitudes y su estado HTTP; no necesitas clave.
3. Consulta otro usuario y vuelve al primero. La caché completa evita nuevas llamadas y el mensaje distingue su procedencia.
4. Simula red lenta y edita el campo antes de que llegue la respuesta. El resultado anterior no debe aparecer.
5. Prueba una cuenta inexistente. El mensaje distingue usuario solicitado y demo local.
6. A 320 px prueba teclado y estado anunciado; no debe perderse el foco durante una respuesta.

| Caso | Resultado correcto |
|---|---|
| Campo inválido con espacio | Sin petición, explicación de entrada |
| Perfil 200, repos 403 | Perfil disponible; fallo parcial, sin caché completa |
| Perfil 404 | Muestra local identificada como ajena a esa cuenta |
| A tarda más que B | Solo B se publica |
| B está en caché mientras A espera | B se conserva aunque A llegue tarde |
| Editar durante una consulta | Invalida A sin nueva petición hasta enviar |
| Bio con etiquetas | Texto literal |

## Modalidades V1.0

**Guiada:** reconstruye formulario y fixture, render seguro, normalización, cliente HTTP, identidad y caché. Contrasta cada paso con la tabla.

**Semiguiada:** crea archivos en una carpeta temporal vacía, no dentro del repositorio; implementa los requisitos sin copiar la solución.

```bash
mkdir -p "JAVASCRIPT/Proyectos/GitHub Profile Explorer/documentacion"
cd "JAVASCRIPT/Proyectos/GitHub Profile Explorer"
touch index.html app.js rubrica.json documentacion/01-guia-construccion.md
```

**Autónoma:** reconstruye el cliente desde cero. Usa dobles de fetch con promesas controladas para demostrar fallo parcial, orden invertido, caché y edición. No dependas de una cuenta personal ni de capturas como único criterio.

## Pistas y solución separada

1. Concepto: conserva una identidad, no solo una señal.
2. Herramienta: AbortController y comparación de identidad después de await.
3. Procedimiento: cancela antes de consultar caché; distingue fallos por recurso y usa nodos de texto.
4. Solución razonada: compara con [app.js](../app.js); normalizeProfile y normalizeRepos aíslan formas externas, cancel invalida trabajo, searchUser decide origen, renderProfile materializa el resultado. No se puntúa copiar código.

## Evaluación y resumen

Explica por qué abortar no basta, demuestra orden invertido y justifica cuándo usar caché. Distingue resultado vacío de fallo parcial, fuente y estado de conexión. Contrasta rúbrica, consola, teclado y siete anchos: 320, 375, 390, 768, 1024, 1366, 1920 px. La revisión automática no acredita dominio.

Referencias: [API REST de GitHub](https://docs.github.com/es/rest/users/users), [MDN fetch](https://developer.mozilla.org/es/docs/Web/API/Fetch_API), [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController).
