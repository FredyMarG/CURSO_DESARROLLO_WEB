/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: HTML5 CANVAS 2D API
 * ARCHIVO: main.js
 * LABORATORIO INTERACTIVO DE DIBUJO EN CANVAS 2D
 * Depende de los controles de index.html y la API nativa Canvas/Pointer Events.
 * La navegación y el quiz se mantienen en slides.js/academy.js compartidos.
 * Documentación pedagógica LÍNEA POR LÍNEA en español
 * ============================================================================
 */
(function () { // Encapsula la lógica para evitar variables globales
    'use strict'; // Activa el modo estricto de JavaScript

    // Obtiene referencias del lienzo y su contexto de renderizado 2D
    const canvas = document.getElementById('canvasLab'); // Referencia al elemento <canvas>
    if (!canvas) return; // Sale de forma segura si el lienzo no existe
    const ctx = canvas.getContext('2d'); // Puede devolver null si el contexto no está disponible.
    if (!ctx) { document.getElementById('cvActionStatus').textContent = 'No se pudo iniciar el contexto 2D.'; return; }

    // Referencias de controles del laboratorio
    const colorInput = document.getElementById('cvColor'); // Selector de color
    const widthInput = document.getElementById('cvWidth'); // Control deslizante de grosor
    const widthVal = document.getElementById('cvWidthVal'); // Etiqueta de píxeles actuales
    const coordsLabel = document.getElementById('cvCoords'); // Indicador de coordenadas (x, y)

    // Estado interno del pincel libre; cada gesto se identifica por pointerId.
    let activePointer = null; // Un solo puntero posee el trazo; evita mezclar dedos, lápices y ratón.
    let lastPoint = null; // Punto del último segmento pintado, no la ruta completa.

    // Función auxiliar para registrar eventos en consola DevTools y consola visual si existe
    function registrar(msg) { // Declara función auxiliar
        const status = document.getElementById('cvActionStatus'); // Da una descripción textual sin depender del bitmap o del color.
        if (status) status.textContent = msg; // Solo anuncia acciones terminadas; no cada movimiento.
        console.log('[Canvas 2D Lab]', msg); // Imprime en consola del navegador
        const logBox = document.getElementById('jrConsoleLog'); // Busca panel de consola unificado
        if (logBox) { // Si el panel ya fue inyectado
            const line = document.createElement('div'); // Crea línea de registro
            line.className = 'jr-log-line ok'; // Aplica clase visual
            line.textContent = `[${new Date().toLocaleTimeString()}] 🎨 ${msg}`; // Asigna texto con hora
            logBox.appendChild(line); // Añade la línea al panel
            logBox.scrollTop = logBox.scrollHeight; // Desplaza el scroll al final
        }
    }

    // Dibuja una rejilla guía de fondo de 40x40 px
    function dibujarRejilla() { // Declara función para rejilla
        ctx.save(); // Guarda el estado actual del contexto
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)'; // Color sutil para las líneas guía
        ctx.lineWidth = 1; // Grosor fino de 1 píxel
        for (let x = 40; x < canvas.width; x += 40) { // Recorre columnas cada 40px
            ctx.beginPath(); // Inicia nueva línea vertical
            ctx.moveTo(x, 0); // Ubica lápiz en borde superior
            ctx.lineTo(x, canvas.height); // Traza hasta borde inferior
            ctx.stroke(); // Dibuja la línea
        }
        for (let y = 40; y < canvas.height; y += 40) { // Recorre filas cada 40px
            ctx.beginPath(); // Inicia nueva línea horizontal
            ctx.moveTo(0, y); // Ubica lápiz en borde izquierdo
            ctx.lineTo(canvas.width, y); // Traza hasta borde derecho
            ctx.stroke(); // Dibuja la línea
        }
        ctx.restore(); // Restaura estilos anteriores del contexto
        registrar('Rejilla de coordenadas (40x40 px) dibujada'); // Registra acción
    }

    // Dibuja un rectángulo en posición aleatoria dentro del lienzo
    document.getElementById('btnDrawRect')?.addEventListener('click', () => { // Evento clic en rectángulo
        const x = Math.floor(Math.random() * (canvas.width - 140)) + 20; // Coordenada X segura
        const y = Math.floor(Math.random() * (canvas.height - 100)) + 20; // Coordenada Y segura
        ctx.fillStyle = colorInput.value; // Usa el color elegido
        ctx.fillRect(x, y, 110, 70); // Pinta rectángulo relleno
        registrar(`fillRect(${x}, ${y}, 110, 70) con color ${colorInput.value}`); // Registra coordenadas
    });

    // Dibuja un círculo usando beginPath() y arc()
    document.getElementById('btnDrawCircle')?.addEventListener('click', () => { // Evento clic en círculo
        const cx = Math.floor(Math.random() * (canvas.width - 120)) + 60; // Centro X aleatorio
        const cy = Math.floor(Math.random() * (canvas.height - 120)) + 60; // Centro Y aleatorio
        ctx.beginPath(); // Aísla la ruta para evitar trazos previos
        ctx.arc(cx, cy, 42, 0, Math.PI * 2); // Traza circunferencia completa de 360 grados
        ctx.fillStyle = colorInput.value; // Asigna color de relleno
        ctx.fill(); // Rellena el círculo
        ctx.lineWidth = Number(widthInput.value); // Define grosor del borde
        ctx.strokeStyle = '#ffffff'; // Contorno blanco nítido
        ctx.stroke(); // Dibuja el contorno
        registrar(`arc(${cx}, ${cy}, 42, 0, 2π)`); // Registra en consola
    });

    // Dibuja un triángulo usando moveTo(), lineTo() y closePath()
    document.getElementById('btnDrawTriangle')?.addEventListener('click', () => { // Evento clic en triángulo
        const x = Math.floor(Math.random() * (canvas.width - 140)) + 70; // Vértice superior X
        const y = Math.floor(Math.random() * (canvas.height - 120)) + 20; // Vértice superior Y
        ctx.beginPath(); // Inicia ruta independiente
        ctx.moveTo(x, y); // Punto superior
        ctx.lineTo(x + 55, y + 85); // Vértice inferior derecho
        ctx.lineTo(x - 55, y + 85); // Vértice inferior izquierdo
        ctx.closePath(); // Cierra el triángulo automáticamente
        ctx.fillStyle = colorInput.value; // Color seleccionado
        ctx.fill(); // Pinta el interior
        registrar(`Triángulo con closePath() en (${x}, ${y})`); // Registra acción
    });

    // Botón para dibujar rejilla y botón para limpiar todo el lienzo
    document.getElementById('btnDrawGrid')?.addEventListener('click', dibujarRejilla); // Registra rejilla
    document.getElementById('btnClearCanvas')?.addEventListener('click', () => { // Registra limpieza
        finishStroke(activePointer, false); // Una limpieza invalida el trazo que estaba en curso.
        ctx.clearRect(0, 0, canvas.width, canvas.height); // Borra píxeles, no los estilos del contexto.
        registrar('clearRect(0, 0, width, height) — Lienzo limpiado'); // Registra acción
    });

    // Actualiza etiqueta de grosor al mover el slider
    widthInput?.addEventListener('input', () => { // Escucha cambios del control range
        if (widthVal) widthVal.textContent = `${widthInput.value}px`; // Actualiza texto visual
    });

    // Convierte coordenadas CSS del contenido (sin bordes) en coordenadas del bitmap.
    function bitmapPoint(clientX, clientY, rect, inset, width, height) {
        const cssWidth = rect.width - inset.left - inset.right; // Ancho visible donde se pintan los píxeles.
        const cssHeight = rect.height - inset.top - inset.bottom; // Alto visible, no el atributo height.
        if (cssWidth <= 0 || cssHeight <= 0) return null; // No divide entre cero si la vista está oculta.
        const bound = (value, limit) => Math.max(0, Math.min(limit - 1, Math.round(value))); // Acota al bitmap al salir de los bordes.
        return {
            x: bound((clientX - rect.left - inset.left) * width / cssWidth, width),
            y: bound((clientY - rect.top - inset.top) * height / cssHeight, height)
        };
    }

    function obtenerCoords(event) {
        const rect = canvas.getBoundingClientRect(); // El área CSS puede reducirse por responsive o zoom.
        const style = getComputedStyle(canvas); // Resta bordes del CSS compartido, que no son píxeles del bitmap.
        const border = property => Number.parseFloat(style[property]) || 0;
        return bitmapPoint(event.clientX,event.clientY,rect,{
            left:border('borderLeftWidth'),right:border('borderRightWidth'),
            top:border('borderTopWidth'),bottom:border('borderBottomWidth')
        },canvas.width,canvas.height);
    }

    // Cada movimiento añade un único segmento con el color actual; no repinta los anteriores.
    function drawSegment(from, to) {
        ctx.beginPath(); // Aísla este segmento de rutas de figuras u otros trazos.
        ctx.moveTo(from.x,from.y); // Punto final del segmento anterior.
        ctx.lineTo(to.x,to.y); // Une con el punto actual.
        ctx.strokeStyle = colorInput.value; // Color elegido para este segmento, no los ya rasterizados.
        ctx.lineWidth = Number(widthInput.value); // Grosor indicado en unidades del contexto.
        ctx.lineCap = 'round'; // Suaviza el extremo compartido entre segmentos.
        ctx.lineJoin = 'round'; // Suaviza las uniones de la ruta.
        ctx.stroke(); // Renderiza únicamente la ruta recién construida.
    }

    function finishStroke(pointerId, announce = true) {
        if (activePointer === null || activePointer !== pointerId) return; // Ignora la salida de otro puntero.
        const point = lastPoint; // Conserva el destino antes de limpiar el estado.
        activePointer = null; // Suelta la propiedad del puntero antes de liberar su captura.
        lastPoint = null; // La siguiente pulsación empieza un trazo independiente.
        if (canvas.hasPointerCapture?.(pointerId)) canvas.releasePointerCapture(pointerId); // Permite recuperar los eventos de la vista normal.
        if (announce && point) registrar('Trazo terminado en (' + point.x + ', ' + point.y + ').');
    }

    canvas.addEventListener('pointerdown', event => {
        if (event.button !== 0 || event.isPrimary === false || activePointer !== null) return; // Solo gesto primario, uno a la vez.
        const point = obtenerCoords(event); // Deriva coordenadas del contenido real.
        if (!point) return; // Un elemento sin dimensiones no puede captar un trazo.
        activePointer = event.pointerId; // Registra identidad para descartar otros punteros.
        lastPoint = point;
        // La captura permite seguir dibujando al salir del lienzo; un evento sintético no posee un puntero activo del sistema.
        if (event.isTrusted && canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener('pointermove', event => {
        const point = obtenerCoords(event);
        if (!point) return;
        if (coordsLabel) coordsLabel.textContent = 'Cursor: (x: ' + point.x + ', y: ' + point.y + ')'; // Vista textual sin anuncios repetitivos.
        if (event.pointerId !== activePointer || !lastPoint) return; // No dibuja con puntero ajeno ni sin inicio.
        drawSegment(lastPoint,point); // Pinta un segmento sin volver a pasar por la ruta anterior.
        lastPoint = point; // La próxima línea comienza exactamente donde terminó esta.
    });

    const finishEvent = event => finishStroke(event.pointerId); // Una misma salida atiende finalización y cancelación.
    window.addEventListener('pointerup',finishEvent);
    window.addEventListener('pointercancel',finishEvent);
    canvas.addEventListener('lostpointercapture',finishEvent);
    window.addEventListener('pagehide',()=>finishStroke(activePointer,false)); // No conserva captura al salir.

    // Alternativa de teclado: el formulario permite dibujar segmentos arbitrarios, sin arrastre.
    const lineForm = document.getElementById('cvLineForm');
    lineForm?.addEventListener('submit', event => {
        event.preventDefault(); // Mantiene página, progreso y foco; no existe envío al servidor.
        if (!lineForm.checkValidity()) return; // No convierte entradas vacías o fuera de rango en coordenadas falsas.
        const read = id => Number(document.getElementById(id).value); // Convierte la representación textual a número.
        const from = {x:read('cvX1'),y:read('cvY1')}; // Origen solicitado.
        const to = {x:read('cvX2'),y:read('cvY2')}; // Destino solicitado.
        finishStroke(activePointer,false); // Separa el comando de teclado de un gesto abierto.
        drawSegment(from,to);
        registrar('Segmento de ('+from.x+', '+from.y+') a ('+to.x+', '+to.y+').');
    });

    // La evaluación y navegación pertenecen al motor común, no al simulador.
    // Dibuja una escena inicial de bienvenida al cargar el módulo
    dibujarRejilla(); // Pinta rejilla guía inicial
    ctx.fillStyle = '#00f0ff'; // Color neón inicial
    ctx.fillRect(40, 40, 120, 80); // Rectángulo de ejemplo
    ctx.beginPath(); // Inicia ruta de ejemplo
    ctx.arc(280, 140, 45, 0, Math.PI * 2); // Círculo de ejemplo
    ctx.strokeStyle = '#a855f7'; // Color púrpura
    ctx.lineWidth = 4; // Grosor 4px
    ctx.stroke(); // Dibuja contorno
})();
