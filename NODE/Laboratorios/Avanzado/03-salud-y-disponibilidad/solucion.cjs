'use strict'; // Mantiene las declaraciones en modo estricto.
// Propósito: distinguir salud del proceso y disponibilidad para recibir trabajo.
const http = require('node:http'); // Usa HTTP nativo sin dependencias.
function crearServicio() {
    let listo = true; // El ejemplo no requiere conexiones externas para iniciar.
    const servidor = http.createServer((req, res) => {
        const ruta = new URL(req.url, 'http://localhost').pathname; // Separa ruta y consulta.
        let estado = 404; // Una ruta no reconocida devuelve 404.
        let datos = { error: 'Ruta no encontrada' };
        if (req.method !== 'GET') {
            estado = 405; // Las rutas del laboratorio son de solo lectura.
            datos = { error: 'Método no permitido' };
            res.setHeader('Allow', 'GET'); // Informa qué método está disponible.
        } else if (ruta === '/health') {
            estado = 200; // El proceso sigue respondiendo durante el drenaje.
            datos = { estado: 'vivo' };
        } else if (ruta === '/ready') {
            estado = listo ? 200 : 503; // Señala indisponibilidad; no bloquea por sí mismo otras rutas.
            datos = { listo };
        }
        res.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' }); // Declara estado y formato.
        res.end(JSON.stringify(datos)); // Termina cada respuesta con JSON.
    });
    return { servidor, prepararCierre() { listo = false; } }; // Separa la señal de disponibilidad del cierre del socket.
}
module.exports = { crearServicio }; // Permite probar una instancia aislada.
