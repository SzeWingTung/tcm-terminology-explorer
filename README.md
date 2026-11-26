# TCM Terminology Translation Explorer

A bilingual (English / 繁體中文) corpus-explorer website about how official
Traditional Chinese Medicine terminology is translated into English. It was built
for the public: an English-speaking patient or student can search a Chinese term,
see its official English rendering, read a definition, and compare how different
domains are translated.

The corpus has **804 entries** drawn from two official, traceable sources:

1. **WHO international standard terminologies on traditional Chinese medicine**
   (WHO IST, 2022) — standardized English terms, Chinese terms, pinyin and
   definitions. `https://iris.who.int/handle/10665/352306` (CC BY-NC-SA 3.0 IGO).
2. **List of plant-based Chinese herbal medicines specified in the Schedules of
   the Chinese Medicine Ordinance (Cap. 549)** — the Chinese Medicine Council of
   Hong Kong. `https://www.cmchk.org.hk/pcm/pdf/List_of_plant-based_en_tc.pdf`.

## What the site includes

- Keyword search across Chinese, English, pinyin and definitions.
- Filters by **category**, **human_checked** and **rendering type**, plus source.
- Six linked, interactive visualizations: a **treemap** (domain hierarchy), a
  **Sankey diagram** (source → domain flow), a **network graph** of co-occurring
  Chinese characters (with real controls), a **heatmap** (domain × rendering),
  a **bilingual KWIC viewer**, and a sortable **data grid** with CSV export.
- Every visualization responds to the same filters, updates the others when
  clicked, and keeps the view shareable in the URL.
- A bilingual **learning report**, a **codebook**, and an **AI Use Declaration**.

## Run locally

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. The site is static (HTML/CSS/JS + `data.json`) with
no build step or external dependencies.

## Data pipeline (reproducible)

The corpus is generated, not hand-typed:

```sh
python3 tools/extract_who.py   path/to/9789240042322-eng.pdf        tools/who_terms_raw.json
python3 tools/extract_herbs.py path/to/List_of_plant-based_en_tc.pdf tools/herbs_raw.json
python3 tools/build_data.py    # reads tools/terms_source.py, writes data.json + corpus.csv
```

- All 524 CMCHK herbs are included in full.
- The 280 WHO terms are drawn by **stratified random sampling** across the 24
  sections with a fixed seed (2026) and per-category quotas. The method, seed and
  rejection rules are recorded in `data.json` under `meta.sampling`.

## Publish to GitHub Pages

1. Create a public GitHub repository and push this folder.
2. In the repository, go to **Settings → Pages**.
3. Set **Source** to the `main` branch and the **root** folder, then save.
4. The site appears at `https://<username>.github.io/<repository>/`.

## Data provenance and verification (please read)

The entries are extracted from official documents by scripts, not invented. All
entries are currently marked `human_checked = "no"`. **Before academic submission
you must verify a random sample of at least 50 entries against the original
sources**, correct any errors, and record the method and error count in the
learning report. WHO content is reproduced as short quotations under its
CC BY-NC-SA 3.0 IGO licence with attribution in `meta.sources`.

## File structure

- `index.html`, `explorer.js`, `app.js`, `styles.css` — the corpus explorer
- `data.json`, `corpus.csv` — the 804-entry dataset and its tabular export
- `report.html`, `codebook.html`, `declaration.html` — supporting pages
- `tools/extract_who.py`, `tools/extract_herbs.py`, `tools/build_data.py`,
  `tools/terms_source.py` — the data pipeline and its curated source data
