/**
 * ============================================================================
 * GENERADOR AUTOMÁTICO DE docs-data.js PARA CUALQUIER CURSO
 * Uso: node "RESOURCES COURSE/js/docs-data-generator.js" <carpeta-Documentacion>
 * ============================================================================
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const targetDir = process.argv[2];
if (!targetDir) {
  console.error('Uso: node "RESOURCES COURSE/js/docs-data-generator.js" <carpeta-Documentacion>'); // Indica la ruta vigente del generador.
  process.exit(1);
}

const docsRoot = path.resolve(targetDir);
const apuntesDir = path.join(docsRoot, 'apuntes');
const outPath = path.join(docsRoot, 'docs-data.js');

if (!fs.existsSync(apuntesDir)) {
  console.error(`No se encontró la carpeta de apuntes: ${apuntesDir}`);
  process.exit(1);
}

// Recorre también las carpetas de nivel, manteniendo las claves históricas por nombre de archivo.
function collectMarkdown(directory) {
  // Recupera las entradas con su tipo para distinguir archivos y subcarpetas.
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  // Recorre únicamente carpetas y archivos Markdown, sin seguir enlaces simbólicos.
  return entries.flatMap(entry => {
    const target = path.join(directory, entry.name); // Construye la ruta física del recurso.
    if (entry.isDirectory()) return collectMarkdown(target); // Desciende a cada nivel.
    return entry.isFile() && entry.name.toLowerCase().endsWith('.md') ? [target] : []; // Conserva solo apuntes.
  });
}

// Ordena las rutas relativas para que el paquete sea reproducible.
const mdFiles = collectMarkdown(apuntesDir).sort();
const contentMap = {}; // Conserva las claves utilizadas por los lectores existentes.

for (const file of mdFiles) {
  const key = path.basename(file); // La clave coincide con docFile en el registro.
  if (Object.hasOwn(contentMap, key)) throw new Error(`Nombre de apunte duplicado: ${key}`); // Evita sobreescrituras silenciosas.
  contentMap[key] = fs.readFileSync(file, 'utf8'); // Integra el contenido real del archivo.
}

const manifestPath = path.join(docsRoot, 'docs-manifest.json');
let header = '';
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  header = `window.ACADEMY_DOCS = ${JSON.stringify(manifest, null, 2)};\n`;
} else if (fs.existsSync(outPath)) {
  const prev = fs.readFileSync(outPath, 'utf8');
  const match = prev.match(/window\.ACADEMY_DOCS\s*=\s*[\s\S]*?;\s*\n/);
  if (match) header = match[0];
}

fs.writeFileSync(outPath, `/* Archivo generado automáticamente por docs-data-generator.js desde apuntes/*.md. */\n${header}window.DOCS_CONTENT = ${JSON.stringify(contentMap)};\n`, 'utf8');
console.log(`✅ docs-data.js generado en ${outPath} (${mdFiles.length} guías .md)`);
