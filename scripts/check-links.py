"""Valida referencias locales del sitio sin ejecutar código de las lecciones."""
import argparse
import posixpath
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
EXCLUDED = {"NODE", "node_modules", "__pycache__", "PLAN_MAESTRO"}
CSS = re.compile(r"""/\*[\s\S]*?\*/|url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)|@import\s+["']([^"']+)["']""", re.I)
MARKDOWN = re.compile(r"""!\[.*?\]\(\s*(<[^>]+>|(?:\\.|[^()\s]|\([^()]*\))+)|\[.*?\]\(\s*(<[^>]+>|(?:\\.|[^()\s]|\([^()]*\))+)|^\s{0,3}\[[^\]]+\]:\s*(<[^>]+>|\S+)""", re.M)
CODE = re.compile(r"^( {0,3})(?:([~]{3,}|[\x60]{3,}))[^\n]*\n[\s\S]*?^\1\2[~\x60]*[ \t]*$|(\x60+)[^\n]*?\3|^(?: {4}|\t).*$", re.M)
IMPORT = re.compile(r"""^[ \t]*(?:import\s*\(\s*|import\s*(?:[^;\n"'()]+?\s+from\s*)?|export\s+[^;\n"']+?\s+from\s*)["']((?:\.{1,2})?/[^"']+)["']""", re.M)
NAVIGATION_TABLES = {
    "RESOURCES COURSE/portal/app.js": "href",
    "RESOURCES COURSE/exercises/ejercicios-neon.js": "path",
}
TEMPLATE_EXAMPLES = {
    ("RESOURCES COURSE/plantilla/documentacion-template.html", "docs-data.js"),
    ("RESOURCES COURSE/plantilla/documentacion-template.html", "../Modulo01/index.html"),
}


def inventory(root):
    return {p.relative_to(root).as_posix(): p for p in root.rglob("*")
            if p.is_file() and not any(part.startswith(".") or part in EXCLUDED
                                       for part in p.relative_to(root).parts[:-1])}


def css_refs(content):
    for match in CSS.finditer(content):
        value = next((v for v in match.groups() if v is not None), None)
        if value is not None:
            yield content.count("\n", 0, match.start()) + 1, value.strip()


def srcset(value):
    # Una coma puede pertenecer a la URL (por ejemplo en una URI data:).
    while value := value.lstrip(" ,\t\r\n"):
        candidate = re.match(r"\S+", value)[0]
        yield candidate.rstrip(",")
        value = value[len(candidate):]
        if not candidate.endswith(","):
            _, _, value = value.partition(",")


class Page(HTMLParser):
    def __init__(self, content):
        super().__init__()
        self.refs = []
        self.anchors = set()
        self.code = []
        self.scripts = []
        self.block = None
        self.literal = []
        self.feed(content)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        line = self.getpos()[0]
        if tag in {"pre", "code", "textarea"}:
            self.literal.append(tag)
        if self.literal:
            return
        if tag in {"script", "style"}:
            self.block = tag
            if tag == "script":
                self.code.append((line, (attrs.get("type") or "").strip().lower(), "src" in attrs, ""))
                if attrs.get("src"):
                    self.scripts.append((self.code[-1][1], attrs["src"]))
        self.anchors.update(v for v in (attrs.get("id"), attrs.get("name") if tag == "a" else None) if v)
        for key in ("href", "src", "poster", "data-href"):
            if attrs.get(key):
                self.refs.append((line, attrs[key]))
        if attrs.get("srcset"):
            self.refs.extend((line, value) for value in srcset(attrs["srcset"]))
        if attrs.get("style"):
            self.refs.extend((line, value) for _, value in css_refs(attrs["style"]))

    def handle_endtag(self, tag):
        if self.literal and tag == self.literal[-1]:
            self.literal.pop()
        if tag == self.block:
            self.block = None

    def handle_data(self, data):
        if self.block == "style":
            self.refs.extend((self.getpos()[0] + line - 1, value) for line, value in css_refs(data))
        elif self.block == "script":
            line, kind, external, previous = self.code[-1]
            self.code[-1] = (line, kind, external, previous + data)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)


def markdown_refs(cleaned):
    for match in MARKDOWN.finditer(cleaned):
        value = next(v for v in match.groups() if v is not None)
        yield cleaned.count("\n", 0, match.start()) + 1, value.strip("<>")


def markdown_anchors(content):
    counts = Counter()
    for match in re.finditer(r"^[ ]{0,3}#{1,6}[ \t]+(.+?)[ \t]*#*[ \t]*$", content, re.M):
        heading = re.sub(r"[^\w -]", "", match[1].strip().lower())
        anchor = heading.replace(" ", "-")
        if anchor:
            yield f"{anchor}-{counts[anchor]}" if counts[anchor] else anchor
            counts[anchor] += 1


