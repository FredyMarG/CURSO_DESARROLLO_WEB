# GUÍA COMPLETA — Notifications API en JavaScript

> **Nivel:** Avanzado · M54 (repaso progresivo)  
> **Prerrequisitos:** M53, eventos DOM, promesas, `async/await`, contexto seguro y visibilidad de documento. Service Worker es ampliación posterior, no requisito de este módulo.  
> **Objetivo:** Dominar la API nativa de Notificaciones (*Notifications API*) en JavaScript para solicitar permisos de forma segura al usuario, verificar el estado de autorización y emitir alertas visuales a nivel de sistema operativo incluso cuando el usuario no está mirando la pestaña activa.

---

# ¿Qué es la Notifications API?

La **Notifications API** permite que una página o aplicación web envíe notificaciones nativas que se muestran fuera de la ventana del navegador, directamente en el centro de notificaciones del sistema operativo (Windows, macOS, Linux, Android).

A diferencia de un `alert()` tradicional o un *toast* interno en HTML, estas alertas pueden aparecer fuera de la pestaña si el navegador y el sistema lo permiten, lo que las hace ideales para chats, recordatorios, correos entrantes o alertas críticas.

> **Requisito de seguridad:** Por políticas estrictas de privacidad, comprueba `window.isSecureContext` (normalmente HTTPS o localhost), soporte y estado del permiso. El permiso corresponde al origen (esquema, host y puerto), no solo al dominio. Algunos navegadores limitan solicitudes desde marcos de otro origen.

---

# Verificación de estado: `Notification.permission`

Antes de intentar mostrar cualquier alerta, es obligatorio consultar la propiedad estática **`Notification.permission`**, la cual devuelve una cadena de texto (*string*) con el estado actual de autorización del usuario para el origen actual:

* **`"default"`:** El usuario aún no ha tomado una decisión (ni aceptó ni rechazó). El navegador se comporta como si el permiso estuviera denegado hasta que se solicite explícitamente.
* **`"granted"`:** El usuario concedió permiso explícito para mostrar notificaciones.
* **`"denied"`:** El usuario bloqueó las notificaciones. Mientras siga en este estado, la web no puede volver a mostrar el cuadro de solicitud ni emitir alertas.

```javascript
// Comprobación básica de soporte y permiso actual
if (!("Notification" in window)) {
    console.log("Este navegador no soporta notificaciones de escritorio.");
} else {
    console.log("Estado actual del permiso:", Notification.permission);
}
```

---

# Solicitud de autorización: `Notification.requestPermission()`

El método estático **`Notification.requestPermission()`** solicita autorización al navegador. Puede devolver un estado sin mostrar un diálogo; un permiso bloqueado se modifica en ajustes, no insistiendo por código.

Este método es asíncrono y devuelve una **Promesa (*Promise*)** que se resuelve con la decisión final del usuario (`"granted"`, `"denied"` o `"default"`).

```javascript
// Uso moderno con async / await
const pedirPermiso = async () => {
    if (!window.isSecureContext || !("Notification" in window)) return "no disponible";
    if (Notification.permission !== "default") return Notification.permission;
    try {
        return await Notification.requestPermission();
    } catch (error) {
        console.error(error.message);
        return "no disponible";
    }
};
```

> **Regla de oro de los navegadores:** Este método **debe ejecutarse dentro de un evento iniciado por el usuario** (como el `click` de un botón). Si intentas llamarlo automáticamente al cargar la página (`DOMContentLoaded`), el navegador puede bloquearla o ignorarla. Invoca pedirPermiso desde un botón, no automáticamente.

---

# Creación y envío: `new Notification(msg, options)`

Una vez que `Notification.permission === "granted"`, puedes intentar solicitar una notificación no persistente instanciando el constructor. En muchos móviles genera `TypeError`; captura esa excepción y conserva un aviso interno. El permiso no garantiza visualización ni lectura. El mecanismo persistente se estudia en Service Worker. Puedes usar **`new Notification(titulo, options)`**.

*(Nota: Aunque conceptualmente representa el mensaje principal, el primer argumento es el **título** de la alerta, y el segundo es un objeto opcional de configuración).*

