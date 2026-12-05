(function () {
  "use strict";

  const STRATEGIES = ["pinyin/borrowing", "calque", "domesticating"];
  const LEVELS = ["identical", "trivial", "lexical", "strategic"];
  const EDITIONS = ["2022", "2007"];
  const PAGE = document.body.dataset.page || "site";
  const numberFormat = new Intl.NumberFormat("en");

  const I18N = {
    en: {
      "site.name": "TCM Terminology",
      "a11y.skip": "Skip to content",
      "a11y.home": "TCM terminology comparison home",
      "a11y.primary": "Primary",
      "a11y.summary": "Corpus summary",
      "nav.explorer": "Explorer",
      "nav.codebook": "Codebook",
      "nav.report": "Report",
      "nav.aiUse": "AI use",
      "lang.toggle": "繁體中文",
      "pageTitle.explorer": "Terminology Explorer · WHO × WFCMS",
      "pageTitle.codebook": "Codebook · WHO × WFCMS",
      "pageTitle.report": "Learning Report · WHO × WFCMS",
      "pageTitle.aiUse": "AI Use Declaration · WHO × WFCMS",
      "explorer.eyebrow": "WHO 2022/2007 × WFCMS 2008",
      "explorer.title": "Compare how two standards translate the same TCM term",
      "explorer.lede": "Explore 2,119 headwords where the current WHO rendering and the WFCMS rendering can be compared side by side. The interface changes language; the corpus text remains exactly as published.",
      "art.alt": "A monochrome botanical study of ginseng, leaves, berries, and meridian lines",
      "stat.total": "corpus rows",
      "stat.visible": "matching rows",
      "stat.strategic": "strategic divergences",
      "stat.checked": "human-checked",
      "filters.eyebrow": "Shared view",
      "filters.title": "Search and filter",
      "filters.reset": "Reset",
      "filters.search": "Search headwords or renderings",
      "filters.searchPlaceholder": "Chinese, English, pinyin…",
      "filters.whoCategory": "WHO category",
      "filters.wfcmsCategory": "WFCMS category",
      "filters.level": "Difference level",
      "filters.checked": "Human checked",
      "filters.edition": "WHO edition",
      "filters.allCategories": "All categories",
      "filters.allLevels": "All difference levels",
      "filters.allChecked": "Any review status",
      "filters.allEditions": "All WHO editions",
      "filters.clearFocus": "Clear linked selection",
      "checked.yes": "Yes",
      "checked.no": "No",
      "edition.2022": "WHO 2022 (preferred)",
      "edition.2007": "WHO 2007 (fallback)",
      "level.identical": "Identical",
      "level.trivial": "Trivial",
      "level.lexical": "Lexical",
      "level.strategic": "Strategic",
      "category.pinyin/borrowing": "Pinyin/Borrowing",
      "category.calque": "Calque",
      "category.domesticating": "Domesticating",
      "status.loading": "Loading the corpus…",
      "status.ready": "{n} rows ready.",
      "status.error": "The corpus could not be loaded. Open this site through a local web server or GitHub Pages.",
      "sankey.eyebrow": "Relational",
      "sankey.title": "Term → strategy → standard",
      "sankey.top": "Terms shown",
      "sankey.caption": "Which strategy does each standard route terms toward, and where do they diverge?",
      "sankey.note": "Click a term, strategy, standard, or flow to link the other views.",
      "sankey.terms": "Terms",
      "sankey.strategies": "Strategies",
      "sankey.standards": "Standards",
      "sankey.noRows": "No rows match the current view.",
      "sankey.unavailable": "The Sankey library could not be loaded. Check the network connection and reload.",
      "sankey.linkTitle": "{source} → {target}: {value}",
      "heatmap.eyebrow": "Distributional",
      "heatmap.title": "Strategy by standard",
      "heatmap.toggle": "Show strategic divergence only",
      "heatmap.caption": "Where do the two standards diverge in approach, not just wording?",
      "heatmap.note": "Click a cell to filter the grid and focus the Sankey.",
      "heatmap.who": "WHO",
      "heatmap.wfcms": "WFCMS",
      "heatmap.count": "{n} terms",
      "network.eyebrow": "Network",
      "network.title": "Term connections",
      "network.top": "Terms shown",
      "network.caption": "Which headwords connect through shared Chinese characters, and how do those lexical families cluster?",
      "network.note": "Drag to rearrange nodes, scroll to zoom, or select a term to link every view. The strongest 100 character overlaps are drawn.",
      "network.noRows": "No rows match the current view.",
      "network.unavailable": "The network library could not be loaded. Check the network connection and reload.",
      "network.linkTitle": "{source} ↔ {target}: {value} shared character(s)",
      "grid.eyebrow": "Tabular",
      "grid.title": "The comparison corpus",
      "grid.export": "Export current rows as CSV",
      "grid.caption": "Can I find a specific term and see both standards' renderings and strategies side by side?",
      "grid.sortNote": "Select any column heading to sort.",
      "grid.empty": "No rows match the current view.",
      "grid.count": "Showing {n} of {total} rows in the shared view.",
      "grid.searchTerm": "Search for this rendering",
      "th.id": "ID",
      "th.headword": "Chinese headword",
      "th.who": "WHO rendering",
      "th.wfcms": "WFCMS rendering",
      "th.whoCategory": "WHO strategy",
      "th.wfcmsCategory": "WFCMS strategy",
      "th.level": "Difference level",
      "th.checked": "Checked",
      "th.edition": "WHO edition",
      "th.source": "Source",
      "focus.term": "Linked term: {term}",
      "focus.strategy": "Linked strategy: {strategy}",
      "focus.cell": "Linked cell: {standard} × {strategy}",
      "focus.standard": "Linked standard: {standard}",
      "standard.who": "WHO",
      "standard.wfcms": "WFCMS",
      "footer.attribution": "WHO terminology via Zenodo 2022 dataset; WFCMS terminology via Liang et al. dataset, cited as short factual correspondences. WFCMS standard content remains © WFCMS. No full definitions reproduced. Interface text © MelodySze 2026.",
    },
    zh: {
      "site.name": "中醫術語",
      "a11y.skip": "跳至主要內容",
      "a11y.home": "中醫術語比較首頁",
      "a11y.primary": "主要導覽",
      "a11y.summary": "語料摘要",
      "nav.explorer": "探索器",
      "nav.codebook": "編碼手冊",
      "nav.report": "學習報告",
      "nav.aiUse": "AI 使用",
      "lang.toggle": "English",
      "pageTitle.explorer": "術語探索器 · WHO × WFCMS",
      "pageTitle.codebook": "編碼手冊 · WHO × WFCMS",
      "pageTitle.report": "學習報告 · WHO × WFCMS",
      "pageTitle.aiUse": "AI 使用聲明 · WHO × WFCMS",
      "explorer.eyebrow": "WHO 2022／2007 × WFCMS 2008",
      "explorer.title": "比較兩套標準如何翻譯同一個中醫術語",
      "explorer.lede": "探索 2,119 個可並列比較現行 WHO 譯法與 WFCMS 譯法的中文詞目。介面可切換語言；語料文本保持來源原貌。",
      "art.alt": "一張以人參、枝葉、果實及經絡線條構成的單色中醫藥植物圖",
      "stat.total": "語料行數",
      "stat.visible": "符合行數",
      "stat.strategic": "策略分歧",
      "stat.checked": "人工核對",
      "filters.eyebrow": "共用檢視",
      "filters.title": "搜尋與篩選",
      "filters.reset": "重設",
      "filters.search": "搜尋詞目或譯文",
      "filters.searchPlaceholder": "中文、英文、拼音…",
      "filters.whoCategory": "WHO 類別",
      "filters.wfcmsCategory": "WFCMS 類別",
      "filters.level": "差異程度",
      "filters.checked": "人工核對",
      "filters.edition": "WHO 版本",
      "filters.allCategories": "全部類別",
      "filters.allLevels": "全部差異程度",
      "filters.allChecked": "任何核對狀態",
      "filters.allEditions": "全部 WHO 版本",
      "filters.clearFocus": "清除連動選取",
      "checked.yes": "是",
      "checked.no": "否",
      "edition.2022": "WHO 2022（優先）",
      "edition.2007": "WHO 2007（後備）",
      "level.identical": "相同",
      "level.trivial": "細微",
      "level.lexical": "詞彙",
      "level.strategic": "策略",
      "category.pinyin/borrowing": "拼音／借用",
      "category.calque": "仿譯",
      "category.domesticating": "歸化",
      "status.loading": "正在載入語料…",
      "status.ready": "已載入 {n} 行。",
      "status.error": "未能載入語料。請透過本機網頁伺服器或 GitHub Pages 開啟此網站。",
      "sankey.eyebrow": "關係",
      "sankey.title": "詞目 → 策略 → 標準",
      "sankey.top": "顯示詞目",
      "sankey.caption": "每套標準將詞目導向哪種策略，兩者又在何處分歧？",
      "sankey.note": "點擊詞目、策略、標準或流向，可連動其他檢視。",
      "sankey.terms": "詞目",
      "sankey.strategies": "策略",
      "sankey.standards": "標準",
      "sankey.noRows": "目前檢視沒有符合的行。",
      "sankey.unavailable": "未能載入桑基圖程式庫。請檢查網絡連線後重新載入。",
      "sankey.linkTitle": "{source} → {target}：{value}",
      "heatmap.eyebrow": "分佈",
      "heatmap.title": "各標準的策略分佈",
      "heatmap.toggle": "只顯示策略分歧",
      "heatmap.caption": "兩套標準在方法上，而非僅在措辭上，於何處分歧？",
      "heatmap.note": "點擊方格可篩選資料表並聚焦桑基圖。",
      "heatmap.who": "WHO",
      "heatmap.wfcms": "WFCMS",
      "heatmap.count": "{n} 個詞目",
      "network.eyebrow": "網絡",
      "network.title": "詞目連繫",
      "network.top": "顯示詞目",
      "network.caption": "哪些詞目因共享漢字而相連？這些詞彙家族如何聚集？",
      "network.note": "拖動可重新排列節點，滾動可縮放，點擊詞目可連動所有檢視。圖中顯示最強的 100 條漢字重疊連線。",
      "network.noRows": "目前檢視沒有符合的行。",
      "network.unavailable": "未能載入網絡圖程式庫。請檢查網絡連線後重新載入。",
      "network.linkTitle": "{source} ↔ {target}：共享 {value} 個漢字",
      "grid.eyebrow": "表格",
      "grid.title": "比較語料",
      "grid.export": "將目前行匯出為 CSV",
      "grid.caption": "我能找到指定術語，並並列查看兩套標準的譯法與策略嗎？",
      "grid.sortNote": "點擊任何欄目標題即可排序。",
      "grid.empty": "目前檢視沒有符合的行。",
      "grid.count": "共用檢視顯示 {total} 行中的 {n} 行。",
      "grid.searchTerm": "以此譯文搜尋",
      "th.id": "編號",
      "th.headword": "中文詞目",
      "th.who": "WHO 譯法",
      "th.wfcms": "WFCMS 譯法",
      "th.whoCategory": "WHO 策略",
      "th.wfcmsCategory": "WFCMS 策略",
      "th.level": "差異程度",
      "th.checked": "核對",
      "th.edition": "WHO 版本",
      "th.source": "來源",
      "focus.term": "連動詞目：{term}",
      "focus.strategy": "連動策略：{strategy}",
      "focus.cell": "連動方格：{standard} × {strategy}",
      "focus.standard": "連動標準：{standard}",
      "standard.who": "WHO",
      "standard.wfcms": "WFCMS",
      "footer.attribution": "WHO 術語來自 Zenodo 2022 資料集；WFCMS 術語以簡短事實對應引自 Liang 等人的資料集。WFCMS 標準內容版權仍屬 © WFCMS。不重製完整定義。介面文字 © MelodySze 2026。",
    },
  };

  let lang = "en";
  try {
    lang = localStorage.getItem("tcm-comparison-lang") || "en";
  } catch (_error) {
    lang = "en";
  }
  if (!I18N[lang]) lang = "en";

  function t(key, values) {
    let text = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (values) {
      Object.keys(values).forEach((name) => {
        text = text.replaceAll("{" + name + "}", String(values[name]));
      });
    }
    return text;
  }

  window.t = t;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function categoryLabel(category) {
    return t("category." + category);
  }

  function categoryLabelMarkup(category) {
    return escapeHtml(categoryLabel(category)).replace("/", "/<wbr>");
  }

  function levelLabel(level) {
    return t("level." + level);
  }

  function checkedLabel(value) {
    return t("checked." + value);
  }

  function standardLabel(standard) {
    return t("standard." + standard);
  }

  function applyStaticLanguage() {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.body.dataset.lang = lang;
    document.title = t("pageTitle." + PAGE);
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      element.setAttribute("alt", t(element.dataset.i18nAlt));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-lang-toggle]").forEach((button) => {
      button.textContent = t("lang.toggle");
      button.setAttribute("aria-label", lang === "en" ? "Switch to 繁體中文" : "切換至 English");
    });
  }

  function setLanguage(nextLang) {
    lang = nextLang === "zh" ? "zh" : "en";
    try {
      localStorage.setItem("tcm-comparison-lang", lang);
    } catch (_error) {
      // The language still changes for this page when storage is unavailable.
    }
    applyStaticLanguage();
    window.dispatchEvent(new CustomEvent("tcm-language-change"));
    if (PAGE === "explorer" && window.TCMExplorer) {
      window.TCMExplorer.refreshLanguage();
    }
  }

  applyStaticLanguage();
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang-toggle]");
    if (!button) return;
    setLanguage(lang === "en" ? "zh" : "en");
  });

  if (PAGE !== "explorer") return;

  const elements = {
    status: document.getElementById("load-status"),
    search: document.getElementById("search-input"),
    whoCategory: document.getElementById("filter-who-category"),
    wfcmsCategory: document.getElementById("filter-wfcms-category"),
    level: document.getElementById("filter-level"),
    checked: document.getElementById("filter-checked"),
    edition: document.getElementById("filter-edition"),
    strategicOnly: document.getElementById("strategic-only"),
    reset: document.getElementById("reset-filters"),
    focusBar: document.getElementById("focus-bar"),
    focusLabel: document.getElementById("focus-label"),
    clearFocus: document.getElementById("clear-focus"),
    statTotal: document.getElementById("stat-total"),
    statVisible: document.getElementById("stat-visible"),
    statStrategic: document.getElementById("stat-strategic"),
    statChecked: document.getElementById("stat-checked"),
    sankey: document.getElementById("sankey-chart"),
    sankeyTop: document.getElementById("sankey-top"),
    sankeyTopValue: document.getElementById("sankey-top-value"),
    heatmap: document.getElementById("heatmap-chart"),
    network: document.getElementById("network-chart"),
    networkTop: document.getElementById("network-top"),
    networkTopValue: document.getElementById("network-top-value"),
    gridHead: document.getElementById("grid-head"),
    gridBody: document.getElementById("grid-body"),
    gridEmpty: document.getElementById("grid-empty"),
    resultCount: document.getElementById("result-count"),
    exportCsv: document.getElementById("export-csv"),
  };

  const urlState = new URLSearchParams(window.location.search);
  const state = {
    q: urlState.get("q") || "",
    whoCategory: urlState.get("who_cat") || "",
    wfcmsCategory: urlState.get("wfcms_cat") || "",
    level: urlState.get("level") || "",
    checked: urlState.get("checked") || "",
    edition: urlState.get("edition") || "",
    topN: Number(elements.sankeyTop.value || 20),
    networkN: Number(elements.networkTop.value || 18),
    sortKey: "id",
    sortDirection: 1,
    focus: null,
  };

  let DATA = [];
  let currentGridRows = [];
  let resizeTimer = null;
  let networkSimulation = null;

  const COLUMNS = [
    { key: "id", label: "th.id", className: "num" },
    { key: "headword", label: "th.headword", className: "headword-cell" },
    { key: "who_rendering", label: "th.who", className: "" },
    { key: "wfcms_rendering", label: "th.wfcms", className: "" },
    { key: "who_category", label: "th.whoCategory", className: "" },
    { key: "wfcms_category", label: "th.wfcmsCategory", className: "" },
    { key: "difference_level", label: "th.level", className: "" },
    { key: "human_checked", label: "th.checked", className: "" },
    { key: "who_edition", label: "th.edition", className: "num" },
  ];

  function optionMarkup(value, label, allLabel) {
    let html = '<option value="">' + escapeHtml(allLabel) + "</option>";
    value.forEach((item) => {
      html += '<option value="' + escapeHtml(item.value) + '">' + escapeHtml(item.label) + "</option>";
    });
    return html;
  }

  function populateControls() {
    elements.whoCategory.innerHTML = optionMarkup(
      STRATEGIES.map((value) => ({ value, label: categoryLabel(value) })),
      "",
      t("filters.allCategories")
    );
    elements.wfcmsCategory.innerHTML = optionMarkup(
      STRATEGIES.map((value) => ({ value, label: categoryLabel(value) })),
      "",
      t("filters.allCategories")
    );
    elements.level.innerHTML = optionMarkup(
      LEVELS.map((value) => ({ value, label: levelLabel(value) })),
      "",
      t("filters.allLevels")
    );
    elements.checked.innerHTML = optionMarkup(
      ["yes", "no"].map((value) => ({ value, label: checkedLabel(value) })),
      "",
      t("filters.allChecked")
    );
    elements.edition.innerHTML = optionMarkup(
      EDITIONS.map((value) => ({ value, label: t("edition." + value) })),
      "",
      t("filters.allEditions")
    );
    elements.search.value = state.q;
    elements.whoCategory.value = state.whoCategory;
    elements.wfcmsCategory.value = state.wfcmsCategory;
    elements.level.value = state.level;
    elements.checked.value = state.checked;
    elements.edition.value = state.edition;
    elements.strategicOnly.checked = state.level === "strategic";
  }

  function sanitizeFilterState() {
    if (!STRATEGIES.includes(state.whoCategory)) state.whoCategory = "";
    if (!STRATEGIES.includes(state.wfcmsCategory)) state.wfcmsCategory = "";
    if (!LEVELS.includes(state.level)) state.level = "";
    if (!["yes", "no"].includes(state.checked)) state.checked = "";
    if (!EDITIONS.includes(state.edition)) state.edition = "";
  }

  function syncURL() {
    const params = new URLSearchParams();
    if (state.q) params.set("q", state.q);
    if (state.whoCategory) params.set("who_cat", state.whoCategory);
    if (state.wfcmsCategory) params.set("wfcms_cat", state.wfcmsCategory);
    if (state.level) params.set("level", state.level);
    if (state.checked) params.set("checked", state.checked);
    if (state.edition) params.set("edition", state.edition);
    const query = params.toString();
    try {
      window.history.replaceState(
        null,
        "",
        (query ? "?" + query : window.location.pathname) + window.location.hash
      );
    } catch (_error) {
      // A file:// page can block History API writes; the explorer still works.
    }
  }

  function baseRows() {
    const query = state.q.trim().toLowerCase();
    return DATA.filter((row) => {
      if (state.whoCategory && row.who_category !== state.whoCategory) return false;
      if (state.wfcmsCategory && row.wfcms_category !== state.wfcmsCategory) return false;
      if (state.level && row.difference_level !== state.level) return false;
      if (state.checked && row.human_checked !== state.checked) return false;
      if (state.edition && row.who_edition !== state.edition) return false;
      if (query) {
        const haystack = [row.headword, row.who_rendering, row.wfcms_rendering]
          .join("\n")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function focusedRowId() {
    if (!state.focus) return null;
    if (["row", "term", "term-strategy"].includes(state.focus.type)) return String(state.focus.id);
    return null;
  }

  function focusRows(rows) {
    if (!state.focus) return rows;
    const focus = state.focus;
    if (focus.type === "cell") {
      return rows.filter((row) => row[focus.standard + "_category"] === focus.strategy);
    }
    if (focus.type === "strategy") {
      return rows.filter(
        (row) => row.who_category === focus.strategy || row.wfcms_category === focus.strategy
      );
    }
    if (focus.type === "row" || focus.type === "term") {
      return rows.filter((row) => String(row.id) === String(focus.id));
    }
    if (focus.type === "term-strategy") {
      return rows.filter(
        (row) =>
          String(row.id) === String(focus.id) &&
          (row.who_category === focus.strategy || row.wfcms_category === focus.strategy)
      );
    }
    return rows;
  }

  function sortedRows(rows) {
    return rows.slice().sort((left, right) => {
      let a = left[state.sortKey];
      let b = right[state.sortKey];
      if (state.sortKey === "id") {
        a = Number(a);
        b = Number(b);
      } else {
        a = String(a || "").toLocaleLowerCase();
        b = String(b || "").toLocaleLowerCase();
      }
      if (a < b) return -1 * state.sortDirection;
      if (a > b) return 1 * state.sortDirection;
      return Number(left.id) - Number(right.id);
    });
  }

  function clearFocus() {
    state.focus = null;
  }

  function setFocus(nextFocus) {
    const before = state.focus ? JSON.stringify(state.focus) : "";
    const after = nextFocus ? JSON.stringify(nextFocus) : "";
    state.focus = before === after ? null : nextFocus;
    renderAll();
  }

  function renderStats(base) {
    elements.statTotal.textContent = numberFormat.format(DATA.length);
    elements.statVisible.textContent = numberFormat.format(base.length);
    elements.statStrategic.textContent = numberFormat.format(
      base.filter((row) => row.difference_level === "strategic").length
    );
    elements.statChecked.textContent = numberFormat.format(
      base.filter((row) => row.human_checked === "yes").length
    );
  }

  function renderFocus() {
    if (!state.focus) {
      elements.focusBar.hidden = true;
      elements.focusLabel.textContent = "";
      return;
    }
    const focus = state.focus;
    let label = "";
    if (["row", "term"].includes(focus.type)) {
      label = t("focus.term", { term: focus.headword });
    } else if (focus.type === "strategy") {
      label = t("focus.strategy", { strategy: categoryLabel(focus.strategy) });
    } else if (focus.type === "cell") {
      label = t("focus.cell", {
        standard: standardLabel(focus.standard),
        strategy: categoryLabel(focus.strategy),
      });
    } else if (focus.type === "standard") {
      label = t("focus.standard", { standard: standardLabel(focus.standard) });
    } else if (focus.type === "term-strategy") {
      label = t("focus.term", { term: focus.headword }) + " · " + categoryLabel(focus.strategy);
    }
    elements.focusLabel.textContent = label;
    elements.focusBar.hidden = false;
  }

  function renderGridHead() {
    elements.gridHead.innerHTML = "<tr>" + COLUMNS.map((column) => {
      const active = state.sortKey === column.key;
      const ariaSort = active ? (state.sortDirection === 1 ? "ascending" : "descending") : "none";
      const arrow = active ? (state.sortDirection === 1 ? " ↑" : " ↓") : "";
      return (
        '<th scope="col" aria-sort="' +
        ariaSort +
        '"><button type="button" data-sort-key="' +
        escapeHtml(column.key) +
        '">' +
        escapeHtml(t(column.label)) +
        arrow +
        "</button></th>"
      );
    }).join("") + "</tr>";
  }

  function renderingButton(row, field) {
    const value = row[field];
    return (
      '<button class="rendering-button" type="button" data-search="' +
      escapeHtml(value) +
      '" aria-label="' +
      escapeHtml(t("grid.searchTerm") + ": " + value) +
      '">' +
      escapeHtml(value) +
      "</button>"
    );
  }

  function renderGrid(base) {
    currentGridRows = sortedRows(focusRows(base));
    renderGridHead();
    const selectedId = focusedRowId();
    const focusedStandard =
      state.focus && state.focus.type === "standard" ? state.focus.standard : null;
    elements.gridBody.innerHTML = currentGridRows.map((row) => {
      const selected = selectedId === String(row.id) ? " is-selected" : "";
      const whoFocus = focusedStandard === "who" ? " is-focused-standard" : "";
      const wfcmsFocus = focusedStandard === "wfcms" ? " is-focused-standard" : "";
      return (
        '<tr data-row-id="' +
        escapeHtml(row.id) +
        '" class="' +
        selected.trim() +
        '">' +
        '<td class="num">' + escapeHtml(row.id) + "</td>" +
        '<td class="headword-cell">' + escapeHtml(row.headword) + "</td>" +
        '<td class="' + whoFocus.trim() + '">' + renderingButton(row, "who_rendering") + "</td>" +
        '<td class="' + wfcmsFocus.trim() + '">' + renderingButton(row, "wfcms_rendering") + "</td>" +
        '<td><span class="tag">' + escapeHtml(categoryLabel(row.who_category)) + "</span></td>" +
        '<td><span class="tag">' + escapeHtml(categoryLabel(row.wfcms_category)) + "</span></td>" +
        '<td><span class="tag tag-level-' +
        escapeHtml(row.difference_level) +
        '">' +
        escapeHtml(levelLabel(row.difference_level)) +
        "</span></td>" +
        "<td>" + escapeHtml(checkedLabel(row.human_checked)) + "</td>" +
        '<td class="num">' + escapeHtml(row.who_edition) + "</td>" +
        "</tr>"
      );
    }).join("");
    elements.resultCount.textContent = t("grid.count", {
      n: numberFormat.format(currentGridRows.length),
      total: numberFormat.format(base.length),
    });
    elements.gridEmpty.hidden = currentGridRows.length !== 0;
  }

  function sankeyRelated(rowIds) {
    return (nodeId) => {
      const focus = state.focus;
      if (!focus) return true;
      if (nodeId.startsWith("term:")) {
        return rowIds.size === 0 || rowIds.has(nodeId.slice(5));
      }
      if (nodeId.startsWith("strategy:")) {
        const strategy = nodeId.slice(9);
        if (focus.type === "cell" || focus.type === "strategy") return strategy === focus.strategy;
        if (focus.type === "term-strategy") return strategy === focus.strategy;
        return true;
      }
      if (nodeId.startsWith("standard:")) {
        const standard = nodeId.slice(9);
        if (focus.type === "cell") return standard === focus.standard;
        if (focus.type === "standard") return standard === focus.standard;
        return true;
      }
      return true;
    };
  }

  function renderSankeyD3(base) {
    elements.sankey.innerHTML = "";
    const d3Available = window.d3 && typeof window.d3.sankey === "function";
    if (!d3Available) {
      elements.sankey.innerHTML = '<div class="empty-chart">' + escapeHtml(t("sankey.unavailable")) + "</div>";
      return;
    }
    const rows = sortedRows(focusRows(base)).slice(0, state.topN);
    if (!rows.length) {
      elements.sankey.innerHTML = '<div class="empty-chart">' + escapeHtml(t("sankey.noRows")) + "</div>";
      return;
    }

    const width = Math.max(320, Math.round(elements.sankey.getBoundingClientRect().width || 920));
    const mobile = width < 620;
    const height = Math.max(mobile ? 560 : 500, rows.length * (mobile ? 27 : 24) + 150);
    const margin = mobile ? 14 : 30;
    const nodeWidth = mobile ? 9 : 12;
    const nodePadding = mobile ? 10 : 13;
    const nodes = [];
    const links = [];
    const termIds = new Set();
    const termStrategyCounts = new Map();
    const strategyStandardCounts = new Map();

    rows.forEach((row, index) => {
      const id = String(row.id);
      termIds.add(id);
      nodes.push({
        id: "term:" + id,
        label: row.headword,
        type: "term",
        rowId: id,
        headword: row.headword,
        order: index,
      });
      [
        ["who", row.who_category],
        ["wfcms", row.wfcms_category],
      ].forEach(([standard, strategy]) => {
        const termKey = id + "|" + strategy;
        if (!termStrategyCounts.has(termKey)) {
          termStrategyCounts.set(termKey, {
            source: "term:" + id,
            target: "strategy:" + strategy,
            value: 0,
            strategy,
            rowId: id,
            headword: row.headword,
            standards: new Set(),
          });
        }
        const termLink = termStrategyCounts.get(termKey);
        termLink.value += 1;
        termLink.standards.add(standard);

        const standardKey = strategy + "|" + standard;
        if (!strategyStandardCounts.has(standardKey)) {
          strategyStandardCounts.set(standardKey, {
            source: "strategy:" + strategy,
            target: "standard:" + standard,
            value: 0,
            strategy,
            standard,
          });
        }
        strategyStandardCounts.get(standardKey).value += 1;
      });
    });

    STRATEGIES.forEach((strategy, index) => {
      nodes.push({
        id: "strategy:" + strategy,
        label: categoryLabel(strategy),
        type: "strategy",
        strategy,
        order: index,
      });
    });
    ["who", "wfcms"].forEach((standard, index) => {
      nodes.push({
        id: "standard:" + standard,
        label: standardLabel(standard),
        type: "standard",
        standard,
        order: index,
      });
    });

    termStrategyCounts.forEach((link) => {
      links.push({ ...link, standards: Array.from(link.standards), kind: "term-strategy" });
    });
    strategyStandardCounts.forEach((link) => {
      links.push({ ...link, kind: "strategy-standard" });
    });

    const layout = window.d3
      .sankey()
      .nodeId((node) => node.id)
      .nodeAlign((node) => (node.type === "term" ? 0 : node.type === "strategy" ? 1 : 2))
      .nodeWidth(nodeWidth)
      .nodePadding(nodePadding)
      .extent([
        [margin, 44],
        [width - margin, height - 28],
      ]);

    const graph = layout({ nodes: nodes.map((node) => ({ ...node })), links });
    const svg = window.d3
      .select(elements.sankey)
      .append("svg")
      .attr("viewBox", "0 0 " + width + " " + height)
      .attr("role", "img")
      .attr("aria-label", t("sankey.caption"));

    const columnLabel = (x, text, anchor) => {
      svg
        .append("text")
        .attr("class", "sankey-column-label")
        .attr("x", x)
        .attr("y", 18)
        .attr("text-anchor", anchor || "middle")
        .text(text);
    };

    const termNode = graph.nodes.find((node) => node.type === "term");
    const strategyNode = graph.nodes.find((node) => node.type === "strategy");
    const standardNode = graph.nodes.find((node) => node.type === "standard");
    const termColumnX = termNode.x0 + (termNode.x1 - termNode.x0) / 2;
    const strategyColumnX = strategyNode.x0 + (strategyNode.x1 - strategyNode.x0) / 2;
    const standardColumnX = standardNode.x0 + (standardNode.x1 - standardNode.x0) / 2;
    columnLabel(termColumnX, t("sankey.terms"), "start");
    columnLabel(strategyColumnX, t("sankey.strategies"));
    columnLabel(Math.min(standardColumnX, width - 8), t("sankey.standards"), "end");

    const rowIds = new Set(rows.map((row) => String(row.id)));
    const related = sankeyRelated(rowIds);

    const linkSelection = svg
      .append("g")
      .attr("fill", "none")
      .selectAll("path")
      .data(graph.links)
      .join("path")
      .attr("class", (link) => {
        const classes = ["sankey-link"];
        if (link.kind === "strategy-standard") classes.push("standard-" + link.standard);
        if (!linkRelated(link, related)) classes.push("is-muted");
        if (linkSelected(link)) classes.push("is-selected");
        return classes.join(" ");
      })
      .attr("d", window.d3.sankeyLinkHorizontal())
      .attr("stroke-width", (link) => Math.max(1, link.width))
      .attr("stroke", (link) => {
        if (link.kind === "strategy-standard" && link.standard === "wfcms") {
          return "var(--accent)";
        }
        return link.kind === "strategy-standard" ? "#666661" : "#8e8e87";
      })
      .attr("opacity", (link) => (link.kind === "strategy-standard" ? 0.38 : 0.24))
      .attr("tabindex", 0)
      .attr("role", "button")
      .each(function (link) {
        const sourceLabel = link.source.headword || link.source.label;
        const targetLabel = link.target.label;
        window.d3
          .select(this)
          .append("title")
          .text(
            t("sankey.linkTitle", {
              source: sourceLabel,
              target: targetLabel,
              value: link.value,
            })
          );
      })
      .on("click", (event, link) => {
        event.stopPropagation();
        if (link.kind === "term-strategy") {
          setFocus({
            type: "term-strategy",
            id: link.rowId,
            headword: link.headword,
            strategy: link.strategy,
          });
        } else {
          setFocus({
            type: "cell",
            standard: link.standard,
            strategy: link.strategy,
          });
        }
      })
      .on("keydown", (event, link) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        if (link.kind === "term-strategy") {
          setFocus({
            type: "term-strategy",
            id: link.rowId,
            headword: link.headword,
            strategy: link.strategy,
          });
        } else {
          setFocus({ type: "cell", standard: link.standard, strategy: link.strategy });
        }
      });

    const nodeSelection = svg
      .append("g")
      .selectAll("rect")
      .data(graph.nodes)
      .join("rect")
      .attr("class", (node) => {
        const classes = ["sankey-node", node.type];
        if (node.type === "standard") classes.push("standard-" + node.standard);
        if (!related(node.id)) classes.push("is-muted");
        return classes.join(" ");
      })
      .attr("x", (node) => node.x0)
      .attr("y", (node) => node.y0)
      .attr("width", (node) => Math.max(1, node.x1 - node.x0))
      .attr("height", (node) => Math.max(1, node.y1 - node.y0))
      .attr("rx", 3)
      .attr("tabindex", 0)
      .attr("role", "button")
      .each(function (node) {
        window.d3
          .select(this)
          .append("title")
          .text(node.label + " · " + Math.round(node.value || 0));
      })
      .on("click", (event, node) => focusNode(node))
      .on("keydown", (event, node) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        focusNode(node);
      });

    svg
      .append("g")
      .selectAll("text")
      .data(graph.nodes)
      .join("text")
      .attr("class", (node) => "sankey-label" + (related(node.id) ? "" : " muted"))
      .attr("x", (node) =>
        node.type === "standard" ? node.x0 - (mobile ? 5 : 8) : node.x1 + (mobile ? 5 : 8)
      )
      .attr("y", (node) => (node.y0 + node.y1) / 2)
      .attr("dominant-baseline", "middle")
      .attr("text-anchor", (node) => (node.type === "standard" ? "end" : "start"))
      .text((node) => node.label);

    function focusNode(node) {
      if (node.type === "term") {
        setFocus({ type: "row", id: node.rowId, headword: node.headword });
      } else if (node.type === "strategy") {
        setFocus({ type: "strategy", strategy: node.strategy });
      } else if (node.type === "standard") {
        setFocus({ type: "standard", standard: node.standard });
      }
    }

    function linkRelated(link, relatedFn) {
      if (!state.focus) return true;
      if (link.kind === "term-strategy") {
        if (state.focus.type === "cell") return link.strategy === state.focus.strategy;
        if (state.focus.type === "standard") return true;
        return relatedFn(link.source.id);
      }
      if (state.focus.type === "cell") {
        return link.standard === state.focus.standard && link.strategy === state.focus.strategy;
      }
      if (state.focus.type === "standard") return link.standard === state.focus.standard;
      if (state.focus.type === "strategy") return link.strategy === state.focus.strategy;
      if (state.focus.type === "term-strategy") return link.strategy === state.focus.strategy;
      return true;
    }

    function linkSelected(link) {
      if (!state.focus) return false;
      if (link.kind === "term-strategy") {
        return (
          ["row", "term", "term-strategy"].includes(state.focus.type) &&
          String(link.rowId) === String(state.focus.id)
        );
      }
      return (
        state.focus.type === "cell" &&
        link.standard === state.focus.standard &&
        link.strategy === state.focus.strategy
      );
    }
  }

  function renderSankey(base) {
    if (window.d3 && typeof window.d3.sankey === "function") {
      renderSankeyD3(base);
      return;
    }
    renderSankeyOffline(base);
  }

  function renderSankeyOffline(base) {
    elements.sankey.innerHTML = "";
    const rows = sortedRows(focusRows(base)).slice(0, state.topN);
    if (!rows.length) {
      elements.sankey.innerHTML =
        '<div class="empty-chart">' + escapeHtml(t("sankey.noRows")) + "</div>";
      return;
    }

    const width = Math.max(320, Math.round(elements.sankey.getBoundingClientRect().width || 920));
    const mobile = width < 620;
    const height = Math.max(mobile ? 560 : 500, rows.length * (mobile ? 27 : 24) + 150);
    const nodeWidth = mobile ? 9 : 12;
    const gap = mobile ? 10 : 13;
    const left = mobile ? 14 : 30;
    const top = 44;
    const bottom = 28;
    const usableHeight = height - top - bottom;
    const totalAssignments = rows.length * 2;
    const termScale =
      (usableHeight - gap * Math.max(0, rows.length - 1)) / Math.max(1, totalAssignments);
    const svgNs = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNs, "svg");
    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", t("sankey.caption"));
    elements.sankey.appendChild(svg);

    function nodeElement(name, attributes) {
      const element = document.createElementNS(svgNs, name);
      Object.keys(attributes || {}).forEach((key) => {
        element.setAttribute(key, String(attributes[key]));
      });
      return element;
    }

    function textElement(x, y, text, anchor, className) {
      const element = nodeElement("text", {
        x,
        y,
        "text-anchor": anchor || "start",
        class: className || "sankey-label",
      });
      element.textContent = text;
      return element;
    }

    function compactLabel(value) {
      return value.length > (mobile ? 25 : 40) ? value.slice(0, mobile ? 24 : 39) + "…" : value;
    }

    const termX = mobile ? 42 : 54;
    const strategyX = Math.round(width * (mobile ? 0.56 : 0.5));
    const standardX = width - (mobile ? 23 : 31);

    const terms = rows.map((row, index) => ({
      id: String(row.id),
      headword: row.headword,
      total: 2,
      order: index,
    }));
    const termById = new Map(terms.map((term) => [term.id, term]));
    const termStrategyMap = new Map();
    const strategyStandardMap = new Map();
    const strategyTotals = Object.fromEntries(STRATEGIES.map((strategy) => [strategy, 0]));
    const standardTotals = { who: 0, wfcms: 0 };

    rows.forEach((row) => {
      [
        ["who", row.who_category],
        ["wfcms", row.wfcms_category],
      ].forEach(([standard, strategy]) => {
        const termKey = String(row.id) + "|" + strategy;
        if (!termStrategyMap.has(termKey)) {
          termStrategyMap.set(termKey, {
            id: termKey,
            kind: "term-strategy",
            rowId: String(row.id),
            headword: row.headword,
            strategy,
            source: termById.get(String(row.id)),
            value: 0,
            standards: new Set(),
          });
        }
        const termLink = termStrategyMap.get(termKey);
        termLink.value += 1;
        termLink.standards.add(standard);
        strategyTotals[strategy] += 1;
        standardTotals[standard] += 1;

        const standardKey = strategy + "|" + standard;
        if (!strategyStandardMap.has(standardKey)) {
          strategyStandardMap.set(standardKey, {
            id: standardKey,
            kind: "strategy-standard",
            strategy,
            standard,
            value: 0,
          });
        }
        strategyStandardMap.get(standardKey).value += 1;
      });
    });

    const strategyNodes = STRATEGIES.map((strategy) => ({
      id: strategy,
      type: "strategy",
      strategy,
      label: categoryLabel(strategy),
      total: strategyTotals[strategy],
    }));
    const strategyByName = new Map(strategyNodes.map((node) => [node.strategy, node]));
    const standardNodes = ["who", "wfcms"].map((standard) => ({
      id: standard,
      type: "standard",
      standard,
      label: standardLabel(standard),
      total: standardTotals[standard],
    }));
    const standardByName = new Map(standardNodes.map((node) => [node.standard, node]));

    function pack(nodes, x, scale, padding) {
      const heights = nodes.map((node) => Math.max(1, node.total * scale));
      const occupied =
        heights.reduce((sum, value) => sum + value, 0) +
        padding * Math.max(0, nodes.length - 1);
      let cursor = top + Math.max(0, (usableHeight - occupied) / 2);
      nodes.forEach((node, index) => {
        node.x = x;
        node.y = cursor;
        node.height = heights[index];
        node.cursor = cursor;
        cursor += node.height + padding;
      });
    }

    const laidTerms = terms.map((term) => ({
      ...term,
      type: "term",
      label: term.headword,
      x: termX,
      y: 0,
      height: Math.max(1, term.total * termScale),
      cursor: 0,
    }));
    const occupiedTerms =
      laidTerms.reduce((sum, node) => sum + node.height, 0) + gap * Math.max(0, laidTerms.length - 1);
    let termCursor = top + Math.max(0, (usableHeight - occupiedTerms) / 2);
    laidTerms.forEach((node) => {
      node.y = termCursor;
      node.cursor = termCursor;
      termCursor += node.height + gap;
    });
    const laidTermById = new Map(laidTerms.map((node) => [node.id, node]));

    pack(
      strategyNodes,
      strategyX,
      (usableHeight - gap * 2) / Math.max(1, totalAssignments),
      gap
    );
    pack(
      standardNodes,
      standardX,
      (usableHeight - gap) / Math.max(1, totalAssignments),
      gap
    );

    const links = Array.from(termStrategyMap.values()).concat(
      Array.from(strategyStandardMap.values())
    );
    links.forEach((link) => {
      if (link.kind === "term-strategy") {
        link.sourceNode = laidTermById.get(link.rowId);
        link.targetNode = strategyByName.get(link.strategy);
      } else {
        link.sourceNode = strategyByName.get(link.strategy);
        link.targetNode = standardByName.get(link.standard);
      }
      const start = link.sourceNode.cursor;
      const end = link.targetNode.cursor;
      link.y0 = start + Math.max(1, link.value * termScale) / 2;
      link.y1 = end + Math.max(1, link.value * termScale) / 2;
      link.thickness = Math.max(1, link.value * termScale);
      link.sourceNode.cursor += Math.max(1, link.value * termScale);
      link.targetNode.cursor += Math.max(1, link.value * termScale);
    });

    const focusRowIds = new Set(rows.map((row) => String(row.id)));
    function nodeRelated(node) {
      if (!state.focus) return true;
      if (node.type === "strategy") {
        if (state.focus.type === "cell" || state.focus.type === "strategy") {
          return node.strategy === state.focus.strategy;
        }
        if (state.focus.type === "term-strategy") {
          return node.strategy === state.focus.strategy;
        }
      }
      if (node.type === "standard") {
        if (state.focus.type === "cell" || state.focus.type === "standard") {
          return node.standard === state.focus.standard;
        }
      }
      if (node.type === "term" && ["row", "term", "term-strategy"].includes(state.focus.type)) {
        return String(node.id) === String(state.focus.id);
      }
      return true;
    }

    function linkRelated(link) {
      if (!state.focus) return true;
      if (link.kind === "term-strategy") {
        if (state.focus.type === "cell") return link.strategy === state.focus.strategy;
        if (state.focus.type === "standard") return true;
        return String(link.rowId) === String(state.focus.id || "");
      }
      if (state.focus.type === "cell") {
        return link.standard === state.focus.standard && link.strategy === state.focus.strategy;
      }
      if (state.focus.type === "standard") return link.standard === state.focus.standard;
      if (state.focus.type === "strategy") return link.strategy === state.focus.strategy;
      if (state.focus.type === "term-strategy") return link.strategy === state.focus.strategy;
      return true;
    }

    function linkSelected(link) {
      if (!state.focus) return false;
      if (link.kind === "term-strategy") {
        return (
          ["row", "term", "term-strategy"].includes(state.focus.type) &&
          String(link.rowId) === String(state.focus.id)
        );
      }
      return (
        state.focus.type === "cell" &&
        link.standard === state.focus.standard &&
        link.strategy === state.focus.strategy
      );
    }

    function focusNode(node) {
      if (node.type === "term") {
        setFocus({ type: "row", id: node.id, headword: node.headword });
      } else if (node.type === "strategy") {
        setFocus({ type: "strategy", strategy: node.strategy });
      } else {
        setFocus({ type: "standard", standard: node.standard });
      }
    }

    const columnGroup = nodeElement("g");
    svg.appendChild(columnGroup);
    const termLabel = textElement(termX + nodeWidth, 18, t("sankey.terms"), "start", "sankey-column-label");
    const strategyLabel = textElement(strategyX + nodeWidth, 18, t("sankey.strategies"), "start", "sankey-column-label");
    const standardLabelText = textElement(standardX - 8, 18, t("sankey.standards"), "end", "sankey-column-label");
    columnGroup.append(termLabel, strategyLabel, standardLabelText);

    links.forEach((link) => {
      const x0 = link.sourceNode.x + nodeWidth;
      const x1 = link.targetNode.x;
      const mid = (x0 + x1) / 2;
      const path = nodeElement("path", {
        class:
          "sankey-link" +
          (link.kind === "strategy-standard" ? " standard-" + link.standard : "") +
          (linkRelated(link) ? "" : " is-muted") +
          (linkSelected(link) ? " is-selected" : ""),
        d:
          "M" +
          x0 +
          "," +
          link.y0 +
          " C" +
          mid +
          "," +
          link.y0 +
          " " +
          mid +
          "," +
          link.y1 +
          " " +
          x1 +
          "," +
          link.y1,
        fill: "none",
        stroke:
          link.kind === "strategy-standard" && link.standard === "wfcms"
            ? "var(--accent)"
            : link.kind === "strategy-standard"
              ? "#666661"
              : "#8e8e87",
        "stroke-width": link.thickness,
        opacity: link.kind === "strategy-standard" ? 0.38 : 0.24,
        tabindex: 0,
        role: "button",
      });
      const tooltip = nodeElement("title");
      tooltip.textContent = t("sankey.linkTitle", {
        source: link.sourceNode.label,
        target: link.targetNode.label,
        value: link.value,
      });
      path.appendChild(tooltip);
      path.addEventListener("click", (event) => {
        event.stopPropagation();
        if (link.kind === "term-strategy") {
          setFocus({
            type: "term-strategy",
            id: link.rowId,
            headword: link.headword,
            strategy: link.strategy,
          });
        } else {
          setFocus({ type: "cell", standard: link.standard, strategy: link.strategy });
        }
      });
      path.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        if (link.kind === "term-strategy") {
          setFocus({
            type: "term-strategy",
            id: link.rowId,
            headword: link.headword,
            strategy: link.strategy,
          });
        } else {
          setFocus({ type: "cell", standard: link.standard, strategy: link.strategy });
        }
      });
      svg.appendChild(path);
    });

    const allNodes = laidTerms.concat(strategyNodes, standardNodes);
    allNodes.forEach((node) => {
      const rect = nodeElement("rect", {
        class:
          "sankey-node " +
          node.type +
          (node.type === "standard" ? " standard-" + node.standard : "") +
          (nodeRelated(node) ? "" : " is-muted"),
        x: node.x,
        y: node.y,
        width: nodeWidth,
        height: Math.max(1, node.height),
        rx: 3,
        tabindex: 0,
        role: "button",
      });
      const title = nodeElement("title");
      title.textContent = node.label + " · " + node.total;
      rect.appendChild(title);
      rect.addEventListener("click", () => focusNode(node));
      rect.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        focusNode(node);
      });
      svg.appendChild(rect);

      const label = textElement(
        node.type === "standard" ? node.x - (mobile ? 5 : 8) : node.x + nodeWidth + (mobile ? 5 : 8),
        node.y + node.height / 2,
        compactLabel(node.label),
        node.type === "standard" ? "end" : "start",
        "sankey-label" + (nodeRelated(node) ? "" : " muted")
      );
      label.setAttribute("dominant-baseline", "middle");
      if (node.type === "strategy" && mobile && node.strategy === "pinyin/borrowing") {
        label.textContent = "";
        const first = nodeElement("tspan", { x: label.getAttribute("x"), dy: "-0.4em" });
        first.textContent = "Pinyin/";
        const second = nodeElement("tspan", { x: label.getAttribute("x"), dy: "1em" });
        second.textContent = "Borrowing";
        label.append(first, second);
      }
      svg.appendChild(label);
    });
  }

  function renderHeatmap(base) {
    elements.heatmap.innerHTML = "";
    const counts = {
      who: Object.fromEntries(STRATEGIES.map((strategy) => [strategy, 0])),
      wfcms: Object.fromEntries(STRATEGIES.map((strategy) => [strategy, 0])),
    };
    const focusedCells = new Set();
    if (state.focus) {
      if (["row", "term", "term-strategy"].includes(state.focus.type)) {
        const match = DATA.find((row) => String(row.id) === String(state.focus.id));
        if (match) {
          focusedCells.add("who|" + match.who_category);
          focusedCells.add("wfcms|" + match.wfcms_category);
        }
      } else if (state.focus.type === "cell") {
        focusedCells.add(state.focus.standard + "|" + state.focus.strategy);
      } else if (state.focus.type === "strategy") {
        focusedCells.add("who|" + state.focus.strategy);
        focusedCells.add("wfcms|" + state.focus.strategy);
      } else if (state.focus.type === "standard") {
        STRATEGIES.forEach((strategy) => {
          focusedCells.add(state.focus.standard + "|" + strategy);
        });
      }
    }
    base.forEach((row) => {
      counts.who[row.who_category] += 1;
      counts.wfcms[row.wfcms_category] += 1;
    });
    const maximum = Math.max(
      1,
      ...STRATEGIES.flatMap((strategy) => [counts.who[strategy], counts.wfcms[strategy]])
    );
    const strategicView = state.level === "strategic";

    let html = '<div class="heat-axis"></div>';
    html += '<div class="heat-axis">' + escapeHtml(t("heatmap.who")) + "</div>";
    html += '<div class="heat-axis">' + escapeHtml(t("heatmap.wfcms")) + "</div>";

    STRATEGIES.forEach((strategy) => {
      html += '<div class="heat-row-label">' + categoryLabelMarkup(strategy) + "</div>";
      ["who", "wfcms"].forEach((standard) => {
        const count = counts[standard][strategy];
        const strength = count / maximum;
        const key = standard + "|" + strategy;
        const selected = focusedCells.has(key);
        const related =
          !state.focus ||
          state.focus.type === "standard" ||
          state.focus.type === "cell" ||
          state.focus.type === "strategy" ||
          selected;
        const classes = [
          "heat-cell",
          strategicView ? "is-strategic" : "",
          strength > 0.6 ? "is-dark" : "",
          selected || (state.focus && state.focus.type === "cell" && selected) ? "is-selected" : "",
          related ? "is-related" : "",
        ]
          .filter(Boolean)
          .join(" ");
        const accentShare = (7 + strength * 43).toFixed(1);
        const style = strategicView && count
          ? ' style="--strength:' +
            strength.toFixed(3) +
            "; background:color-mix(in srgb,var(--accent) " +
            accentShare +
            '%,var(--surface))"'
          : strength
            ? ' style="--strength:' + strength.toFixed(3) + "; background:" + neutralHeatColour(strength) + '"'
            : ' style="--strength:0; background:var(--surface-raised)"';
        const label =
          standardLabel(standard) + " × " + categoryLabel(strategy) + ": " + t("heatmap.count", { n: count });
        html +=
          '<button type="button" class="' +
          classes +
          '" data-standard="' +
          standard +
          '" data-strategy="' +
          strategy +
          '" role="gridcell" aria-label="' +
          escapeHtml(label) +
          '"' +
          style +
          ">" +
          '<span class="heat-count">' +
          numberFormat.format(count) +
          "</span>" +
          '<span class="heat-label">' +
          escapeHtml(t("heatmap.count", { n: count })) +
          "</span>" +
          "</button>";
      });
    });
    elements.heatmap.innerHTML = html;
  }

  function neutralHeatColour(strength) {
    const shade = Math.round(239 - strength * 92);
    return "rgb(" + shade + "," + shade + "," + shade + ")";
  }

  function headwordCharacters(value) {
    return Array.from(new Set(String(value || "").match(/[\u3400-\u9fff]/g) || []));
  }

  function networkRelatedIds(nodes, links) {
    const focus = state.focus;
    if (!focus) return null;
    if (["row", "term"].includes(focus.type)) {
      const related = new Set([String(focus.id)]);
      links.forEach((link) => {
        const source = typeof link.source === "object" ? String(link.source.id) : String(link.source);
        const target = typeof link.target === "object" ? String(link.target.id) : String(link.target);
        if (source === String(focus.id)) related.add(target);
        if (target === String(focus.id)) related.add(source);
      });
      return related;
    }
    if (focus.type === "term-strategy") {
      const related = new Set([String(focus.id)]);
      links.forEach((link) => {
        const source = typeof link.source === "object" ? String(link.source.id) : String(link.source);
        const target = typeof link.target === "object" ? String(link.target.id) : String(link.target);
        if (source === String(focus.id)) related.add(target);
        if (target === String(focus.id)) related.add(source);
      });
      return related;
    }
    if (focus.type === "cell") {
      return new Set(
        nodes
          .filter((node) => node.row[focus.standard + "_category"] === focus.strategy)
          .map((node) => String(node.id))
      );
    }
    if (focus.type === "strategy") {
      return new Set(
        nodes
          .filter(
            (node) =>
              node.row.who_category === focus.strategy ||
              node.row.wfcms_category === focus.strategy
          )
          .map((node) => String(node.id))
      );
    }
    return null;
  }

  function renderNetwork(base) {
    if (networkSimulation) {
      networkSimulation.stop();
      networkSimulation = null;
    }
    elements.network.innerHTML = "";
    if (!(window.d3 && typeof window.d3.forceSimulation === "function")) {
      elements.network.innerHTML =
        '<div class="empty-chart">' + escapeHtml(t("network.unavailable")) + "</div>";
      return;
    }
    if (!base.length) {
      elements.network.innerHTML =
        '<div class="empty-chart">' + escapeHtml(t("network.noRows")) + "</div>";
      return;
    }

    const characterFrequency = new Map();
    base.forEach((row) => {
      headwordCharacters(row.headword).forEach((character) => {
        characterFrequency.set(character, (characterFrequency.get(character) || 0) + 1);
      });
    });
    const ranked = base
      .map((row) => {
        const characters = headwordCharacters(row.headword);
        const score = characters.reduce(
          (total, character) => total + Math.max(0, (characterFrequency.get(character) || 1) - 1),
          0
        );
        return { row, characters, score };
      })
      .sort((left, right) => {
        if (right.score !== left.score) return right.score - left.score;
        if (left.row.difference_level === "strategic") return -1;
        if (right.row.difference_level === "strategic") return 1;
        return Number(left.row.id) - Number(right.row.id);
      });

    const selected = ranked.slice(0, state.networkN);
    const focusedId =
      state.focus && ["row", "term", "term-strategy"].includes(state.focus.type)
        ? String(state.focus.id)
        : null;
    if (focusedId && !selected.some((node) => String(node.row.id) === focusedId)) {
      const forced = ranked.find((node) => String(node.row.id) === focusedId);
      if (forced) {
        if (selected.length >= state.networkN) selected.pop();
        selected.push(forced);
      }
    }

    const allLinks = [];
    for (let leftIndex = 0; leftIndex < selected.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < selected.length; rightIndex += 1) {
        const left = selected[leftIndex];
        const right = selected[rightIndex];
        const rightCharacters = new Set(right.characters);
        const shared = left.characters.filter((character) => rightCharacters.has(character));
        if (!shared.length) continue;
        allLinks.push({
          source: String(left.row.id),
          target: String(right.row.id),
          value: shared.length,
          shared,
        });
      }
    }
    const links = allLinks
      .sort((left, right) => right.value - left.value)
      .slice(0, 100)
      .map((link) => ({ ...link }));

    const degree = new Map(selected.map((node) => [String(node.row.id), 0]));
    links.forEach((link) => {
      degree.set(String(link.source), (degree.get(String(link.source)) || 0) + 1);
      degree.set(String(link.target), (degree.get(String(link.target)) || 0) + 1);
    });
    const maxDegree = Math.max(1, ...degree.values());
    const nodes = selected.map((node, index) => ({
      id: String(node.row.id),
      row: node.row,
      degree: degree.get(String(node.row.id)) || 0,
      x: 0,
      y: 0,
      order: index,
    }));

    const width = Math.max(320, Math.round(elements.network.getBoundingClientRect().width || 920));
    const height = width < 620 ? 620 : 660;
    const svg = window.d3
      .select(elements.network)
      .append("svg")
      .attr("viewBox", "0 0 " + width + " " + height)
      .attr("role", "img")
      .attr("aria-label", t("network.caption"));
    const canvas = svg.append("g");
    const relatedIds = networkRelatedIds(nodes, allLinks);

    const linkSelection = canvas
      .append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("class", (link) => {
        const classes = ["network-link"];
        if (
          relatedIds &&
          !relatedIds.has(String(link.source)) &&
          !relatedIds.has(String(link.target))
        ) {
          classes.push("is-muted");
        }
        return classes.join(" ");
      })
      .attr("stroke-width", (link) => 0.8 + link.value * 1.35)
      .attr("tabindex", 0)
      .attr("role", "button")
      .each(function (link) {
        const source = nodes.find((node) => node.id === String(link.source));
        const target = nodes.find((node) => node.id === String(link.target));
        window.d3
          .select(this)
          .append("title")
          .text(
            t("network.linkTitle", {
              source: source ? source.row.headword : link.source,
              target: target ? target.row.headword : link.target,
              value: link.value,
            })
          );
      })
      .on("click", (event, link) => {
        event.stopPropagation();
        const sourceId =
          typeof link.source === "object" ? String(link.source.id) : String(link.source);
        const source = nodes.find((node) => node.id === sourceId);
        if (source) setFocus({ type: "row", id: source.row.id, headword: source.row.headword });
      });

    const nodeSelection = canvas
      .append("g")
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("class", (node) => {
        const classes = ["network-node", "level-" + node.row.difference_level];
        if (relatedIds && relatedIds.has(node.id)) classes.push("is-related");
        if (focusedId === node.id) classes.push("is-selected");
        if (relatedIds && !relatedIds.has(node.id)) classes.push("is-muted");
        return classes.join(" ");
      })
      .attr("r", (node) => 7 + (node.degree / maxDegree) * 10)
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", (node) => node.row.headword + " · " + t("grid.searchTerm"))
      .each(function (node) {
        window.d3
          .select(this)
          .append("title")
          .text(
            node.row.headword +
              "\n" +
              node.row.who_rendering +
              "\n" +
              node.row.wfcms_rendering
          );
      })
      .on("click", (event, node) => {
        if (event.defaultPrevented) return;
        setFocus({ type: "row", id: node.row.id, headword: node.row.headword });
      })
      .on("keydown", (event, node) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        setFocus({ type: "row", id: node.row.id, headword: node.row.headword });
      });

    const labelSelection = canvas
      .append("g")
      .selectAll("text")
      .data(nodes)
      .join("text")
      .attr("class", (node) => {
        const classes = ["network-label"];
        if (relatedIds && !relatedIds.has(node.id)) classes.push("is-muted");
        return classes.join(" ");
      })
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .text((node) => node.row.headword);

    const simulation = window.d3
      .forceSimulation(nodes)
      .force(
        "link",
        window.d3
          .forceLink(links)
          .id((node) => node.id)
          .distance((link) => Math.max(52, 126 - link.value * 16))
          .strength(0.72)
      )
      .force("charge", window.d3.forceManyBody().strength(-190))
      .force("center", window.d3.forceCenter(width / 2, height / 2))
      .force("collision", window.d3.forceCollide().radius((node) => 30 + node.degree * 1.6))
      .force("x", window.d3.forceX(width / 2).strength(0.08))
      .force("y", window.d3.forceY(height / 2).strength(0.075))
      .on("tick", () => {
        const horizontalPadding = width < 620 ? 62 : 82;
        const verticalPadding = 48;
        nodes.forEach((node) => {
          node.x = Math.max(horizontalPadding, Math.min(width - horizontalPadding, node.x));
          node.y = Math.max(verticalPadding, Math.min(height - verticalPadding, node.y));
        });
        linkSelection
          .attr("x1", (link) => link.source.x)
          .attr("y1", (link) => link.source.y)
          .attr("x2", (link) => link.target.x)
          .attr("y2", (link) => link.target.y);
        nodeSelection.attr("cx", (node) => node.x).attr("cy", (node) => node.y);
        labelSelection
          .attr("x", (node) => node.x)
          .attr("y", (node) => node.y + 23 + (node.degree / maxDegree) * 7);
      });
    networkSimulation = simulation;

    nodeSelection.call(
      window.d3
        .drag()
        .on("start", (event, node) => {
          if (!event.active) simulation.alphaTarget(0.24).restart();
          node.fx = node.x;
          node.fy = node.y;
        })
        .on("drag", (event, node) => {
          node.fx = event.x;
          node.fy = event.y;
        })
        .on("end", (event, node) => {
          if (!event.active) simulation.alphaTarget(0);
          node.fx = null;
          node.fy = null;
        })
    );

    svg.call(
      window.d3
        .zoom()
        .scaleExtent([0.6, 2.5])
        .on("zoom", (event) => canvas.attr("transform", event.transform))
    );
    elements.networkTopValue.textContent = String(state.networkN);
  }

  function renderAll() {
    if (!DATA.length) return;
    const base = baseRows();
    renderStats(base);
    renderFocus();
    renderSankey(base);
    renderHeatmap(base);
    renderNetwork(base);
    renderGrid(base);
    elements.status.textContent = t("status.ready", { n: numberFormat.format(DATA.length) });
    elements.sankeyTopValue.textContent = String(state.topN);
    elements.networkTopValue.textContent = String(state.networkN);
  }

  function refreshLanguage() {
    if (!DATA.length) return;
    populateControls();
    renderAll();
  }

  function csvCell(value) {
    return '"' + String(value == null ? "" : value).replaceAll('"', '""') + '"';
  }

  function exportCSV() {
    const fields = [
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
    ];
    const lines = [fields.join(",")];
    currentGridRows.forEach((row) => {
      lines.push(fields.map((field) => csvCell(row[field])).join(","));
    });
    const blob = new Blob(["\ufeff" + lines.join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "who_wfcms_comparison.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function changeFilter(name, value) {
    state[name] = value;
    clearFocus();
    syncURL();
    renderAll();
  }

  let searchTimer = null;
  elements.search.addEventListener("input", (event) => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      changeFilter("q", event.target.value);
    }, 160);
  });
  elements.whoCategory.addEventListener("change", (event) => {
    changeFilter("whoCategory", event.target.value);
  });
  elements.wfcmsCategory.addEventListener("change", (event) => {
    changeFilter("wfcmsCategory", event.target.value);
  });
  elements.level.addEventListener("change", (event) => {
    changeFilter("level", event.target.value);
    elements.strategicOnly.checked = state.level === "strategic";
  });
  elements.checked.addEventListener("change", (event) => {
    changeFilter("checked", event.target.value);
  });
  elements.edition.addEventListener("change", (event) => {
    changeFilter("edition", event.target.value);
  });
  elements.strategicOnly.addEventListener("change", (event) => {
    const nextLevel = event.target.checked ? "strategic" : state.level === "strategic" ? "" : state.level;
    elements.level.value = nextLevel;
    changeFilter("level", nextLevel);
    elements.strategicOnly.checked = nextLevel === "strategic";
  });
  elements.reset.addEventListener("click", () => {
    state.q = "";
    state.whoCategory = "";
    state.wfcmsCategory = "";
    state.level = "";
    state.checked = "";
    state.edition = "";
    state.sortKey = "id";
    state.sortDirection = 1;
    clearFocus();
    populateControls();
    syncURL();
    renderAll();
  });
  elements.clearFocus.addEventListener("click", () => {
    clearFocus();
    renderAll();
  });
  elements.sankeyTop.addEventListener("input", (event) => {
    state.topN = Number(event.target.value);
    elements.sankeyTopValue.textContent = String(state.topN);
    renderSankey(baseRows());
  });
  elements.networkTop.addEventListener("input", (event) => {
    state.networkN = Number(event.target.value);
    elements.networkTopValue.textContent = String(state.networkN);
    renderNetwork(baseRows());
  });
  elements.exportCsv.addEventListener("click", exportCSV);

  elements.gridHead.addEventListener("click", (event) => {
    const button = event.target.closest("[data-sort-key]");
    if (!button) return;
    const key = button.dataset.sortKey;
    if (state.sortKey === key) {
      state.sortDirection *= -1;
    } else {
      state.sortKey = key;
      state.sortDirection = 1;
    }
    renderGrid(baseRows());
  });

  elements.gridBody.addEventListener("click", (event) => {
    const searchButton = event.target.closest("[data-search]");
    if (searchButton) {
      event.stopPropagation();
      clearFocus();
      elements.search.value = searchButton.dataset.search;
      changeFilter("q", searchButton.dataset.search);
      elements.search.focus();
      return;
    }
    const rowElement = event.target.closest("[data-row-id]");
    if (!rowElement) return;
    const row = DATA.find((item) => String(item.id) === rowElement.dataset.rowId);
    if (row) setFocus({ type: "row", id: row.id, headword: row.headword });
  });

  elements.heatmap.addEventListener("click", (event) => {
    const cell = event.target.closest("[data-standard][data-strategy]");
    if (!cell) return;
    setFocus({
      type: "cell",
      standard: cell.dataset.standard,
      strategy: cell.dataset.strategy,
    });
  });

  let resizeTimerId = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimerId);
    resizeTimerId = window.setTimeout(() => {
      if (DATA.length) {
        const base = baseRows();
        renderSankey(base);
        renderNetwork(base);
      }
    }, 140);
  });

  window.TCMExplorer = {
    refreshLanguage,
  };

  fetch("data.json", { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then((rows) => {
      if (!Array.isArray(rows) || rows.length !== 2119) {
        throw new Error("Unexpected corpus row count");
      }
      DATA = rows;
      sanitizeFilterState();
      populateControls();
      syncURL();
      renderAll();
    })
    .catch((error) => {
      console.error(error);
      elements.status.textContent = t("status.error");
      elements.status.classList.add("error");
      elements.sankey.innerHTML =
        '<div class="empty-chart">' + escapeHtml(t("status.error")) + "</div>";
      elements.heatmap.innerHTML =
        '<div class="empty-chart">' + escapeHtml(t("status.error")) + "</div>";
      elements.gridEmpty.hidden = false;
      elements.gridEmpty.textContent = t("status.error");
    });
})();
