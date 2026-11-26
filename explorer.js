(function () {
  "use strict";

  const COLORS = {
    herbs: "#8c2f39",
    fundamentals: "#2f6b4f",
    diagnosis: "#b58a2e",
    patterns_disorders: "#4a6fa5",
    meridians_acupuncture: "#7a4e9e",
    treatments: "#2e7d8a",
  };

  const SRC_COLORS = { who: "#2f6b4f", cmchk: "#8c2f39" };

  let DATA = { meta: {}, entries: [] };
  let state = { q: "", cat: "", checked: "", type: "", src: "", sort: "id", dir: 1 };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function t(key) {
    return typeof window.t === "function" ? window.t(key) : key;
  }

  function sourceOf(entry) {
    return entry.translation_type === "latin_pharmacopoeial" ? "cmchk" : "who";
  }

  function readURL() {
    const p = new URLSearchParams(location.search);
    return {
      q: p.get("q") || "",
      cat: p.get("cat") || "",
      checked: p.get("checked") || "",
      type: p.get("type") || "",
      src: p.get("src") || "",
    };
  }

  function writeURL() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.cat) p.set("cat", state.cat);
    if (state.checked) p.set("checked", state.checked);
    if (state.type) p.set("type", state.type);
    if (state.src) p.set("src", state.src);
    const qs = p.toString();
    history.replaceState(null, "", qs ? "?" + qs : location.pathname);
  }

  function setState(patch, opts) {
    Object.assign(state, patch);
    writeURL();
    if (!(opts && opts.skipQ)) $("#q").value = state.q;
    render();
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    return DATA.entries.filter((e) => {
      if (state.cat && e.category !== state.cat) return false;
      if (state.checked && e.human_checked !== state.checked) return false;
      if (state.type && e.translation_type !== state.type) return false;
      if (state.src && sourceOf(e) !== state.src) return false;
      if (q) {
        const hay = [e.source_text, e.target_text, e.pinyin, e.key_term, e.notes]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function catLabel(cat) {
    return t("cat." + cat) || (DATA.meta.categories[cat] && DATA.meta.categories[cat].en) || cat;
  }

  function subLabel(sub) {
    const m = DATA.meta.subcategories[sub];
    if (!m) return sub;
    const lang = document.body.dataset.lang;
    return lang === "zh" ? m.zh : m.en;
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderStats() {
    $("#stat-entries").textContent = DATA.entries.length;
    $("#stat-herbs").textContent = DATA.entries.filter((e) => e.category === "herbs").length;
    $("#stat-who").textContent = DATA.entries.filter((e) => e.translation_type === "standardized_english").length;
  }

  function renderControls() {
    const catSel = $("#cat");
    catSel.innerHTML =
      '<option value="">' + t("filter.category.all") + "</option>" +
      Object.keys(DATA.meta.categories)
        .map((c) => '<option value="' + c + '">' + escapeHtml(catLabel(c)) + "</option>")
        .join("");
    catSel.value = state.cat;
    $("#checked").value = state.checked;
    $("#type").value = state.type;
    $("#src").value = state.src;
  }

  function renderTable() {
    const rows = filtered();
    $("#count-line").textContent = t("results")
      .replace("{n}", rows.length)
      .replace("{total}", DATA.entries.length);
    const sorted = rows.slice().sort((a, b) => {
      const av = a[state.sort] || "";
      const bv = b[state.sort] || "";
      return String(av).localeCompare(String(bv), "en", { sensitivity: "base" }) * state.dir;
    });
    const body = $("#grid-body");
    body.innerHTML = sorted
      .map((e) => {
        const checked = e.human_checked === "yes";
        const src = sourceOf(e) === "cmchk" ? t("source.cmchk") : t("source.who");
        return (
          "<tr>" +
          '<td class="footnote">' + escapeHtml(e.id) + "</td>" +
          '<td class="zh-cell term-link" data-q="' + escapeHtml(e.source_text) + '">' + escapeHtml(e.source_text) + "</td>" +
          '<td class="term-link" data-q="' + escapeHtml(e.target_text) + '">' + escapeHtml(e.target_text) + "</td>" +
          "<td>" + escapeHtml(e.pinyin) + "</td>" +
          '<td><span class="badge">' + escapeHtml(catLabel(e.category)) + "</span></td>" +
          '<td><span class="badge ' + (checked ? "yes" : "no") + '">' + (checked ? "✓" : "—") + "</span></td>" +
          '<td class="footnote">' + escapeHtml(src) + "</td>" +
          "</tr>"
        );
      })
      .join("");
    $("#empty").style.display = sorted.length ? "none" : "block";
    $("#grid-body").dataset.rows = sorted.length;
  }

  /* ---------- Treemap (slice-and-dice) ---------- */
  function treemapData() {
    const byCat = {};
    filtered().forEach((e) => {
      byCat[e.category] = byCat[e.category] || {};
      byCat[e.category][e.subcategory] = (byCat[e.category][e.subcategory] || 0) + 1;
    });
    return Object.keys(byCat)
      .map((cat) => ({
        cat,
        value: Object.values(byCat[cat]).reduce((a, b) => a + b, 0),
        children: Object.keys(byCat[cat]).map((sub) => ({ sub, value: byCat[cat][sub] })),
      }))
      .sort((a, b) => b.value - a.value);
  }

  function renderTreemap() {
    const W = 920;
    const H = 460;
    const nodes = treemapData();
    let html = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    if (!nodes.length) {
      html += '<text x="20" y="40" font-size="16" fill="#6f675c">' + t("empty") + "</text></svg>";
      $("#treemap").innerHTML = html;
      return;
    }
    // layout: outer strip per category, inner slice per subcategory
    let x = 0;
    const total = nodes.reduce((a, b) => a + b.value, 0);
    nodes.forEach((n) => {
      const w = Math.max(60, (n.value / total) * W);
      const color = COLORS[n.cat] || "#888";
      html +=
        '<rect x="' + x + '" y="0" width="' + (w - 2) + '" height="' + H +
        '" rx="8" fill="' + color + '" opacity="0.16" stroke="' + color + '" stroke-width="1.5" data-cat="' + n.cat + '" style="cursor:pointer"></rect>';
      // sub-slices
      let y = 44;
      const innerH = H - 52;
      const catTotal = n.value;
      n.children
        .sort((a, b) => b.value - a.value)
        .forEach((c) => {
          const h = Math.max(18, (c.value / catTotal) * innerH);
          html +=
            '<rect x="' + (x + 8) + '" y="' + y + '" width="' + (w - 18) + '" height="' + (h - 4) +
            '" rx="5" fill="' + color + '" opacity="0.72" data-cat="' + n.cat + '" style="cursor:pointer"></rect>';
          if (h > 24) {
            html +=
              '<text x="' + (x + 14) + '" y="' + (y + h / 2 + 4) + '" font-size="12" fill="#fff">' +
              escapeHtml(subLabel(c.sub)) + " · " + c.value + "</text>";
          }
          y += h;
        });
      // category label at top
      html +=
        '<text x="' + (x + 10) + '" y="22" font-size="13" font-weight="700" fill="' + color + '" style="cursor:pointer" data-cat="' + n.cat + '">' +
        escapeHtml(catLabel(n.cat)) + " · " + n.value + "</text>";
      x += w;
    });
    html += "</svg>";
    $("#treemap").innerHTML = html;
  }

  /* ---------- Sankey (source -> category) ---------- */
  function renderSankey() {
    const W = 920;
    const H = 280;
    const flows = [];
    const srcTotals = { who: 0, cmchk: 0 };
    const catTotals = {};
    filtered().forEach((e) => {
      const s = sourceOf(e);
      srcTotals[s]++;
      catTotals[e.category] = (catTotals[e.category] || 0) + 1;
    });
    ["who", "cmchk"].forEach((s) => {
      Object.keys(catTotals).forEach((c) => {
        const n = filtered().filter((e) => sourceOf(e) === s && e.category === c).length;
        if (n > 0) flows.push({ s, c, n });
      });
    });
    if (!flows.length) {
      $("#sankey").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '"><text x="20" y="40" font-size="16" fill="#6f675c">' + t("empty") + "</text></svg>";
      return;
    }
    const leftX = 20;
    const leftW = 210;
    const rightX = 620;
    const rightW = 260;
    const maxTotal = Math.max(srcTotals.who, srcTotals.cmchk, ...Object.values(catTotals));
    const scale = (H - 60) / (maxTotal || 1);

    let html = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    // source nodes
    let sy = 30;
    [["who", t("source.who")], ["cmchk", t("source.cmchk")]].forEach(([s, label]) => {
      const h = srcTotals[s] * scale;
      html +=
        '<rect x="' + leftX + '" y="' + sy + '" width="' + leftW + '" height="' + Math.max(4, h) +
        '" rx="6" fill="' + SRC_COLORS[s] + '" data-src="' + s + '" style="cursor:pointer"></rect>';
      html +=
        '<text x="' + (leftX + 8) + '" y="' + (sy + Math.max(4, h) / 2 + 4) + '" font-size="12" fill="#fff">' +
        escapeHtml(label) + " · " + srcTotals[s] + "</text>";
      sy += h;
    });
    // category nodes
    let cy = 30;
    Object.keys(catTotals).forEach((c) => {
      const h = catTotals[c] * scale;
      html +=
        '<rect x="' + rightX + '" y="' + cy + '" width="' + rightW + '" height="' + Math.max(4, h) +
        '" rx="6" fill="' + (COLORS[c] || "#888") + '" data-cat="' + c + '" style="cursor:pointer"></rect>';
      html +=
        '<text x="' + (rightX + 8) + '" y="' + (cy + Math.max(4, h) / 2 + 4) + '" font-size="12" fill="#fff">' +
        escapeHtml(catLabel(c)) + " · " + catTotals[c] + "</text>";
      cy += h;
    });
    // bands
    let srcCursor = { who: 30, cmchk: 30 + srcTotals.who * scale };
    const catCursor = Object.keys(catTotals).reduce((acc, c) => {
      acc[c] = 30 + Object.keys(catTotals)
        .slice(0, Object.keys(catTotals).indexOf(c))
        .reduce((a, k) => a + catTotals[k] * scale, 0);
      return acc;
    }, {});
    flows.forEach((f) => {
      const h = f.n * scale;
      const x0 = leftX + leftW;
      const y0 = srcCursor[f.s];
      const y1 = catCursor[f.c];
      const path =
        "M" + x0 + "," + (y0 + h / 2) +
        " C" + ((x0 + rightX) / 2) + "," + (y0 + h / 2) +
        " " + ((x0 + rightX) / 2) + "," + (y1 + h / 2) +
        " " + rightX + "," + (y1 + h / 2);
      html +=
        '<path d="' + path + '" fill="none" stroke="' + (SRC_COLORS[f.s]) + '" stroke-width="' + Math.max(2, h) +
        '" opacity="0.32" data-src="' + f.s + '" data-cat="' + f.c + '" style="cursor:pointer"><title>' +
        escapeHtml(f.s) + " → " + escapeHtml(catLabel(f.c)) + " · " + f.n + "</title></path>";
      srcCursor[f.s] += h;
      catCursor[f.c] += h;
    });
    html += "</svg>";
    $("#sankey").innerHTML = html;
  }

  /* ---------- Network (character co-occurrence) ---------- */
  function cjkChars(s) {
    return Array.from(new Set(String(s || "").match(/[\u4e00-\u9fff]/g) || []));
  }

  let NET = { nodes: [], edges: [], W: 920, H: 460 };

  function drawNetwork() {
    const nodes = NET.nodes;
    const edges = NET.edges;
    const W = NET.W;
    const H = NET.H;
    const map = {};
    nodes.forEach((n) => (map[n.id] = n));
    const maxN = Math.max(1, ...nodes.map((n) => n.n));
    const maxW = Math.max(1, ...edges.map((e) => e.w));
    let html = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    edges.forEach((e) => {
      const a = map[e.a];
      const b = map[e.b];
      if (!a || !b) return;
      html +=
        '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y +
        '" stroke="#c9b98f" stroke-width="' + Math.max(0.8, (e.w / maxW) * 5) + '" opacity="0.55"></line>';
    });
    nodes.forEach((n) => {
      const r = 10 + (n.n / maxN) * 20;
      html +=
        '<circle class="net-node" data-id="' + n.id + '" cx="' + n.x + '" cy="' + n.y + '" r="' + r +
        '" fill="' + COLORS.fundamentals + '" opacity="0.9" data-q="' + n.id + '" style="cursor:grab">' +
        "<title>" + n.id + " · " + n.n + "</title></circle>";
      html +=
        '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="' + Math.min(16, r) +
        '" fill="#fff" data-q="' + n.id + '" style="cursor:pointer;pointer-events:none">' + n.id + "</text>";
    });
    html += "</svg>";
    $("#network").innerHTML = html;
  }

  function renderNetwork() {
    const topN = parseInt($("#net-top").value || "30", 10);
    const minW = parseInt($("#net-minw").value || "1", 10);
    const kw = ($("#net-kw").value || "").trim();
    let rows = filtered();
    if (kw) {
      const k = kw.toLowerCase();
      rows = rows.filter((e) => (e.source_text + " " + e.target_text).toLowerCase().includes(k));
    }
    const freq = {};
    const pair = {};
    rows.forEach((e) => {
      const chars = cjkChars(e.source_text);
      chars.forEach((c) => (freq[c] = (freq[c] || 0) + 1));
      for (let i = 0; i < chars.length; i++) {
        for (let j = i + 1; j < chars.length; j++) {
          const key = chars[i] < chars[j] ? chars[i] + chars[j] : chars[j] + chars[i];
          pair[key] = (pair[key] || 0) + 1;
        }
      }
    });
    const top = Object.keys(freq)
      .sort((a, b) => freq[b] - freq[a])
      .slice(0, topN);
    const nodes = top.map((c) => ({ id: c, n: freq[c], x: 0, y: 0, vx: 0, vy: 0 }));
    const nodeSet = new Set(top);
    const nodeMap = {};
    nodes.forEach((n) => (nodeMap[n.id] = n));
    const edges = [];
    Object.keys(pair).forEach((key) => {
      const a = key[0];
      const b = key[1];
      if (pair[key] >= minW && nodeSet.has(a) && nodeSet.has(b)) {
        edges.push({ a, b, w: pair[key] });
      }
    });
    const W = 920;
    const H = 460;
    if (!nodes.length) {
      $("#network").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '"><text x="20" y="40" font-size="16" fill="#6f675c">' + t("empty") + "</text></svg>";
      return;
    }
    nodes.forEach((n, i) => {
      n.x = W / 2 + Math.cos((i / nodes.length) * Math.PI * 2) * 180;
      n.y = H / 2 + Math.sin((i / nodes.length) * Math.PI * 2) * 180;
    });
    const maxW = Math.max(...edges.map((e) => e.w), 1);
    for (let iter = 0; iter < 90; iter++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const d2 = Math.max(dx * dx + dy * dy, 100);
          const d = Math.sqrt(d2);
          const f = 900 / d2;
          const fx = (dx / d) * f;
          const fy = (dy / d) * f;
          nodes[i].vx -= fx;
          nodes[i].vy -= fy;
          nodes[j].vx += fx;
          nodes[j].vy += fy;
        }
      }
      edges.forEach((e) => {
        const a = nodeMap[e.a];
        const b = nodeMap[e.b];
        if (!a || !b) return;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
        const rest = 120 - (e.w / maxW) * 40;
        const f = (d - rest) * 0.008;
        const fx = (dx / d) * f;
        const fy = (dy / d) * f;
        a.vx += fx; a.vy += fy;
        b.vx -= fx; b.vy -= fy;
      });
      nodes.forEach((n) => {
        n.vx += (W / 2 - n.x) * 0.004;
        n.vy += (H / 2 - n.y) * 0.004;
        n.vx *= 0.82;
        n.vy *= 0.82;
        n.x = Math.max(30, Math.min(W - 30, n.x + n.vx));
        n.y = Math.max(30, Math.min(H - 30, n.y + n.vy));
      });
    }
    NET = { nodes, edges, W, H };
    drawNetwork();
    $("#net-top-val").textContent = topN;
  }

  /* ---------- Heatmap (category x translation_type) ---------- */
  function renderHeatmap() {
    const cats = Object.keys(DATA.meta.categories);
    const types = Object.keys(DATA.meta.translation_types);
    const counts = {};
    filtered().forEach((e) => {
      const key = e.category + "|" + e.translation_type;
      counts[key] = (counts[key] || 0) + 1;
    });
    const cellW = 160;
    const cellH = 56;
    const W = 140 + types.length * cellW;
    const H = 80 + cats.length * cellH;
    const max = Math.max(1, ...Object.values(counts));
    let html = '<svg viewBox="0 0 ' + W + " " + H + '" role="img">';
    types.forEach((ty, ti) => {
      html +=
        '<text x="' + (140 + ti * cellW + cellW / 2) + '" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#6f675c">' +
        escapeHtml(t("tt." + ty)) + "</text>";
    });
    cats.forEach((c, ci) => {
      html +=
        '<text x="8" y="' + (80 + ci * cellH + cellH / 2 + 4) + '" font-size="12" font-weight="700" fill="#6f675c">' +
        escapeHtml(catLabel(c)) + "</text>";
      types.forEach((ty, ti) => {
        const n = counts[c + "|" + ty] || 0;
        const alpha = n ? 0.25 + 0.75 * (n / max) : 0.06;
        html +=
          '<rect x="' + (140 + ti * cellW) + '" y="' + (80 + ci * cellH) + '" width="' + (cellW - 6) +
          '" height="' + (cellH - 6) + '" rx="6" fill="' + (COLORS[c] || "#888") + '" opacity="' + alpha +
          '" data-cat="' + c + '" data-type="' + ty + '" style="cursor:pointer"><title>' +
          escapeHtml(catLabel(c)) + " × " + escapeHtml(t("tt." + ty)) + " · " + n + "</title></rect>";
        if (n) {
          html +=
            '<text x="' + (140 + ti * cellW + cellW / 2) + '" y="' + (80 + ci * cellH + cellH / 2 + 4) +
            '" text-anchor="middle" font-size="14" font-weight="700" fill="#2b2925">' + n + "</text>";
        }
      });
    });
    html += "</svg>";
    $("#heatmap").innerHTML = html;
  }

  /* ---------- KWIC ---------- */
  function highlight(s, q) {
    if (!q) return escapeHtml(s);
    const parts = String(s).split(new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"));
    return parts.map((p, i) => (i % 2 === 1 ? "<mark>" + escapeHtml(p) + "</mark>" : escapeHtml(p))).join("");
  }

  function renderKWIC() {
    const q = ($("#kwic-q").value || "").trim();
    const box = $("#kwic");
    if (!q) {
      box.innerHTML = '<div style="padding:14px;color:#6f675c">' + t("kwic.empty") + "</div>";
      return;
    }
    const k = q.toLowerCase();
    const matches = filtered()
      .filter((e) => (e.source_text + " " + e.target_text + " " + e.notes + " " + e.pinyin).toLowerCase().includes(k))
      .slice(0, 60);
    if (!matches.length) {
      box.innerHTML = '<div style="padding:14px;color:#6f675c">' + t("empty") + "</div>";
      return;
    }
    box.innerHTML = matches
      .map(
        (e) =>
          '<div class="kwic-item">' +
          '<div class="en">' + highlight(e.target_text, q) + "</div>" +
          '<div class="zh">' + highlight(e.source_text, q) + " · " + escapeHtml(e.pinyin) + "</div>" +
          '<div class="ctx">' + highlight(e.notes, q) + "</div>" +
          '<div class="ctx"><span class="badge">' + escapeHtml(catLabel(e.category)) + "</span> " +
          '<span class="term-link" data-q="' + escapeHtml(e.target_text) + '">' + t("search.label") + " →</span></div>" +
          "</div>"
      )
      .join("");
  }

  /* ---------- CSV export ---------- */
  function exportCSV() {
    const cols = ["id", "source_text", "target_text", "pinyin", "script", "category", "subcategory", "unit", "key_term", "human_checked", "translation_type", "source", "notes", "synonyms"];
    const esc = (s) => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
    const lines = [cols.join(",")];
    filtered().forEach((e) => lines.push(cols.map((c) => esc(e[c])).join(",")));
    const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "tcm-terminology-corpus.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  /* ---------- Render everything ---------- */
  function render() {
    renderStats();
    renderControls();
    renderTable();
    renderTreemap();
    renderSankey();
    renderNetwork();
    renderHeatmap();
    renderKWIC();
  }

  /* ---------- Event wiring ---------- */
  function bindEvents() {
    let debounce;
    $("#q").addEventListener("input", (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => setState({ q: e.target.value }, { skipQ: true }), 160);
    });
    $("#cat").addEventListener("change", (e) => setState({ cat: e.target.value }, { skipQ: true }));
    $("#checked").addEventListener("change", (e) => setState({ checked: e.target.value }, { skipQ: true }));
    $("#type").addEventListener("change", (e) => setState({ type: e.target.value }, { skipQ: true }));
    $("#src").addEventListener("change", (e) => setState({ src: e.target.value }, { skipQ: true }));
    $("#reset").addEventListener("click", () => {
      state = { q: "", cat: "", checked: "", type: "", src: "", sort: "id", dir: 1 };
      writeURL();
      $("#q").value = "";
      $("#kwic-q").value = "";
      render();
    });
    $("#csv").addEventListener("click", exportCSV);

    // table sorting
    $$("thead th[data-key]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.key;
        if (state.sort === key) state.dir *= -1;
        else {
          state.sort = key;
          state.dir = 1;
        }
        renderTable();
      });
    });

    // delegated clicks for clickable viz + table terms
    $("#grid-body").addEventListener("click", (e) => {
      const link = e.target.closest("[data-q]");
      if (link) setState({ q: link.dataset.q });
    });
    $("#treemap").addEventListener("click", (e) => {
      const node = e.target.closest("[data-cat]");
      if (node) setState({ cat: state.cat === node.dataset.cat ? "" : node.dataset.cat }, { skipQ: true });
    });
    $("#sankey").addEventListener("click", (e) => {
      const node = e.target.closest("[data-cat],[data-src]");
      if (!node) return;
      if (node.dataset.cat !== undefined) setState({ cat: state.cat === node.dataset.cat ? "" : node.dataset.cat }, { skipQ: true });
      else if (node.dataset.src !== undefined) setState({ src: state.src === node.dataset.src ? "" : node.dataset.src }, { skipQ: true });
    });
    let dragId = null;
    let didDrag = false;
    $("#network").addEventListener("click", (e) => {
      if (didDrag) {
        didDrag = false;
        return;
      }
      const node = e.target.closest("[data-q]");
      if (node) setState({ q: node.dataset.q });
    });
    $("#network").addEventListener("pointerdown", (e) => {
      const node = e.target.closest("circle.net-node");
      if (!node) return;
      dragId = node.dataset.id;
      didDrag = false;
      e.preventDefault();
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragId) return;
      didDrag = true;
      const n = NET.nodes.find((x) => x.id === dragId);
      if (!n) return;
      const rect = $("#network").getBoundingClientRect();
      const scale = NET.W / rect.width;
      n.x = Math.max(30, Math.min(NET.W - 30, (e.clientX - rect.left) * scale));
      n.y = Math.max(30, Math.min(NET.H - 30, (e.clientY - rect.top) * scale));
      drawNetwork();
    });
    window.addEventListener("pointerup", () => {
      dragId = null;
    });
    $("#heatmap").addEventListener("click", (e) => {
      const node = e.target.closest("[data-cat],[data-type]");
      if (!node) return;
      const patch = {};
      if (node.dataset.cat !== undefined) patch.cat = state.cat === node.dataset.cat ? "" : node.dataset.cat;
      if (node.dataset.type !== undefined) patch.type = state.type === node.dataset.type ? "" : node.dataset.type;
      setState(patch, { skipQ: true });
    });
    $("#kwic").addEventListener("click", (e) => {
      const link = e.target.closest("[data-q]");
      if (link) setState({ q: link.dataset.q });
    });
    $("#kwic-q").addEventListener("input", () => renderKWIC());
    $("#net-top").addEventListener("input", () => renderNetwork());
    $("#net-minw").addEventListener("input", () => renderNetwork());
    $("#net-kw").addEventListener("input", () => renderNetwork());

    // drag support for network (simple: re-render on drag end not needed; node pinning omitted)
  }

  function init() {
    state = Object.assign(state, readURL());
    $("#q").value = state.q;
    fetch("data.json")
      .then((r) => r.json())
      .then((json) => {
        DATA = json;
        bindEvents();
        window.onLangChange = () => {
          renderControls();
          renderTable();
          renderTreemap();
          renderSankey();
          renderHeatmap();
          renderKWIC();
        };
        render();
      })
      .catch((err) => {
        console.error(err);
        $("#count-line").textContent = "Could not load data.json.";
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
