import json
import tempfile
import unittest
from importlib import import_module
from pathlib import Path

links = import_module("check-links")
catalog = import_module("validate-catalog")
syntax = import_module("check-frontend-syntax")


class Fixture(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)

    def write(self, path, content=""):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(content, encoding="utf-8")
        return file


class LinkTests(Fixture):
    def test_valid_references(self):
        self.write("guía útil.html", '<h1 id="aquí">Bienvenida</h1>')
        self.write("carpeta/index.html")
        self.write("foto.png")
        self.write("estilo.css", 'body { background: url("foto.png"); }')
        self.write("guia.md", "# Guía práctica\n[Curso](carpeta/index.html)\n    [ejemplo](no.md)\n")
        self.write("index.html", """
            <a href="guía útil.html">Guía</a>
            <a href="gu%C3%ADa%20%C3%BAtil.html#aqu%C3%AD">Guía</a>
            <a href="/curso/carpeta/">Inicio</a>
            <a href="guia.md#guía-práctica">Apuntes</a>
            <link href="estilo.css" rel="stylesheet">
            <img srcset="foto.png 1x, foto.png 2x">
            <a href="https://example.org">Fuera</a>
            <pre><code>&lt;a href="demo.html"&gt;</code></pre>
            <a href="{{ page }}">Plantilla</a>
        """)
        counts, errors, warnings = links.check(self.root, "/curso/")
        self.assertEqual(errors, [])
        self.assertEqual(counts["comprobadas"], 9)
        self.assertEqual(counts["omitidas: URL externa o esquema especial"], 1)
        self.assertEqual(len(warnings), 1)

    def test_broken_references_include_source_and_target(self):
        self.write("Página.html", '<h1 id="bien">Título</h1>')
        self.write("carpeta/foto.png")
        self.write("index.html", """<a href="ausente.html"></a>
<script src="ausente.js"></script>
<img src="ausente.png">
<link rel="stylesheet" href="ausente.css">
<a href="página.html"></a>
<a href="Página.html#mal"></a>
<a href="carpeta/"></a>
<a href="../fuera.html"></a>
<video poster="poster.png"><source src="video.mp4"></video>
<iframe src="marco.html"></iframe>
<audio src="audio.mp3"></audio>""")
        self.write("estilo.css", '@import "base.css";')
        self.write("guia.md", "~~~html\n[Ejemplo](demostracion.html)\n~~~\n[Real](faltante.md)")
        self.write("modulo.mjs", 'export { value } from "./dependencia.mjs";')
        _, errors, _ = links.check(self.root)
        expected = [
            "index.html:1: ausente.html", "index.html:2: ausente.js",
            "index.html:3: ausente.png", "index.html:4: ausente.css",
            "mayúsculas/minúsculas", "ancla inexistente", "carpeta/index.html",
            "fuera del repositorio", "poster.png", "video.mp4", "marco.html",
            "audio.mp3", "base.css", "guia.md:4: faltante.md", "modulo.mjs:1: ./dependencia.mjs",
        ]
        self.assertEqual(len(errors), len(expected))
        for item in expected:
            self.assertTrue(any(item in error for error in errors), item)


class CatalogTests(Fixture):
    def row(self, item, **changes):
        path = f"HTML y CSS/Documentacion/apuntes/{item}.md"
        self.write(path)
        return {
            "id": item, "title": item, "level": "HTML y CSS", "type": "documentación",
            "path": path, "topics": ["css"], "prerequisites": [], "duration": "20 min",
            "offline": True, "version": "1.0.0", "difficulty": "Básico", **changes,
        }

    def validate(self, rows):
        return catalog.validate(self.write("catalog.json", json.dumps(rows)), self.root)

    def test_valid_graph(self):
        errors, warnings, counts = self.validate([self.row("a"), self.row("b", prerequisites=["a"])])
        self.assertEqual(errors, [])
        self.assertEqual(warnings, [])
        self.assertEqual(counts["documentación"], 2)

    def test_invalid_json(self):
        errors, _, _ = catalog.validate(self.write("catalog.json", "{"), self.root)
        self.assertEqual(len(errors), 1)

    def test_invalid_records(self):
        a = self.row("a", prerequisites=["b", "a", "no-existe"])
        errors, _, _ = self.validate([
            a, self.row("b", prerequisites=["a"]), a.copy(),
            self.row("c", level="Otro", type="Otro", path="ausente.html"),
            self.row("d", offline="sí"), self.row("e", prerequisites=[42]),
            {key: value for key, value in self.row("f").items() if key != "topics"},
        ])
        for message in ("circular", "autodependencia", "prerrequisito inexistente",
                        "identificador duplicado", "ruta duplicada", "ruta inexistente",
                        "nivel desconocido", "tipo desconocido", "offline", "prerrequisitos inválidos", "topics"):
            self.assertTrue(any(message in error for error in errors), message)

    def test_metadata_warnings(self):
        _, warnings, _ = self.validate([self.row("a", version="uno", duration="mucho", difficulty="Otro")])
        self.assertEqual(len(warnings), 3)

    def test_unregistered_material_warns(self):
        self.row("no-registrado")
        errors, warnings, _ = self.validate([])
        self.assertEqual(errors, [])
        self.assertTrue(any("Recurso sin registrar" in warning for warning in warnings))


class SyntaxTests(Fixture):
    def test_inline_modes_and_json(self):
        self.write("module.mjs", "export const n = 1;")
        self.write("legacy.cjs", "module.exports = 1;")
        self.write("index.html", """<script type="module">export const ok = true;</script>
<script>const = 1;</script>
<script type="application/json">{"bad":}</script>
<pre><code>&lt;script&gt;const = 2;&lt;/script&gt;</code></pre>""")
        self.write("NODE/mal.js", "const = 2;")
        js, json_count, errors = syntax.validate(self.root)
        self.assertEqual((js, json_count, len(errors)), (4, 1, 2))
        self.assertTrue(any("index.html:2:" in error for error in errors))
        self.assertTrue(any("index.html:3:" in error for error in errors))

    def test_classic_script_cannot_use_module_syntax(self):
        self.write("classic.js", "export const value = 1;")
        self.write("index.html", '<script src="classic.js"></script>')
        _, _, errors = syntax.validate(self.root)
        self.assertEqual(len(errors), 1)
        self.assertIn("classic.js:1:", errors[0])


if __name__ == "__main__":
    unittest.main()