def check(root, base_path="/"):
    files = inventory(root)
    directories = {parent.as_posix() for key in files for parent in Path(key).parents}
    anchors = {}
    refs = []
    counts = Counter()
    errors = []
    warnings = []
    for source, file in sorted(files.items()):
        suffix = file.suffix.lower()
        if suffix not in {".html", ".css", ".md", ".js", ".mjs", ".cjs"}:
            continue
        counts["archivos"] += 1
        content = file.read_text(encoding="utf-8-sig")
        if suffix == ".html":
            page = Page(content)
            anchors[source] = page.anchors
            refs.extend((source, line, ref, source) for line, ref in page.refs)
            for line, kind, external, script in page.code:
                if kind == "module" and not external:
                    refs.extend((source, line + script.count("\n", 0, m.start()), m[1], source)
                                for m in IMPORT.finditer(script))
        elif suffix == ".css":
            refs.extend((source, line, ref, source) for line, ref in css_refs(content))
        elif suffix == ".md":
            cleaned = CODE.sub(lambda m: re.sub(r"[^\n]", " ", m[0]), content)
            anchors[source] = set(markdown_anchors(cleaned))
            refs.extend((source, line, ref, source) for line, ref in markdown_refs(cleaned))
        else:
            refs.extend((source, content.count("\n", 0, m.start()) + 1, m[1], source) for m in IMPORT.finditer(content))
        if key := NAVIGATION_TABLES.get(source):
            refs.extend((source, content.count("\n", 0, m.start()) + 1, m[1], "index.html")
                        for m in re.finditer(rf"""\b{key}:\s*["']([^"']+)""", content))

    folded = {name.casefold(): name for name in files}
    prefix = "/" + base_path.strip("/") + "/" if base_path.strip("/") else "/"
    for source, line, raw, context in refs:
        label = f"{source}:{line}: {raw}"
        if re.search(r"\$\{|\{\{|<%|^\s*<[^>]+>", raw):
            counts["omitidas: destino dinámico"] += 1
            warnings.append(f"{label} — destino dinámico")
            continue
        try:
            url = urlsplit(raw)
        except ValueError as error:
            errors.append(f"{label} (URL inválida: {error})")
            continue
        if url.scheme or url.netloc:
            counts["omitidas: URL externa o esquema especial"] += 1
            continue
        path = unquote(url.path).replace("\\", "/")
        if path.startswith("/") and prefix != "/" and not path.startswith(prefix):
            counts["omitidas: fuera de la base de publicación"] += 1
            warnings.append(f"{label} — fuera de {prefix}")
            continue
        target = posixpath.normpath(path[len(prefix):] if path.startswith("/") else
                                   posixpath.join(posixpath.dirname(context), path) if path else context)
        if target == "NODE" or target.startswith("NODE/"):
            counts["omitidas: NODE excluido"] += 1
            continue
        if (source, raw) in TEMPLATE_EXAMPLES and target not in files:
            counts["omitidas: ruta de ejemplo en plantilla"] += 1
            warnings.append(f"{label} — ejemplo a sustituir al instanciar la plantilla ({target})")
            continue
        counts["comprobadas"] += 1
        if target == ".." or target.startswith("../") or (target in files and not files[target].resolve().is_relative_to(root.resolve())):
            errors.append(f"{label} → {target} (fuera del repositorio)")
            continue
        if target == ".":
            target = "index.html"
        elif path.endswith("/") or target in directories or f"{target}/index.html".casefold() in folded:
            target += "/index.html"
        if target not in files:
            correct = folded.get(target.casefold())
            reason = f"mayúsculas/minúsculas: se esperaba {correct}" if correct else "destino inexistente"
            errors.append(f"{label} → {target} ({reason})")
            continue
        fragment = unquote(url.fragment).split(":~:text=", 1)[0]
        if fragment and target in anchors and fragment not in anchors[target] and fragment != "top":
            errors.append(f"{label} → {target}#{fragment} (ancla inexistente)")
    return counts, errors, warnings


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--base-path", default="/", help="Prefijo de publicación, por ejemplo /curso/")
    args = parser.parse_args()
    counts, errors, warnings = check(args.root, args.base_path)
    for warning in warnings:
        print("ADVERTENCIA:", warning)
    for error in errors:
        print("ERROR:", error)
    for name, total in counts.items():
        print(f"{name}: {total}")
    print(f"Resumen: {len(errors)} errores, {len(warnings)} advertencias.")
    return bool(errors)


if __name__ == "__main__":
    raise SystemExit(main())
