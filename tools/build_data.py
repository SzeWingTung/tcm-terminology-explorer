# -*- coding: utf-8 -*-
"""Build data.json from tools/terms_source.py using OpenCC (t2s)."""

import json
import csv
import sys
from opencc import OpenCC

sys.path.insert(0, "tools")
from terms_source import TERMS  # noqa: E402

t2s = OpenCC("t2s")

CATEGORY_LABELS = {
    "anatomy": {"en": "Anatomy", "zh": "解剖學"},
    "physiology": {"en": "Physiology", "zh": "生理學"},
    "symptoms": {"en": "Signs & Symptoms", "zh": "症狀與徵象"},
    "pathology": {"en": "Diseases & Conditions", "zh": "疾病與病症"},
    "diagnostics": {"en": "Diagnostic Procedures & Tests", "zh": "診斷與檢查"},
    "treatment": {"en": "Treatment, Medication & Procedures", "zh": "治療、藥物與處置"},
    "publichealth": {"en": "Public Health & Administration", "zh": "公共衛生與行政"},
}

BODY_SYSTEM_LABELS = {
    "general": {"en": "General / Cross-system", "zh": "一般／跨系統"},
    "cardiovascular": {"en": "Cardiovascular", "zh": "心血管系統"},
    "respiratory": {"en": "Respiratory", "zh": "呼吸系統"},
    "digestive": {"en": "Digestive", "zh": "消化系統"},
    "nervous": {"en": "Nervous System", "zh": "神經系統"},
    "musculoskeletal": {"en": "Musculoskeletal", "zh": "骨骼肌肉系統"},
    "urinary": {"en": "Urinary / Renal", "zh": "泌尿系統"},
    "reproductive": {"en": "Reproductive", "zh": "生殖系統"},
    "endocrine": {"en": "Endocrine", "zh": "內分泌系統"},
    "immune": {"en": "Immune & Blood", "zh": "免疫與血液"},
    "dermatology": {"en": "Skin (Dermatology)", "zh": "皮膚"},
    "ent": {"en": "Ear, Nose, Throat & Eye", "zh": "耳鼻喉與眼科"},
    "mental": {"en": "Mental Health", "zh": "精神健康"},
    "infectious": {"en": "Infectious Disease & Public Health", "zh": "傳染病與公共衛生"},
}

REGION_AGREEMENT_LABELS = {
    "same": {"en": "Same term in all three regions", "zh": "三地用語一致"},
    "hk_tw_same_cn_diff": {"en": "HK & Taiwan agree; Mainland differs", "zh": "港台相同，內地不同"},
    "cn_tw_same_hk_diff": {"en": "Mainland & Taiwan agree; HK differs", "zh": "內地台相同，香港不同"},
    "cn_hk_same_tw_diff": {"en": "Mainland & HK agree; Taiwan differs", "zh": "內地港相同，台灣不同"},
    "all_diff": {"en": "All three regions differ", "zh": "三地用語不同"},
}


def agreement(hk, tw, cn):
    if hk == tw and cn == t2s.convert(hk):
        return "same"
    if hk == tw and cn != t2s.convert(hk):
        return "hk_tw_same_cn_diff"
    if hk != tw and cn == t2s.convert(tw):
        return "cn_tw_same_hk_diff"
    if hk != tw and cn == t2s.convert(hk):
        return "cn_hk_same_tw_diff"
    return "all_diff"


entries = []
for idx, (en, hk, cat, system, tw, cn) in enumerate(TERMS, start=1):
    tw = tw or hk
    cn = cn or t2s.convert(hk)
    notes = ""
    if tw != hk or cn != t2s.convert(hk):
        notes = "Documented regional variant(s) beyond script conversion."
    entries.append(
        {
            "id": idx,
            "en": en,
            "zh_hk": hk,
            "zh_tw": tw,
            "zh_cn": cn,
            "category": cat,
            "body_system": system,
            "region_agreement": agreement(hk, tw, cn),
            "human_checked": "no",
            "source": "AI-curated bilingual medical glossary (draft); verify against NAER 樂詞網 and regional sources before submission. Retrieved 2026-11-26.",
            "notes": notes,
        }
    )

data = {
    "meta": {
        "title_en": "Chinese Medical Terminology Across Regions",
        "title_zh": "華語醫學術語的地區差異",
        "count": len(entries),
        "retrieved": "2026-11-26",
        "categories": CATEGORY_LABELS,
        "body_systems": BODY_SYSTEM_LABELS,
        "region_agreement": REGION_AGREEMENT_LABELS,
    },
    "entries": entries,
}

with open("data.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)

CSV_COLUMNS = [
    ("id", "id"),
    ("en", "en"),
    ("zh_hk", "zh_hk"),
    ("zh_tw", "zh_tw"),
    ("zh_cn", "zh_cn"),
    ("category", "category"),
    ("body_system", "body_system"),
    ("region_agreement", "region_agreement"),
    ("human_checked", "human_checked"),
    ("notes", "notes"),
    ("source", "source"),
]

with open("corpus.csv", "w", encoding="utf-8-sig", newline="") as f:
    writer = csv.writer(f)
    writer.writerow([label for _, label in CSV_COLUMNS])
    for e in entries:
        writer.writerow([e[key] for key, _ in CSV_COLUMNS])

print("wrote data.json with", len(entries), "entries")
print("wrote corpus.csv with", len(entries), "entries")
