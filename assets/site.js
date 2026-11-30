// Shared UI helpers: segmented control, disclosure rows, scroll reveal.
document.documentElement.classList.add("js");

const ICON = {
  chevron: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  left: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 4L6 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  right: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  external: '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3h7v7M13 3L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  copy: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M11 5V4a1 1 0 00-1-1H4a1 1 0 00-1 1v6a1 1 0 001 1h1" stroke="currentColor" stroke-width="1.5"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.5"/><path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/**
 * Segmented control. The highlighted state lives on a cloned overlay
 * clipped to the active item, so the colour change is one continuous move.
 */
function createSeg(root, labels, { initial = -1, onChange, ariaLabel } = {}) {
  root.classList.add("seg");
  const list = document.createElement("div");
  list.className = "seg-list";
  list.setAttribute("role", "tablist");
  if (ariaLabel) list.setAttribute("aria-label", ariaLabel);
  const overlay = document.createElement("div");
  overlay.className = "seg-list seg-overlay";
  overlay.setAttribute("aria-hidden", "true");

  const buttons = labels.map((label, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "seg-btn";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", "false");
    b.textContent = label;
    b.addEventListener("click", () => select(i));
    list.appendChild(b);
    const ghost = document.createElement("span");
    ghost.className = "seg-btn";
    ghost.textContent = label;
    overlay.appendChild(ghost);
    return b;
  });

  // Arrow keys move between tabs. Keyboard actions do not animate.
  list.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const cur = Math.max(0, buttons.indexOf(document.activeElement));
    const next = (cur + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next].focus();
    select(next, { instant: true });
    e.preventDefault();
  });

  root.append(list, overlay);
  let active = -1;

  function place(instant) {
    if (active < 0) return;
    const b = buttons[active];
    const W = list.offsetWidth;
    const H = list.offsetHeight;
    const t = b.offsetTop;
    const l = b.offsetLeft;
    const r = W - (l + b.offsetWidth);
    const btm = H - (t + b.offsetHeight);
    if (instant) overlay.style.transition = "none";
    overlay.style.clipPath = `inset(${t}px ${r}px ${btm}px ${l}px round 8px)`;
    if (instant) {
      overlay.offsetWidth; // commit before restoring the transition
      overlay.style.transition = "";
    }
    overlay.setAttribute("data-ready", "");
  }

  function select(i, { instant = false, silent = false } = {}) {
    const first = active < 0;
    if (i === active) return;
    active = i;
    buttons.forEach((b, j) => {
      b.setAttribute("aria-selected", String(j === i));
      b.tabIndex = j === i || (i < 0 && j === 0) ? 0 : -1;
    });
    place(instant || first);
    if (!silent && onChange) onChange(i, { instant });
  }

  buttons.forEach((b, j) => (b.tabIndex = j === 0 ? 0 : -1));
  if (initial >= 0) select(initial, { instant: true, silent: true });

  let raf;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => place(true));
  });
  if (document.fonts) document.fonts.ready.then(() => place(true));

  return { select, get active() { return active; } };
}

/**
 * Swap content inside a panel with a short blur crossfade.
 * Rapid calls cancel the stale swap so the panel never shows old content.
 */
function swapContent(el, render, { instant = false } = {}) {
  clearTimeout(el._swapTimer);
  if (instant || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    render();
    el.dataset.state = "in";
    return;
  }
  el.dataset.state = "out";
  el._swapTimer = setTimeout(() => {
    render();
    requestAnimationFrame(() => (el.dataset.state = "in"));
  }, 150);
}

/** Disclosure row markup. `body` is trusted HTML built by the caller. */
function discHTML({ id, meta, title, sub, tag, body, indent }) {
  return `
    <div class="disc" data-open="false">
      <button class="disc-trigger" type="button" aria-expanded="false" aria-controls="${id}">
        ${meta != null ? `<span class="disc-meta">${esc(meta)}</span>` : ""}
        <span class="disc-title">${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ""}</span>
        ${tag ? `<span class="disc-tag">${esc(tag)}</span>` : ""}
        <span class="disc-chev">${ICON.chevron}</span>
      </button>
      <div class="disc-panel" id="${id}" role="region">
        <div class="disc-inner"><div class="disc-body${indent ? " indent" : ""}">${body}</div></div>
      </div>
    </div>`;
}

function bindDiscs(container, { single = false } = {}) {
  container.addEventListener("click", (e) => {
    const trigger = e.target.closest(".disc-trigger");
    if (!trigger || !container.contains(trigger)) return;
    const disc = trigger.parentElement;
    const open = disc.dataset.open !== "true";
    if (single && open) {
      container.querySelectorAll('.disc[data-open="true"]').forEach((d) => {
        d.dataset.open = "false";
        d.querySelector(".disc-trigger").setAttribute("aria-expanded", "false");
      });
    }
    disc.dataset.open = String(open);
    trigger.setAttribute("aria-expanded", String(open));
  });
}

/** Reveal sections once as they scroll into view. */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.setAttribute("data-in", ""));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -80px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/** "Copy email" button that morphs into a confirmation. */
function initCopy(btn, text) {
  let timer;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      window.location.href = `mailto:${text}`;
      return;
    }
    btn.setAttribute("data-copied", "");
    clearTimeout(timer);
    timer = setTimeout(() => btn.removeAttribute("data-copied"), 1800);
  });
}
