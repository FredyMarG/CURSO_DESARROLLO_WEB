/**
 * Contrato HTTP local del módulo 53. No realiza conexiones ni guarda datos.
 * Se comparte entre la demostración de consola y el entorno aislado del editor.
 */
"use strict";

async function fetchSimulado(url, opciones = {}) {
    // Aceptamos únicamente los endpoints ficticios del temario, con URL absoluta.
    const destino = new URL(String(url));
    const metodo = String(opciones.method || "GET").toUpperCase();
    const signal = opciones.signal;
    // Una cancelación rechaza la promesa; un error HTTP devuelve una Response.
    if (signal?.aborted) throw new DOMException("Petición cancelada", "AbortError");
    const json = (estado, texto, datos, extras = {}) => new Response(JSON.stringify(datos), {
        status: estado, statusText: texto,
        headers: { "Content-Type": "application/json", ...extras }
    });
    const ruta = destino.origin + destino.pathname;
    const perfil = "https://api.ejemplo.com/perfil";
    const usuario = "https://api.ejemplo.com/v1/usuarios/42";
    const usuarios = "https://api.ejemplo.com/v1/usuarios";
    const libros = "https://api.bibliotecaescolar.edu/v1/libros";
    const productos = "https://api.ficticia.com/productos";
    const sinCuerpo = "https://api.ejemplo.com/v1/sin-cuerpo";
    const jsonInvalido = "https://api.ejemplo.com/v1/json-invalido";
    // El método permitido depende del contrato de cada recurso, no solo del verbo.
    const contratos = new Map([
        [perfil, ["GET"]], [usuario, ["GET"]], [usuarios, ["POST"]],
        ["https://api.ejemplo.com/usuarios", ["GET"]], [libros, ["GET", "POST"]],
        [productos, ["POST"]], [sinCuerpo, ["GET"]], [jsonInvalido, ["GET"]]
    ]);
    const permitidos = contratos.get(ruta);
    if (!permitidos) return json(404, "Not Found", { error: "Recurso no encontrado" });
    if (!permitidos.includes(metodo)) return json(405, "Method Not Allowed", { error: "Método no permitido" }, { Allow: permitidos.join(", ") });
    if (ruta === sinCuerpo) return new Response(null, { status: 204, statusText: "No Content" });
    if (ruta === jsonInvalido) return new Response("no es JSON", { status: 200, headers: { "Content-Type": "application/json" } });
    if (metodo === "POST") {
        // La cabecera describe el cuerpo; el servidor comprueba sintaxis y forma.
        const tipo = new Headers(opciones.headers).get("Content-Type") || "";
        if (tipo.split(";")[0].trim().toLowerCase() !== "application/json") {
            return json(415, "Unsupported Media Type", { error: "Se esperaba application/json" });
        }
        let datos;
        try { datos = JSON.parse(opciones.body); }
        catch { return json(400, "Bad Request", { error: "JSON inválido" }); }
        const texto = valor => typeof valor === "string" && valor.trim().length > 0;
        const valido = datos && typeof datos === "object" && !Array.isArray(datos) &&
            (ruta === libros ? texto(datos.titulo) && texto(datos.autor) :
                ruta === productos ? texto(datos.nombre) && Number.isFinite(datos.precio) && datos.precio >= 0 :
                    texto(datos.nombre) && texto(datos.rol) && typeof datos.activo === "boolean");
        if (!valido) return json(422, "Unprocessable Content", { error: "Campos inválidos para el recurso" });
        // La respuesta representa una creación de ejemplo; no persiste un registro.
        return json(201, "Created", { estado: "201 Created", recursoCreado: { ...datos, id: 101 } },
            { Location: destino.pathname + "/101" });
    }
    if (ruta === libros) return json(200, "OK", [
        { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", disponible: true },
        { id: 2, titulo: "El Quijote", autor: "Miguel de Cervantes", disponible: true }
    ]);
    return json(200, "OK", { id: 42, nombre: "Ana López", rol: "Desarrolladora", activo: true });
}

// Permite ejecutar pruebas y la demostración también en Node, sin abrir el navegador.
if (typeof module !== "undefined" && module.exports) module.exports = { fetchSimulado };
