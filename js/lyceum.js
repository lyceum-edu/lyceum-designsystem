/*!
 * Lyceum optional behaviours. Plain ES2018, no dependencies, no build step.
 * Everything is progressive enhancement: pages stay usable without it, except
 * the confirmation slider, which needs it.
 * Hooks are data attributes, so it works with HTMX-swapped content (events are delegated).
 *
 *   data-lyceum-open="#dialog-id"   open a <dialog class="lyceum-modal">
 *   data-lyceum-close               close the nearest <dialog>
 *   data-lyceum-dismiss             remove the nearest .lyceum-alert / .lyceum-toast
 *   role="tablist" .lyceum-tabs     roving tabindex, arrow keys, panels via aria-controls
 *   .lyceum-slide-confirm           confirmation slider, fires "lyceum:confirm"
 *   details.lyceum-dropdown         closes on Escape / outside click
 *   Lyceum.toast({ message, type, actionLabel, onAction, timeout })
 */
(function () {
  "use strict";

  /* ── Modal, dismiss ───────────────────────────────────── */
  document.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-lyceum-open]");
    if (opener) {
      var dlg = document.querySelector(opener.getAttribute("data-lyceum-open"));
      if (dlg && dlg.showModal) { dlg.showModal(); }
      return;
    }
    var closer = e.target.closest("[data-lyceum-close]");
    if (closer) { var d = closer.closest("dialog"); if (d) d.close(closer.value || ""); return; }
    var dismiss = e.target.closest("[data-lyceum-dismiss]");
    if (dismiss) {
      var box = dismiss.closest(".lyceum-alert, .lyceum-toast");
      if (box) box.remove();
      return;
    }
    // Click on the backdrop (the dialog element itself) closes the modal.
    if (e.target.matches && e.target.matches("dialog.lyceum-modal")) e.target.close();
    // Dropdowns: close any open one when clicking elsewhere.
    document.querySelectorAll("details.lyceum-dropdown[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll("details.lyceum-dropdown[open]").forEach(function (d) {
        d.removeAttribute("open"); var s = d.querySelector("summary"); if (s) s.focus();
      });
    }
  });

  /* ── Tabs ─────────────────────────────────────────────── */
  function selectTab(tab, focus) {
    var list = tab.closest('[role="tablist"]');
    list.querySelectorAll('[role="tab"]').forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  }
  document.addEventListener("click", function (e) {
    var tab = e.target.closest('[role="tab"]');
    if (tab && !tab.disabled && tab.getAttribute("aria-disabled") !== "true") selectTab(tab, false);
  });
  document.addEventListener("keydown", function (e) {
    var tab = e.target.closest && e.target.closest('[role="tab"]');
    if (!tab) return;
    var tabs = Array.prototype.filter.call(tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]'),
      function (t) { return !t.disabled && t.getAttribute("aria-disabled") !== "true"; });
    var i = tabs.indexOf(tab), n = null;
    if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
    else if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === "Home") n = tabs[0];
    else if (e.key === "End") n = tabs[tabs.length - 1];
    if (n) { e.preventDefault(); selectTab(n, true); }
  });

  /* ── Confirmation slider ──────────────────────────────── */
  function initSlide(root) {
    if (root.__lyceum) return; root.__lyceum = true;
    var handle = root.querySelector(".lyceum-slide-confirm__handle");
    var label = root.querySelector(".lyceum-slide-confirm__label");
    var idle = label.textContent, doneText = root.getAttribute("data-done-label") || "Confirmed";
    var start = 0, track = 0, dragging = false;
    function measure() { track = root.clientWidth - handle.offsetWidth - 8; root.style.setProperty("--slide-track", track); }
    function set(p) { root.style.setProperty("--slide-progress", p); }
    function confirm() {
      if (root.classList.contains("is-confirmed")) return;
      root.classList.add("is-confirmed"); set(1); label.textContent = doneText;
      handle.setAttribute("aria-label", doneText); handle.disabled = true;
      root.dispatchEvent(new CustomEvent("lyceum:confirm", { bubbles: true }));
    }
    function disabled() { return root.getAttribute("aria-disabled") === "true"; }
    handle.addEventListener("pointerdown", function (e) {
      if (disabled() || root.classList.contains("is-confirmed")) return;
      measure(); dragging = true; start = e.clientX; root.classList.add("is-dragging"); handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      set(Math.max(0, Math.min(1, (e.clientX - start) / track)));
    });
    function end(e) {
      if (!dragging) return; dragging = false; root.classList.remove("is-dragging");
      var p = parseFloat(getComputedStyle(root).getPropertyValue("--slide-progress")) || 0;
      if (p >= 0.9) confirm(); else set(0);
    }
    handle.addEventListener("pointerup", end); handle.addEventListener("pointercancel", end);
    // Keyboard / assistive tech alternative (WCAG 2.1.1, 2.5.1): no dragging needed.
    handle.addEventListener("keydown", function (e) {
      if (disabled()) return;
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); measure(); confirm(); }
    });
    root.addEventListener("lyceum:reset", function () {
      root.classList.remove("is-confirmed"); set(0); label.textContent = idle; handle.disabled = false;
      handle.setAttribute("aria-label", idle);
    });
    window.addEventListener("resize", measure); measure();
  }
  function scan(scope) { (scope || document).querySelectorAll(".lyceum-slide-confirm").forEach(initSlide); }
  document.addEventListener("DOMContentLoaded", function () { scan(); });
  document.addEventListener("htmx:afterSwap", function (e) { scan(e.target); });
  if (document.readyState !== "loading") scan();

  /* ── Toast ────────────────────────────────────────────── */
  var icons = { info: "info", success: "circle-check", warning: "triangle-alert", negative: "circle-x" };
  function region() {
    var r = document.querySelector(".lyceum-toast-region");
    if (!r) {
      r = document.createElement("div"); r.className = "lyceum-toast-region";
      r.setAttribute("role", "status"); r.setAttribute("aria-live", "polite"); document.body.appendChild(r);
    }
    return r;
  }
  function svg(name) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "lyceum-icon"); s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS("http://www.w3.org/2000/svg", "use");
    u.setAttribute("href", "#icon-" + name); s.appendChild(u); return s;
  }
  window.Lyceum = window.Lyceum || {};
  window.Lyceum.toast = function (o) {
    o = o || {}; var type = o.type || "info";
    var t = document.createElement("div"); t.className = "lyceum-toast" + (type === "info" ? "" : " lyceum-toast--" + type);
    var ic = svg(icons[type] || "info"); ic.classList.add("lyceum-toast__icon"); t.appendChild(ic);
    var m = document.createElement("span"); m.className = "lyceum-toast__message"; m.textContent = o.message || ""; t.appendChild(m);
    if (o.actionLabel) {
      var a = document.createElement("button"); a.type = "button"; a.className = "lyceum-toast__action"; a.textContent = o.actionLabel;
      a.addEventListener("click", function () { if (o.onAction) o.onAction(); t.remove(); }); t.appendChild(a);
    }
    var c = document.createElement("button"); c.type = "button"; c.className = "lyceum-toast__close";
    c.setAttribute("aria-label", o.closeLabel || "Dismiss"); c.appendChild(svg("x")); c.addEventListener("click", function () { t.remove(); });
    t.appendChild(c); region().appendChild(t);
    if (o.timeout !== 0) setTimeout(function () { t.remove(); }, o.timeout || 6000);
    return t;
  };
})();
