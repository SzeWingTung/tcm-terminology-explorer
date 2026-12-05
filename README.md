# WHO × WFCMS TCM Terminology Explorer

This repository is a no-build, static GitHub Pages site that compares 2,119 Chinese TCM headwords for which both a current WHO English rendering and a WFCMS English rendering are available. The Explorer combines a searchable and sortable data grid with a term-to-strategy-to-standard Sankey diagram, a strategy-by-standard heatmap, and an interactive network of headwords connected by shared Chinese characters; all four views share one filter state, and the interface can be switched between English and 繁體中文 without translating the corpus text. The reviewed CSV is converted into `data.json`, while any source anomaly is recorded separately in `issues.json`.

## Data sources

- WHO terminology from the 2022 and 2007 editions, as distributed in the cited Zenodo 2022 terminology dataset. The merge rule uses an exact 2022 match first and falls back to 2007 only when 2022 is silent.
- WFCMS 2008 terminology from Liang, H., Wu, J., Duan, L., Peng, Q., Hu, Z., & Zhou, X. (2021), *A dataset for Chinese-English Terminology of Chinese Medicine (V2)*, Science Data Bank, <https://doi.org/10.11922/sciencedb.j00001.00213>.
- The WHO International Standard Terminologies on Traditional Chinese Medicine (2022) publication record is available at <https://iris.who.int/handle/10665/352306>.

WFCMS terminology is cited only as short factual correspondences. The WFCMS standard content remains © WFCMS, and no full definitions are reproduced.

## Files

- `index.html` — Explorer with shared filters and all four linked visualizations
- `codebook.html` — three-category codebook and revision log
- `report.html` — learning report
- `ai-use.html` — AI use declaration
- `data.json` — 2,119 converted corpus rows
- `issues.json` — source anomalies retained for review
- `styles.css`, `app.js` — static styling and interaction code
- `assets/` — the original TCM botanical illustration and static report charts
- `tools/build_site_data.py` — reproducible CSV-to-JSON conversion
- `preview.html` — self-contained offline copy with the corpus, styles, scripts, and page views embedded
- `tools/build_preview.py` — rebuilds the self-contained preview from the site and `data.json`

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. The Sankey diagram loads D3 and d3-sankey from jsDelivr; no backend, package installation, or build step is required.

To rebuild the JSON from the reviewed CSV without modifying that CSV:

```sh
python3 tools/build_site_data.py /path/to/comparison_corpus_clean.csv
```