### Propiedades principales del objeto `options`
* **`body`:** Texto descriptivo adicional que aparece debajo del título principal.
* **`icon`:** URL de la imagen o logotipo que acompaña la notificación.
* **`image`:** URL de una imagen grande destacada dentro del cuerpo de la alerta (soportado en varios navegadores).
* **`tag`:** Identificador único. Si envías dos notificaciones con el mismo `tag`, la nueva reemplaza a la anterior en lugar de apilar varias alertas iguales.
* **`silent`:** Booleano (`true` / `false`). Si es `true`, silencia el sonido o vibración predeterminada del sistema.
* **`requireInteraction`:** Booleano. Si es `true`, solicita al sistema que permanezca visible; el navegador y el SO pueden ignorarlo.

```javascript
const enviarAlerta = () => {
    if (!window.isSecureContext || !("Notification" in window) || Notification.permission !== "granted") return;
    try {
        const notificacion = new Notification("¡Proceso Completado!", {
            body: "Tu reporte mensual ya está listo para descargar.",
            tag: "reporte-mensual"
        });
        notificacion.addEventListener("error", () => console.warn("Usa el aviso interno"));
    } catch (error) {
        console.warn("Aviso interno:", error.message);
    }
};
```

---

# Eventos de la instancia de notificación

Cada objeto creado con `new Notification()` permite escuchar interacciones directas del usuario sobre la tarjeta de alerta:

* **`click`:** Se dispara cuando el usuario hace clic sobre la notificación (muy útil para enfocar la pestaña con `window.focus()` o redirigir a una ruta).
* **`close`:** Se ejecuta cuando el usuario cierra la notificación o el sistema la oculta tras expirar su tiempo.
* **`error`:** Se activa si ocurre algún fallo al intentar mostrar la alerta.
* **`show`:** El navegador informa que se mostró, sin asegurar que el usuario haya leído el mensaje.

```javascript
// Tras un clic explícito y con soporte, contexto y permiso comprobados:
function vincularNotificacion(noti) {
    noti.addEventListener("click", () => {
        window.focus(); // Solicita foco; el navegador decide.
        noti.close();   // Solicita el cierre.
    });
}
```

---

# Analogías del mundo real

### 1. El Portero de un Edificio Residencial (`requestPermission`) 🏢
* Antes de que un repartidor pueda subir a dejarte un paquete en tu puerta (`new Notification`), el portero llama por el citófono para pedirte autorización (`Notification.requestPermission()`).
* Si le dices que sí (`"granted"`), los siguientes paquetes suben directo. Si le dices que no vuelva a molestar (`"denied"`), el portero rechazará cualquier entrega futura sin volver a llamarte.

### 2. El Tablero de Avisos con Etiquetas (`tag`) 📌
* Usar la propiedad `tag` es como tener un espacio reservado en la pizarra con el título *"Estado de descarga"*: en lugar de pegar 10 notas adhesivas distintas por cada avance, reemplazas la misma nota actualizando su contenido para no saturar el tablero.

---

# Diagrama de flujo del ciclo de notificaciones

