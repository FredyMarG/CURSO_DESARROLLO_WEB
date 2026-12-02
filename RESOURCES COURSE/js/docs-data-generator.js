/**
 * ============================================================================
 * GENERADOR AUTOMÁTICO DE docs-data.js PARA CUALQUIER CURSO
 * Uso: node "RESOURCES COURSE/plantilla/docs-data-generator.js" <carpeta-Documentacion>
 * Ejemplo: node "RESOURCES COURSE/plantilla/docs-data-generator.js" NODE/Documentacion
 * ============================================================================
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const targetDir = process.argv[2];
if (!targetDir) {
  console.error('Uso: node "RESOURCES COURSE/plantilla/docs-data-generator.js" <carpeta-Documentacion>');
  process.exit(1);
}

const docsRoot = path.resolve(targetDir);
const apuntesDir = path.join(docsRoot, 'apuntes');
const outPath = path.join(docsRoot, 'docs-data.js');

if (!fs.existsSync(apuntesDir)) {
  console.error(`No se encontró la carpeta de apuntes: ${apuntesDir}`);
  process.exit(1);
}

// Lee todos los archivos .md en orden alfabético y construye el mapa JSON
const mdFiles = fs.readdirSync(apuntesDir).filter(f => f.toLowerCase().endsWith('.md')).sort();
const contentMap = {};

for (const file of mdFiles) {
  contentMap[file] = fs.readFileSync(path.join(apuntesDir, file), 'utf8');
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
