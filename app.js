/* Shared language switching + tiny helpers. Used by every page. */
(function () {
  "use strict";

  var LANG_KEY = "medterm-lang";
  var DEFAULT_LANG = "en";

  var I18N = {
    en: {
      siteName: "MedTerm Atlas",
      siteNameZh: "華語醫學術語地圖",
      tagline: "Chinese medical terminology across Hong Kong, Taiwan and Mainland China",
      taglineZh: "香港、台灣與內地華語醫學用語對照",
      navExplorer: "Explorer",
      navReport: "Learning Report",
      navCodebook: "Codebook",
      navDeclaration: "AI Declaration",
      navData: "Data & Method",
      langLabel: "Language",
      langEn: "EN",
      langZh: "繁中",
      explorerTitle: "Corpus Explorer",
      explorerSubtitle:
        "Search and filter 542 bilingual medical terms and explore how Chinese terminology differs across three regions.",
      searchPlaceholder: "Search English or Chinese…",
      searchLabel: "Search",
      filterCategory: "Category",
      filterSystem: "Body system",
      filterAgreement: "Regional agreement",
      filterChecked: "Human checked",
      all: "All",
      yes: "yes",
      no: "no",
      reset: "Reset",
      showing: "showing",
      of: "of",
      entries: "entries",
      entry: "entry",
      totalEntries: "Total entries",
      categories: "Categories",
      bodySystems: "Body systems",
      regionalVariants: "Entries with regional variants",
      vizBarTitle: "1 · Entries by category",
      vizBarCaption: "Which categories dominate this glossary?",
      vizTreemapTitle: "2 · Body system → category",
      vizTreemapCaption: "How are categories distributed within each body system?",
      vizHeatmapTitle: "3 · Regional agreement by body system",
      vizHeatmapCaption: "Where do the three regions disagree most?",
      vizSankeyTitle: "4 · Flow from category to regional agreement",
      vizSankeyCaption: "Which categories produce the most cross-regional variation?",
      vizGridTitle: "5 · Interactive data grid",
      vizGridCaption: "Inspect, sort, filter and export the underlying data.",
      vizBodyTitle: "6 · Interactive body map",
      vizBodyCaption:
        "Point to a body part to see its name in all four languages.",
      bodyHint: "Hover to preview; click a part to search it.",
      layerOrgans: "Organs",
      layerMuscles: "Muscles",
      layerNerves: "Nerves",
      layerLymph: "Lymph",
      layerVessels: "Vessels",
      showLabels: "Always show labels",
      bodyNotInCorpus: "not in corpus",
      groupBy: "Group by",
      maxTiles: "Max tiles",
      bySystem: "Body system",
      byCategory: "Category",
      heatRows: "Rows",
      heatRowsSystem: "Body system",
      heatRowsCategory: "Category",
      asPercent: "Show as percentage",
      columnEn: "English",
      columnHK: "Chinese (HK)",
      columnTW: "Chinese (TW)",
      columnCN: "Chinese (Mainland)",
      columnCategory: "Category",
      columnSystem: "Body system",
      columnAgreement: "Agreement",
      columnChecked: "Checked",
      columnSource: "Source",
      exportCsv: "Export CSV",
      clickTermHint: "Click a term to search it.",
      clickElementHint: "Click a bar, tile, cell or band to filter.",
      noResults: "No entries match the current filters.",
      legendSame: "Same in all three regions",
      legendHkTwSameCnDiff: "HK & TW agree · Mainland differs",
      legendCnTwSameHkDiff: "Mainland & TW agree · HK differs",
      legendCnHkSameTwDiff: "Mainland & HK agree · TW differs",
      legendAllDiff: "All three differ",
      disclaimer:
        "Educational prototype. Data are AI-drafted and marked human_checked=no; verify before academic use.",
    },
    zh: {
      siteName: "華語醫學術語地圖",
      siteNameZh: "MedTerm Atlas",
      tagline: "香港、台灣與內地華語醫學用語對照",
      taglineZh: "Chinese medical terminology across regions",
      navExplorer: "語料探索",
      navReport: "學習報告",
      navCodebook: "編碼手冊",
      navDeclaration: "AI 使用聲明",
      navData: "數據與方法",
      langLabel: "語言",
      langEn: "EN",
      langZh: "繁中",
      explorerTitle: "語料探索器",
      explorerSubtitle: "搜尋與篩選 542 個雙語醫學術語，探索三地華語用語的差異。",
      searchPlaceholder: "搜尋英文或中文…",
      searchLabel: "搜尋",
      filterCategory: "類別",
      filterSystem: "身體系統",
      filterAgreement: "地區一致性",
      filterChecked: "人工核對",
      all: "全部",
      yes: "已核對",
      no: "未核對",
      reset: "重設",
      showing: "顯示",
      of: "共",
      entries: "個詞條",
      entry: "個詞條",
      totalEntries: "詞條總數",
      categories: "類別數目",
      bodySystems: "身體系統數目",
      regionalVariants: "存在地區差異的詞條",
      vizBarTitle: "1 · 各類別詞條數",
      vizBarCaption: "這個詞彙表的類別分佈如何？",
      vizTreemapTitle: "2 · 身體系統 → 類別",
      vizTreemapCaption: "每個身體系統內的類別分佈如何？",
      vizHeatmapTitle: "3 · 各地區一致性 × 身體系統",
      vizHeatmapCaption: "三地用語在哪個系統差異最大？",
      vizSankeyTitle: "4 · 類別流向地區一致性",
      vizSankeyCaption: "哪些類別產生最多的跨地區差異？",
      vizGridTitle: "5 · 互動數據表",
      vizGridCaption: "查看、排序、篩選並匯出底層數據。",
      vizBodyTitle: "6 · 互動人體圖",
      vizBodyCaption: "指向身體部位，即可查看其四種語言的名稱。",
      bodyHint: "懸停預覽；點擊部位即可搜尋。",
      layerOrgans: "器官",
      layerMuscles: "肌肉",
      layerNerves: "神經",
      layerLymph: "淋巴",
      layerVessels: "血管",
      showLabels: "常駐顯示標籤",
      bodyNotInCorpus: "不在語料中",
      groupBy: "分組方式",
      maxTiles: "方塊上限",
      bySystem: "身體系統",
      byCategory: "類別",
      heatRows: "列",
      heatRowsSystem: "身體系統",
      heatRowsCategory: "類別",
      asPercent: "以百分比顯示",
      columnEn: "英文",
      columnHK: "中文（香港）",
      columnTW: "中文（台灣）",
      columnCN: "中文（內地）",
      columnCategory: "類別",
      columnSystem: "身體系統",
      columnAgreement: "一致性",
      columnChecked: "已核對",
      columnSource: "來源",
      exportCsv: "匯出 CSV",
      clickTermHint: "點擊詞條即可搜尋。",
      clickElementHint: "點擊長條、方塊、格子或帶狀即可篩選。",
      noResults: "沒有符合目前篩選條件的詞條。",
      legendSame: "三地用語一致",
      legendHkTwSameCnDiff: "港台相同 · 內地不同",
      legendCnTwSameHkDiff: "內地台相同 · 香港不同",
      legendCnHkSameTwDiff: "內地港相同 · 台灣不同",
      legendAllDiff: "三地各異",
      disclaimer:
        "教學原型。數據由 AI 起草並標示 human_checked=no；用於學術前請先核實。",
    },
  };

  var store = {
    get: function () {
      try {
        return window.localStorage.getItem(LANG_KEY);
      } catch (e) {
        return null;
      }
    },
    set: function (value) {
      try {
        window.localStorage.setItem(LANG_KEY, value);
      } catch (e) {
        /* storage unavailable; language simply won't persist */
      }
    },
  };

  function currentLang() {
    return store.get() === "zhHant" ? "zhHant" : DEFAULT_LANG;
  }

  function applyLang(lang) {
    document.documentElement.lang = lang === "zhHant" ? "zh-Hant" : "en";
    document.documentElement.setAttribute("data-lang", lang);
    var btns = document.querySelectorAll("[data-setlang]");
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-setlang") === lang;
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
      btns[i].classList.toggle("active", active);
    }
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function setLang(lang) {
    store.set(lang);
    applyLang(lang);
  }

  function t(key) {
    var table = I18N[applyLangDocs()];
    return (table && table[key]) || I18N.en[key] || key;
  }

  function applyLangDocs() {
    return document.documentElement.getAttribute("data-lang") === "zhHant" ? "zh" : "en";
  }

  window.MedI18N = {
    I18N: I18N,
    currentLang: currentLang,
    setLang: setLang,
    applyLang: applyLang,
    t: t,
    LANG_KEY: LANG_KEY,
  };

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(currentLang());
    var btns = document.querySelectorAll("[data-setlang]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        setLang(this.getAttribute("data-setlang"));
      });
    }
  });
})();