```
   [ Verificar soporte: "Notification" in window ]
                         │
                         ▼
          ¿Qué valor tiene Notification.permission?
                         │
        ┌────────────────┼────────────────┐
        ▼                ▼                ▼
   [ "denied" ]     [ "default" ]    [ "granted" ]
        │                │                │
        ▼                ▼                │
  ( Fin: Bloqueado ) ( Esperar clic )     │
                         │                │
                         ▼                │
              ( requestPermission() )     │
                         │                │
                 ┌───────┴───────┐        │
                 ▼               ▼        │
            [ Rechaza ]     [ Acepta ] ───┘
                 │                        │
                 ▼                        ▼
           ( Fin: No mostrar )  ( new Notification(msg, options) )
                                          │
                                          ▼
                                [ Solicitud al SO; observar show/error ]
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Pide permiso en contexto:** Explica primero mediante un botón o interruptor dentro de tu interfaz por qué son útiles las alertas (ej. *"Activar avisos de nuevos mensajes"*) antes de invocar `requestPermission()`.
* **Combínala con `visibilitychange`:** Si el usuario ya tiene la pestaña activa y mirando la pantalla (`document.visibilityState === "visible"`), suele ser mejor mostrar un aviso sutil dentro de la web en lugar de lanzar una notificación externa del sistema operativo.
* **Usa `window.focus()` en el evento `click`:** Ayuda al usuario a regresar inmediatamente a la pestaña de tu aplicación al pulsar la alerta.

### ❌ Errores Comunes
* **Pedir permisos apenas carga la página:** Además de ofrecer una mala experiencia de usuario, navegadores como Firefox y Safari bloquean automáticamente cualquier llamada a `requestPermission()` que no provenga de un gesto explícito del usuario (clic o toque).
* **Spamear notificaciones sin `tag`:** Enviar múltiples alertas seguidas sin agruparlas mediante `tag` provoca que el usuario revoque los permisos desde la configuración del navegador.

---

# Proyecto Integrador: Sistema de Alertas Inteligente

A continuación se presenta una implementación completa que gestiona el botón de permisos, valida el estado actual y emite una notificación interactiva:

```html
<!-- Estructura HTML -->
<div class="panel-notificaciones">
    <button id="btn-activar">Activar Notificaciones</button>
    <button id="btn-enviar" disabled>Enviar Alerta de Prueba</button>
    <p id="estado-permiso" role="status">Estado actual: verificando...</p>
</div>
```

```javascript
// Lógica del proyecto: permiso consultado al cargar, nunca solicitado automáticamente.
const btnActivar = document.getElementById("btn-activar");
const btnEnviar = document.getElementById("btn-enviar");
const textoEstado = document.getElementById("estado-permiso");
let pendiente = false;

function estado() {
    if (!window.isSecureContext || !("Notification" in window)) return "no disponible";
    return Notification.permission;
}

function actualizarInterfaz() {
    const permiso = estado();
    btnActivar.disabled = pendiente || permiso !== "default";
    btnEnviar.disabled = pendiente || permiso !== "granted";
    textoEstado.textContent = "Permiso: " + permiso + ". Aviso interno disponible.";
}

btnActivar.addEventListener("click", async () => {
    if (pendiente || estado() !== "default") return;
    pendiente = true;
    actualizarInterfaz();
    let error = "";
    try { await Notification.requestPermission(); }
    catch (e) { error = e.message; }
    finally {
        pendiente = false;
        actualizarInterfaz();
        if (error) textoEstado.textContent = "Solicitud fallida: " + error;
        if (estado() === "granted") btnEnviar.focus();
        else if (estado() === "default") btnActivar.focus();
        else { textoEstado.setAttribute("tabindex", "-1"); textoEstado.focus(); }
    }
});

function mostrarNotificacion(titulo, mensaje) {
    // No se promete alerta real si el constructor falla o el estado cambió.
    if (estado() !== "granted") {
        actualizarInterfaz();
        textoEstado.textContent = "Aviso interno: " + titulo + " — " + mensaje;
        return;
    }
    try {
        const alerta = new Notification(titulo, { body: mensaje, tag: "alerta-sistema" });
        textoEstado.textContent = "Alerta solicitada al sistema: " + titulo;
        alerta.addEventListener("error", () => {
            textoEstado.textContent = "Aviso interno: " + titulo;
        });
        alerta.addEventListener("click", () => { window.focus(); alerta.close(); });
    } catch (e) {
        textoEstado.textContent = "Aviso interno: " + titulo + " (" + e.message + ")";
    }
}

