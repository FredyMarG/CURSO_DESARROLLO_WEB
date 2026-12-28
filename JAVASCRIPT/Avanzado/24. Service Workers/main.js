/**
 * M57 — guía de consola y modelo puro de ciclo de vida. No registra un
 * Service Worker ni abre CacheStorage, en Node ni al cargar el navegador.
 */
'use strict';

// El modelo permite predecir estados sin introducir una API falsa en navigator.
function crearModeloM57() {
    let registrado = false; // Estado lógico local, no persistente.
    return {
        registrar() { registrado = true; return 'Modelo: registrado, instalado y controlando (simulado)'; },
        estado() { return registrado; }, // La existencia es verdadera únicamente dentro del modelo.
        mensaje() { return registrado ? 'Modelo: PONG (simulado)' : 'Modelo: registra primero'; },
        sonda() { return registrado ? 'Modelo: HIT (simulado)' : 'Modelo: registra primero'; },
        retirar() { registrado = false; return 'Modelo: retirado (sin efectos nativos)'; }
    };
}

// En terminal se ejecuta la secuencia de estados, con resultados explícitamente simulados.
function ejecutarGuiaServiceWorkers() {
    console.log('1. Intermediario de red: sin DOM ni localStorage; el proceso puede terminar y reiniciarse.');
    console.log('2. Registro bajo HTTPS/localhost; install espera la precarga; activate puede esperar.');
    const modelo = crearModeloM57(); // Instancia nueva, independiente de cualquier navegador.
    console.log('M57 — MODELO de consola; no es un Service Worker real.');
    console.log(modelo.mensaje()); // Antes de registrar no hay destinatario.
    console.log(modelo.registrar()); // Representación de install y activate, no observación real.
    console.log(modelo.mensaje()); // Protocolo PING/PONG modelado.
    console.log('3. fetch + respondWith: CacheStorage de nombre propio, no todas las cachés del origen.');
    console.log(modelo.sonda()); // Respuesta sintética modelada de CacheStorage.
    console.log('Network-first para recursos frescos; cache-first para la sonda. Un 404 no es un fallo de red.');
    console.log(modelo.retirar()); // No elimina datos del origen.
    console.log(modelo.sonda()); // Predice que ya no existe el controlador del modelo.
    console.log('4. Analogía: recepcionista (revisa su armario) y relevo de guardia (no mezclar versiones).');
    console.log('Versiona la caché, evita precargar sw.js, reclama clientes mediante waitUntil(clients.claim()).');
    console.log('Push y sync son ampliaciones sujetas a soporte; no son requisitos del módulo.');
    console.log('Práctica real: HTTPS/localhost, diapositiva 9; comprueba controller, HIT y retirada.');
}

// CommonJS solo exporta el modelo para probar el comportamiento y permite ejecución literal.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { crearModeloM57 };
    if (require.main === module) ejecutarGuiaServiceWorkers();
}
