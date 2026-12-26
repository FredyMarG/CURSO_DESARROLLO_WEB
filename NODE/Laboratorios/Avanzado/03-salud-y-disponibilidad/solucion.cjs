'use strict'; // Mantiene las declaraciones en modo estricto.
// Propósito: distinguir salud del proceso y disponibilidad para recibir trabajo.
const http = require('node:http'); // Usa HTTP nativo sin dependencias.
function crearServicio() { // Mantiene la disponibilidad aislada por instancia.
    let listo = true; // El ejemplo no requiere conexiones externas para iniciar.
    const servidor = http.createServer((req, res) => { // Atiende cada solicitud de forma independiente.
        let ruta; // Solo se utiliza después de analizar correctamente la URL.
        try { // Evita que una URL inválida provoque una excepción sin atender.
            ruta = new URL(req.url, 'http://localhost').pathname; // Separa ruta y consulta.
        } catch { // El cliente alcanzó HTTP, pero su URL no puede interpretarse.
            res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' }); // Señala solicitud inválida.
            return res.end(JSON.stringify({ error: 'Solicitud inválida' })); // Finaliza sin derribar el servicio.
        }
        let estado = 404; // Una ruta no reconocida devuelve 404.
        let datos = { error: 'Ruta no encontrada' }; // Cuerpo por defecto sin anunciar métodos inexistentes.
        if (ruta === '/health' || ruta === '/ready') { // Solo examina el método para recursos conocidos.
            if (req.method !== 'GET') { // Los dos recursos del laboratorio son de solo lectura.
                estado = 405; // El recurso existe pero no admite este método.
                datos = { error: 'Método no permitido' }; // Distingue el caso de un 404.
                res.setHeader('Allow', 'GET'); // Informa qué método está disponible.
            } else if (ruta === '/health') { // Consulta la existencia operativa del proceso.
                estado = 200; // El proceso sigue respondiendo durante el drenaje.
                datos = { estado: 'vivo' }; // La salud no implica disponibilidad.
            } else { // La única ruta conocida restante es /ready.
                estado = listo ? 200 : 503; // Señala indisponibilidad; no bloquea por sí mismo otras rutas.
                datos = { listo }; // Devuelve la disponibilidad actual en JSON.
            }
        }
        res.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' }); // Declara estado y formato.
        res.end(JSON.stringify(datos)); // Termina cada respuesta con JSON.
    });
    return { servidor, prepararCierre() { listo = false; } }; // Separa la señal de disponibilidad del cierre del socket.
}
module.exports = { crearServicio }; // Permite probar una instancia aislada.