btnEnviar.addEventListener("click", () => mostrarNotificacion("Nueva tarea", "Revisa el proyecto."));
window.addEventListener("focus", actualizarInterfaz);
actualizarInterfaz();
```

### Modalidades del proyecto y criterios de aceptación

- **Guiado:** guarda el HTML y el JavaScript del ejemplo en una carpeta temporal y enlaza el script con defer. Sirve la carpeta por HTTP en localhost. Abre la página; comprueba que no solicita permisos ni envía avisos automáticamente. Los botones reflejan el estado. No introduzcas información personal.
- **Semiguiado:** añade un botón de aviso interno que funcione siempre (incluido denied) y diferencia en el texto del estado las solicitudes rechazadas y los fallos de emisión; conserva el foco y usa textContent.
- **Autónomo:** diseña un aviso de tarea con una política que evite duplicados (tag estable), solo intente alertas nativas en segundo plano con permiso, y ofrezca siempre una alternativa interna. Documenta qué modificarías para una notificación persistente después de estudiar Service Workers.

**Comprueba:** cero peticiones automáticas al cargar; default permite solicitar, denied no insiste, granted habilita envío sin emitir automáticamente; ausencia de soporte y excepción del constructor ofrecen aviso interno; entrada con etiquetas se visualiza literalmente. Explica la diferencia entre “solicitada al sistema” y “show recibido”. Un aviso del SO real es opcional si el dispositivo no lo soporta.

---

# Resumen técnico

* **`Notification.permission`** permite consultar en cualquier momento si el usuario tiene el estado `"default"`, `"granted"` o `"denied"`.
* **`Notification.requestPermission()`** retorna una promesa con la respuesta del usuario y debe ejecutarse siempre tras una interacción explícita (como un clic).
* **`new Notification(titulo, options)`** crea y muestra la notificación nativa en el sistema operativo utilizando configuraciones como `body`, `icon`, `tag` y `silent`.
* **Las instancias de notificación** soportan eventos como `click` y `close` para enfocar la ventana del navegador o ejecutar acciones al interactuar con la alerta.


---

# Conceptos Complementarios: Service Worker Notifications y Botones de Acción

Como ampliación posterior a Service Workers, las notificaciones persistentes permiten interacción más allá de la vida de la página. Requieren un registro activo, permiso y contexto seguro. Recibir mensajes cuando la página está cerrada necesita además una fuente de evento (por ejemplo Push, no incluido aquí). Se utiliza **`registration.showNotification()`** desde un Service Worker:

```javascript
// Dentro de un contexto con Service Worker registrado
const reg = await navigator.serviceWorker.ready;
await reg.showNotification("Nuevo Pedido #402", {
    body: "Un cliente acaba de confirmar su compra.",
    tag: "pedido-402",
    actions: [
        { action: "ver", title: "👁️ Ver Pedido" },
        { action: "descartar", title: "✖️ Ignorar" }
    ]
});
```

> **Nota:** La opción `actions` corresponde a notificaciones persistentes; su disponibilidad y cantidad dependen de plataforma. El Service Worker maneja `notificationclick` y `notificationclose`. No registres un worker en la raíz de la academia para esta prueba.

---

# Ejercicios

## Nivel 1
Escribe un script que verifique contexto seguro y soporte y muestre el permiso actual sin solicitarlo.

## Nivel 2
Crea un botón en HTML (`#btn-permiso`) que, al hacer clic, solicite autorización mediante `Notification.requestPermission()` usando `async/await` y muestre un mensaje distinto para `"granted"`, `"denied"` y `"default"`; maneja ausencia y rechazo.

## Nivel 3
Crea una función `notificarSiOculto(titulo, mensaje)` que combine `document.hidden` con `Notification`: si la pestaña está oculta y el permiso es `"granted"`, lanza una notificación con `tag: "aviso-unico"` y enfoca la ventana al hacer clic; si está visible, falta autorización o falla el constructor, muestra un aviso interno como texto.

---

# Ayudas progresivas

| Reto | Pista conceptual | Herramienta | Procedimiento |
| --- | --- | --- | --- |
| 1 | Detectar no es pedir | isSecureContext, Notification.permission | Verifica contexto y soporte; informa sin llamada nativa |
| 2 | Una solicitud exige gesto y puede no tener decisión | click, await, try/catch | Consulta default, espera decisión, no insistas si denied |
| 3 | El permiso no garantiza visualización | document.hidden, tag, textContent | Si no procede la alerta o falla, usa un aviso interno |

La cuarta ayuda es cada solución; predice resultados antes de consultar.

