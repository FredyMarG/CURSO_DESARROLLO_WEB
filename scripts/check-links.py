#!/usr/bin/env python3
"""
Verificador estático de enlaces locales en archivos HTML del curso.
Excluye bloques de código de ejemplo (<pre>, <code>, <textarea>, <script>),
URLs externas, anclas internas (#) y esquemas especiales (mailto:, data:).
"""
import os
import re
import sys
from urllib.parse import unquote

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
STRIP_BLOCKS_RE = re.compile(
    r"<(pre|code|textarea|script)\b[^>]*>.*?</\1>",
    re.IGNORECASE | re.DOTALL,
)
ATTR_RE = re.compile(r'(?:href|src)=["\']([^"\']+)["\']', re.IGNORECASE)
IGNORE_PREFIXES = ("http://", "https://", "mailto:", "tel:", "data:", "javascript:", "#")


def check_links():
    broken = []
    checked = 0

    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if not d.startswith(".") and d != "node_modules"]
        for fname in filenames:
            if not fname.endswith(".html"):
                continue
            full_path = os.path.join(dirpath, fname)
            with open(full_path, "r", encoding="utf-8", errors="ignore") as f:
                content = STRIP_BLOCKS_RE.sub("", f.read())

            for match in ATTR_RE.findall(content):
                raw = match.strip()
                if not raw or raw.startswith(IGNORE_PREFIXES):
                    continue
                if "${" in raw or "{{" in raw:
                    continue
                clean = unquote(raw.split("#")[0].split("?")[0])
                if not clean:
                    continue
                checked += 1
                target = os.path.normpath(os.path.join(dirpath, clean))
                if not os.path.exists(target):
                    rel_src = os.path.relpath(full_path, ROOT)
                    broken.append((rel_src, raw))

    print(f"Checked {checked} local links. Broken: {len(broken)}")
    for src, target in broken[:30]:
        print(f"  BROKEN in {src} -> {target}")
    return 1 if broken else 0


if __name__ == "__main__":
    sys.exit(check_links())
