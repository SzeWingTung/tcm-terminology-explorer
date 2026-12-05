#!/usr/bin/env python3
"""Convert the reviewed comparison CSV into the site's static JSON files."""

from __future__ import annotations

import csv
import json
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SOURCE = Path("/Users/melodysze/Desktop/comparison_corpus_clean.csv")
SOURCE_COLUMNS = [
    "id",
    "Chinese headword",
    "who_rendering",
    "wfcms_rendering",
    "who_category",
    "wfcms_category",
    "difference_level",
    "human_checked",
    "source",
    "who_edition",
]
OUTPUT_FIELDS = [
    "id",
    "headword",
    "who_rendering",
    "wfcms_rendering",
    "who_category",
    "wfcms_category",
    "difference_level",
    "human_checked",
    "source",
    "who_edition",
]
CATEGORY_MAP = {
    "pinyin/borrowing": "pinyin/borrowing",
    "calque": "calque",
    "domesticating": "domesticating",
}
LEVELS = {"identical", "trivial", "lexical", "strategic"}
CIRCLED_NUMERALS = re.compile(r"[①②③④⑤⑥⑦⑧⑨⑩]")
UNEXPECTED_CONTROL = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\u007f\ufffd]")
REPEATED_SEPARATOR = re.compile(r";\s*;")
INCOMPLETE_ENDING = re.compile(
    r"(?i)\b(?:the|a|an|of|and|or|in|to|with|for|from)\s*$"
)


def main() -> None:
    source = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else DEFAULT_SOURCE
    if not source.is_file():
        raise SystemExit(f"Source CSV not found: {source}")

    with source.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        missing_columns = [column for column in SOURCE_COLUMNS if column not in (reader.fieldnames or [])]
        if missing_columns:
            raise SystemExit(f"Missing source columns: {', '.join(missing_columns)}")
        source_rows = list(reader)

    entries = []
    issues = []
    seen_ids = set()

    for row in source_rows:
        row_id = row["id"].strip()
        if row_id in seen_ids:
            issues.append(
                {
                    "id": row_id,
                    "field": "id",
                    "issue": "duplicate_id",
                    "action": "flagged",
                }
            )
        seen_ids.add(row_id)

        def clean(value: str, field: str) -> str:
            original = value or ""
            value = original.strip()
            if "丨" in value:
                value = value.replace("丨", "l")
                issues.append(
                    {
                        "id": row_id,
                        "field": field,
                        "issue": "stroke_character_replaced",
                        "source_value": original,
                        "converted_value": value,
                    }
                )
            if CIRCLED_NUMERALS.search(value):
                value = CIRCLED_NUMERALS.sub("", value)
                value = re.sub(r"\s{2,}", " ", value).strip()
                issues.append(
                    {
                        "id": row_id,
                        "field": field,
                        "issue": "circled_numeral_removed",
                        "source_value": original,
                        "converted_value": value,
                    }
                )
            if UNEXPECTED_CONTROL.search(value):
                issues.append(
                    {
                        "id": row_id,
                        "field": field,
                        "issue": "unexpected_control_character",
                        "source_value": original,
                        "action": "retained_for_review",
                    }
                )
            return value

        headword = clean(row["Chinese headword"], "Chinese headword")
        who_rendering = clean(row["who_rendering"], "who_rendering")
        wfcms_rendering = clean(row["wfcms_rendering"], "wfcms_rendering")
        who_category_raw = clean(row["who_category"], "who_category")
        wfcms_category_raw = clean(row["wfcms_category"], "wfcms_category")
        who_category = CATEGORY_MAP.get(who_category_raw.lower())
        wfcms_category = CATEGORY_MAP.get(wfcms_category_raw.lower())
        difference_level = clean(row["difference_level"], "difference_level").lower()
        human_checked_raw = row["human_checked"]
        human_checked = human_checked_raw.strip().lower()
        who_edition = clean(row["who_edition"], "who_edition")

        for field, value in [
            ("who_rendering", who_rendering),
            ("wfcms_rendering", wfcms_rendering),
            ("Chinese headword", headword),
        ]:
            if REPEATED_SEPARATOR.search(value):
                issues.append(
                    {
                        "id": row_id,
                        "field": field,
                        "issue": "repeated_separator",
                        "source_value": value,
                        "action": "flagged",
                    }
                )
            if field != "Chinese headword" and INCOMPLETE_ENDING.search(value):
                issues.append(
                    {
                        "id": row_id,
                        "field": field,
                        "issue": "possibly_incomplete_rendering",
                        "source_value": value,
                        "action": "flagged",
                    }
                )

        if not headword or not who_rendering or not wfcms_rendering:
            issues.append(
                {
                    "id": row_id,
                    "field": "rendering",
                    "issue": "empty_required_value",
                    "action": "flagged",
                }
            )
        if who_category is None:
            issues.append(
                {
                    "id": row_id,
                    "field": "who_category",
                    "issue": "unknown_category",
                    "source_value": who_category_raw,
                    "action": "flagged",
                }
            )
            who_category = who_category_raw.lower()
        if wfcms_category is None:
            issues.append(
                {
                    "id": row_id,
                    "field": "wfcms_category",
                    "issue": "unknown_category",
                    "source_value": wfcms_category_raw,
                    "action": "flagged",
                }
            )
            wfcms_category = wfcms_category_raw.lower()
        if difference_level not in LEVELS:
            issues.append(
                {
                    "id": row_id,
                    "field": "difference_level",
                    "issue": "unknown_difference_level",
                    "source_value": difference_level,
                    "action": "flagged",
                }
            )
        if human_checked not in {"yes", "no"}:
            issues.append(
                {
                    "id": row_id,
                    "field": "human_checked",
                    "issue": "unknown_checked_value",
                    "source_value": human_checked_raw,
                    "action": "flagged",
                }
            )
        if human_checked_raw != human_checked:
            issues.append(
                {
                    "id": row_id,
                    "field": "human_checked",
                    "issue": "whitespace_or_case_normalized",
                    "source_value": human_checked_raw,
                    "converted_value": human_checked,
                }
            )
        if who_edition not in {"2007", "2022"}:
            issues.append(
                {
                    "id": row_id,
                    "field": "who_edition",
                    "issue": "invalid_who_edition",
                    "source_value": row["who_edition"],
                    "action": "flagged",
                }
            )

        try:
            numeric_id = int(row_id)
        except ValueError:
            numeric_id = row_id
            issues.append(
                {
                    "id": row_id,
                    "field": "id",
                    "issue": "non_numeric_id",
                    "action": "flagged",
                }
            )

        entries.append(
            {
                "id": numeric_id,
                "headword": headword,
                "who_rendering": who_rendering,
                "wfcms_rendering": wfcms_rendering,
                "who_category": who_category,
                "wfcms_category": wfcms_category,
                "difference_level": difference_level,
                "human_checked": human_checked,
                "source": clean(row["source"], "source"),
                "who_edition": who_edition,
            }
        )

    (ROOT / "data.json").write_text(
        json.dumps(entries, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    (ROOT / "issues.json").write_text(
        json.dumps(issues, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Wrote {len(entries)} rows from {source.name} to data.json")
    print(f"Wrote {len(issues)} issue records to issues.json")


if __name__ == "__main__":
    main()
