#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the TCM terminology corpus (data.json + corpus.csv) from terms_source.py.

The corpus combines two official, traceable sources:
  1. WHO international standard terminologies on traditional Chinese medicine (2022)
  2. List of plant-based Chinese herbal medicines specified in the Schedules of the
     Chinese Medicine Ordinance (Cap. 549), Chinese Medicine Council of Hong Kong.

Sampling method (reproducible):
  - All 524 herbs from the CMCHK list are included in full.
  - WHO terms are drawn by stratified random sampling across the document's 24
    sections using a fixed seed (2026). Per-category quotas are documented in
    meta.sampling. Only rows that have both an English term and a Chinese term are
    eligible; section-header rows are excluded.
"""

import csv
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from terms_source import CATEGORIES, CATEGORIES_ZH, HERBS, SUBCAT_EN, SUBCAT_ZH, WHO_TERMS


def category_of(section):
    if section.startswith("1."):
        return "fundamentals"
    if section in ("2.1", "2.2", "2.3", "2.6"):
        return "diagnosis"
    if section in ("2.4", "2.5"):
        return "patterns_disorders"
    if section == "3.5":
        return "meridians_acupuncture"
    if section.startswith("3."):
        return "treatments"
    return "fundamentals"


def clean(text):
    if not text:
        return ""
    text = re.sub(r"\s+", " ", text).strip()
    text = text.replace("contraction/ contracture", "contraction/contracture")
    text = text.replace("word\u201c", "word \u201c")
    return text


def build_entries():
    entries = []

    for sn, chinese, latin in HERBS:
        entries.append(
            {
                "id": f"H{sn:04d}",
                "source_text": chinese,
                "target_text": latin,
                "pinyin": "",
                "script": "traditional",
                "category": "herbs",
                "subcategory": "Schedules of the Chinese Medicine Ordinance",
                "unit": "term",
                "key_term": chinese,
                "human_checked": "no",
                "translation_type": "latin_pharmacopoeial",
                "source": (
                    "List of plant-based Chinese herbal medicines specified in the "
                    f"Schedules of the Chinese Medicine Ordinance (Cap. 549), S/N {sn}, "
                    "retrieved 2026-11-26"
                ),
                "notes": "Official English name is a Latin pharmaceutical name.",
                "synonyms": "",
            }
        )

    for term_id, english, chinese, pinyin, definition, synonyms, section in WHO_TERMS:
        term_id = str(term_id)
        entries.append(
            {
                "id": f"W{term_id.zfill(4)}",
                "source_text": clean(chinese),
                "target_text": clean(english),
                "pinyin": clean(pinyin),
                "script": "simplified",
                "category": category_of(section),
                "subcategory": section,
                "unit": "term",
                "key_term": clean(english),
                "human_checked": "no",
                "translation_type": "standardized_english",
                "source": (
                    "WHO international standard terminologies on traditional Chinese "
                    f"medicine (2022), \u00a7{section}, term {term_id}, retrieved 2026-11-26"
                ),
                "notes": clean(definition),
                "synonyms": clean(synonyms),
            }
        )

    return entries


def build_meta(entries):
    subcategories = sorted({e["subcategory"] for e in entries})
    return {
        "title_en": "TCM Terminology Translation Explorer",
        "title_zh": "中醫術語翻譯語料探索器",
        "count": len(entries),
        "retrieved": "2026-11-26",
        "sources": {
            "who": (
                "WHO international standard terminologies on traditional Chinese medicine "
                "(2022). Geneva: World Health Organization. CC BY-NC-SA 3.0 IGO."
            ),
            "cmchk": (
                "List of plant-based Chinese herbal medicines specified in the Schedules of "
                "the Chinese Medicine Ordinance (Cap. 549), Chinese Medicine Council of Hong Kong."
            ),
        },
        "categories": {k: {"en": v, "zh": CATEGORIES_ZH[k]} for k, v in CATEGORIES.items()},
        "subcategories": {
            k: {"en": SUBCAT_EN.get(k, k), "zh": SUBCAT_ZH.get(k, k)}
            for k in subcategories
        },
        "translation_types": {
            "latin_pharmacopoeial": {
                "en": "Latin pharmacopoeial name",
                "zh": "拉丁藥典名",
            },
            "standardized_english": {
                "en": "Standardized English equivalent",
                "zh": "標準化英文對應詞",
            },
        },
        "sampling": {
            "seed": 2026,
            "method": (
                "All 524 CMCHK herbs are included in full. WHO IST terms are drawn by "
                "stratified random sampling across the 24 sections with per-category quotas: "
                "fundamentals=66, diagnosis=56, patterns_disorders=68, "
                "meridians_acupuncture=46, treatments=44."
            ),
            "rejects": (
                "Rows without both an English term and a Chinese term were excluded; "
                "section-header rows were excluded."
            ),
            "verified": (
                f"0 of {len(entries)} entries are human_checked=yes. The student must "
                "verify at least 50 entries against the original sources and mark them yes."
            ),
        },
    }


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.dirname(here)
    entries = build_entries()
    data = {"meta": build_meta(entries), "entries": entries}

    with open(os.path.join(root, "data.json"), "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)

    columns = [
        "id",
        "source_text",
        "target_text",
        "pinyin",
        "script",
        "category",
        "subcategory",
        "unit",
        "key_term",
        "human_checked",
        "translation_type",
        "source",
        "notes",
        "synonyms",
    ]
    with open(os.path.join(root, "corpus.csv"), "w", encoding="utf-8-sig", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=columns)
        writer.writeheader()
        for entry in entries:
            writer.writerow({c: entry[c] for c in columns})

    print(f"wrote data.json ({len(entries)} entries) and corpus.csv")


if __name__ == "__main__":
    main()
