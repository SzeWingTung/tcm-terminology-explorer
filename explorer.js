(function () {
  "use strict";

  var I = window.MedI18N;
  var t = I.t;

  var SVG_NS = "http://www.w3.org/2000/svg";

  var DATA = [];
  var META = null;

  var CAT_ORDER = [
    "anatomy",
    "physiology",
    "symptoms",
    "pathology",
    "diagnostics",
    "treatment",
    "publichealth",
  ];
  var AGR_ORDER = [
    "same",
    "hk_tw_same_cn_diff",
    "cn_tw_same_hk_diff",
    "cn_hk_same_tw_diff",
    "all_diff",
  ];

  var CAT_COLORS = {
    anatomy: "#4e79a7",
    physiology: "#59a14f",
    symptoms: "#edc948",
    pathology: "#e15759",
    diagnostics: "#b07aa1",
    treatment: "#f28e2b",
    publichealth: "#76b7b2",
  };

  var AGR_COLORS = {
    same: "#2a9d8f",
    hk_tw_same_cn_diff: "#e9c46a",
    cn_tw_same_hk_diff: "#f4a261",
    cn_hk_same_tw_diff: "#e76f51",
    all_diff: "#9b5de5",
  };

  var SYS_COLORS = {};

  var state = {
    q: "",
    category: "",
    system: "",
    agreement: "",
    checked: "",
    sortKey: "en",
    sortDesc: false,
  };

  var tooltip = null;

  function label(key, dim) {
    var table = META[dim] || {};
    var entry = table[key];
    if (!entry) return key;
    return document.documentElement.getAttribute("data-lang") === "zhHant" ? entry.zh : entry.en;
  }

  function catLabel(k) {
    return label(k, "categories");
  }

  function sysLabel(k) {
    return label(k, "body_systems");
  }

  function agrLabel(k) {
    return label(k, "region_agreement");
  }

  function colorForSystem(key) {
    var keys = Object.keys(META.body_systems);
    var idx = keys.indexOf(key);
    if (SYS_COLORS[key]) return SYS_COLORS[key];
    var hue = (idx * 137.5 + 18) % 360;
    SYS_COLORS[key] = "hsl(" + hue + ", 48%, 52%)";
    return SYS_COLORS[key];
  }

  function matches(e) {
    var q = state.q.trim().toLowerCase();
    if (q) {
      var hay = [e.en, e.zh_hk, e.zh_tw, e.zh_cn].join("\u0001").toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    if (state.category && e.category !== state.category) return false;
    if (state.system && e.body_system !== state.system) return false;
    if (state.agreement && e.region_agreement !== state.agreement) return false;
    if (state.checked && e.human_checked !== state.checked) return false;
    return true;
  }

  function filtered() {
    return DATA.filter(matches);
  }

  function readURL() {
    var p = new URLSearchParams(location.search);
    state.q = p.get("q") || "";
    state.category = p.get("cat") || "";
    state.system = p.get("sys") || "";
    state.agreement = p.get("agr") || "";
    state.checked = p.get("checked") || "";
  }

  function writeURL() {
    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.category) p.set("cat", state.category);
    if (state.system) p.set("sys", state.system);
    if (state.agreement) p.set("agr", state.agreement);
    if (state.checked) p.set("checked", state.checked);
    var qs = p.toString();
    var url = location.pathname + (qs ? "?" + qs : "");
    history.replaceState(null, "", url);
  }

  function setOrToggle(key, value) {
    state[key] = state[key] === value ? "" : value;
    applyState();
  }

  function applyState() {
    writeURL();
    syncControls();
    renderAll();
  }

  function syncControls() {
    document.getElementById("search").value = state.q;
    document.getElementById("f-category").value = state.category;
    document.getElementById("f-system").value = state.system;
    document.getElementById("f-agreement").value = state.agreement;
    document.getElementById("f-checked").value = state.checked;
  }

  function svg(tag, attrs, parent) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) el.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function showTooltip(html, x, y) {
    tooltip.innerHTML = html;
    tooltip.style.opacity = "1";
    tooltip.style.left = Math.min(x + 14, window.innerWidth - 320) + "px";
    tooltip.style.top = (y + 14) + "px";
  }

  function hideTooltip() {
    tooltip.style.opacity = "0";
  }

  /* ---------------- Stats ---------------- */
  function renderStats() {
    var f = filtered();
    var variants = 0;
    for (var i = 0; i < f.length; i++) {
      if (f[i].region_agreement !== "same") variants++;
    }
    var systems = {};
    for (var j = 0; j < f.length; j++) systems[f[j].body_system] = 1;
    var cats = {};
    for (var k = 0; k < f.length; k++) cats[f[k].category] = 1;
    var items = [
      [f.length, t("totalEntries")],
      [Object.keys(cats).length, t("categories")],
      [Object.keys(systems).length, t("bodySystems")],
      [variants, t("regionalVariants")],
    ];
    var host = document.getElementById("stats");
    clear(host);
    items.forEach(function (it) {
      var d = document.createElement("div");
      d.className = "stat";
      var b = document.createElement("b");
      b.textContent = it[0];
      var s = document.createElement("span");
      s.textContent = it[1];
      d.appendChild(b);
      d.appendChild(s);
      host.appendChild(d);
    });
    var count = document.getElementById("resultCount");
    count.textContent = t("showing") + " " + f.length + " " + t("of") + " " + DATA.length + " " + t("entries");
  }

  /* ---------------- Filters ---------------- */
  function fillSelect(sel, options, selected) {
    clear(sel);
    var first = document.createElement("option");
    first.value = "";
    first.textContent = t("all");
    sel.appendChild(first);
    options.forEach(function (o) {
      var op = document.createElement("option");
      op.value = o.value;
      op.textContent = o.text;
      sel.appendChild(op);
    });
    sel.value = selected || "";
  }

  function renderFilters() {
    var catOpts = CAT_ORDER.map(function (k) {
      return { value: k, text: catLabel(k) };
    });
    var sysOpts = Object.keys(META.body_systems).map(function (k) {
      return { value: k, text: sysLabel(k) };
    });
    var agrOpts = AGR_ORDER.map(function (k) {
      return { value: k, text: agrLabel(k) };
    });
    fillSelect(document.getElementById("f-category"), catOpts, state.category);
    fillSelect(document.getElementById("f-system"), sysOpts, state.system);
    fillSelect(document.getElementById("f-agreement"), agrOpts, state.agreement);
    fillSelect(
      document.getElementById("f-checked"),
      [
        { value: "yes", text: t("yes") },
        { value: "no", text: t("no") },
      ],
      state.checked
    );
  }

  /* ---------------- 1 · Bar chart ---------------- */
  function renderBar() {
    var host = document.getElementById("viz-bar");
    clear(host);
    var f = filtered();
    var counts = {};
    f.forEach(function (e) {
      counts[e.category] = (counts[e.category] || 0) + 1;
    });
    var rows = CAT_ORDER.filter(function (k) {
      return counts[k];
    });
    rows.sort(function (a, b) {
      return counts[b] - counts[a];
    });
    if (!rows.length) {
      empty(host);
      return;
    }
    var rowH = 34;
    var marginL = 190;
    var marginR = 60;
    var top = 8;
    var W = 720;
    var H = rows.length * rowH + top + 8;
    var max = Math.max.apply(null, rows.map(function (k) { return counts[k]; }));
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img" }, host);
    rows.forEach(function (k, i) {
      var y = top + i * rowH;
      var v = counts[k];
      var w = (v / max) * (W - marginL - marginR);
      var lbl = svg("text", { x: marginL - 8, y: y + 21, "text-anchor": "end", "font-size": 13, fill: "#334" }, s);
      lbl.textContent = catLabel(k);
      var rect = svg("rect", {
        x: marginL, y: y + 7, width: Math.max(w, 2), height: rowH - 14,
        rx: 5, fill: CAT_COLORS[k], cursor: "pointer",
      }, s);
      rect.addEventListener("click", function () { setOrToggle("category", k); });
      rect.addEventListener("mousemove", function (ev) {
        showTooltip("<b>" + catLabel(k) + "</b><br>" + v + " " + t("entries"), ev.clientX, ev.clientY);
      });
      rect.addEventListener("mouseout", hideTooltip);
      var val = svg("text", { x: marginL + Math.max(w, 2) + 6, y: y + 21, "font-size": 13, fill: "#334" }, s);
      val.textContent = v;
    });
  }

  /* ---------------- 2 · Treemap ---------------- */
  function treemapData() {
    var groupBy = document.getElementById("tree-group").value;
    var innerBy = groupBy === "body_system" ? "category" : "body_system";
    var f = filtered();
    var combos = {};
    f.forEach(function (e) {
      var key = e[groupBy] + "\u0001" + e[innerBy];
      combos[key] = combos[key] || { outer: e[groupBy], inner: e[innerBy], n: 0 };
      combos[key].n++;
    });
    var list = Object.keys(combos).map(function (k) { return combos[k]; });
    list.sort(function (a, b) { return b.n - a.n; });
    var maxTiles = parseInt(document.getElementById("tree-max").value, 10) || 16;
    var top = list.slice(0, maxTiles);
    var outerOrder = [];
    var seen = {};
    top.forEach(function (c) {
      if (!seen[c.outer]) {
        seen[c.outer] = true;
        outerOrder.push(c.outer);
      }
    });
    var grouped = {};
    top.forEach(function (c) {
      grouped[c.outer] = grouped[c.outer] || [];
      grouped[c.outer].push(c);
    });
    var totals = {};
    outerOrder.forEach(function (o) {
      totals[o] = grouped[o].reduce(function (a, c) { return a + c.n; }, 0);
    });
    return { groupBy: groupBy, outerOrder: outerOrder, grouped: grouped, totals: totals };
  }

  function renderTreemap() {
    var host = document.getElementById("viz-tree");
    clear(host);
    var d = treemapData();
    if (!d.outerOrder.length) {
      empty(host);
      return;
    }
    var W = 720;
    var H = 420;
    var pad = 2;
    var x = 4;
    var y = 4;
    var innerW = W - 8;
    var innerH = H - 8;
    var grand = d.outerOrder.reduce(function (a, o) { return a + d.totals[o]; }, 0);
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img" }, host);
    var cursorY = y;
    d.outerOrder.forEach(function (o) {
      var oh = (d.totals[o] / grand) * innerH;
      var group = d.grouped[o];
      var ox = x;
      group.forEach(function (c, i) {
        var ow = (c.n / d.totals[o]) * innerW;
        var base = d.groupBy === "body_system" ? CAT_COLORS[c.inner] : colorForSystem(c.inner);
        var fill = shade(base, i * 0.08);
        var r = svg("rect", {
          x: ox, y: cursorY, width: Math.max(ow - pad, 1), height: Math.max(oh - pad, 1),
          fill: fill, rx: 3, cursor: "pointer",
        }, s);
        r.addEventListener("click", function () { setOrToggle(d.groupBy, o); });
        r.addEventListener("mousemove", function (ev) {
          showTooltip("<b>" + label(d.groupBy === "body_system" ? o : o, d.groupBy === "body_system" ? "body_systems" : "categories") + "</b><br>" +
            label(c.inner, d.groupBy === "body_system" ? "categories" : "body_systems") + ": " + c.n, ev.clientX, ev.clientY);
        });
        r.addEventListener("mouseout", hideTooltip);
        var innerName = label(c.inner, d.groupBy === "body_system" ? "categories" : "body_systems");
        var short = innerName.length > 14 ? innerName.slice(0, 13) + "…" : innerName;
        if (ow > 42 && oh > 22) {
          var txt = svg("text", { x: ox + 5, y: cursorY + 18, "font-size": 11, fill: "#fff", "pointer-events": "none" }, s);
          txt.textContent = short;
          if (oh > 38 && ow > 60) {
            var num = svg("text", { x: ox + 5, y: cursorY + 33, "font-size": 11, fill: "rgba(255,255,255,.85)", "pointer-events": "none" }, s);
            num.textContent = c.n;
          }
        }
        ox += ow;
      });
      cursorY += oh;
    });
    var innerDim = d.groupBy === "body_system" ? "categories" : "body_systems";
    var innerSeen = {};
    var legendItems = [];
    d.outerOrder.forEach(function (o) {
      d.grouped[o].forEach(function (c) {
        if (!innerSeen[c.inner]) {
          innerSeen[c.inner] = true;
          legendItems.push({
            color: d.groupBy === "body_system" ? CAT_COLORS[c.inner] : colorForSystem(c.inner),
            text: label(c.inner, innerDim),
          });
        }
      });
    });
    renderLegend(document.getElementById("legend-tree"), legendItems);
  }

  function shade(hex, amt) {
    if (hex.indexOf("hsl") === 0) return hex;
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r + (255 - r) * amt);
    g = Math.round(g + (255 - g) * amt);
    b = Math.round(b + (255 - b) * amt);
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  /* ---------------- 3 · Heatmap ---------------- */
  function renderHeatmap() {
    var host = document.getElementById("viz-heat");
    clear(host);
    var f = filtered();
    var rowDim = document.getElementById("heat-rows").value;
    var percent = document.getElementById("heat-percent").checked;
    var rows = {};
    f.forEach(function (e) {
      var rk = e[rowDim];
      rows[rk] = rows[rk] || {};
      rows[rk][e.region_agreement] = (rows[rk][e.region_agreement] || 0) + 1;
    });
    var rowKeys = Object.keys(rows).sort(function (a, b) {
      return total(rows[b]) - total(rows[a]);
    });
    if (!rowKeys.length) {
      empty(host);
      return;
    }
    var rowH = 30;
    var labelW = 150;
    var colW = (720 - labelW - 8) / AGR_ORDER.length;
    var top = 58;
    var W = 720;
    var H = top + rowKeys.length * rowH + 8;
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img" }, host);
    var maxVal = 0;
    rowKeys.forEach(function (rk) {
      AGR_ORDER.forEach(function (agr) {
        maxVal = Math.max(maxVal, rows[rk][agr] || 0);
      });
    });
    AGR_ORDER.forEach(function (agr, ci) {
      var ct = svg("text", {
        x: labelW + ci * colW + colW / 2, y: 20,
        "text-anchor": "middle", "font-size": 10.5, fill: "#334",
      }, s);
      ct.textContent = wrap(agrLabel(agr), 18);
    });
    rowKeys.forEach(function (rk, ri) {
      var y = top + ri * rowH;
      var rt = svg("text", {
        x: labelW - 8, y: y + rowH / 2 + 4,
        "text-anchor": "end", "font-size": 11.5, fill: "#334",
      }, s);
      var rname = label(rk, rowDim === "body_system" ? "body_systems" : "categories");
      rt.textContent = rname.length > 18 ? rname.slice(0, 17) + "…" : rname;
      var rowTotal = total(rows[rk]);
      AGR_ORDER.forEach(function (agr, ci) {
        var v = rows[rk][agr] || 0;
        var disp = percent ? (rowTotal ? Math.round((v / rowTotal) * 100) + "%" : "0%") : v;
        var intensity = percent ? (rowTotal ? v / rowTotal : 0) : (maxVal ? v / maxVal : 0);
        var r = svg("rect", {
          x: labelW + ci * colW + 1, y: y + 2, width: colW - 2, height: rowH - 4,
          rx: 4, fill: "rgba(15,111,107," + (0.06 + intensity * 0.88).toFixed(2) + ")",
          stroke: v ? AGR_COLORS[agr] : "none", "stroke-width": v ? 1.5 : 0,
          cursor: "pointer",
        }, s);
        (function (rk, agr) {
          r.addEventListener("click", function () {
            state[rowDim] = state[rowDim] === rk ? "" : rk;
            state.agreement = state.agreement === agr ? "" : agr;
            applyState();
          });
        })(rk, agr);
        r.addEventListener("mousemove", function (ev) {
          showTooltip("<b>" + label(rk, rowDim === "body_system" ? "body_systems" : "categories") +
            " × " + agrLabel(agr) + "</b><br>" + v + " " + t("entries") + (percent && rowTotal ? " (" + Math.round(v / rowTotal * 100) + "%)" : ""), ev.clientX, ev.clientY);
        });
        r.addEventListener("mouseout", hideTooltip);
        var cell = svg("text", {
          x: labelW + ci * colW + colW / 2, y: y + rowH / 2 + 4,
          "text-anchor": "middle", "font-size": 10.5,
          fill: intensity > 0.55 ? "#fff" : "#29404a", "pointer-events": "none",
        }, s);
        if (v) cell.textContent = disp;
      });
    });
    renderAgreementLegend(document.getElementById("legend-heat"));
  }

  function total(obj) {
    var sum = 0;
    for (var k in obj) sum += obj[k];
    return sum;
  }

  function wrap(str, n) {
    if (str.length <= n) return str;
    return str.slice(0, n - 1) + "…";
  }

  /* ---------------- 4 · Sankey ---------------- */
  function renderSankey() {
    var host = document.getElementById("viz-sankey");
    clear(host);
    var f = filtered();
    var links = {};
    var catTotal = {};
    var agrTotal = {};
    f.forEach(function (e) {
      var key = e.category + "\u0001" + e.region_agreement;
      links[key] = links[key] || { cat: e.category, agr: e.region_agreement, n: 0 };
      links[key].n++;
      catTotal[e.category] = (catTotal[e.category] || 0) + 1;
      agrTotal[e.region_agreement] = (agrTotal[e.region_agreement] || 0) + 1;
    });
    var cats = CAT_ORDER.filter(function (k) { return catTotal[k]; });
    var agrs = AGR_ORDER.filter(function (k) { return agrTotal[k]; });
    if (!cats.length || !agrs.length) {
      empty(host);
      return;
    }
    var W = 720;
    var H = Math.max(320, Math.max(cats.length, agrs.length) * 74 + 40);
    var top = 20;
    var bottom = H - 20;
    var plotH = bottom - top;
    var leftX = 130;
    var rightX = 430;
    var nodeW = 24;
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img" }, host);

    function layout(totals, order) {
      var grand = order.reduce(function (a, k) { return a + totals[k]; }, 0);
      var out = {};
      var y = top;
      order.forEach(function (k) {
        var h = (totals[k] / grand) * plotH;
        out[k] = { top: y, height: h, bottom: y + h, total: totals[k] };
        y += h;
      });
      return out;
    }

    var catPos = layout(catTotal, cats);
    var agrPos = layout(agrTotal, agrs);

    // ribbons
    var catAcc = {};
    var agrAcc = {};
    cats.forEach(function (k) { catAcc[k] = 0; });
    agrs.forEach(function (k) { agrAcc[k] = 0; });
    cats.forEach(function (cat) {
      agrs.forEach(function (agr) {
        var key = cat + "\u0001" + agr;
        var link = links[key];
        if (!link) return;
        var h = (link.n / catPos[cat].total) * catPos[cat].height;
        var h2 = (link.n / agrPos[agr].total) * agrPos[agr].height;
        var y0 = catPos[cat].top + catAcc[cat];
        var y1 = agrPos[agr].top + agrAcc[agr];
        var path = ribbonPath(leftX + nodeW, y0, h, rightX, y1, h2);
        var p = svg("path", {
          d: path, fill: AGR_COLORS[agr], opacity: 0.68, cursor: "pointer",
          stroke: "#fff", "stroke-width": 0.5,
        }, s);
        (function (cat, agr) {
          p.addEventListener("click", function () {
            state.category = state.category === cat ? "" : cat;
            state.agreement = state.agreement === agr ? "" : agr;
            applyState();
          });
        })(cat, agr);
        p.addEventListener("mousemove", function (ev) {
          showTooltip("<b>" + catLabel(cat) + " → " + agrLabel(agr) + "</b><br>" + link.n + " " + t("entries"), ev.clientX, ev.clientY);
        });
        p.addEventListener("mouseout", hideTooltip);
        catAcc[cat] += h;
        agrAcc[agr] += h2;
      });
    });

    function node(x, key, pos, color, lbl) {
      var g = svg("g", { cursor: "pointer" }, s);
      var rect = svg("rect", {
        x: x, y: pos.top, width: nodeW, height: pos.height,
        rx: 4, fill: color,
      }, g);
      var txt = svg("text", {
        x: x + nodeW + 6, y: pos.top + pos.height / 2 + 4,
        "font-size": 12, fill: "#334", "font-weight": "600",
      }, g);
      txt.textContent = lbl;
      g.addEventListener("click", function () {
        setOrToggle(x === leftX ? "category" : "agreement", key);
      });
      g.addEventListener("mousemove", function (ev) {
        showTooltip("<b>" + lbl + "</b><br>" + pos.total + " " + t("entries") + "<br><span style='opacity:.8'>" + t("clickElementHint") + "</span>", ev.clientX, ev.clientY);
      });
      g.addEventListener("mouseout", hideTooltip);
    }

    cats.forEach(function (k) {
      node(leftX, k, catPos[k], CAT_COLORS[k], catLabel(k));
    });
    agrs.forEach(function (k) {
      node(rightX, k, agrPos[k], AGR_COLORS[k], agrLabel(k));
    });
    renderAgreementLegend(document.getElementById("legend-sankey"));
  }

  function ribbonPath(x0, y0, h0, x1, y1, h1) {
    var c0 = (x1 - x0) * 0.45;
    return (
      "M" + x0 + "," + y0 +
      "C" + (x0 + c0) + "," + y0 + " " + (x1 - c0) + "," + y1 + " " + x1 + "," + y1 +
      "L" + x1 + "," + (y1 + h1) +
      "C" + (x1 - c0) + "," + (y1 + h1) + " " + (x0 + c0) + "," + (y0 + h0) + " " + x0 + "," + (y0 + h0) +
      "Z"
    );
  }

  /* ---------------- Legend helpers ---------------- */
  function renderLegend(host, items) {
    clear(host);
    items.forEach(function (it) {
      var span = document.createElement("span");
      var sw = document.createElement("span");
      sw.className = "swatch";
      sw.style.background = it.color;
      span.appendChild(sw);
      span.appendChild(document.createTextNode(it.text));
      host.appendChild(span);
    });
  }

  function renderAgreementLegend(host) {
    renderLegend(host, AGR_ORDER.map(function (k) {
      return { color: AGR_COLORS[k], text: agrLabel(k) };
    }));
  }

  /* ---------------- 5 · Data grid ---------------- */
  var gridCols = [
    { key: "en", labelKey: "columnEn", cls: "term" },
    { key: "zh_hk", labelKey: "columnHK" },
    { key: "zh_tw", labelKey: "columnTW" },
    { key: "zh_cn", labelKey: "columnCN" },
    { key: "category", labelKey: "columnCategory", fmt: function (v) { return catLabel(v); } },
    { key: "body_system", labelKey: "columnSystem", fmt: function (v) { return sysLabel(v); } },
    { key: "region_agreement", labelKey: "columnAgreement", fmt: function (v) { return agrLabel(v); } },
    { key: "human_checked", labelKey: "columnChecked", fmt: function (v) { return v; }, badge: true },
  ];

  function renderGrid() {
    var head = document.getElementById("gridHead");
    var body = document.getElementById("gridBody");
    clear(head);
    clear(body);
    var tr = document.createElement("tr");
    gridCols.forEach(function (c) {
      var th = document.createElement("th");
      th.textContent = t(c.labelKey);
      if (state.sortKey === c.key) {
        th.classList.add("sorted");
        if (state.sortDesc) th.classList.add("desc");
      }
      th.addEventListener("click", function () {
        if (state.sortKey === c.key) state.sortDesc = !state.sortDesc;
        else {
          state.sortKey = c.key;
          state.sortDesc = false;
        }
        renderGrid();
      });
      tr.appendChild(th);
    });
    head.appendChild(tr);

    var rows = filtered().slice().sort(function (a, b) {
      var av = a[state.sortKey];
      var bv = b[state.sortKey];
      if (typeof av === "number" && typeof bv === "number") return state.sortDesc ? bv - av : av - bv;
      av = String(av).toLowerCase();
      bv = String(bv).toLowerCase();
      var cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return state.sortDesc ? -cmp : cmp;
    });

    if (!rows.length) {
      var tr2 = document.createElement("tr");
      var td = document.createElement("td");
      td.colSpan = gridCols.length;
      td.textContent = t("noResults");
      td.style.padding = "18px";
      tr2.appendChild(td);
      body.appendChild(tr2);
      return;
    }

    rows.forEach(function (e) {
      var r = document.createElement("tr");
      gridCols.forEach(function (c) {
        var cell = document.createElement("td");
        if (c.cls) cell.className = c.cls;
        var v = e[c.key];
        if (c.fmt) v = c.fmt(v);
        if (c.badge) {
          var sp = document.createElement("span");
          sp.className = "badge checked-" + e.human_checked;
          sp.textContent = t(e.human_checked === "yes" ? "yes" : "no");
          cell.appendChild(sp);
        } else {
          cell.textContent = v;
        }
        if (c.key === "en") {
          cell.title = "Click to search: " + e.en;
          cell.addEventListener("click", function () {
            state.q = e.en;
            document.getElementById("search").value = e.en;
            applyState();
            document.getElementById("search").focus();
          });
        }
        r.appendChild(cell);
      });
      body.appendChild(r);
    });
  }

  /* ---------------- Empty state ---------------- */
  function empty(host) {
    var p = document.createElement("p");
    p.style.color = "var(--ink-soft)";
    p.style.fontSize = "0.86rem";
    p.style.padding = "12px";
    p.textContent = t("noResults");
    host.appendChild(p);
  }

  /* ---------------- CSV export ---------------- */
  function exportCSV() {
    var cols = [
      ["id", "id"],
      ["en", "en"],
      ["zh_hk", "zh_hk"],
      ["zh_tw", "zh_tw"],
      ["zh_cn", "zh_cn"],
      ["category", "category"],
      ["body_system", "body_system"],
      ["region_agreement", "region_agreement"],
      ["human_checked", "human_checked"],
      ["notes", "notes"],
    ];
    var lines = [cols.map(function (c) { return c[0]; }).join(",")];
    filtered().forEach(function (e) {
      lines.push(
        cols.map(function (c) {
          var v = String(e[c[1]] == null ? "" : e[c[1]]);
          return '"' + v.replace(/"/g, '""') + '"';
        }).join(",")
      );
    });
    var blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "medterm-corpus.csv";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
  }

  /* ---------------- Render all ---------------- */
  function renderAll() {
    renderStats();
    renderFilters();
    renderBar();
    renderTreemap();
    renderHeatmap();
    renderSankey();
    renderGrid();
    var search = document.getElementById("search");
    search.placeholder = t("searchPlaceholder");
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    tooltip = document.getElementById("tooltip");
    fetch("data.json")
      .then(function (r) {
        if (!r.ok) throw new Error("data.json " + r.status);
        return r.json();
      })
      .then(function (json) {
        DATA = json.entries;
        META = json.meta;
        readURL();
        syncControls();
        renderFilters();
        renderAll();
        bindEvents();
        window.addEventListener("langchange", renderAll);
      })
      .catch(function (err) {
        var host = document.getElementById("stats");
        host.innerHTML = '<p style="color:#c4572f">Failed to load data.json: ' + err.message + " — serve the folder over HTTP (e.g. python3 -m http.server).</p>";
      });
  });

  function bindEvents() {
    var search = document.getElementById("search");
    var debounce = null;
    search.addEventListener("input", function () {
      clearTimeout(debounce);
      debounce = setTimeout(function () {
        state.q = search.value;
        applyState();
      }, 160);
    });
    document.getElementById("f-category").addEventListener("change", function () {
      state.category = this.value;
      applyState();
    });
    document.getElementById("f-system").addEventListener("change", function () {
      state.system = this.value;
      applyState();
    });
    document.getElementById("f-agreement").addEventListener("change", function () {
      state.agreement = this.value;
      applyState();
    });
    document.getElementById("f-checked").addEventListener("change", function () {
      state.checked = this.value;
      applyState();
    });
    document.getElementById("reset").addEventListener("click", function () {
      state.q = "";
      state.category = "";
      state.system = "";
      state.agreement = "";
      state.checked = "";
      document.getElementById("search").value = "";
      applyState();
    });
    document.getElementById("tree-group").addEventListener("change", renderTreemap);
    document.getElementById("tree-max").addEventListener("change", renderTreemap);
    document.getElementById("heat-rows").addEventListener("change", renderHeatmap);
    document.getElementById("heat-percent").addEventListener("change", renderHeatmap);
    document.getElementById("exportCsv").addEventListener("click", exportCSV);
  }
})();
