# Plan de Preparación para Migración de Scripts Python a Node.js

> **Estado:** Plan histórico iniciado en la Auditoría 15. El propietario autorizó la retirada en la Auditoría 19. Consulta [AUDITORIAS.md](AUDITORIAS.md) para conocer la validación posterior.

---

## 1. Inventario, responsabilidad y dependencias de los 4 scripts existentes

| Script | Líneas | Responsabilidad principal | Dependencias (stdlib Python) |
|---|---|---|---|
| [scripts/check-links.py](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/blob/bbee0c3269ccf5f4914243142bdcd99c90b2b817/scripts/check-links.py) | `217` | Recorre todo el repositorio (excluyendo `.git`, `NODE`), extrae enlaces/recursos de HTML (`HTMLParser`), CSS (`url(...)`) y Markdown (enlaces e inventarios) y verifica existencia local y anclas `#id`. | `argparse`, `posixpath`, `re`, `collections.Counter`, `html.parser.HTMLParser`, `pathlib.Path`, `urllib.parse` |
| [scripts/validate-catalog.py](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/blob/bbee0c3269ccf5f4914243142bdcd99c90b2b817/scripts/validate-catalog.py) | `129` | Valida `RESOURCES COURSE/academy/catalog.json` (esquema, duplicados, rutas físicas existentes, conteos por categoría `documentación`/`ejercicio`/`proyecto`, coherencia con `check-links.py` si aplica). | `argparse`, `json`, `re`, `collections.Counter`, `importlib`, `pathlib.Path`, `PurePosixPath` |
| [scripts/check-frontend-syntax.py](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/blob/bbee0c3269ccf5f4914243142bdcd99c90b2b817/scripts/check-frontend-syntax.py) | `100` | Valida sintaxis de todos los `.js` mediante `node --check` en paralelo (`ThreadPoolExecutor`) y todos los `.json` del curso con `json.loads`. | `argparse`, `json`, `os`, `posixpath`, `re`, `subprocess`, `concurrent.futures.ThreadPoolExecutor`, `importlib`, `pathlib.Path`, `urllib.parse` |
| [scripts/test_validators.py](https://github.com/FredyMarG/CURSO_DESARROLLO_WEB/blob/bbee0c3269ccf5f4914243142bdcd99c90b2b817/scripts/test_validators.py) | `149` | Suite unitaria (`unittest`, `9` pruebas en `LinkTests`, `CatalogTests`, `SyntaxTests`) con repositorios temporales (`tempfile`) para verificar detección de enlaces rotos, errores de catálogo y sintaxis inválida. | `json`, `tempfile`, `unittest`, `importlib`, `pathlib.Path` |

---

## 2. Referencias desde otros archivos del repositorio

1. **CI/CD:** `.github/workflows/checks.yml` (líneas `27`–`30` ejecutan los 4 comandos Python en `ubuntu-latest`).
2. **Normas y guías:** [AGENTS.md](../../AGENTS.md) (líneas `34`, `38`–`41`), [README.md](../../README.md) (líneas `124`–`127`, `133`).
3. **Pruebas automatizadas:** [scripts/git-labs.test.cjs](../../scripts/git-labs.test.cjs) (línea `274` invoca `check-links.py` para simular un enlace roto y verificar código de salida `1` / `0`).
4. **Contenido educativo del módulo 12:** [GITHUB ACTIONS Y CI.md](../../GIT%20y%20GITHUB/Documentacion/apuntes/GITHUB%20ACTIONS%20Y%20CI.md), [12-github-actions-y-ci/index.html](../../GIT%20y%20GITHUB/Avanzado/12-github-actions-y-ci/index.html) y [18-diagnostico-de-github-actions/index.html](../../GIT%20y%20GITHUB/Ejercicios/Avanzado/18-diagnostico-de-github-actions/index.html).
5. **Documentación de gestión:** [DECISIONES.md](DECISIONES.md), [ESTADO.md](ESTADO.md), [AUDITORIAS.md](AUDITORIAS.md).

---

## 3. Alternativa equivalente en Node.js (sin dependencias externas)

- **`scripts/check-links.mjs` (o `.cjs`):** usar `node:fs`, `node:path`, `node:url` y un parser ligero de etiquetas/atributos HTML + expresiones regulares equivalentes para CSS (`url(...)`) y Markdown, manteniendo exactamente los mismos códigos de salida (`0`/`1`) y exclusión de `NODE/`.
- **`scripts/validate-catalog.mjs` / `.cjs`:** lectura y validación directa de `catalog.json` con `JSON.parse` y `node:fs` (sin dependencias npm).
- **`scripts/check-frontend-syntax.mjs` / `.cjs`:** validación de `.json` con `JSON.parse` y de `.js` mediante `node:vm` (`new vm.Script(code, { filename })` o `node --check` vía `node:child_process` con concurrencia controlada).
- **`scripts/validators.test.mjs` / `.cjs`:** migración directa a `node:test` + `node:assert/strict` (mismo runner nativo que ya usan `progress.test.cjs`, `git-course.test.cjs` y `git-labs.test.cjs`).

---

## 4. Pruebas necesarias para garantizar equivalencia exacta

1. **Paridad de salida y conteos:** comparar sobre el estado actual del repositorio que `check-links`, `validate-catalog` y `check-frontend-syntax` en Node.js reporten exactamente los mismos totales (`761` archivos, `2839` comprobadas, `185` entradas en catálogo, `261` JS, `11` JSON, `0` errores, `2` advertencias en plantilla).
2. **Paridad de casos negativos (`9/9`):** replicar en `node:test` las `9` pruebas de `test_validators.py` (enlaces HTML/CSS/MD rotos, anclas inválidas, exclusión de `NODE/`, catálogo duplicado/huérfano, JS/JSON inválido).
3. **Paridad en CI y en `git-labs.test.cjs`:** comprobar que el test de pipeline en `git-labs.test.cjs` obtiene salida `1` ante enlace roto y `0` tras repararlo con la nueva herramienta Node.js.

---

## 5. Plan de migración por etapas (requiere autorización previa)

1. Implementar los scripts Node.js en paralelo manteniendo temporalmente los `.py` intactos.
2. Ejecutar ambos en paralelo (`Python` vs `Node.js`) y verificar paridad `100%` en local y en CI.
3. Actualizar `.github/workflows/checks.yml`, `scripts/git-labs.test.cjs`, `AGENTS.md`, `README.md` y referencias en el Módulo 12.
4. Retirar los `.py` únicamente tras aprobación explícita del propietario y auditoría independiente.

---

## 6. Riesgos para los demás cursos (`HTML y CSS`, `JAVASCRIPT`, `NODE`)

- **Riesgo de falsos positivos/negativos en `HTML y CSS` y `JAVASCRIPT`:** si el parser HTML/CSS en Node.js difiere levemente del `HTMLParser` de Python (p. ej. `srcset`, comentarios HTML o `url(...)` con comillas), podría omitir enlaces rotos o marcar falsos errores en cursos que no deben modificarse.
- **Riesgo en exclusión de `NODE/`:** el nuevo `check-links` debe respetar estrictamente la exclusión de `NODE/` y las advertencias esperadas en `RESOURCES COURSE/plantilla/` para no romper la validación global ni el workflow `checks.yml`.

---

## 7. Comparación Detallada Python vs Node.js (Auditoría 16)

Ejecución comparativa sobre el mismo estado del repositorio (`23282c3` + implementación paralela en `scripts/*.cjs`, antes de retirar Python):

| Aspecto | Python (`*.py` / `unittest`) | Node.js (`*.cjs` / `node:test`) | Paridad |
|---|---|---|---|
| **Enlaces: archivos analizados** | `767` | `767` | Exacta (`100%`) |
| **Enlaces: referencias comprobadas** | `2882` | `2882` | Exacta (`100%`) |
| **Enlaces: URLs externas / esquema** | `884` | `884` | Exacta (`100%`) |
| **Enlaces: `NODE/` excluido** | `27` | `27` | Exacta (`100%`) |
| **Enlaces: ejemplos en plantilla** | `2` advertencias | `2` advertencias (mismas rutas y líneas `16` y `89`) | Exacta (`100%`) |
| **Enlaces: errores y salida** | `0` errores (`exit 0`) | `0` errores (`exit 0`) | Exacta (`100%`) |
| **Catálogo: conteo por tipo** | `185` (`90` doc, `60` ej., `35` proy.) | `185` (`90` doc, `60` ej., `35` proy.) | Exacta (`100%`) |
| **Catálogo: errores / advertencias** | `0` / `0` (`exit 0`) | `0` / `0` (`exit 0`) | Exacta (`100%`) |
| **Sintaxis JS / JSON** | `265` JS, `11` JSON, `0` errores (`exit 0`) | `265` JS, `11` JSON, `0` errores (`exit 0`) | Exacta (`100%`) |
| **Suite de pruebas unitarias** | `9/9 OK` (`test_validators.py`) | `12/12 pass` (`validators.test.cjs`: `9` migradas + `3` nuevas de bordes) | Superada (`12/12`) |

### Hallazgos técnicos resueltos durante la paridad
1. **Reparse points / `isFile()` en Windows:** `Dirent.isFile()` de Node.js devolvía `false` para ciertas entradas en NTFS/OneDrive frente a `Path.is_file()` de Python; se resolvió usando `fs.statSync(fullPath)` en `check-links.cjs`.
2. **Barras finales en `path.posix.normalize`:** `path.posix.normalize("carpeta/")` conserva `/` final a diferencia de `posixpath.normpath("carpeta/")` en Python; se normalizó retirando `/` final tras `normalize`.
3. **Diferencias y limitaciones documentadas:** el análisis de sintaxis `classic` usa `node:vm` (`vm.Script`) y el de `module`/`commonjs` usa `node --check` por stdin, replicando exactamente la semántica de `check-frontend-syntax.py` sin alterar `NODE/` ni CI.

---

## 8. Preparación de la retirada de Python (Auditoría 17)

> **Regla de control:** Los archivos `scripts/*.py` y el workflow `.github/workflows/checks.yml` **NO se han eliminado ni modificado todavía** en espera de autorización definitiva del propietario tras la Auditoría 17.

### 8.1 Inventario de referencias activas a sustituir tras autorización

| Área | Archivo | Referencia activa actual | Cambio preparado en Node.js |
|---|---|---|---|
| **CI / GitHub Actions** | `.github/workflows/checks.yml` (`L24`–`L30`) | `actions/setup-python@v5` + 4 comandos `python -B ...` | Retirar `actions/setup-python@v5` y ejecutar `node scripts/check-links.cjs`, `node scripts/validate-catalog.cjs`, `node scripts/check-frontend-syntax.cjs` y `node --test scripts/validators.test.cjs` |
| **Normas de colaboración** | [AGENTS.md](../../AGENTS.md) (`L34`, `L38`–`L41`) | Lista de validación con `python -B scripts/...` | Sustituir por los 4 comandos `node` / `node --test` en el protocolo de validación |
| **Documentación raíz** | [README.md](../../README.md) (`L124`–`L127`, `L133`) | Bloque de comandos `python -B` y mención a `validate-catalog.py` | Actualizar el bloque a comandos `node` / `node --test` y citar `validate-catalog.cjs` |
| **Documentación del curso** | [GIT y GITHUB/README.md](../../GIT%20y%20GITHUB/README.md) (`L71`) | Mención a validadores Python como herramientas vigentes | Actualizar indicando los 4 validadores Node.js nativos (`*.cjs`) |
| **Pruebas de laboratorio** | [scripts/git-labs.test.cjs](../../scripts/git-labs.test.cjs) (`L274`) | `const checker = path.join(__dirname, 'check-links.py')` | Cambiar a `check-links.cjs` invocando `process.execPath` en lugar de `python` |
| **Módulo 12 (UI y apuntes)** | [12-github-actions-y-ci/index.html](../../GIT%20y%20GITHUB/Avanzado/12-github-actions-y-ci/index.html) (`L111`) y [GITHUB ACTIONS Y CI.md](../../GIT%20y%20GITHUB/Documentacion/apuntes/GITHUB%20ACTIONS%20Y%20CI.md) | Ejemplo YAML con `run: python -B scripts/check-links.py` | Actualizar ejemplo YAML a `run: node scripts/check-links.cjs` |
| **Laboratorios y ejercicios** | [Laboratorios/index.html](../../GIT%20y%20GITHUB/Laboratorios/index.html) (`L141`–`L142`) y [git-exercises.js](../../GIT%20y%20GITHUB/Recursos/JS/git-exercises.js) (`L294`) | Comandos `python -B scripts/check-links.py` y `check-frontend-syntax.py` | Sustituir por `node scripts/check-links.cjs` y `node scripts/check-frontend-syntax.cjs` |

### 8.2 Referencias históricas que deben conservarse
- Se mantienen intactas las menciones históricas en [ESTADO.md](ESTADO.md) (secciones `1`–`2H`), [AUDITORIAS.md](AUDITORIAS.md) (Auditorías `01`–`16`), [DECISIONES.md](DECISIONES.md) (`D-001`–`D-015`) y [EVIDENCIAS_LABS_GIT.md](EVIDENCIAS_LABS_GIT.md) (evidencias de paridad).
- En la documentación de los validadores `.cjs`, los conceptos avanzados de Node.js (`node:vm`, `node:child_process`, `fs.realpathSync`, `Map`/`Set`) quedan documentados exclusivamente como **herramientas de infraestructura del repositorio**, sin convertirse en requisito para estudiar Git y GitHub.

---

## 9. Seguridad del Inventario y Diferencias Aceptadas en Entidades HTML (Auditoría 18: `H-064`–`H-066`)

1. **Seguridad y fiabilidad de `inventory()` (`H-064`):**
   - Los enlaces simbólicos de archivo que apunten fuera de `realRoot` se rechazan y se registran en `files.accessErrors` sin leer su contenido.
   - Las entradas reales de cada directorio se procesan antes que los enlaces simbólicos/junctions, evitando que un alias alfabéticamente anterior oculte rutas legítimas.
   - Una raíz inexistente o inaccesible fija `files.rootAccessible = false` y registra error en `files.accessErrors` (impidiendo un éxito silencioso en `check()`, `validate-catalog.cjs` y `check-frontend-syntax.cjs`), diferenciándose de un repositorio vacío accesible (`rootAccessible = true`, `0` errores).
2. **Entidades HTML y diferencias documentadas frente a Python (`H-065`):**
   - `decodeHtmlEntities()` soporta `&#X...;` (hexadecimal con `X` mayúscula), entidades numéricas sin `;` (`&#65 `, `&#x41 `), entidades nombradas heredadas sin `;` cuando no van seguidas de `[A-Za-z0-9=]` (protegiendo query strings como `?a=1&amp=2&copy=3` igual que `HTMLParser` en Python) y reemplazo por `U+FFFD` ante `0`, sustitutos `0xD800`–`0xDFFF` o valores `> 0x10FFFF`.
   - **Diferencia aceptada y documentada:** Python `html.unescape()` implementa la tabla completa WHATWG de más de `2000` entidades nombradas y mapeos C1 Windows-1252 (`0x80`–`0x9F`); `check-links.cjs` utiliza un subconjunto acotado de entidades HTML5 frecuentes sin dependencias externas (`NAMED_HTML_ENTITIES` y `LEGACY_UNTERMINATED_ENTITIES`), preservando literalmente entidades desconocidas sin alterar rutas ni generar falsos positivos.
3. **CI dual temporal (`H-066`):**
   - `.github/workflows/checks.yml` queda configurado temporalmente para ejecutar **ambos conjuntos** (`*.py` y `*.cjs` + `validators.test.cjs`) en `ubuntu-latest` antes de solicitar autorización final para retirar los `.py`.
