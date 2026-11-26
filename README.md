# MedTerm Atlas · 華語醫學術語地圖

A bilingual (English / 繁體中文) corpus-explorer website for medical interpreters and
medical students. It documents how the same English medical term is rendered in Hong
Kong, Taiwan and Mainland China, with search, filters, linked interactive
visualizations and a downloadable data grid.

## What is included

- 542 bilingual entries (English + Traditional Chinese [HK] + Traditional Chinese [TW] + Simplified Chinese [Mainland]) — above the 500-entry minimum.
- Search across English and all three Chinese columns.
- Filters by category, body system, regional agreement and human-checked status.
- Five linked visualizations: bar chart, treemap, heatmap, Sankey diagram and an interactive data grid with sorting and CSV export. Every visualization responds to the same filters, updates the others when clicked, and keeps the view shareable in the URL.
- A bilingual learning report, a codebook, and an AI Use Declaration page.

## Run locally

From this directory:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The site is static (HTML/CSS/JS + `data.json`) and
has no build step or external dependencies.

## Publish to GitHub Pages

1. Create a public GitHub repository and push this folder.
2. In the repository, go to **Settings → Pages**.
3. Set **Source** to the `main` branch and the **root** folder, then save.
4. Your site appears at `https://<username>.github.io/<repository>/`.

## Data & provenance (please read)

The dataset was drafted by an AI agent and is a curated compilation, not a single
existing corpus. The Simplified column is generated deterministically from Traditional
via OpenCC (`t2s`), with documented lexical overrides. All entries are marked
`human_checked = "no"`. **Before academic submission you must verify a random sample
of at least 50 entries against traceable sources** (for example the NAER 樂詞網
terminology database at <https://terms.naer.edu.tw/>, Hong Kong government bilingual
materials and Mainland medical references), correct any errors, and record the method
and error count in the learning report.

The generator and source list live in `tools/` so the method is reproducible:

```sh
/path/to/venv/bin/python tools/build_data.py   # regenerates data.json
```

## File structure

- `index.html`, `explorer.js` — corpus explorer (search, filters, visualizations, grid)
- `app.js`, `styles.css` — shared language switch, interface strings, styles
- `data.json` — the 542-entry dataset plus metadata
- `report.html`, `codebook.html`, `declaration.html` — supporting pages
- `tools/terms_source.py`, `tools/build_data.py` — data source and generator
