/**
 * Genera exclusivamente en el paquete de publicación los accesos históricos de Node.js.
 * Las presentaciones permanecen en los tres niveles canónicos del repositorio.
 * Reutiliza legacy-route.js: conserva consulta, fragmento y enlace accesible.
 */
'use strict';
const fs = require('node:fs'); // Escribe únicamente los archivos del paquete de destino.
const path = require('node:path'); // Resuelve rutas relativas sin depender de Windows o Linux.
const names = ["01. Introduccion","02. Fundamentos","03. Instalacion","04. REPL","05. JavaScriptModerno","06. Modulos","07. NPM","08. JSON","09. Asincronia","10. ArchivosNativos","11. Process","12. EventosStreams","13. CryptoSeguridad","14. HttpApi","15. Testing","16. AutenticacionJWT","17. DespliegueProduccion"];
const routes = new Map(); // Mantiene una lista cerrada de 25 destinos conocidos.
for (const [index, name] of names.entries()) { // Conserva la numeración histórica.
    const level = index < 8 ? 'Principiante' : index < 14 ? 'Intermedio' : 'Avanzado'; // Distribución aprobada.
    const canonical = 'NODE/' + level + '/' + name + '/index.html'; // Ruta educativa única.
    routes.set('NODE/' + name + '/index.html', canonical); // Compatibilidad de la antigua raíz.
    if (index < 8) routes.set('NODE/Fundamentos/' + name + '/index.html', canonical); // Compatibilidad del antiguo nivel.
}
function destination(route) {
    return routes.get(route); // No admite rutas arbitrarias ni destinos externos.
}
function render(route) {
    const canonical = destination(route); // Obtiene la ruta aprobada.
    if (!canonical) return null; // Una ruta desconocida no se publica.
    const directory = path.posix.dirname(route); // Base de las rutas relativas del documento.
    const resources = path.posix.relative(directory, 'RESOURCES COURSE').replaceAll(' ', '%20'); // Recursos globales.
    const href = path.posix.relative(directory, canonical).replaceAll(' ', '%20'); // Enlace local al módulo.
    const level = canonical.split('/')[1]; // Etiqueta visible sin cambiar las claves de progreso.
    return `<!doctype html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ruta actualizada — Node.js</title>
    <link rel="stylesheet" href="${resources}/css/academy.css">
    <link rel="icon" type="image/svg+xml" href="${resources}/assets/icons/node.svg">
    <script src="${resources}/js/legacy-route.js" defer></script>
</head>
<body data-tech="node" data-course-id="node" class="academy-practice-ui">
    <main class="academy-practice">
        <section class="academy-card-panel">
            <h1>Este módulo tiene una nueva ubicación</h1>
            <p>La presentación de Node.js se encuentra ahora en el nivel ${level}. Se conserva este enlace para no romper rutas anteriores.</p>
            <a class="academy-pill-btn" data-legacy-destination href="${href}">Continuar al módulo</a>
        </section>
    </main>
</body>
</html>
`; // La plantilla solo utiliza datos de la lista cerrada.
}
function generate(output) {
    const root = path.resolve(output); // El llamador indica una copia de publicación.
    if (root === path.resolve(__dirname, '..')) throw new Error('No generar redirecciones en el repositorio'); // Mantiene la raíz limpia.
    for (const [route, canonical] of routes) { // Comprueba todos los destinos antes de escribir.
        if (!fs.existsSync(path.join(root, canonical))) throw new Error('Falta destino: ' + canonical);
        if (fs.existsSync(path.join(root, route))) throw new Error('Ruta histórica ocupada: ' + route);
    }
    for (const route of routes.keys()) { // Materializa únicamente los accesos aprobados.
        const target = path.join(root, route); // Ruta bajo el paquete de publicación.
        fs.mkdirSync(path.dirname(target), {recursive:true}); // Crea los directorios temporales.
        fs.writeFileSync(target, render(route), {flag:'wx'}); // Impide sobrescribir contenido.
    }
    return routes.size; // Evidencia reproducible del número de redirecciones.
}
if (require.main === module) { // La importación para pruebas no escribe archivos.
    if (!process.argv[2]) throw new Error('Indica el directorio de publicación');
    console.log('Rutas históricas generadas: ' + generate(process.argv[2]));
}
module.exports = {destination, render, generate}; // Comparte el generador con las pruebas y el servidor de CI.
