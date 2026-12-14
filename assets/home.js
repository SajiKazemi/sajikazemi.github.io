// Home page: waveform, proof, problems, lens, case files + dossier, path, dock.
(() => {
  const { SITE, INTENTS, DIMENSIONS, TESTIMONIALS, PROBLEMS, PILLARS, CASES, WORK_FILES, PROBLEM_EVIDENCE, STORIES, ITEMS } = window;
  const $ = (s, r = document) => r.querySelector(s);
  const PILLAR_NAME = Object.fromEntries(PILLARS.map((p) => [p.id, p.name]));
  CASES.forEach((c, i) => (c.no = "C." + pad2(i + 1)));
  const caseBy = Object.fromEntries(CASES.map((c) => [c.slug, c]));

  fillSiteLinks();
  $("#yr").textContent = new Date().getFullYear();
  $("#fact-cases").textContent = CASES.length + " projects";

  /* ─── Visitor router ─── */
  const intentsEl = $("#intents"), intentOut = $("#intent-out");
  intentsEl.innerHTML = INTENTS.map((it, i) => `<button class="chip-btn" type="button" data-i="${i}" aria-pressed="false">${esc(it.label)}</button>`).join("");
  let intent = -1;
  intentsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".chip-btn");
    if (!b) return;
    const i = +b.dataset.i;
    intent = intent === i ? -1 : i;
    intentsEl.querySelectorAll(".chip-btn").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.i === intent)));
    swapContent(intentOut, () => {
      if (intent < 0) { intentOut.innerHTML = ""; return; }
      const it = INTENTS[intent];
      intentOut.innerHTML = `<p><b>${esc(it.title)}</b> <em>${esc(it.em)}</em> ${esc(it.body)}</p>
        <div class="btn-row">${it.actions
          .map((a) => `<a class="btn btn-sm${a.primary ? " btn-ink" : ""}" href="${a.href.replace("#problems", "#help")}"${a.external ? ' target="_blank" rel="noopener"' : ""}>${esc(a.text)}</a>`)
          .join("")}</div>`;
    }, { instant: e.detail === 0 });
  });

  /* ─── Waveform: bars rise toward the pointer on a spring ─── */
  const wave = $("#wave");
  let bars = [];
  function buildWave() {
    const n = Math.max(32, Math.min(120, Math.round(wave.clientWidth / 9)));
    if (n === bars.length) return;
    wave.innerHTML = "";
    bars = Array.from({ length: n }, (_, i) => {
      const t = i / n;
      // A fixed "voice print": layered sines, quiet at the start, loud at the end.
      const base = 0.12 + 0.5 * t * (0.55 + 0.45 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)));
      const el = document.createElement("i");
      el.style.setProperty("--h", base.toFixed(3));
      wave.appendChild(el);
      return { el, base, cur: base, vel: 0, hot: false };
    });
  }
  buildWave();
  window.addEventListener("resize", buildWave);

  if (!REDUCED) {
    let px = -1, raf = 0, idle = 0, visible = true;
    const tick = (time) => {
      raf = 0;
      const rect = wave.getBoundingClientRect();
      const n = bars.length;
      let moving = false;
      bars.forEach((b, i) => {
        const x = (i + 0.5) / n;
        let target = b.base;
        if (px >= 0) {
          const d = Math.abs(x - px) * rect.width;
          const lift = Math.exp(-(d * d) / (2 * 60 * 60));
          target = Math.min(1, b.base + lift * (0.55 + 0.15 * Math.sin(time / 140 + i)));
        } else if (!FINE) {
          target = b.base * (0.85 + 0.15 * Math.sin(time / 600 + i * 0.5));
        }
        // Spring toward target (stiffness 0.12, damping 0.72).
        b.vel = (b.vel + (target - b.cur) * 0.12) * 0.72;
        b.cur += b.vel;
        if (Math.abs(b.vel) > 0.0005 || Math.abs(target - b.cur) > 0.001) moving = true;
        b.el.style.setProperty("--h", b.cur.toFixed(3));
        const hot = px >= 0 && b.cur > b.base + 0.25;
        if (hot !== b.hot) { b.hot = hot; b.el.classList.toggle("hot", hot); }
      });
      if ((moving || px >= 0 || !FINE) && visible) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const hero = $(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = wave.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width;
      clearTimeout(idle);
      idle = setTimeout(() => { px = -1; kick(); }, 1400);
      kick();
    });
    hero.addEventListener("pointerleave", () => { px = -1; kick(); });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }).observe(wave);
    kick();
  }

  /* ─── 01 Proof ─── */
  const ORGS = ["JPMorganChase", "Deloitte", "Amazon Web Services", "Autodesk", "Harvard", "NHS", "Northeastern", "Werfen", "Boston University", "Illinois State"];
  $("#orgs").innerHTML =
    "Recommended by people at " +
    ORGS.map((o) => `<b>${esc(o)}</b>`).join(' <span class="sep">/</span> ') +
    " — and eleven more.";

  const people = $("#people");
  const ind = $(".people-ind", people);
  const initials = (n) => n.replace(/^Dr\.\s*/, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("");
  TESTIMONIALS.forEach((t, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "person";
    b.setAttribute("role", "option");
    b.setAttribute("aria-selected", "false");
    b.innerHTML = `${t.photo ? `<img src="Photos/Recom/${encodeURI(t.photo)}" alt="" loading="lazy" width="28" height="28">` : `<span class="ini">${esc(initials(t.name))}</span>`}
      <span class="n">${esc(t.name.split(",")[0])}</span><span class="c">${esc(t.company)}</span>`;
    b.addEventListener("click", () => showQuote(i));
    people.appendChild(b);
  });
  const personBtns = [...people.querySelectorAll(".person")];
  const quoteEl = $("#quote");
  let qi = -1;
  function renderQuote(t) {
    const hl = esc(t.quote).replace(esc(t.highlight), `<mark>${esc(t.highlight)}</mark>`);
    quoteEl.innerHTML = `<blockquote class="quote">${hl}</blockquote>
      <div class="quote-who">
        <img src="Photos/Recom/${encodeURI(t.photo)}" alt="" width="52" height="52">
        <div><div class="n">${esc(t.name)}</div><div class="r">${esc(t.role)}, ${esc(t.company)}</div></div>
      </div>`;
  }
  function showQuote(i, { instant = false } = {}) {
    i = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
    if (i === qi) return;
    qi = i;
    personBtns.forEach((b, j) => b.setAttribute("aria-selected", String(j === i)));
    const b = personBtns[i];
    ind.style.height = b.offsetHeight + "px";
    ind.style.transform = `translateY(${b.offsetTop}px)`;
    // Keep the active name in view inside the list without moving the page.
    const top = b.offsetTop, bottom = top + b.offsetHeight;
    if (people.scrollHeight > people.clientHeight + 4) {
      if (top < people.scrollTop) people.scrollTo({ top: top - 8, behavior: instant || REDUCED ? "auto" : "smooth" });
      else if (bottom > people.scrollTop + people.clientHeight) people.scrollTo({ top: bottom - people.clientHeight + 8, behavior: instant || REDUCED ? "auto" : "smooth" });
    } else if (people.scrollWidth > people.clientWidth + 4) {
      people.scrollTo({ left: b.offsetLeft - 8, behavior: instant || REDUCED ? "auto" : "smooth" });
    }
    swapContent(quoteEl, () => renderQuote(TESTIMONIALS[i]), { instant });
  }
  $("#q-prev").innerHTML = ICON.left;
  $("#q-next").innerHTML = ICON.right;
  $("#q-prev").addEventListener("click", () => showQuote(qi - 1));
  $("#q-next").addEventListener("click", () => showQuote(qi + 1));
  people.addEventListener("keydown", (e) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    showQuote(qi + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1), { instant: true });
    personBtns[qi].focus();
  });
  showQuote(0, { instant: true });
  window.addEventListener("resize", () => {
    const b = personBtns[qi];
    ind.style.height = b.offsetHeight + "px";
    ind.style.transform = `translateY(${b.offsetTop}px)`;
  });

  /* ─── 02 Problems ─── */
  const caseLink = (slug) => {
    const c = caseBy[slug];
    return c ? `<button class="btn btn-sm" type="button" data-case="${c.slug}">${c.no} · ${esc(c.title)}</button>` : "";
  };
  const groups = [
    { stage: "growth", label: "Growth stage", meta: "50–500 people" },
    { stage: "early", label: "Early stage", meta: "Under 50" },
  ];
  $("#problems").innerHTML = groups
    .map((g) => {
      const rows = PROBLEMS.map((p, i) => ({ p, i }))
        .filter(({ p }) => p.stage === g.stage)
        .map(({ p, i }) =>
          rowHTML({
            id: "prob-" + i,
            lead: pad2(i + 1),
            title: esc(p.q),
            body: `<p class="a">${esc(p.a)}</p><p>${esc(p.eg)}</p>
              <div class="btn-row"><span class="mono-sm" style="align-self:center">Evidence →</span>${(PROBLEM_EVIDENCE[i] || []).map(caseLink).join("")}</div>`,
          })
        )
        .join("");
      return `<div class="reveal"><h3><span class="title">${g.label}</span><span class="mono-sm">${g.meta}</span></h3>${rows}</div>`;
    })
    .join("");
  bindRows($("#problems"));

  /* ─── 03 Lens ─── */
  const pillarsEl = $("#pillars");
  pillarsEl.innerHTML = PILLARS.map((p) => {
    const count = CASES.filter((c) => c.pillars.includes(p.id)).length;
    return `<article class="pillar">
      <span class="mono-sm be">BE · ${esc(p.be)}</span>
      <h3 class="title">${esc(p.name)}</h3>
      <p class="principle">${esc(p.principle)}</p>
      <p>${esc(p.body)}</p>
      ${(() => { const d = DIMENSIONS.find((x) => x.label === p.name); return d ? `<p class="sig"><span class="mono-sm">Signature result</span>${esc(d.caseTitle)}. ${esc(d.caseBody)}</p>` : ""; })()}
      <div class="skills">${p.skills
        .map(
          ([s, v]) => `<div class="skill"><span>${esc(s)}</span><span class="skill-dots" aria-label="${v} of 5">${[1, 2, 3, 4, 5]
            .map((k) => `<i class="${k <= v ? "on" : ""}" style="--dd:${k * 60}ms"></i>`)
            .join("")}</span></div>`
        )
        .join("")}</div>
      <a class="text-link" href="#work" data-filter="${p.id}">${count} case files</a>
    </article>`;
  }).join("");
  const pillarIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.setAttribute("data-in", ""); pillarIO.unobserve(en.target); }
    }),
    { rootMargin: "0px 0px -15% 0px" }
  );
  pillarsEl.querySelectorAll(".skills").forEach((el) => pillarIO.observe(el));

  // Framing experiment
  const FRAMES = {
    discount: {
      sign: `<div class="price display"><s>$17</s>$15</div><div class="label">Pay cash, save $2.</div>`,
      gain: 0.82, loss: 0.12,
      out: "<b>The card price is the anchor.</b> Paying cash feels like winning something, so more people do it.",
    },
    surcharge: {
      sign: `<div class="price display">$15 <span style="font-size:0.5em">+ $2</span></div><div class="label">Card payments add a $2 fee.</div>`,
      gain: 0.1, loss: 0.9,
      out: "<b>The cash price is the anchor.</b> Now the card costs feel like a penalty — and losses sting about twice as much as equal gains.",
    },
  };
  const toggle = $("#frame-toggle");
  const thumb = $(".toggle-thumb", toggle);
  const tBtns = [...toggle.querySelectorAll("button")];
  function setFrame(key, { instant = false } = {}) {
    const f = FRAMES[key];
    tBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.frame === key)));
    const b = tBtns.find((x) => x.dataset.frame === key);
    thumb.style.width = b.offsetWidth + "px";
    thumb.style.transform = `translateX(${b.offsetLeft}px)`;
    $("#f-gain").style.setProperty("--v", f.gain);
    $("#f-loss").style.setProperty("--v", f.loss);
    swapContent($("#sign"), () => ($("#sign").innerHTML = f.sign), { instant });
    swapContent($("#exp-out"), () => ($("#exp-out").innerHTML = f.out), { instant });
  }
  tBtns.forEach((b) => b.addEventListener("click", (e) => setFrame(b.dataset.frame, { instant: e.detail === 0 })));
  setFrame("discount", { instant: true });
  window.addEventListener("resize", () => setFrame(tBtns.find((b) => b.getAttribute("aria-pressed") === "true").dataset.frame, { instant: true }));

  /* ─── 04 Case files ─── */
  const FILTERS = [
    { id: "all", label: "All", test: () => true },
    ...PILLARS.map((p) => ({ id: p.id, label: p.name, test: (c) => c.pillars.includes(p.id) })),
    { id: "behavioral", label: "Behavioral econ", test: (c) => c.behavioral },
    { id: "client", label: "Client work", test: (c) => c.kind === "Client work" },
  ];
  const filtersEl = $("#filters");
  filtersEl.innerHTML = FILTERS.map(
    (f) => `<button class="chip-btn" type="button" data-f="${f.id}" aria-pressed="${f.id === "all"}">${f.label}<sup>${CASES.filter(f.test).length}</sup></button>`
  ).join("");

  const casesEl = $("#cases");
  casesEl.innerHTML = CASES.map((c) => {
    const files = WORK_FILES[c.slug] || { files: [] };
    const pages = files.files.reduce((s, f) => s + (f.pages || 0), 0);
    return `<button class="case" type="button" data-case="${c.slug}">
      <div class="case-top"><span class="mono-sm">${c.no}</span><span class="mono-sm">${esc(c.kind)}${c.year ? " · " + c.year : ""}</span></div>
      <div class="case-cover">
        ${files.cover ? `<img src="${files.cover}" alt="" loading="lazy">` : ""}
        ${c.award ? `<span class="case-badge">${esc(c.award)}</span>` : ""}
        <span class="case-open mono-sm" style="color:var(--paper)">Open file · ${pages} pp</span>
      </div>
      <h3 class="case-title title">${esc(c.title)}</h3>
      <p class="case-ctx">${esc(c.context)}</p>
      <div class="case-tags">${c.pillars.map((p) => `<span class="tag">${PILLAR_NAME[p]}</span>`).join("")}${c.behavioral ? '<span class="tag be">Behavioral econ</span>' : ""}</div>
    </button>`;
  }).join("");
  const caseEls = [...casesEl.querySelectorAll(".case")];
  $("#work-count").textContent = `${CASES.length} files · ${Object.values(WORK_FILES).reduce((s, w) => s + w.files.length, 0)} documents`;

  function applyFilter(id, { scroll = false } = {}) {
    const f = FILTERS.find((x) => x.id === id) || FILTERS[0];
    filtersEl.querySelectorAll(".chip-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === f.id)));
    let k = 0;
    caseEls.forEach((el) => {
      const show = f.test(caseBy[el.dataset.case]);
      el.hidden = !show;
      el.classList.remove("enter");
      if (show && !REDUCED) {
        void el.offsetWidth;
        el.style.setProperty("--sd", Math.min(k++, 8) * 40 + "ms");
        el.classList.add("enter");
      }
    });
    if (scroll) $("#work").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
  }
  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest(".chip-btn");
    if (b) applyFilter(b.dataset.f);
  });
  document.querySelectorAll("[data-filter]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      applyFilter(a.dataset.filter, { scroll: true });
    })
  );

  /* ─── Dossier sheet ─── */
  const sheet = $("#sheet"), scrim = $("#scrim"), body = $("#sheet-body");
  let openSlug = null, lastFocus = null;
  function dossierHTML(c) {
    const w = WORK_FILES[c.slug] || { files: [] };
    const i = CASES.indexOf(c);
    const prev = CASES[(i - 1 + CASES.length) % CASES.length];
    const next = CASES[(i + 1) % CASES.length];
    return `
      ${w.cover ? `<div class="sheet-cover"><img src="${w.cover}" alt="First page of ${esc(c.title)}"></div>` : ""}
      <div class="sheet-meta mono-sm">
        <span>${esc(c.kind)}</span>${c.year ? `<span>${c.year}</span>` : ""}${c.award ? `<span class="accent">${esc(c.award)}</span>` : ""}
        ${c.pillars.map((p) => `<span>${PILLAR_NAME[p]}</span>`).join("")}
      </div>
      <h2 class="title" id="sheet-title">${esc(c.title)}</h2>
      <p class="case-ctx">${esc(c.context)}${c.team ? " · " + esc(c.team) : ""}</p>
      <p class="headline">${esc(c.headline)}</p>
      <div class="prao">
        <div><h4 class="mono-sm">Problem</h4><p>${esc(c.problem)}</p></div>
        <div><h4 class="mono-sm">My role</h4><p>${esc(c.role)}</p></div>
        <div><h4 class="mono-sm">Approach</h4><p>${esc(c.approach)}</p></div>
        <div><h4 class="mono-sm">Outcome</h4><p>${esc(c.outcome)}</p></div>
      </div>
      <div class="lens-note"><div class="mono">Through the lens</div><p>${esc(c.be)}</p></div>
      <div class="files">
        ${w.files
          .map(
            (f) => `<a class="file" href="${encodeURI(f.href)}" target="_blank" rel="noopener">
              <span><b>${esc(f.label)}</b> <span class="mono-sm">${f.pages ? f.pages + " pages · " : ""}${f.mb} MB${f.href.endsWith(".zip") ? " · zip" : " · PDF"}</span></span>${ICON.arrow}</a>`
          )
          .join("")}
      </div>
      ${c.note ? `<p class="fineprint">${esc(c.note)}</p>` : ""}
      <div class="sheet-nav">
        <button type="button" data-go="${prev.slug}"><span class="mono-sm">← ${prev.no}</span><span class="t">${esc(prev.title)}</span></button>
        <button type="button" data-go="${next.slug}"><span class="mono-sm">${next.no} →</span><span class="t">${esc(next.title)}</span></button>
      </div>`;
  }
  function openCase(slug, { push = true } = {}) {
    const c = caseBy[slug];
    if (!c) return;
    const wasOpen = !!openSlug;
    openSlug = slug;
    $("#sheet-no").textContent = `Case file ${c.no} / ${pad2(CASES.length)}`;
    const render = () => { body.innerHTML = dossierHTML(c); body.scrollTop = 0; };
    if (wasOpen) swapContent(body, render);
    else render();
    if (!wasOpen) {
      lastFocus = document.activeElement;
      sheet.style.transform = "";
      sheet.removeAttribute("inert");
      sheet.setAttribute("data-open", "");
      scrim.setAttribute("data-open", "");
      document.documentElement.classList.add("locked");
      document.getElementById("dock").setAttribute("data-hidden", "");
      setTimeout(() => $("#sheet-close").focus({ preventScroll: true }), 50);
    }
    if (push) history.replaceState(null, "", "#" + slug);
  }
  function closeCase() {
    if (!openSlug) return;
    openSlug = null;
    sheet.style.transform = "";
    sheet.removeAttribute("data-open");
    scrim.removeAttribute("data-open");
    sheet.setAttribute("inert", "");
    document.documentElement.classList.remove("locked");
    window.dispatchEvent(new Event("scroll"));
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-case]");
    if (t) { openCase(t.dataset.case); return; }
    const g = e.target.closest("[data-go]");
    if (g) openCase(g.dataset.go);
  });
  $("#sheet-close").addEventListener("click", closeCase);
  scrim.addEventListener("click", closeCase);
  document.addEventListener("keydown", (e) => {
    if (!openSlug) return;
    if (e.key === "Escape") closeCase();
    if (e.key === "Tab") {
      const f = [...sheet.querySelectorAll("a[href], button")].filter((x) => x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  const fromHash = () => {
    const slug = location.hash.slice(1);
    if (caseBy[slug]) openCase(slug, { push: false });
  };
  fromHash();
  window.addEventListener("hashchange", fromHash);

  // Drag the bottom sheet down to dismiss (mobile). Velocity decides.
  (() => {
    const handle = $(".sheet-bar");
    let startY = 0, startT = 0, dy = 0, dragging = false;
    handle.addEventListener("pointerdown", (e) => {
      if (!matchMedia("(max-width: 720px)").matches || e.target.closest("button")) return;
      dragging = true; startY = e.clientY; startT = performance.now(); dy = 0;
      handle.setPointerCapture(e.pointerId);
      sheet.style.transition = "none";
    });
    handle.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dy = Math.max(0, e.clientY - startY);
      sheet.style.transform = `translateY(${dy}px)`;
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      sheet.style.transition = "";
      const v = dy / Math.max(1, performance.now() - startT);
      if (dy > sheet.offsetHeight * 0.3 || v > 0.11) {
        sheet.style.transform = "";
        closeCase();
      } else {
        sheet.style.transform = "";
      }
    };
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  })();

  /* ─── 05 Path ─── */
  const roles = ITEMS.filter((it) => it.type === "Work Experience");
  const rolesEl = $("#roles");
  rolesEl.innerHTML = roles
    .map(
      (r, i) => `<article class="role" data-i="${i}">
        <h3 class="title">${esc(r.title)}</h3><span class="when mono-sm">${esc(r.date)}</span>
        ${r.org ? `<div class="org">${esc(r.org)}${r.location ? " · " + esc(r.location) : ""}</div>` : ""}
        <p>${esc(r.summary)}</p>
        <div class="case-tags">${r.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </article>`
    )
    .join("");
  const roleEls = [...rolesEl.querySelectorAll(".role")];
  const yEl = $("#path-y"), whereEl = $("#path-where");
  let activeRole = -1;
  function setRole(i) {
    if (i === activeRole) return;
    activeRole = i;
    roleEls.forEach((el, j) => el.toggleAttribute("data-active", j === i));
    const r = roles[i];
    const year = (r.date.match(/\d{4}/g) || [""])[0];
    const now = /Present/.test(r.date);
    swapContent(yEl, () => (yEl.innerHTML = `<span>${year}</span>`));
    swapContent(whereEl, () => (whereEl.textContent = (r.org || r.title) + (now ? " — now" : "")));
  }
  setRole(0);
  const roleIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setRole(+en.target.dataset.i); });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  roleEls.forEach((el) => roleIO.observe(el));

  /* ─── 06 Story ─── */
  $("#stories").innerHTML = STORIES.map((s, i) =>
    rowHTML({ id: "story-" + i, lead: esc(s.meta), title: esc(s.title), body: `<p>${esc(s.body)}</p>` })
  ).join("");
  bindRows($("#stories"), { single: true });

  /* ─── 07 Contact ─── */
  initCopy($("#copy-email"), SITE.email);

  /* ─── Dock: shows after the hero; clip-path highlight follows the section ─── */
  const dock = $("#dock");
  const links = [...$("#dock-list").querySelectorAll("a")];
  const overlay = $(".dock-overlay");
  const sections = links.map((a) => $(a.getAttribute("href")));
  let activeSec = -2;
  function highlight(i) {
    if (i === activeSec) return;
    activeSec = i;
    if (i < 0) {
      overlay.style.clipPath = "inset(4px 100% 4px 4px round 999px)";
      return;
    }
    const a = links[i], w = overlay.offsetWidth;
    const l = a.offsetLeft, r = w - (a.offsetLeft + a.offsetWidth);
    overlay.style.clipPath = `inset(4px ${r}px 4px ${l}px round 999px)`;
  }
  const hero = $(".hero");
  const onScroll = () => {
    const y = window.innerHeight * 0.4;
    const pastHero = hero.getBoundingClientRect().bottom < window.innerHeight * 0.5;
    const nearEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    dock.toggleAttribute("data-hidden", !pastHero || !!openSlug);
    let idx = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= y) idx = i; });
    if (nearEnd) idx = sections.length - 1;
    highlight(idx);
  };
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; onScroll(); });
  }, { passive: true });
  window.addEventListener("resize", () => { activeSec = -2; onScroll(); });
  onScroll();

  initReveal();
})();
