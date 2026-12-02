# Proyecto 01 · Portafolio Acumulativo — Entorno inicial

- **Nivel:** Fundamentos
- **Prerrequisitos:** `01. Introducción al desarrollo web`, VS Code y navegador con DevTools.
- **Restricción pedagógica:** en esta etapa inicial no se aplican estilos CSS avanzados ni JavaScript; el objetivo es preparar el entorno, la estructura de archivos y comprobar la entrega mediante HTTP local.

## 1. Modalidad guiada (VS Code + Live Server — vía principal)

1. Crea una carpeta `portafolio-web` con las subcarpetas `css`, `js` e `img`.
2. Abre `portafolio-web` en **VS Code** (*Archivo → Abrir carpeta...*).
3. Instala **Live Server** (*Ritwick Dey*) una sola vez desde Extensiones (`Ctrl+Shift+X`); una vez instalada funciona **100 % sin conexión**.
4. Crea `index.html` en la raíz con la estructura mínima:
   ```html
   <!doctype html>
   <html lang="es">
   <head>
     <meta charset="utf-8">
     <meta name="viewport" content="width=device-width,initial-scale=1">
     <title>Portafolio — Entorno inicial</title>
   </head>
   <body>
     <h1>Mi Portafolio Web</h1>
     <p>Entorno inicial verificado mediante servidor HTTP local.</p>
   </body>
   </html>
   ```
5. Pulsa **Go Live** en la barra inferior derecha (`http://127.0.0.1:5500/index.html`) y confirma en DevTools (`F12`) → **Network** estado `200` (o `304` en caché al recargar). Detén el servidor haciendo clic en `Port: 5500`.

### Alternativa opcional en terminal (PowerShell 5.1 o Git Bash, no obligatoria)

### En PowerShell 5.1
```powershell
New-Item -ItemType Directory -Path "$env:TEMP\portafolio-web\css", "$env:TEMP\portafolio-web\js", "$env:TEMP\portafolio-web\img" -Force | Out-Null
Set-Location "$env:TEMP\portafolio-web"
@'
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Portafolio — Entorno inicial</title>
</head>
<body>
  <h1>Mi Portafolio Web</h1>
  <p>Entorno inicial verificado mediante servidor HTTP local.</p>
</body>
</html>
'@ | Set-Content -Path "index.html" -Encoding UTF8
python -m http.server 8080
```

### En Git Bash
```bash
mkdir -p /tmp/portafolio-web/{css,js,img} && cd /tmp/portafolio-web
cat << 'EOF' > index.html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Portafolio — Entorno inicial</title>
</head>
<body>
  <h1>Mi Portafolio Web</h1>
  <p>Entorno inicial verificado mediante servidor HTTP local.</p>
</body>
</html>
EOF
python -m http.server 8080
```

## 2. Modalidad semiguiada
1. Organiza la carpeta raíz `portafolio-web` con `index.html` y las subcarpetas vacías `css/`, `js/` e `img/`.
2. Configura VS Code con guardado automático (*Auto Save*) y abre la carpeta raíz del proyecto.
3. Sirve el proyecto en `http://127.0.0.1:8080/` y abre DevTools (`F12` → *Network*).

## 3. Modalidad autónoma
Comprueba de forma independiente:
- `GET /` devuelve `200 OK` en la pestaña *Network*.
- *Console* no muestra errores ni advertencias de carga.
- *Elements* refleja `<!doctype html>`, `<html lang="es">`, `<h1>` y `<p>`.
- Documenta en una línea la diferencia observada frente a abrir el archivo mediante `file://`.