# Solucionario paso a paso

## Solución Nivel 1
```javascript
if (window.isSecureContext && "Notification" in window) {
    console.log("Permiso actual:", Notification.permission);
} else {
    console.log("Este navegador no soporta Notifications API.");
}
```

## Solución Nivel 2
```javascript
document.getElementById("btn-permiso").addEventListener("click", async () => {
    if (!window.isSecureContext || !("Notification" in window)) return console.log("Aviso interno disponible");
    try {
        const decision = Notification.permission === "default" ? await Notification.requestPermission() : Notification.permission;
        console.log(decision === "granted" ? "Autorizado" : decision === "denied" ? "Denegado" : "Sin decisión");
    } catch (e) { console.warn("Aviso interno:", e.message); }
});
```

## Solución Nivel 3
```javascript
const notificarSiOculto = (titulo, mensaje) => {
    const aviso = () => console.log("Aviso interno:", titulo, mensaje);
    if (!document.hidden || !window.isSecureContext || !("Notification" in window) || Notification.permission !== "granted") return aviso();
    try {
        const noti = new Notification(titulo, { body: mensaje, tag: "aviso-unico" });
        noti.addEventListener("click", () => { window.focus(); noti.close(); });
        noti.addEventListener("error", aviso);
    } catch { aviso(); }
};
```

---

# Hoja de Trucos (Cheatsheet)

| API / Propiedad | Tipo | Uso Principal |
| :--- | :--- | :--- |
| `Notification.permission` | String | `"default"`, `"granted"` o `"denied"` |
| `Notification.requestPermission()` | Promise | Pide autorización (solo dentro de un clic) |
| `new Notification(title, options)` | Constructor | Emite alerta nativa (`body`, `icon`, `tag`, `silent`) |
| `noti.addEventListener("click", fn)` | Evento | Permite ejecutar `window.focus()` y `noti.close()` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA COMPLETA — Notifications API en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Laboratorio de diagnóstico: autorización no equivale a visualización

1. Ejecuta este modelo puro en consola (Node o navegador, sin solicitar permisos reales). Predice la salida.
2. Cambia un solo campo y explica por qué se mantiene o cambia el destino.
3. En la presentación M54, usa Simular en Terminal con texto literal `<b>hola</b>`. El aviso no debe interpretarse como HTML.
4. Opcional: en un navegador de escritorio compatible, abre desde HTTPS o localhost, pulsa Solicitar Permiso solo si deseas habilitarlo y después pulsa Enviar Notificación Real. Observa el estado/eventos; ajusta o revoca el permiso desde los controles del navegador. No se exige notificación real en plataformas incompatibles.

```javascript
function decidirAviso({ seguro, soportado, permiso, oculta }) {
    if (!seguro || !soportado || permiso !== "granted" || !oculta) return "interno";
    return "intentar nativo";
}

const base = { seguro: true, soportado: true, permiso: "granted", oculta: true };
for (const cambio of [
    {}, { permiso: "denied" }, { permiso: "default" },
    { soportado: false }, { seguro: false }, { oculta: false }
]) {
    console.log(decidirAviso({ ...base, ...cambio }));
}
```

**Resultado esperado:** "intentar nativo" seguido de cinco "interno". Aun en el primer caso, captura error del constructor y usa el aviso interno; nunca asumas que el SO muestra la alerta. El modelo no modifica permisos reales.

**Autoevaluación:** ¿Qué diferencia existe entre default y denied? ¿Por qué no debes solicitar al cargar? ¿Qué ocurre si el constructor falla pese a granted? ¿Qué requisito adicional necesita una alerta persistente? Verifica tus respuestas contra las secciones y casos de arriba. No confundas permiso, evento show y dominio del estudiante.

### Referencias específicas

- [MDN: Using the Notifications API](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API/Using_the_Notifications_API)
- [MDN: Notification constructor](https://developer.mozilla.org/en-US/docs/Web/API/Notification/Notification)
- [MDN: showNotification](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/showNotification)
- [WHATWG Notifications](https://notifications.spec.whatwg.org/)
