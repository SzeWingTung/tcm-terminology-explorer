#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Extract term rows from the WHO IST (2022) PDF into a JSON list.

Usage:
    python tools/extract_who.py path/to/9789240042322-eng.pdf tools/who_terms_raw.json

The WHO document is laid out as a ruled table with columns:
    WGM2# | English term | Synonyms | English definition/description |
    Chinese term | Pinyin term | Chinese synonyms

We reconstruct one row per term by assigning each PDF word to its column using
the x-coordinate of the column bands, then grouping by the sequential term
number in the first column. Section headers (e.g. "1.2 The five elements") are
kept so build_data.py / the generator can attach each term to its section.
"""

import json
import re
import sys

try:
    import pdfplumber
except ImportError:
    sys.exit("pdfplumber is required: pip install pdfplumber")


COLUMNS = [
    ("id", 40, 96),
    ("english", 96, 212),
    ("synonyms", 212, 309),
    ("definition", 309, 544),
    ("chinese", 544, 619),
    ("pinyin", 619, 714),
    ("chinese_syn", 714, 790),
]


def column_of(x0):
    for name, start, end in COLUMNS:
        if start <= x0 < end:
            return name
    return None


def extract(path):
    rows = []
    with pdfplumber.open(path) as pdf:
        for page_index in range(13, len(pdf.pages)):
            page = pdf.pages[page_index]
            words = [
                w for w in page.extract_words(use_text_flow=False)
                if 90 < w["top"] < 560
            ]
            words.sort(key=lambda w: (round(w["top"] / 2), w["x0"]))
            current = None
            for word in words:
                column = column_of(word["x0"])
                if column is None:
                    continue
                text = word["text"]
                if column == "id" and re.fullmatch(r"\d+", text):
                    if current:
                        rows.append({k: v.strip() for k, v in current.items()})
                    current = {k: "" for k, _, _ in COLUMNS}
                if current is None:
                    current = {k: "" for k, _, _ in COLUMNS}
                current[column] = (current[column] + " " + text).strip() if current[column] else text
            if current:
                rows.append({k: v.strip() for k, v in current.items()})
    return rows


def main():
    if len(sys.argv) != 3:
        sys.exit("usage: extract_who.py <pdf> <out.json>")
    rows = extract(sys.argv[1])
    with open(sys.argv[2], "w", encoding="utf-8") as fh:
        json.dump(rows, fh, ensure_ascii=False)
    print(f"wrote {len(rows)} raw WHO rows to {sys.argv[2]}")


if __name__ == "__main__":
    main()
