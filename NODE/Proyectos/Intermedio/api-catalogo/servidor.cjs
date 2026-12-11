'use strict'; // Activa el modo estricto.
const http = require('node:http'); // Importa el servidor HTTP nativo, sin frameworks.
const productos = require('./productos.json'); // Carga el catálogo de solo lectura.
function responder(res, estado, datos) { // Centraliza la forma de todas las respuestas.
    res.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' }); // Declara código y tipo de contenido.
    res.end(JSON.stringify(datos)); // Serializa los datos y finaliza la respuesta.
}
function crearServidor() { // Permite iniciar la API o comprobarla desde otro archivo.
    return http.createServer((req, res) => { // Atiende cada solicitud con un callback.
        let ruta; // Almacena la ruta analizada.
        try { // Protege la API de una URL inválida.
            ruta = new URL(req.url, 'http://localhost').pathname; // Separa la ruta de la consulta.
        } catch { // Responde en lugar de dejar una excepción sin atender.
            return responder(res, 400, { error: 'Solicitud inválida' }); // Indica entrada incorrecta.
        }
        if (req.method !== 'GET') { // Este catálogo solo permite lectura.
            res.setHeader('Allow', 'GET'); // Informa qué método se acepta.
            return responder(res, 405, { error: 'Método no permitido' }); // Rechaza las escrituras.
        }
        if (ruta === '/productos') return responder(res, 200, productos); // Devuelve toda la colección.
        const coincidencia = /^\/productos\/([1-9]\d*)$/.exec(ruta); // Reconoce identificadores enteros positivos.
        if (coincidencia) { // Busca solamente cuando la ruta tiene el formato esperado.
            const producto = productos.find(p => String(p.id) === coincidencia[1]); // Compara identificadores sin coerción numérica.
            if (producto) return responder(res, 200, producto); // Devuelve el producto existente.
        }
        return responder(res, 404, { error: 'Recurso no encontrado' }); // Maneja productos y rutas inexistentes.
    });
}
if (require.main === module) { // Inicia el servidor únicamente al ejecutar este archivo.
    const servidor = crearServidor(); // Construye una instancia HTTP.
    servidor.on('error', error => { // Atiende fallos, por ejemplo un puerto ocupado.
        console.error(error.message); // Muestra la causa sin ocultarla.
        process.exitCode = 1; // Señala una ejecución fallida.
    });
    servidor.listen(3001, '127.0.0.1', () => console.log('API: http://127.0.0.1:3001/productos')); // Escucha solo en el equipo local.
}
module.exports = { crearServidor }; // Expone la fábrica sin iniciar un puerto al importar.
