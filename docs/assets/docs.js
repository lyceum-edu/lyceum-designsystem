/* Lyceum showcase shell. Plain JS, no dependencies. Builds header + navigation,
   adds "Code" panels to every .doc-example, and powers the live token pages. */
(function () {
  "use strict";
  var VERSION = "0.1.0";
  var NAV = [
    ["Start", [["index", "Overview"], ["getting-started", "Getting started"]]],
    ["Foundations", [["colors", "Colours"], ["themes", "Themes"], ["typography", "Type scale"], ["spacing", "Spacing, radius, shadow"], ["icons", "Icons"], ["accessibility", "Accessibility"]]],
    ["Layout", [["breakpoints", "Breakpoints"], ["grid", "Grid and containers"], ["utilities", "Flex and spacing utilities"]]],
    ["Actions", [["button", "Button"], ["button-group", "Button group"], ["menu", "Menu & dropdown"], ["confirm-slider", "Confirmation slider"]]],
    ["Forms", [["form-field", "Form field"], ["input", "Input"], ["select", "Select"], ["textarea", "Text area"], ["checkbox", "Checkbox"], ["radio", "Radio"], ["editor", "Toolbar & rich text"]]],
    ["Feedback", [["alert", "Alert"], ["toast", "Toast"], ["badge", "Badge"], ["spinner", "Spinner"], ["progress", "Progress"], ["tooltip", "Tooltip"], ["modal", "Modal"]]],
    ["Navigation", [["tabs", "Tabs"], ["breadcrumb", "Breadcrumb"], ["pagination", "Pagination"]]],
    ["Content", [["card", "Card"], ["table", "Table"]]],
    ["Patterns", [["pattern-students", "Student list"], ["pattern-form", "Settings form"]]],
    ["Modules", [["modules", "Module style guide"], ["module-viewer", "Example: document viewer"]]]
  ];
  var page = document.body.getAttribute("data-page") || "index";

  /* ── Theme presets (demonstrates rebranding by overriding a few tokens) ── */
  var THEMES = {
    default: {},
    forest: { "brand-solid": "#1f7a4d", "brand-solid-strong": "#17673f", "brand-action": "#1f7a4d", "brand-fg": "#17673f", "brand-fg-strong": "#0f4d2f",
      "brand-text": "#0f3d26", "brand-text-strong": "#0a2a1a", "brand-subtle": "#f1faf5", "brand-subtle-strong": "#cdeedb", "brand-border": "#8fd0ab", "focus-ring": "#1f7a4d", "focus-halo": "#8fd0ab", "brand-on-inverse": "#6fd39b" },
    plum: { "brand-solid": "#7a3fa0", "brand-solid-strong": "#6a3390", "brand-action": "#7a3fa0", "brand-fg": "#6a3390", "brand-fg-strong": "#53277a",
      "brand-text": "#3d1a55", "brand-text-strong": "#2a1040", "brand-subtle": "#f9f3fc", "brand-subtle-strong": "#e4cdf2", "brand-border": "#c79be3", "focus-ring": "#7a3fa0", "focus-halo": "#c79be3", "brand-on-inverse": "#d0a6ea" }
  };
  var DATA_THEMES = ["dark", "oled", "sunset"];   // real themes: css/themes.css, selected with [data-theme]
  function applyTheme(name) {
    var root = document.documentElement;
    Object.keys(THEMES.forest).forEach(function (k) { root.style.removeProperty("--color-" + k); });
    if (DATA_THEMES.indexOf(name) >= 0) root.setAttribute("data-theme", name); else root.removeAttribute("data-theme");
    var t = THEMES[name] || {};   // brand-only presets: demonstrate overriding a few tokens
    Object.keys(t).forEach(function (k) { root.style.setProperty("--color-" + k, t[k]); });
    try { localStorage.setItem("lyceum-docs-theme", name); } catch (e) {}
  }

  /* ── Shell ──────────────────────────────────────────────── */
  function icon(name, cls) {
    return '<svg class="lyceum-icon ' + (cls || "") + '" aria-hidden="true"><use href="#icon-' + name + '"/></svg>';
  }
  function buildShell() {
    var main = document.getElementById("main");
    var wrap = document.createElement("div");
    var navHtml = NAV.map(function (g) {
      return "<h2>" + g[0] + "</h2><ul>" + g[1].map(function (p) {
        return '<li><a href="' + p[0] + '.html"' + (p[0] === page ? ' aria-current="page"' : "") + ">" + p[1] + "</a></li>";
      }).join("") + "</ul>";
    }).join("");
    wrap.innerHTML =
      '<a class="lyceum-skip-link" href="#main">Skip to content</a>' +
      '<header class="doc-header">' +
        '<button type="button" class="lyceum-btn lyceum-btn--tertiary lyceum-btn--icon doc-menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="doc-nav">' + icon("menu") + "</button>" +
        '<a class="doc-header__brand" href="index.html"><span class="doc-header__logo">' + icon("graduation-cap") + '</span><span>Lyceum <span class="doc-header__ver">design system v' + VERSION + "</span></span></a>" +
        '<label class="doc-theme"><span>Theme</span><span class="lyceum-select lyceum-select--auto"><select class="lyceum-input lyceum-input--sm" id="doc-theme"><option value="default">Lyceum Light</option><option value="dark">Lyceum Dark</option><option value="oled">OLED</option><option value="sunset">Sunset</option><option value="forest">Forest (brand override)</option><option value="plum">Plum (brand override)</option></select></span></label>' +
      "</header>" +
      '<div class="doc-shell"><nav class="doc-nav" id="doc-nav" aria-label="Showcase">' + navHtml + "</nav></div>";
    var shell = wrap.querySelector(".doc-shell");
    main.classList.add("doc-main");
    shell.appendChild(main);
    document.body.appendChild(wrap.querySelector(".lyceum-skip-link"));
    document.body.insertBefore(wrap.querySelector(".doc-header"), document.body.firstChild);
    document.body.appendChild(shell);
    var footer = document.createElement("footer"); footer.className = "doc-footer";
    footer.innerHTML = "Lyceum design system " + VERSION + " · GPL-3.0 · Source of truth: Figma “Design system” library. All assets are served from this repository (no external requests).";
    main.appendChild(footer);

    var btn = document.querySelector(".doc-menu-btn"), nav = document.getElementById("doc-nav");
    var saved0 = 0; try { saved0 = parseInt(sessionStorage.getItem("lyceum-docs-nav"), 10) || 0; } catch (e) {}
    nav.scrollTop = saved0;
    var cur = nav.querySelector('[aria-current="page"]');
    if (cur) {
      var r = cur.getBoundingClientRect(), nr = nav.getBoundingClientRect();
      if (r.top < nr.top + 8 || r.bottom > nr.bottom - 8) nav.scrollTop += r.top - nr.top - nr.height / 3;
    }
    nav.addEventListener("scroll", function () { try { sessionStorage.setItem("lyceum-docs-nav", nav.scrollTop); } catch (e) {} });
    window.addEventListener("pagehide", function () { try { sessionStorage.setItem("lyceum-docs-nav", nav.scrollTop); } catch (e) {} });
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open"); btn.setAttribute("aria-expanded", open);
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) nav.classList.remove("is-open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); } });

    var sel = document.getElementById("doc-theme");
    var saved = "default"; try { saved = localStorage.getItem("lyceum-docs-theme") || "default"; } catch (e) {}
    sel.value = saved; applyTheme(saved);
    sel.addEventListener("change", function () { applyTheme(sel.value); refreshTokenPages(); });
  }

  /* ── Code panels ────────────────────────────────────────── */
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function dedent(s) {
    var lines = s.replace(/\t/g, "  ").split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    var min = Infinity;
    lines.forEach(function (l) { if (l.trim()) min = Math.min(min, l.match(/^ */)[0].length); });
    return lines.map(function (l) { return l.slice(min === Infinity ? 0 : min); }).join("\n");
  }
  function addCode() {
    document.querySelectorAll(".doc-example").forEach(function (ex) {
      var prev = ex.querySelector(".doc-example__preview");
      if (!prev || ex.querySelector(".doc-code") || ex.hasAttribute("data-nocode")) return;
      var src = ex.querySelector("template.doc-source");
      var html = src ? src.innerHTML : prev.innerHTML;
      html = dedent(html).replace(/href="#icon-/g, 'href="{% static \'lyceum/icons/sprite.svg\' %}#icon-');
      var d = document.createElement("details"); d.className = "doc-code";
      d.innerHTML = "<summary>Code</summary><pre><code></code></pre>";
      d.querySelector("code").textContent = html;
      var b = document.createElement("button"); b.type = "button"; b.className = "lyceum-btn lyceum-btn--sm lyceum-btn--tertiary doc-copy"; b.textContent = "Copy";
      b.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(html).then(function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); });
      });
      d.querySelector("pre").appendChild(b);
      ex.appendChild(d);
    });
  }

  /* ── Live token pages ───────────────────────────────────── */
  var GROUPS = {
    "Surface": ["surface-default", "surface-canvas", "surface-subtle", "surface-muted", "surface-strong", "surface-stronger", "surface-inverse", "scrim", "code-surface"],
    "Border": ["border-subtle", "border-default", "border-strong", "border-control", "border-control-hover"],
    "Foreground": ["fg-primary", "fg-secondary", "fg-muted", "fg-subtle", "fg-placeholder", "fg-on-solid", "fg-inverse", "fg-inverse-muted", "gray-700", "code-fg"],
    "Brand": ["brand-solid", "brand-solid-strong", "brand-solid-pressed", "brand-fg", "brand-fg-strong", "brand-text", "brand-text-strong", "brand-subtle", "brand-subtle-strong", "brand-border", "brand-on-inverse"],
    "Success": ["success-solid", "success-solid-strong", "success-fg", "success-text", "success-text-strong", "success-subtle", "success-subtle-strong", "success-border", "success-on-inverse"],
    "Warning": ["warning-solid", "warning-solid-strong", "warning-fg", "warning-text", "warning-text-strong", "warning-subtle", "warning-subtle-strong", "warning-border", "warning-border-strong", "warning-on-inverse"],
    "Negative": ["negative-solid", "negative-solid-strong", "negative-solid-pressed", "negative-fg", "negative-text", "negative-text-strong", "negative-subtle", "negative-subtle-strong", "negative-border", "negative-on-inverse"],
    "Neutral": ["neutral-solid"],
    "Focus": ["focus-ring", "focus-halo"]
  };
  function val(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function hex(v) {
    var m = v.match(/^#([0-9a-f]{3,8})$/i); if (!m) return null; var h = m[1];
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    return h.slice(0, 6).toLowerCase();
  }
  function lum(h) {
    var c = [0, 2, 4].map(function (i) { var x = parseInt(h.substr(i, 2), 16) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function ratio(a, b) { var x = lum(a), y = lum(b); if (x < y) { var t = x; x = y; y = t; } return (x + 0.05) / (y + 0.05); }

  function swatches() {
    var host = document.getElementById("swatches"); if (!host) return;
    host.innerHTML = Object.keys(GROUPS).map(function (g) {
      return "<h3>" + g + '</h3><div class="doc-swatches">' + GROUPS[g].map(function (n) {
        var v = val("--color-" + n);
        return '<div class="doc-swatch"><div class="doc-swatch__chip" style="background:var(--color-' + n + ')"></div><div class="doc-swatch__meta"><code>--color-' + n + "</code><span>" + v + "</span></div></div>";
      }).join("") + "</div>";
    }).join("");
  }
  var PAIRS = [
    // [fg token, bg token, min ratio, note]
    ["fg-primary", "surface-default", 4.5, "Body text"], ["fg-primary", "surface-canvas", 4.5, "Body text on page"],
    ["fg-secondary", "surface-default", 4.5, "Secondary text"], ["fg-muted", "surface-canvas", 4.5, "Muted text on page"],
    ["fg-muted", "surface-muted", 4.5, "Muted text on tinted surface"],
    ["fg-subtle", "surface-default", 4.5, "Subtle text"], ["fg-subtle", "surface-canvas", 4.5, "Subtle text on page"],
    ["fg-placeholder", "surface-default", 4.5, "Placeholder text"],
    ["fg-on-solid", "brand-solid", 4.5, "Primary button label"], ["fg-on-solid", "brand-solid-strong", 4.5, "Primary button hover"],
    ["fg-on-solid", "negative-solid", 4.5, "Danger button label"], ["brand-fg", "surface-default", 4.5, "Secondary button / links"],
    ["brand-fg", "brand-subtle", 4.5, "Secondary button hover"], ["brand-fg", "brand-subtle-strong", 4.5, "Secondary button pressed"],
    ["brand-text-strong", "brand-subtle-strong", 4.5, "Brand badge"], ["success-text-strong", "success-subtle-strong", 4.5, "Success badge"],
    ["warning-text-strong", "warning-subtle-strong", 4.5, "Warning badge"], ["negative-text-strong", "negative-subtle-strong", 4.5, "Negative badge"],
    ["fg-on-solid", "success-solid-strong", 4.5, "Solid success badge"], ["fg-on-solid", "warning-solid-strong", 4.5, "Solid warning badge"], ["fg-on-solid", "negative-solid-strong", 4.5, "Solid negative badge"],
    ["fg-on-solid", "neutral-solid", 4.5, "Solid neutral badge"], ["fg-on-solid", "brand-solid-strong", 4.5, "Solid brand badge"],
    ["fg-on-solid", "brand-solid-pressed", 4.5, "Primary button pressed"], ["fg-on-solid", "negative-solid-pressed", 4.5, "Danger button pressed"],
    ["fg-muted", "surface-default", 4.5, "Muted text on card"], ["fg-secondary", "surface-muted", 4.5, "Text on muted surface"], ["brand-fg", "surface-canvas", 4.5, "Links on page"],
    ["code-fg", "code-surface", 4.5, "Code block"], ["fg-primary", "surface-canvas", 4.5, "Page text"],
    ["brand-text", "brand-subtle", 4.5, "Alert info text"], ["success-text", "success-subtle", 4.5, "Alert success text"],
    ["warning-text", "warning-subtle", 4.5, "Alert warning text"], ["negative-text", "negative-subtle", 4.5, "Alert negative text"],
    ["negative-fg", "surface-default", 4.5, "Error message text"],
    ["fg-inverse", "surface-inverse", 4.5, "Toast text"], ["brand-on-inverse", "surface-inverse", 4.5, "Toast action"],
    ["success-on-inverse", "surface-inverse", 3, "Toast success icon (non-text)"], ["negative-on-inverse", "surface-inverse", 3, "Toast negative icon (non-text)"],
    ["border-control", "surface-default", 3, "Input / checkbox border (1.4.11)"], ["border-default", "surface-default", 3, "Figma input border (fails 1.4.11)"],
    ["focus-ring", "surface-default", 3, "Focus indicator (2.4.7, 1.4.11)"], ["brand-solid", "surface-default", 3, "Active tab underline, progress"],
    ["success-solid", "surface-default", 3, "Progress bar success"], ["warning-solid", "surface-default", 3, "Progress bar warning"], ["negative-solid", "surface-default", 3, "Progress bar negative"]
  ];
  function contrast() {
    var host = document.getElementById("contrast"); if (!host) return;
    var rows = PAIRS.map(function (p) {
      var f = hex(val("--color-" + p[0])), b = hex(val("--color-" + p[1])); if (!f || !b) return "";
      var r = ratio(f, b), ok = r >= p[2];
      return "<tr><td>" + p[3] + '</td><td><code>' + p[0] + "</code> on <code>" + p[1] + "</code></td><td>" + r.toFixed(2) + ":1</td><td>" + p[2] + ":1</td><td class=\"" + (ok ? "doc-pass" : "doc-fail") + '">' + (ok ? "Pass" : "Fail") + "</td></tr>";
    }).join("");
    host.innerHTML = '<div class="doc-scroll"><table class="doc-table"><thead><tr><th>Use</th><th>Pair</th><th>Ratio</th><th>Needed</th><th>Result</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
  }
  function icons() {
    var host = document.getElementById("icon-grid"); if (!host) return;
    var names = Array.prototype.map.call(document.querySelectorAll("symbol[id^='icon-']"), function (s) { return s.id.slice(5); });
    host.innerHTML = names.map(function (n) {
      return '<button type="button" data-icon="' + n + '" title="Copy name">' + icon(n) + "<span>" + n + "</span></button>";
    }).join("");
    host.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var snippet = '<svg class="lyceum-icon" aria-hidden="true"><use href="{% static \'lyceum/icons/sprite.svg\' %}#icon-' + b.dataset.icon + '"/></svg>';
      if (navigator.clipboard) navigator.clipboard.writeText(snippet);
      b.querySelector("span").textContent = "copied";
      setTimeout(function () { b.querySelector("span").textContent = b.dataset.icon; }, 1200);
    });
  }
  function refreshTokenPages() { swatches(); contrast(); }

  /* ── Small demo behaviours ──────────────────────────────── */
  function demos() {
    // Table: select all + row selection + sorting
    document.querySelectorAll("[data-demo-table]").forEach(function (wrap) {
      var table = wrap.querySelector("table"), all = wrap.querySelector("[data-select-all]");
      var rows = function () { return table.querySelectorAll("tbody tr[data-row]"); };
      function sync() {
        var boxes = Array.prototype.map.call(rows(), function (r) { var c = r.querySelector("input[type=checkbox]"); r.classList.toggle("is-selected", c.checked); r.setAttribute("aria-selected", c.checked); return c.checked; });
        var n = boxes.filter(Boolean).length;
        all.checked = n === boxes.length && n > 0; all.indeterminate = n > 0 && n < boxes.length;
        var info = wrap.parentNode.querySelector("[data-selected-count]"); if (info) info.textContent = n + " selected";
      }
      all.addEventListener("change", function () { rows().forEach(function (r) { r.querySelector("input[type=checkbox]").checked = all.checked; }); sync(); });
      table.addEventListener("change", function (e) { if (e.target !== all) sync(); });
      table.querySelectorAll("th .lyceum-table__sort").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var th = btn.closest("th"), idx = Array.prototype.indexOf.call(th.parentNode.children, th);
          var dir = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
          table.querySelectorAll("th[aria-sort]").forEach(function (h) { h.setAttribute("aria-sort", "none"); var u = h.querySelector("use"); if (u) u.setAttribute("href", "#icon-chevrons-up-down"); });
          th.setAttribute("aria-sort", dir); btn.querySelector("use").setAttribute("href", dir === "ascending" ? "#icon-arrow-up" : "#icon-arrow-down");
          var body = table.tBodies[0], arr = Array.prototype.slice.call(rows());
          arr.sort(function (a, b) {
            var x = a.children[idx].textContent.trim(), y = b.children[idx].textContent.trim(), nx = parseFloat(x), ny = parseFloat(y);
            var c = (!isNaN(nx) && !isNaN(ny)) ? nx - ny : x.localeCompare(y, "cs");
            return dir === "ascending" ? c : -c;
          });
          arr.forEach(function (r) { body.appendChild(r); });
        });
      });
      sync();
    });
    // Table loading toggle
    document.querySelectorAll("[data-toggle-busy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var w = document.querySelector(b.getAttribute("data-toggle-busy")); var on = w.getAttribute("aria-busy") !== "true";
        w.setAttribute("aria-busy", on); b.setAttribute("aria-pressed", on);
      });
    });
    // Pressed toggles (toolbar buttons, segmented buttons)
    document.querySelectorAll("[data-toggle-pressed]").forEach(function (b) {
      b.addEventListener("click", function () { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); });
    });
    document.querySelectorAll("[data-segmented]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      });
    });
    // Editor word count
    document.querySelectorAll("[data-word-count]").forEach(function (ed) {
      var out = ed.parentNode.querySelector("[data-words]");
      function count() { var t = ed.textContent.trim(); out.textContent = (t ? t.split(/\s+/).length : 0) + " words"; }
      ed.addEventListener("input", count); count();
    });
    // Toast triggers
    document.querySelectorAll("[data-toast]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.Lyceum.toast({ message: b.getAttribute("data-message") || "Changes saved successfully", type: b.getAttribute("data-toast"), actionLabel: b.hasAttribute("data-action") ? "Undo" : "", timeout: 5000 });
      });
    });
    // Confirm slider demo feedback
    document.addEventListener("lyceum:confirm", function (e) {
      var out = document.getElementById("slide-log"); if (out) out.textContent = "lyceum:confirm fired at " + new Date().toLocaleTimeString();
    });
    document.querySelectorAll("[data-reset-slide]").forEach(function (b) {
      b.addEventListener("click", function () { document.querySelectorAll(".lyceum-slide-confirm").forEach(function (s) { s.dispatchEvent(new CustomEvent("lyceum:reset")); }); });
    });
    // Prevent demo forms from navigating
    document.querySelectorAll("form[data-demo]").forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); }); });
    // Demo links should not jump
    document.querySelectorAll('.doc-example a[href="#"]').forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); }); });
  }

  function init() {
    try {
      buildShell(); addCode(); swatches(); contrast(); icons(); demos();
      var h1 = document.querySelector("#main h1"); if (h1) document.title = h1.textContent + " · Lyceum design system";
    } finally {
      document.documentElement.classList.remove("doc-booting");   // set by the inline script in each page's <head>
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
