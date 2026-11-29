"""Comprueba JavaScript y JSON estáticamente con Python y Node.js."""
import argparse
import json
import os
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from importlib import import_module
from pathlib import Path

links = import_module("check-links")
JS_TYPES = {"", "module", "text/javascript", "application/javascript", "text/ecmascript", "application/ecmascript"}
MODULE = re.compile(r"^\s*(?:export\s|import\s*(?!\s*[.(])(?:[\w*{'\"]))|\bimport\.meta\b", re.M)
JSON_TYPES = {"application/json", "application/ld+json", "importmap", "speculationrules"}


def check_js(task):
    path, offset, kind, code = task
    if not code.strip():
        return None
    result = subprocess.run(
        ["node", "--no-experimental-detect-module", f"--input-type={kind}", "--check"],
        input=code, encoding="utf-8", capture_output=True, errors="replace", check=False,
    )
    if result.returncode:
        match = re.search(r"^\[stdin\]:(\d+)", result.stderr, re.M)
        line = offset + (int(match[1]) - 1 if match else 0)
        detail = next((s for s in result.stderr.splitlines() if "SyntaxError:" in s), result.stderr.strip())
        return f"{path}:{line}: {detail}"
    return None


def validate(root):
    tasks, errors, json_count = [], [], 0
    files = links.inventory(root)
    modules = set()

    def read_json(path, line, content):
        try:
            json.loads(content, parse_constant=lambda token: fail_constant(token))
        except ValueError as error:
            errors.append(f"{path}:{line + getattr(error, 'lineno', 1) - 1}: JSON inválido: {error}")

    for name, file in sorted(files.items()):
        if file.suffix == ".html":
            page = links.Page(file.read_text(encoding="utf-8-sig"))
            modules.update(page.modules | {
                f"{file.parent.relative_to(root).as_posix()}/{source[2:]}"
                for source in page.modules if source.startswith("./")
            })
            for line, kind, external, code in page.code:
                if external:
                    continue
                kind = kind.split(";", 1)[0].strip()
                if kind in JS_TYPES and code.strip():
                    tasks.append((name, line, "module" if kind == "module" else "commonjs", code))
                elif kind in JSON_TYPES:
                    read_json(name, line, code)
                    json_count += 1
        elif file.suffix == ".json":
            read_json(name, 1, file.read_text(encoding="utf-8-sig"))
            json_count += 1

    for name, file in sorted(files.items()):
        if file.suffix not in {".js", ".mjs", ".cjs"}:
            continue
        code = file.read_text(encoding="utf-8-sig")
        module = file.suffix == ".mjs" or (file.suffix == ".js" and (name in modules or MODULE.search(code)))
        tasks.append((name, 1, "module" if module else "commonjs", code))

    with ThreadPoolExecutor(max_workers=min(8, os.cpu_count() or 1)) as pool:
        errors.extend(error for error in pool.map(check_js, tasks) if error)
    return len(tasks), json_count, errors


def fail_constant(token):
    raise ValueError(f"constante JSON inválida: {token}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=links.ROOT)
    args = parser.parse_args()
    js, json_files, errors = validate(args.root)
    for error in errors:
        print(error)
    print(f"JavaScript: {js}; JSON: {json_files}; errores: {len(errors)}.")
    raise SystemExit(bool(errors))
