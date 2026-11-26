#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Extract the CMCHK plant-based herbal medicines list into a JSON list.

Usage:
    python tools/extract_herbs.py path/to/List_of_plant-based_en_tc.pdf tools/herbs_raw.json

Each row in the official list is "S/N 中文名稱 (Latin pharmaceutical name)".
"""

import json
import re
import sys

try:
    from pypdf import PdfReader
except ImportError:
    sys.exit("pypdf is required: pip install pypdf")


def extract(path):
    reader = PdfReader(path)
    full_text = " ".join((page.extract_text() or "") for page in reader.pages)
    full_text = re.sub(r"\s+", " ", full_text)
    pattern = re.compile(r"(\d{1,4})\s+([\u4e00-\u9fff][^\d()]*?)\s*\(([^()]*)\)")
    deduped = {}
    for match in pattern.finditer(full_text):
        sn = int(match.group(1))
        deduped.setdefault(
            sn,
            {
                "sn": sn,
                "chinese": match.group(2).strip(),
                "latin": match.group(3).strip(),
            },
        )
    return sorted(deduped.values(), key=lambda item: item["sn"])


def main():
    if len(sys.argv) != 3:
        sys.exit("usage: extract_herbs.py <pdf> <out.json>")
    herbs = extract(sys.argv[1])
    with open(sys.argv[2], "w", encoding="utf-8") as fh:
        json.dump(herbs, fh, ensure_ascii=False)
    print(f"wrote {len(herbs)} herbs to {sys.argv[2]}")


if __name__ == "__main__":
    main()
