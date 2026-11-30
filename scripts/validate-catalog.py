"""Comprueba el catálogo educativo y el grafo de prerrequisitos."""
import argparse
import json
import re
from collections import Counter
from importlib import import_module
from pathlib import Path, PurePosixPath

links = import_module("check-links")
CATALOG = "RESOURCES COURSE/academy/catalog.json"
LEVELS = {
    "Git y GitHub": "GIT y GITHUB/",
    "HTML y CSS": "HTML y CSS/",
    "JavaScript Junior": "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/",
    "JavaScript Mid": "JAVASCRIPT/JAVASCRIPT MID LEVEL/",
    "JavaScript Master": "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/",
    "JavaScript Proyectos": "JAVASCRIPT/PROYECTOS/",
}
TYPES = {"documentación": ".md", "ejercicio": ".html", "proyecto": ".html"}
SECTIONS = {
    "documentación": {"apuntes"},
    "ejercicio": {"ejercicios", "evaluaciones"},
    "proyecto": {"proyectos", "laboratorios"},
}
SCHEMA = {
    "id": str, "title": str, "level": str, "type": str, "path": str,
    "topics": list, "prerequisites": list, "difficulty": str,
    "duration": str, "offline": bool, "version": str,
}


def validate(path, root):
    try:
        rows = json.loads(path.read_text(encoding="utf-8-sig"))
    except (OSError, ValueError) as error:
        return [f"{path}: {error}"], [], Counter()
    if not isinstance(rows, list):
        return ["El catálogo debe ser una lista."], [], Counter()

    files = links.inventory(root)
    errors, warnings = [], []
    counts = Counter()
    ids, paths, graph = set(), set(), {}
    for index, row in enumerate(rows, 1):
        if not isinstance(row, dict):
            errors.append(f"Registro {index}: se esperaba un objeto.")
            continue
        label = f"Registro {index} ({row.get('id')})"
        invalid = [key for key, kind in SCHEMA.items()
                   if not isinstance(row.get(key), kind) or (kind is str and not row[key].strip())]
        if invalid:
            errors.append(f"{label}: campos ausentes o con tipo inválido: {', '.join(invalid)}.")
            continue
        item, target, level, kind = (row[key] for key in ("id", "path", "level", "type"))
        if item in ids:
            errors.append(f"{label}: identificador duplicado.")
        ids.add(item)
        if target.startswith("NODE/"):
            continue
        counts[kind] += 1
        if target in paths:
            errors.append(f"{label}: ruta duplicada: {target}.")
        paths.add(target)
        if level not in LEVELS or not target.startswith(LEVELS[level]):
            errors.append(f"{label}: nivel desconocido o incompatible con la ruta: {level}.")
        destination = PurePosixPath(target)
        if (kind not in TYPES or destination.suffix.lower() != TYPES[kind]
                or not (SECTIONS[kind] & {part.casefold() for part in destination.parent.parts})):
            errors.append(f"{label}: tipo desconocido o incompatible con la ruta: {kind}.")
        if target not in files or not files[target].resolve().is_relative_to(root.resolve()):
            errors.append(f"{label}: ruta inexistente o fuera del repositorio: {target}.")
        if not row["topics"] or any(not isinstance(topic, str) or not topic.strip() for topic in row["topics"]):
            errors.append(f"{label}: temas inválidos.")
        prerequisites = row["prerequisites"]
        if any(not isinstance(dep, str) or not dep.strip() for dep in prerequisites):
            errors.append(f"{label}: prerrequisitos inválidos.")
            continue
        graph[item] = prerequisites
        if len(set(prerequisites)) != len(prerequisites):
            warnings.append(f"{label}: prerrequisitos repetidos.")
        if not re.fullmatch(r"\d+\.\d+\.\d+(?:[-+][\w.-]+)?", row["version"]):
            warnings.append(f"{label}: versión con formato inesperado.")
        if not re.fullmatch(r"[1-9]\d*\s+min", row["duration"]):
            warnings.append(f"{label}: duración con formato inesperado.")
        if any(part not in {"Básico", "Intermedio", "Avanzado"} for part in row["difficulty"].split(" / ")):
            warnings.append(f"{label}: dificultad desconocida.")

    visited, active = set(), set()

    def visit(item, chain):
        if item in active:
            errors.append(f"Dependencia circular: {' → '.join([*chain, item])}.")
            return
        if item in visited:
            return
        active.add(item)
        for dep in graph.get(item, []):
            if dep == item:
                errors.append(f"{item}: autodependencia.")
            elif dep not in ids:
                errors.append(f"{item}: prerrequisito inexistente: {dep}.")
            else:
                visit(dep, [*chain, item])
        active.remove(item)
        visited.add(item)

    for item in graph:
        visit(item, [])

    for target in sorted(files.keys() - paths):
        parts = PurePosixPath(target).parts
        if ("apuntes" in parts and target.endswith(".md")) or (
                len(parts) > 3 and parts[-1] == "index.html"
                and parts[-3].casefold() in {"ejercicios", "proyectos"}):
            warnings.append(f"Recurso sin registrar: {target}.")
    return errors, warnings, counts


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=links.ROOT)
    args = parser.parse_args()
    errors, warnings, counts = validate(args.root / CATALOG, args.root)
    for warning in warnings:
        print("ADVERTENCIA:", warning)
    for error in errors:
        print("ERROR:", error)
    print(f"Catálogo: {dict(counts)}; {len(errors)} errores y {len(warnings)} advertencias.")
    raise SystemExit(bool(errors))
