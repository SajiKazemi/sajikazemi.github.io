// Shared helpers for both pages.
document.documentElement.classList.add("js");

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const ICON = {
  arrow: '<svg class="nudge" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>',
  right: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>',
  left: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>',
  down: '<svg class="nudge-down" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2.5v10M4 9l4 4 4-4M3 14.5h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>',
  close: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.5"/><path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.5"/></svg>',
};

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

/** Swap content with a short blur crossfade. Instant for keyboard or reduced motion. */
function swapContent(el, render, { instant = false } = {}) {
  if (instant || REDUCED) {
    render();
    el.removeAttribute("data-state");
    return;
  }
  clearTimeout(el._swapT);
  el.setAttribute("data-state", "out");
  el._swapT = setTimeout(() => {
    render();
    requestAnimationFrame(() => el.removeAttribute("data-state"));
  }, 170);
}

/** Disclosure rows: .row > .row-trigger + .row-panel. */
function bindRows(container, { single = false } = {}) {
  container.addEventListener("click", (e) => {
    const trigger = e.target.closest(".row-trigger");
    if (!trigger || !container.contains(trigger)) return;
    const row = trigger.closest(".row");
    const open = row.dataset.open !== "true";
    if (single && open) {
      container.querySelectorAll('.row[data-open="true"]').forEach((r) => {
        if (r !== row) setRow(r, false);
      });
    }
    setRow(row, open);
  });
}
function setRow(row, open) {
  row.dataset.open = String(open);
  row.querySelector(".row-trigger").setAttribute("aria-expanded", String(open));
}
function rowHTML({ id, lead, title, body }) {
  return `<div class="row" data-open="false">
    <button class="row-trigger" type="button" aria-expanded="false" aria-controls="${id}">
      <span class="mono-sm">${lead}</span><span class="q">${title}</span><span class="row-plus" aria-hidden="true"></span>
    </button>
    <div class="row-panel" id="${id}"><div class="row-inner"><div class="row-body">${body}</div></div></div>
  </div>`;
}

/** Reveal-on-scroll. Elements fade up once. */
function initReveal(root = document) {
  const els = root.querySelectorAll(".reveal:not([data-in])");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.setAttribute("data-in", ""));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.setAttribute("data-in", "");
        io.unobserve(en.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  els.forEach((el) => io.observe(el));
}

/** Copy-to-clipboard with a label morph. */
function initCopy(btn, text) {
  if (!btn) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      window.location.href = "mailto:" + text;
      return;
    }
    btn.setAttribute("data-copied", "");
    clearTimeout(btn._t);
    btn._t = setTimeout(() => btn.removeAttribute("data-copied"), 1800);
  });
}

function fillSiteLinks() {
  document.querySelectorAll("[data-link]").forEach((a) => {
    const href = window.SITE[a.dataset.link];
    if (href) a.href = href;
  });
}
