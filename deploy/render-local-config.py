#!/usr/bin/env python3
"""Render absolute paths from the local deployment environment."""

import argparse
import os
import re
import sys
from pathlib import Path


TOKEN = re.compile(r"@(L0G_[A-Z0-9_]+)@")
PATH = re.compile(r"(?:/[a-zA-Z0-9_.-]+)+")


def replace(match):
    name = match[1]
    path = os.environ.get(name, "")
    if not PATH.fullmatch(path) or {"..", "."}.intersection(path.split("/")):
        raise ValueError(f"Chemin de déploiement absent ou invalide pour {name}")
    return path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("template", type=Path)
    args = parser.parse_args()
    try:
        rendered = TOKEN.sub(replace, args.template.read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        sys.exit(str(error))
    sys.stdout.write(rendered)


if __name__ == "__main__":
    main()
