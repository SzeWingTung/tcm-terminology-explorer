/* Shared language switching + interface strings. */
(function () {
  "use strict";

  const I18N = {
    en: {
      "nav.explorer": "Explorer",
      "nav.report": "Learning report",
      "nav.codebook": "Codebook",
      "nav.declaration": "AI declaration",
      "hero.title": "How does official Chinese medicine terminology get translated into English?",
      "hero.subtitle":
        "A bilingual corpus explorer built from the WHO International Standard Terminologies on Traditional Chinese Medicine and the Hong Kong Chinese Medicine Ordinance herbal medicines list — with search, filters, and linked interactive visualizations.",
      "stat.entries": "entries",
      "stat.herbs": "herbs",
      "stat.who": "WHO terms",
      "stat.sources": "official sources",
      "search.label": "Search terms",
      "search.placeholder": "e.g. qi, yin, liver, 心, 針灸",
      "filter.category": "Category",
      "filter.category.all": "All categories",
      "filter.checked": "Human-checked",
      "filter.checked.all": "Any status",
      "filter.checked.yes": "Checked (yes)",
      "filter.checked.no": "Not checked (no)",
      "filter.type": "Rendering",
      "filter.type.all": "Any rendering",
      "filter.source": "Source",
      "filter.source.all": "All sources",
      "reset": "Reset",
      "results": "Showing {n} of {total} entries",
      "table.title": "Data grid",
      "table.caption":
        "Which entries match the current search and filters? (Every chart on this page is computed from this table.)",
      "th.id": "ID",
      "th.zh": "Chinese",
      "th.en": "English",
      "th.pinyin": "Pinyin",
      "th.category": "Category",
      "th.checked": "Checked",
      "th.source": "Source",
      "export.csv": "Export CSV",
      "treemap.title": "Treemap · domains",
      "treemap.caption":
        "How are the entries distributed across domains and their sub-domains?",
      "sankey.title": "Sankey · source flow",
      "sankey.caption":
        "How do the two official sources contribute to each domain?",
      "network.title": "Network · concept co-occurrence",
      "network.caption":
        "Which Chinese characters (core concepts) co-occur inside the standardized terms?",
      "network.top": "Top characters",
      "network.minweight": "Min. link weight",
      "network.keyword": "Limit to keyword",
      "network.hint": "Drag a node to move it; click a node to search that character.",
      "heatmap.title": "Heatmap · domain × rendering",
      "heatmap.caption":
        "Where do Latin pharmacopoeial names versus standardized English equivalents concentrate?",
      "kwic.title": "Keyword in context (bilingual KWIC)",
      "kwic.caption":
        "How does a keyword appear in context across the corpus?",
      "kwic.placeholder": "Type an English or Chinese keyword…",
      "kwic.empty": "Type a keyword to see matching entries in context.",
      "empty": "No entries match. Try clearing a filter or changing the search.",
      "source.who": "WHO IST 2022",
      "source.cmchk": "CMCHK herb list",
      "tt.latin": "Latin pharmacopoeial name",
      "tt.english": "Standardized English equivalent",
      "cat.herbs": "Herbs & Materia Medica",
      "cat.fundamentals": "Fundamentals & Theories",
      "cat.diagnosis": "Diagnosis & Signs",
      "cat.patterns_disorders": "Patterns & Disorders",
      "cat.meridians_acupuncture": "Meridians & Acupuncture",
      "cat.treatments": "Treatments & Therapies",
      "footer.note":
        "Corpus assembled from official, traceable sources. Verify entries before academic use.",
    },
    zh: {
      "nav.explorer": "探索器",
      "nav.report": "學習報告",
      "nav.codebook": "編碼手冊",
      "nav.declaration": "AI 使用聲明",
      "hero.title": "中醫術語如何被翻譯成英文？",
      "hero.subtitle":
        "以世界衛生組織《中醫藥國際標準術語》及香港《中醫藥條例》附表植物類中藥材名單建成的雙語語料探索器——具備搜尋、篩選與互相連動的互動圖表。",
      "stat.entries": "條目",
      "stat.herbs": "中藥",
      "stat.who": "世衛術語",
      "stat.sources": "官方來源",
      "search.label": "搜尋術語",
      "search.placeholder": "例：qi、yin、liver、心、針灸",
      "filter.category": "類別",
      "filter.category.all": "全部類別",
      "filter.checked": "人工核對",
      "filter.checked.all": "任何狀態",
      "filter.checked.yes": "已核對（是）",
      "filter.checked.no": "未核對（否）",
      "filter.type": "呈現方式",
      "filter.type.all": "任何呈現方式",
      "filter.source": "來源",
      "filter.source.all": "全部來源",
      "reset": "重設",
      "results": "顯示 {n}／{total} 條",
      "table.title": "資料表",
      "table.caption": "哪些條目符合目前的搜尋與篩選？（本頁所有圖表皆由此表計算。）",
      "th.id": "編號",
      "th.zh": "中文",
      "th.en": "英文",
      "th.pinyin": "拼音",
      "th.category": "類別",
      "th.checked": "核對",
      "th.source": "來源",
      "export.csv": "匯出 CSV",
      "treemap.title": "矩形樹狀圖 · 領域",
      "treemap.caption": "各條目在領域及其子領域之間如何分佈？",
      "sankey.title": "桑基圖 · 來源流向",
      "sankey.caption": "兩個官方來源如何貢獻各領域？",
      "network.title": "網絡圖 · 概念共現",
      "network.caption": "哪些中文字（核心概念）在標準化術語中共同出現？",
      "network.top": "顯示字數",
      "network.minweight": "最少連繫權重",
      "network.keyword": "限定關鍵字",
      "network.hint": "拖動節點可移動；點擊節點可搜尋該字。",
      "heatmap.title": "熱力圖 · 領域 × 呈現方式",
      "heatmap.caption": "拉丁藥典名與標準化英文對應詞集中於哪些領域？",
      "kwic.title": "關鍵字語境檢視（雙語 KWIC）",
      "kwic.caption": "關鍵字在整個語料中如何於語境出現？",
      "kwic.placeholder": "輸入英文或中文關鍵字…",
      "kwic.empty": "輸入關鍵字以查看相符條目的語境。",
      "empty": "沒有相符條目。請嘗試清除篩選或更改搜尋字詞。",
      "source.who": "世衛 IST 2022",
      "source.cmchk": "香港中醫藥管理委員會藥材名單",
      "tt.latin": "拉丁藥典名",
      "tt.english": "標準化英文對應詞",
      "cat.herbs": "中藥",
      "cat.fundamentals": "中醫基礎理論",
      "cat.diagnosis": "診斷與徵象",
      "cat.patterns_disorders": "證候與疾病",
      "cat.meridians_acupuncture": "經絡與針灸",
      "cat.treatments": "治療與療法",
      "footer.note": "語料取自可追溯的官方來源。學術使用前請自行核對條目。",
    },
  };

  const state = {
    lang: localStorage.getItem("tcm-lang") || "en",
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function applyStatic() {
    document.body.dataset.lang = state.lang;
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = state.lang === "en" ? "繁體中文" : "English";
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[state.lang][key] !== undefined) {
        el.textContent = I18N[state.lang][key];
      }
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const key = el.getAttribute("data-i18n-ph");
      if (I18N[state.lang][key] !== undefined) {
        el.setAttribute("placeholder", I18N[state.lang][key]);
      }
    });
    if (typeof window.onLangChange === "function") {
      window.onLangChange(state.lang);
    }
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem("tcm-lang", lang);
    applyStatic();
  }

  window.I18N = I18N;
  window.t = t;
  window.setLang = setLang;

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.addEventListener("click", function () {
        setLang(state.lang === "en" ? "zh" : "en");
      });
    });
    applyStatic();
  });
})();
