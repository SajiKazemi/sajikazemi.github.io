// Home page behaviour.
(() => {
  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("year").textContent = new Date().getFullYear();
  initCopy(document.getElementById("copy-email"), SITE.email);

  /* ─── Intent ─── */
  const panel = document.getElementById("intent-panel");
  createSeg(document.getElementById("intent-seg"), INTENTS.map((i) => i.label), {
    ariaLabel: "Why are you here?",
    onChange(i, { instant }) {
      const it = INTENTS[i];
      swapContent(panel, () => {
        panel.setAttribute("data-filled", "");
        panel.innerHTML = `
          <p class="intent-title">${esc(it.title)} <em>${esc(it.em)}</em></p>
          <p class="prose">${esc(it.body)}</p>
          <div class="actions">
            ${it.actions
              .map(
                (a) =>
                  `<a class="btn${a.primary ? " btn-primary" : ""}" href="${a.href}"${a.external ? ' target="_blank" rel="noopener"' : ""}>${esc(a.text)}${a.external ? ICON.external : ""}</a>`
              )
              .join("")}
          </div>`;
      }, { instant });
    },
  });

  /* ─── Problems ─── */
  const problemList = document.getElementById("problem-list");
  problemList.innerHTML = PROBLEMS.map((p, i) =>
    discHTML({
      id: `problem-${i}`,
      title: p.q,
      tag: p.tag,
      body: `
        <p class="answer">${esc(p.a)}</p>
        <p>${esc(p.eg)}</p>
        <div class="actions">
          <a class="btn" href="${SITE.calendly}" target="_blank" rel="noopener">Sound familiar? Book 20 minutes ${ICON.external}</a>
        </div>`,
    })
  ).join("");
  const problemRows = [...problemList.children];
  problemRows.forEach((row, i) => (row.dataset.stage = PROBLEMS[i].stage));
  bindDiscs(problemList, { single: true });

  const STAGES = ["all", "growth", "early"];
  createSeg(document.getElementById("problem-filter"), ["All", "Growth · 50–500", "Early · <50"], {
    initial: 0,
    ariaLabel: "Filter by company stage",
    onChange(i) {
      const stage = STAGES[i];
      problemRows.forEach((row) => {
        row.hidden = stage !== "all" && row.dataset.stage !== stage;
      });
    },
  });

  /* ─── Testimonial stack ─── */
  const stack = document.getElementById("stack");
  const countEl = document.getElementById("stack-count");
  const n = TESTIMONIALS.length;
  let current = 0;

  const initials = (name) =>
    name.replace(/^Dr\.?\s*/i, "").split(/[ ,]+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  const cards = TESTIMONIALS.map((t, i) => {
    const card = document.createElement("figure");
    card.className = "tcard";
    card.setAttribute("aria-roledescription", "slide");
    card.setAttribute("aria-label", `${i + 1} of ${n}`);
    const idx = t.quote.indexOf(t.highlight);
    const quote =
      idx >= 0
        ? `${esc(t.quote.slice(0, idx))}<mark>${esc(t.highlight)}</mark>${esc(t.quote.slice(idx + t.highlight.length))}`
        : esc(t.quote);
    const avatar = t.photo
      ? `<img class="tcard-avatar" src="${encodeURI("Photos/Recom/" + t.photo)}" alt="" loading="lazy" decoding="async" draggable="false">`
      : `<span class="tcard-avatar">${initials(t.name)}</span>`;
    card.innerHTML = `
      <div class="tcard-body">
        <blockquote class="tcard-quote">“${quote}”</blockquote>
        <figcaption class="tcard-who">
          ${avatar}
          <span>
            <span class="tcard-name">${esc(t.name)}</span><br>
            <span class="tcard-role">${esc(t.role)} · ${esc(t.company)}</span>
          </span>
        </figcaption>
      </div>`;
    const img = card.querySelector("img");
    if (img) {
      img.addEventListener("error", () => {
        const span = document.createElement("span");
        span.className = "tcard-avatar";
        span.textContent = initials(t.name);
        img.replaceWith(span);
      });
    }
    stack.appendChild(card);
    return card;
  });

  function layout() {
    cards.forEach((card, i) => {
      const k = (i - current + n) % n;
      const pos = k <= 2 ? String(k) : k === n - 1 ? "exit" : "back";
      card.dataset.pos = pos;
      card.setAttribute("aria-hidden", String(k !== 0));
    });
    countEl.innerHTML = `<b>${String(current + 1).padStart(2, "0")}</b> / ${n}`;
  }

  function go(dir, { instant = false } = {}) {
    current = (current + dir + n) % n;
    if (instant) cards.forEach((c) => (c.style.transition = "none"));
    layout();
    if (instant) {
      stack.offsetWidth;
      cards.forEach((c) => (c.style.transition = ""));
    }
  }

  // Every card gets the tallest card's height so each one peeks the same amount.
  function sizeStack() {
    cards.forEach((c) => (c.style.height = "auto"));
    const h = Math.max(...cards.map((c) => c.offsetHeight));
    cards.forEach((c) => (c.style.height = `${h}px`));
    stack.style.height = `${h}px`;
  }

  layout();
  sizeStack();
  if (document.fonts) document.fonts.ready.then(sizeStack);
  let resizeRaf;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(sizeStack);
  });

  const prevBtn = document.getElementById("stack-prev");
  const nextBtn = document.getElementById("stack-next");
  prevBtn.innerHTML = ICON.left;
  nextBtn.innerHTML = ICON.right;
  prevBtn.addEventListener("click", () => go(-1));
  nextBtn.addEventListener("click", () => go(1));

  // Keyboard navigation is instant: it is repeated, so animation would only slow it down.
  stack.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { go(1, { instant: true }); e.preventDefault(); }
    if (e.key === "ArrowLeft") { go(-1, { instant: true }); e.preventDefault(); }
  });

  // Drag / flick. The card tracks the pointer 1:1; a fast flick is enough,
  // no need to drag past a threshold.
  let drag = null;
  stack.addEventListener("pointerdown", (e) => {
    if (drag || (e.pointerType === "mouse" && e.button !== 0)) return; // ignore extra touches
    const card = e.target.closest('.tcard[data-pos="0"]');
    if (!card) return;
    drag = { id: e.pointerId, card, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, locked: false };
    card.setPointerCapture(e.pointerId);
  });

  stack.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.locked) {
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
      if (Math.abs(dy) > Math.abs(dx)) { endDrag(e, true); return; } // vertical scroll wins
      drag.locked = true;
      drag.card.style.transition = "none";
      stack.setAttribute("data-dragging", "");
    }
    drag.dx = dx;
    drag.card.style.transform = `translateX(${dx}px) rotate(${dx * 0.04}deg)`;
  });

  function endDrag(e, cancel) {
    if (!drag || e.pointerId !== drag.id) return;
    const { card, dx, t, locked } = drag;
    drag = null;
    stack.removeAttribute("data-dragging");
    if (card.hasPointerCapture(e.pointerId)) card.releasePointerCapture(e.pointerId);
    if (!locked) return;
    const velocity = Math.abs(dx) / Math.max(1, performance.now() - t);
    card.style.transition = "";
    card.style.transform = "";
    if (!cancel && (Math.abs(dx) > 100 || (velocity > 0.11 && Math.abs(dx) > 12))) {
      go(dx < 0 ? 1 : -1);
    }
  }
  stack.addEventListener("pointerup", (e) => endDrag(e, false));
  stack.addEventListener("pointercancel", (e) => endDrag(e, true));

  /* ─── Dimensions ─── */
  const dimText = document.getElementById("dim-text");
  const dimSkills = document.getElementById("dim-skills");
  const skillRows = DIMENSIONS[0].skills.map(() => {
    const row = document.createElement("div");
    row.className = "skill";
    row.innerHTML = `<span class="skill-label swap"></span><span class="skill-track"><span class="skill-fill" style="display:block"></span></span><span class="skill-val"></span>`;
    dimSkills.appendChild(row);
    return row;
  });

  function renderDim(i, { instant = false } = {}) {
    const d = DIMENSIONS[i];
    swapContent(dimText, () => {
      dimText.innerHTML = `
        <p class="dim-desc">${esc(d.desc)}</p>
        <div class="dim-case">
          <p class="k">Case study</p>
          <p class="t">${esc(d.caseTitle)}</p>
          <p class="b">${esc(d.caseBody)}</p>
        </div>`;
    }, { instant });
    // Bars morph between values rather than resetting, so the change reads as a comparison.
    d.skills.forEach(([label, value], j) => {
      const row = skillRows[j];
      const labelEl = row.querySelector(".skill-label");
      const fill = row.querySelector(".skill-fill");
      swapContent(labelEl, () => (labelEl.textContent = label), { instant });
      row.querySelector(".skill-val").textContent = value;
      row.setAttribute("aria-label", `${label}: ${value} out of 5`);
      fill.style.transitionDelay = instant ? "0ms" : `${j * 35}ms`;
      if (instant) fill.style.transition = "none";
      fill.style.transform = `scaleX(${value / 5})`;
      if (instant) { fill.offsetWidth; fill.style.transition = ""; }
    });
  }

  createSeg(document.getElementById("dim-seg"), DIMENSIONS.map((d) => d.label), {
    initial: 0,
    ariaLabel: "Dimension",
    onChange: (i, opts) => renderDim(i, opts),
  });
  renderDim(0, { instant: true });
  skillRows.forEach((r) => {
    const fill = r.querySelector(".skill-fill");
    fill.style.transition = "none";
    fill.style.transform = "scaleX(0)";
    fill.offsetWidth;
    fill.style.transition = "";
  });
  // Fill the bars the first time the section is seen.
  const dimSection = document.getElementById("dimensions");
  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    setTimeout(() => {
      DIMENSIONS[0].skills.forEach(([, v], j) => {
        const fill = skillRows[j].querySelector(".skill-fill");
        fill.style.transitionDelay = `${j * 50}ms`;
        fill.style.transform = `scaleX(${v / 5})`;
      });
    }, reduceMotion() ? 0 : 250);
  }, { rootMargin: "0px 0px -120px 0px" }).observe(dimSection);

  /* ─── Experience ─── */
  const exp = ITEMS.filter((it) => it.type === "Work Experience" && it.org);
  const expList = document.getElementById("experience-list");
  expList.innerHTML = exp.map((it, i) =>
    discHTML({
      id: `exp-${i}`,
      meta: it.short,
      title: it.title,
      sub: [it.org, it.location].filter(Boolean).join(" · "),
      indent: true,
      body: `<p>${esc(it.summary)}</p><div class="chips">${it.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>`,
    })
  ).join("");
  bindDiscs(expList);

  /* ─── Story ─── */
  const storyList = document.getElementById("story-list");
  storyList.innerHTML = STORIES.map((s, i) =>
    discHTML({ id: `story-${i}`, meta: s.meta, title: s.title, indent: true, body: `<p>${esc(s.body)}</p>` })
  ).join("");
  bindDiscs(storyList);

  initReveal();
})();
