#!/usr/bin/env python3
"""Check relative file links in Markdown and HTML without network access."""
from pathlib import Path
from urllib.parse import unquote
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
MARKDOWN = re.compile(r"!?(?:\[[^\]]*\])\(([^)]+)\)")
HTML = re.compile(r"""\b(?:href|src)=["']([^"'#][^"']*)["']""", re.IGNORECASE)
SKIP_SUFFIXES = {".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".ico", ".pdf"}

errors = []
scanned = 0

for source in sorted([*ROOT.rglob("*.md"), *ROOT.rglob("*.html")]):
    if any(part in {".git", ".github"} for part in source.relative_to(ROOT).parts[:-1]):
        continue
    scanned += 1
    content = source.read_text(encoding="utf-8")
    links = MARKDOWN.findall(content) + HTML.findall(content)
    for raw in links:
        target = raw.strip().split()[0].strip("<>")
        if not target or target.startswith(("http://", "https://", "mailto:", "tel:", "data:", "javascript:")):
            continue
        path_part = unquote(target.split("#", 1)[0].split("?", 1)[0])
        if not path_part:
            continue
        if path_part.startswith("/"):
            candidate = ROOT / path_part.lstrip("/")
        else:
            candidate = source.parent / path_part
        candidate = candidate.resolve()
        try:
            candidate.relative_to(ROOT.resolve())
        except ValueError:
            errors.append(f"{source.relative_to(ROOT)}: link escapes repository: {target}")
            continue
        if candidate.suffix.lower() in SKIP_SUFFIXES:
            continue
        if not candidate.exists():
            errors.append(f"{source.relative_to(ROOT)}: missing local target: {target}")

print(f"Scanned {scanned} Markdown/HTML files.")
if errors:
    print("Broken local links:")
    print("\n".join(f"- {item}" for item in errors))
    sys.exit(1)
print("PASS: all checked local file links resolve.")
