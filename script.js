/* =========================================================
   PORTOFOLIO ZIDNEY — script.js
   Konten diambil dari data.js
   ========================================================= */
SiteContent.ready(() => {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const projectById = (id) => PROJECTS.find((p) => p.id === id);
  const projVideos = (p) => p.videos || (p.video ? [p.video] : []);
  const iconHTML = (key) => {
    const ic = ICONS[key]; if (!ic) return "";
    const inner = ic.img ? `<img src="${ic.img}" alt="" draggable="false">` : ic.svg;
    return `<span class="tool-icon${ic.mono ? " tool-icon--mono" : ""}${ic.svg ? " tool-icon--svg" : ""}" title="${esc(ic.name)}">${inner}</span>`;
  };
  const toolIcon = (t) => `<span class="tool-icons">${t.icons.map(iconHTML).join("")}</span>`;
  const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || id;

  /* ---------- Toast ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2200);
  }

  /* =========================================================
     LOADER
     ========================================================= */
  function runLoader(done) {
    const loader = $("#loader"), countEl = $("#loaderCount"), bar = $("#loaderBar"), word = $("#loaderWord");
    const words = ["Design", "Create", "Inspire"];
    const duration = reduceMotion ? 300 : 2300;
    const start = performance.now();
    let wordIdx = 0;
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const v = Math.round(eased * 100);
      countEl.textContent = String(v).padStart(3, "0");
      bar.style.width = v + "%";
      const target = Math.min(2, Math.floor(eased * 3));
      if (target !== wordIdx) {
        wordIdx = target;
        word.classList.add("is-swap");
        setTimeout(() => { word.textContent = words[wordIdx]; word.classList.remove("is-swap"); }, 250);
      }
      if (t < 1) requestAnimationFrame(frame);
      else setTimeout(() => {
        loader.classList.add("is-done");
        document.body.classList.remove("is-loading");
        done();
        setTimeout(() => loader.remove(), 1200);
      }, 350);
    }
    requestAnimationFrame(frame);
  }

  /* =========================================================
     REVEAL ON SCROLL
     ========================================================= */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  const observeReveals = (root = document) => $$(".reveal:not(.is-in)", root).forEach((el) => revealIO.observe(el));

  /* =========================================================
     THEME
     ========================================================= */
  const root = document.documentElement;
  const themeBtn = $("#themeToggle");
  function applyTheme(t) {
    root.dataset.theme = t;
    $("#themeLabel").textContent = t === "dark" ? "DARK" : "LIGHT";
    $('meta[name="theme-color"]').setAttribute("content", t === "dark" ? "#0a0a0a" : "#f4f3ef");
    try { localStorage.setItem("theme", t); } catch (_) {}
    window.dispatchEvent(new Event("themechange"));
  }
  function toggleTheme(origin) {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (!document.startViewTransition || reduceMotion) return applyTheme(next);
    const r = (origin || themeBtn).getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => applyTheme(next));
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  }
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (_) {}
  applyTheme(savedTheme || "dark");
  themeBtn.addEventListener("click", () => toggleTheme(themeBtn));

  /* =========================================================
     NAV
     ========================================================= */
  const burger = $("#navBurger"), navLinks = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a")) { navLinks.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  });
  const navMap = Object.fromEntries($$("[data-nav]").map((a) => [a.dataset.nav, a]));
  const sectionIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.dataset.section;
      Object.values(navMap).forEach((a) => a.classList.remove("is-active"));
      if (navMap[id]) navMap[id].classList.add("is-active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("[data-section]").forEach((s) => sectionIO.observe(s));

  /* Scroll progress + to top */
  const progress = $("#scrollProgress"), toTop = $("#toTop");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    toTop.classList.toggle("is-visible", scrollY > innerHeight);
  }
  addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* =========================================================
     MODAL MANAGER
     ========================================================= */
  const modalStack = [];
  let lastFocus = null;
  function openModal(el) {
    if (!modalStack.length) lastFocus = document.activeElement;
    el.hidden = false;
    modalStack.push(el);
    document.body.classList.add("no-scroll");
    const f = el.querySelector("input, textarea, .modal__close, button");
    if (f) setTimeout(() => f.focus({ preventScroll: true }), 30);
  }
  function closeModal(el = modalStack[modalStack.length - 1]) {
    if (!el) return;
    el.hidden = true;
    const i = modalStack.indexOf(el);
    if (i > -1) modalStack.splice(i, 1);
    el.querySelectorAll("video").forEach((v) => v.pause());
    if (!modalStack.length) {
      document.body.classList.remove("no-scroll");
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
  }
  $$(".modal, .lightbox").forEach((m) => m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(m); }));

  /* =========================================================
     HERO — rotator, rain, portrait
     ========================================================= */
  const rotator = $("#roleRotator");
  let roleIdx = 0;
  setInterval(() => {
    rotator.classList.add("is-swap");
    setTimeout(() => {
      roleIdx = (roleIdx + 1) % SITE.roles.length;
      rotator.firstElementChild.textContent = SITE.roles[roleIdx];
      rotator.classList.remove("is-swap");
    }, 400);
  }, 2600);

  /* Generic canvas helper: runs only while visible */
  function canvasLoop(canvas, setup, draw, fps = 30) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, visible = false, last = 0, raf = 0, state = {};
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    function resize() {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state = setup(ctx, w, h) || {};
    }
    function tick(now) {
      raf = requestAnimationFrame(tick);
      if (now - last < 1000 / fps) return;
      last = now;
      draw(ctx, w, h, state, now);
    }
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduceMotion) raf = requestAnimationFrame(tick);
      else if (visible) draw(ctx, w, h, state, 0);
    }).observe(canvas);
    new ResizeObserver(resize).observe(canvas);
    addEventListener("themechange", resize);
    return { get size() { return { w, h }; } };
  }
  const rainRGB = () => getComputedStyle(root).getPropertyValue("--rain").trim();
  const bgColor = (a = 1) => {
    const hex = getComputedStyle(root).getPropertyValue("--bg").trim().replace("#", "");
    const n = parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  };

  /* Hero character rain */
  const heroMouse = { x: -999, y: -999 };
  const heroCanvas = $("#heroRain");
  addEventListener("pointermove", (e) => { heroMouse.x = e.clientX; heroMouse.y = e.clientY; }, { passive: true });
  const GLYPHS = "ZIDNEY01アイウエオカキクケコ<>/[]{}=+*#$%&DESIGNCREATE∆◊ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  canvasLoop(heroCanvas, (ctx, w, h) => {
    ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, w, h);
    const size = 14, cols = Math.ceil(w / size);
    return { size, rgb: rainRGB(), trail: bgColor(0.1), drops: Array.from({ length: cols }, () => ({ y: Math.random() * h, v: 0.4 + Math.random() * 0.9 })) };
  }, (ctx, w, h, s) => {
    ctx.fillStyle = s.trail;
    ctx.fillRect(0, 0, w, h);
    ctx.font = `${s.size - 2}px JetBrains Mono, monospace`;
    s.drops.forEach((d, i) => {
      const x = i * s.size, y = d.y;
      const dist = Math.hypot(x - heroMouse.x, y - heroMouse.y);
      const glow = Math.max(0, 1 - dist / 200);
      const a = 0.14 + glow * 0.7 + (Math.random() < 0.025 ? 0.3 : 0);
      ctx.fillStyle = `rgba(${s.rgb}, ${a.toFixed(3)})`;
      ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], x, y);
      d.y += s.size * d.v;
      if (d.y > h + 20 && Math.random() > 0.97) { d.y = -10; d.v = 0.4 + Math.random() * 0.9; }
    });
  }, 22);

  /* Portrait tilt + sketch toggle */
  const portrait = $("#portrait"), pCard = $("#portraitCard");
  function tilt(card, e, strength = 10) {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.style.transform = `rotateY(${(px - 0.5) * strength}deg) rotateX(${(0.5 - py) * strength}deg)`;
    card.style.setProperty("--mx", px * 100 + "%");
    card.style.setProperty("--my", py * 100 + "%");
  }
  if (finePointer) {
    portrait.addEventListener("pointermove", (e) => tilt(pCard, e, 12));
    portrait.addEventListener("pointerleave", () => (pCard.style.transform = ""));
  }
  function toggleSketch() {
    const on = portrait.classList.toggle("is-sketch");
    $("#sketchLabel").textContent = on ? "Sketch mode" : "Color mode";
  }
  portrait.addEventListener("click", toggleSketch);
  portrait.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleSketch(); } });

  /* =========================================================
     WORK
     ========================================================= */
  /* Proyek dibagi per bidang (FIELDS di data.js): Multimedia & TI */
  const workFields = $("#workFields");
  /* coverPlaylist: sampul memutar semua video proyek berurutan sampai selesai, lalu ulang */
  const coverList = (p) => (p.coverPlaylist ? projVideos(p).map((v) => v.src) : []);
  const workCard = (p, i) => `
    <article class="work-card reveal${p.featured ? " work-card--featured" : ""}" data-cat="${p.category}" data-project="${p.id}" tabindex="0" role="button" aria-label="Buka detail ${esc(p.title)}">
      <div class="work-card__media fit" style="--img:url('${p.cover}')">
        ${p.coverVideo || p.coverPlaylist
          ? `<video class="work-card__video" src="${coverList(p)[0] || p.coverVideo}" poster="${p.coverPoster || p.cover}" muted${p.coverPlaylist ? ` data-playlist="${esc(coverList(p).join("|"))}"` : " loop"} playsinline preload="metadata" aria-label="${esc(p.title)}"></video>`
          : !p.cover ? `<span class="work-card__empty mono">Belum ada media</span>`
          : `<img src="${p.cover}" alt="${esc(p.title)}" loading="lazy" draggable="false"${p.coverSlides ? ` class="work-card__slide" data-slides="${esc([...new Set([p.cover, ...p.images.filter((im) => !im.noSlide).map((im) => im.src)])].join("|"))}"` : ""}>`}
        <span class="work-card__badge mono">${p.images.length + projVideos(p).length} media</span>
      </div>
      <div class="work-card__body">
        <span class="work-card__meta mono">${pad(i + 1)} · ${esc(catLabel(p.category))} · ${esc(p.year)}</span>
        <h3 class="work-card__title">${esc(p.title)}</h3>
        <p class="work-card__desc">${esc(p.summary)}</p>
        <div class="work-card__tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="work-card__more"><span>Lihat detail</span><span>→</span></div>
      </div>
    </article>`;
  /* Bidang Multimedia: kartu kategori, masing-masing membuka halaman sendiri (karya.html?k=<id>) */
  const CAT_WIDE = new Set([0, 5]);
  const catCard = (c, i) => {
    const imgs = c.items.filter((it) => !it.video).map((it) => it.src);
    const nVid = c.items.filter((it) => it.video).length;
    const cover = c.coverPoster || imgs[0] || (c.items[0] && c.items[0].poster) || "";
    const meta = [nVid && `${nVid} video`, c.items.length - nVid && `${c.items.length - nVid} foto`].filter(Boolean).join(" · ") || "Belum ada media";
    return `
    <a class="work-card reveal${CAT_WIDE.has(i) ? " work-card--featured" : ""}" href="karya.html?k=${c.id}" aria-label="Buka halaman ${esc(c.title)} ${esc(c.em)}">
      <div class="work-card__media fit" style="--img:url('${cover}')">
        ${c.coverVideo
          ? `<video class="work-card__video" src="${c.coverVideo}" poster="${c.coverPoster || cover}" muted loop playsinline preload="metadata" aria-label="${esc(c.title)} ${esc(c.em)}"></video>`
          : !cover ? `<span class="work-card__empty mono">Belum ada media</span>`
          : `<img src="${cover}" alt="${esc(c.title)} ${esc(c.em)}" loading="lazy" draggable="false"${imgs.length > 1 ? ` class="work-card__slide" data-slides="${esc(imgs.join("|"))}"` : ""}>`}
        <span class="work-card__badge mono">${c.items.length} media</span>
      </div>
      <div class="work-card__body">
        <span class="work-card__meta mono">${pad(i + 1)} · ${meta}</span>
        <h3 class="work-card__title">${esc(c.title)} ${esc(c.em)}</h3>
        <p class="work-card__desc">${esc(c.desc)}</p>
        <div class="work-card__more"><span>Buka halaman</span><span>→</span></div>
      </div>
    </a>`;
  };
  workFields.innerHTML = FIELDS.map((f) => {
    if (f.id === "media") return `
      <div class="work-field" id="field-${f.id}">
        <div class="work-field__head reveal">
          <div>
            <p class="eyebrow mono">Bidang ${esc(f.no)} · ${pad(WORK_PAGES.length)} kategori</p>
            <h3 class="work-field__title">${esc(f.title)} <em>${esc(f.em)}</em></h3>
            <p class="work-field__desc">${esc(f.desc)}</p>
          </div>
        </div>
        <div class="work-grid">${WORK_PAGES.map(catCard).join("")}</div>
      </div>`;
    const list = PROJECTS.filter((p) => f.cats.includes(p.category));
    if (!list.length) return "";
    const cats = CATEGORIES.filter((c) => c.id !== "all" && list.some((p) => p.category === c.id));
    const chips = cats.length > 1
      ? `<div class="chips" role="tablist" aria-label="Filter ${esc(f.title)} ${esc(f.em)}">${[{ id: "all", label: "Semua" }, ...cats].map((c) => {
          const n = c.id === "all" ? list.length : list.filter((p) => p.category === c.id).length;
          return `<button class="chip${c.id === "all" ? " is-active" : ""}" data-filter="${c.id}" role="tab">${esc(c.label)} <small>${pad(n)}</small></button>`;
        }).join("")}</div>`
      : "";
    return `
      <div class="work-field" id="field-${f.id}">
        <div class="work-field__head reveal">
          <div>
            <p class="eyebrow mono">Bidang ${esc(f.no)} · ${pad(list.length)} proyek</p>
            <h3 class="work-field__title">${esc(f.title)} <em>${esc(f.em)}</em></h3>
            <p class="work-field__desc">${esc(f.desc)}</p>
            ${f.note ? `<p class="work-field__note"><span class="work-field__spark" aria-hidden="true">✳</span>${esc(f.note)}</p>` : ""}
          </div>
          ${chips}
        </div>
        <div class="work-grid${list.length === 1 ? " work-grid--solo" : ""}">${list.map(workCard).join("")}</div>
      </div>`;
  }).join("");
  /* Video sampul kartu: putar otomatis (tanpa suara) saat kartu terlihat */
  $$(".work-card__video", workFields).forEach((v) => {
    v.muted = true;
    if (v.dataset.playlist) {
      const list = v.dataset.playlist.split("|");
      let n = 0;
      v.addEventListener("ended", () => {
        n = (n + 1) % list.length;
        v.classList.add("is-switching");
        setTimeout(() => { v.src = list[n]; v.play().catch(() => {}); }, 250);
      });
      v.addEventListener("playing", () => v.classList.remove("is-switching"));
    }
    if (reduceMotion) return;
    new IntersectionObserver(([en]) => { en.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.2 }).observe(v);
  });
  /* coverSlides: sampul gambar berganti otomatis, jeda acak 4–8 detik, hanya saat kartu terlihat */
  if (!reduceMotion) $$(".work-card__slide", workFields).forEach((img) => {
    const list = img.dataset.slides.split("|");
    const media = img.closest(".work-card__media");
    let n = 0, timer = 0, visible = false;
    const next = () => {
      timer = setTimeout(() => {
        n = (n + 1) % list.length;
        /* Crossfade: lapisan baru (gambar + latar blur) muncul perlahan di atas yang lama */
        const src = list[n];
        const layer = document.createElement("div");
        layer.className = "work-card__layer fit";
        layer.style.setProperty("--img", `url('${src}')`);
        const pic = new Image();
        pic.alt = ""; pic.draggable = false;
        layer.appendChild(pic);
        pic.onload = () => {
          media.insertBefore(layer, img.nextSibling);
          requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add("is-in")));
          setTimeout(() => {
            media.style.setProperty("--img", `url('${src}')`);
            img.src = src;
            (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(() => {
              layer.remove();
              if (visible) next();
            });
          }, 1300);
        };
        pic.src = src;
      }, 4000 + Math.random() * 4000);
    };
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      clearTimeout(timer);
      if (visible) next();
    }, { threshold: 0.2 }).observe(img);
  });
  workFields.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    const field = b.closest(".work-field");
    $$(".chip", field).forEach((c) => c.classList.toggle("is-active", c === b));
    const f = b.dataset.filter;
    $$(".work-card", field).forEach((card) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("is-hidden", !show);
      card.classList.toggle("work-card--featured", show && f === "all" && projectById(card.dataset.project).featured);
    });
  });
  workFields.addEventListener("click", (e) => { const c = e.target.closest("[data-project]"); if (c) openProject(c.dataset.project); });
  workFields.addEventListener("keydown", (e) => {
    const c = e.target.closest("[data-project]");
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(c.dataset.project); }
  });

  /* Project modal */
  const pm = { el: $("#projectModal"), items: [], idx: 0, token: 0 };
  /* Media dikelompokkan per bentuk: landscape → portrait → 1:1.
     Rasio dibaca dari thumbnail (poster video / gambarnya) lalu disimpan. */
  const PM_GROUPS = [["l", "Landscape"], ["p", "Portrait"], ["s", "Persegi 1:1"]];
  const PM_PREVIEW = 4;
  const ratioCache = new Map();
  const thumbOf = (it) => (it.video ? it.poster : it.src);
  const measureRatio = (src) => {
    if (!ratioCache.has(src)) ratioCache.set(src, new Promise((res) => {
      const im = new Image();
      im.onload = () => res(im.naturalWidth / im.naturalHeight || 16 / 9);
      im.onerror = () => res(16 / 9);
      im.src = src;
    }));
    return ratioCache.get(src);
  };
  const shapeOf = (r) => (r > 1.1 ? "l" : r < 0.9 ? "p" : "s");
  async function openProject(id) {
    const p = projectById(id); if (!p) return;
    const all = [...projVideos(p).map((v) => ({ ...v, video: true })), ...p.images];
    const token = ++pm.token;
    pm.items = [];
    $("#pmStage").innerHTML = ""; $("#pmCounter").textContent = ""; $("#pmThumbs").innerHTML = "";
    $("#pmPrev").hidden = $("#pmNext").hidden = true;
    $("#pmMeta").textContent = `${catLabel(p.category)} · ${p.year} · ${all.length} media`;
    $("#pmTitle").textContent = p.title;
    $("#pmTags").innerHTML = p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    $("#pmDesc").textContent = p.description;
    $("#pmRoles").innerHTML = p.roles.map((r) => `<li>${esc(r)}</li>`).join("");
    $("#pmFacts").innerHTML = Object.entries(p.facts || {}).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
    $("#pmLinks").innerHTML = (p.links || []).map((l) => `<a class="btn btn--ghost btn--sm" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join("");
    if (pm.el.hidden) openModal(pm.el);
    pm.el.querySelector(".modal__panel").scrollTop = 0;
    const shapes = (await Promise.all(all.map((it) => measureRatio(thumbOf(it))))).map(shapeOf);
    if (token !== pm.token) return;
    $("#pmThumbs").innerHTML = PM_GROUPS.map(([g, label]) => {
      const list = all.filter((_, i) => shapes[i] === g);
      if (!list.length) return "";
      const start = pm.items.length;
      pm.items.push(...list);
      return `<section class="pm__group pm__group--${g}">
        <header class="pm__group-head mono"><span>${label}</span><i></i><span>${pad(list.length)}</span></header>
        <div class="pm__grid">${list.map((it, k) =>
          `<button type="button" data-i="${start + k}" class="${it.video ? "is-video" : ""}${k >= PM_PREVIEW ? " is-extra" : ""}" aria-label="${esc(it.cap || `Media ${start + k + 1}`)}"><img src="${thumbOf(it)}" alt="" loading="lazy" draggable="false"></button>`).join("")}</div>
        ${list.length > PM_PREVIEW ? `<div class="center"><button type="button" class="btn btn--ghost btn--sm pm__more" data-total="${list.length}">Tampilkan semua (${list.length})</button></div>` : ""}
      </section>`;
    }).join("");
    showPm(0);
  }
  function showPm(i) {
    const n = pm.items.length;
    if (!n) return;
    pm.idx = (i + n) % n;
    const it = pm.items[pm.idx];
    $("#pmStage").innerHTML = it.video
      ? `<video src="${it.src}" poster="${it.poster}" controls playsinline muted autoplay loop></video>`
      : `<img src="${it.src}" alt="${esc(it.cap || "")}" draggable="false">`;
    $("#pmCounter").textContent = `${pad(pm.idx + 1)} / ${pad(n)}${it.cap ? " · " + it.cap : ""}`;
    $$("#pmThumbs [data-i]").forEach((b) => b.classList.toggle("is-active", +b.dataset.i === pm.idx));
    const multi = n > 1;
    $("#pmPrev").hidden = !multi; $("#pmNext").hidden = !multi;
  }
  $("#pmPrev").addEventListener("click", () => showPm(pm.idx - 1));
  $("#pmNext").addEventListener("click", () => showPm(pm.idx + 1));
  $("#pmThumbs").addEventListener("click", (e) => {
    const more = e.target.closest(".pm__more");
    if (more) {
      const g = more.closest(".pm__group"), open = g.classList.toggle("is-open");
      more.textContent = open ? "Tampilkan lebih sedikit" : `Tampilkan semua (${more.dataset.total})`;
      if (!open) g.scrollIntoView({ block: "nearest", behavior: "smooth" });
      return;
    }
    const b = e.target.closest("[data-i]"); if (!b) return;
    showPm(+b.dataset.i);
    $(".pm__viewer", pm.el).scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  addSwipe($("#pmStage"), (dir) => showPm(pm.idx + dir));

  /* =========================================================
     TOOLS
     ========================================================= */
  const toolPills = MARQUEE_ICONS.map((k) => `<span class="tool-pill tool-pill--icon" title="${esc(ICONS[k].name)}">${iconHTML(k)}</span>`).join("");
  /* Satu "setengah" lintasan diulang sampai lebih lebar dari layar terlebar (± 3000px),
     lalu digandakan, sehingga geser -50% menyambung tanpa celah. */
  const half = toolPills.repeat(Math.max(2, Math.ceil(3000 / (MARQUEE_ICONS.length * 76))));
  $("#toolMarquee").innerHTML = half + half;
  const toolFilters = $("#toolFilters"), toolGrid = $("#toolGrid");
  toolFilters.innerHTML = TOOL_GROUPS.map((g) => {
    const n = g.id === "all" ? TOOLS.length : TOOLS.filter((t) => t.group === g.id).length;
    return `<button class="chip${g.id === "all" ? " is-active" : ""}" data-filter="${g.id}">${esc(g.label)} <small>${pad(n)}</small></button>`;
  }).join("");
  toolGrid.innerHTML = TOOLS.map((t, i) => `
    <button type="button" class="tool-card reveal" data-group="${t.group}" data-tool="${i}">
      <div class="tool-card__top">${toolIcon(t)}<span class="tool-card__level mono">${esc(t.level)}</span></div>
      <span class="tool-card__meta mono">${esc((TOOL_GROUPS.find((g) => g.id === t.group) || {}).label)} · ${esc(t.years)}</span>
      <h3>${esc(t.name)}</h3>
      <p>${esc(t.desc)}</p>
      <div class="tool-card__foot"><span>${t.projects.length ? `${t.projects.length} proyek terkait` : t.journey ? "Lihat pengalaman" : "Detail"}</span><span>→</span></div>
    </button>`).join("");
  /* Ringkas: 6 kartu di desktop, 3 di HP — sisanya lewat "Tampilkan semua" */
  const toolMore = $("#toolMore"), toolMobile = matchMedia("(max-width: 640px)");
  let toolFilter = "all", toolExpanded = false;
  function renderTools() {
    const limit = toolMobile.matches ? 3 : 6;
    const match = $$(".tool-card", toolGrid).filter((c) => toolFilter === "all" || c.dataset.group === toolFilter);
    const shown = new Set(toolExpanded ? match : match.slice(0, limit));
    $$(".tool-card", toolGrid).forEach((c) => c.classList.toggle("is-hidden", !shown.has(c)));
    toolMore.parentElement.hidden = match.length <= limit;
    toolMore.textContent = toolExpanded ? "Tampilkan lebih sedikit" : `Tampilkan semua (${match.length})`;
  }
  toolFilters.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    $$(".chip", toolFilters).forEach((c) => c.classList.toggle("is-active", c === b));
    toolFilter = b.dataset.filter; toolExpanded = false; renderTools();
  });
  toolMore.addEventListener("click", () => {
    toolExpanded = !toolExpanded; renderTools();
    if (!toolExpanded) $("#tools").scrollIntoView({ behavior: "smooth" });
  });
  toolMobile.addEventListener("change", renderTools);
  renderTools();
  toolGrid.addEventListener("click", (e) => {
    const c = e.target.closest("[data-tool]"); if (!c) return;
    const t = TOOLS[+c.dataset.tool];
    const ji = t.journey ? JOURNEY.findIndex((j) => j.role === t.journey) : -1;
    const jr = JOURNEY[ji];
    $("#tmBody").innerHTML = `
      <div class="tm__head">${toolIcon(t)}<div><p class="mono eyebrow" style="margin:0 0 6px">${esc(t.level)} · ${esc(t.years)}</p><h3>${esc(t.name)}</h3></div></div>
      <p>${esc(t.desc)}</p>
      ${t.projects.length ? `<p class="mono eyebrow" style="margin:22px 0 0">Dipakai di proyek</p>
      <div class="tm__list">${t.projects.map(projectById).filter(Boolean).map((p) => `
        <button type="button" class="tm__item" data-open-project="${p.id}">
          <img src="${p.cover}" alt="" draggable="false"><div><strong>${esc(p.title)}</strong><span>${esc(catLabel(p.category))} · ${esc(p.year)}</span></div><span>↗</span>
        </button>`).join("")}</div>` : ""}
      ${jr ? `<p class="mono eyebrow" style="margin:22px 0 0">Pengalaman terkait</p>
      <div class="tm__list"><button type="button" class="tm__item" data-open-journey="${ji}">
        <img src="${(jr.proofs && jr.proofs[0] && jr.proofs[0].src) || ""}" alt="" draggable="false"><div><strong>${esc(jr.role)}</strong><span>${esc(jr.type)} · ${esc(jr.period)}</span></div><span>↗</span>
      </button></div>` : ""}`;
    openModal($("#toolModal"));
  });
  $("#toolModal").addEventListener("click", (e) => {
    const j = e.target.closest("[data-open-journey]");
    if (j) { closeModal($("#toolModal")); openJourney(+j.dataset.openJourney); return; }
    const b = e.target.closest("[data-open-project]"); if (!b) return;
    closeModal($("#toolModal")); openProject(b.dataset.openProject);
  });

  /* =========================================================
     EXPERTISE ACCORDION
     ========================================================= */
  const acc = $("#accordion");
  acc.innerHTML = EXPERTISE.map((x, i) => {
    const p = projectById(x.project);
    const ji = x.journey ? JOURNEY.findIndex((j) => j.role === x.journey) : -1, jr = JOURNEY[ji];
    const jCover = jr && jr.proofs && jr.proofs[0] ? jr.proofs[0].src : "";
    return `<div class="acc reveal">
      <button type="button" class="acc__head" aria-expanded="false">
        <span class="acc__num mono">${pad(i + 1)}</span>
        <span class="acc__title">${esc(x.title)} <em>${esc(x.accent)}</em></span>
        <span class="acc__tags">${x.tags.map(esc).join("<span>·</span>")}</span>
        <span class="acc__icon" aria-hidden="true">＋</span>
      </button>
      <div class="acc__panel"><div><div class="acc__content">
        <span></span>
        <div><p>${esc(x.desc)}</p><ul>${x.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul></div>
        ${p ? `<button type="button" class="acc__project" data-open-project="${p.id}"><img src="${p.cover}" alt="" loading="lazy" draggable="false"><span><span class="mono">Proyek terkait</span><strong>${esc(p.title)}</strong></span></button>` : ""}
        ${!p && jr ? `<button type="button" class="acc__project" data-open-journey="${ji}"><img src="${jCover}" alt="" loading="lazy" draggable="false"><span><span class="mono">Pengalaman terkait</span><strong>${esc(jr.role)} · ${pad(jr.proofs.length)} video</strong></span></button>` : ""}
      </div></div></div>
    </div>`;
  }).join("");
  acc.addEventListener("click", (e) => {
    const proj = e.target.closest("[data-open-project]");
    if (proj) return openProject(proj.dataset.openProject);
    const jb = e.target.closest("[data-open-journey]");
    if (jb) return openJourney(+jb.dataset.openJourney);
    const head = e.target.closest(".acc__head"); if (!head) return;
    const item = head.parentElement, open = !item.classList.contains("is-open");
    item.classList.toggle("is-open", open); head.setAttribute("aria-expanded", open);
  });
  const expandBtn = $("#expandAll");
  expandBtn.addEventListener("click", () => {
    const items = $$(".acc", acc);
    const openAll = items.some((i) => !i.classList.contains("is-open"));
    items.forEach((i) => { i.classList.toggle("is-open", openAll); $(".acc__head", i).setAttribute("aria-expanded", openAll); });
    expandBtn.textContent = openAll ? "Tutup semua －" : "Buka semua ＋";
  });

  /* =========================================================
     HIGHLIGHTS — stats with count-up
     ========================================================= */
  const designImgs = new Set(PROJECTS.filter((p) => ["design", "brand"].includes(p.category)).flatMap((p) => p.images.map((i) => i.src)));
  const STATS = [
    { tag: "Pondok", num: 3, suffix: " Thn", label: "Tim multimedia", desc: "Dokumentasi, live & sound" },
    { tag: "Karya", num: PROJECTS.length, suffix: "", label: "Proyek & karya", desc: "Aplikasi sampai motion" },
    { tag: "Visual", num: designImgs.size, suffix: "+", label: "Desain visual", desc: "Poster, logo & merch" },
    { tag: "Peran", num: JOURNEY.length, suffix: "", label: "Peran & organisasi", desc: "Pondok, OSIS & kampus" },
  ];
  $("#stats").innerHTML = STATS.map((s, i) => `
    <div class="stat reveal" style="transition-delay:${i * 80}ms">
      <span class="mono"><span>${pad(i + 1)}</span><span>${esc(s.tag)}</span></span>
      <div class="stat__num" data-count="${s.num}" data-suffix="${esc(s.suffix)}">0${esc(s.suffix)}</div>
      <div class="stat__label">${esc(s.label)}</div><p>${esc(s.desc)}</p>
    </div>`).join("");
  const countIO = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target, target = +el.dataset.count, suf = el.dataset.suffix, t0 = performance.now();
    (function step(now) {
      const t = Math.min(1, (now - t0) / 1400);
      el.textContent = pad(Math.round(target * (1 - Math.pow(1 - t, 3)))) + suf;
      if (t < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countIO.observe(el));

  /* =========================================================
     LANYARD — tali karet elastis + ID card
     ========================================================= */
  (function lanyard() {
    const wrap = $("#lanyard"), holder = $("#idHolder"), card = $("#idcard");
    if (!wrap) return;
    const band = $("#strapBand"), shine = $("#strapShine"), text = $("#strapText");
    const TOP = 150;                 // jarak titik gantung di atas container
    const REST = 255, K = 0.22, G = 0.55, DAMP = 0.986, MAX = REST * 1.3;
    let W = wrap.clientWidth, x = W / 2, y = REST + 10, vx = 0, vy = 0, th = 0, om = 0;
    let dragging = false, moved = false, grab = { x: 0, y: 0 }, last = { x: 0, y: 0, t: 0 }, start = { x: 0, y: 0 };
    let raf = 0, running = false, visible = false;

    const local = (e) => { const r = wrap.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top + TOP }; };

    function step() {
      const px = W / 2, py = 0;
      if (!dragging) {
        let dx = x - px, dy = y - py, d = Math.hypot(dx, dy) || 1;
        if (d > REST) { const f = K * (d - REST); vx -= (dx / d) * f; vy -= (dy / d) * f; }
        vy += G; vx *= DAMP; vy *= DAMP; x += vx; y += vy;
        dx = x - px; dy = y - py; d = Math.hypot(dx, dy);
        if (d > MAX) { x = px + (dx / d) * MAX; y = py + (dy / d) * MAX; }
      }
      const target = Math.atan2(-(x - px), Math.max(1, y - py)) + Math.max(-0.5, Math.min(0.5, vx * 0.02));
      om += (target - th) * 0.09; om *= 0.86; th += om;
    }

    function draw() {
      const px = W / 2, py = 0, dx = x - px, dy = y - py, d = Math.hypot(dx, dy) || 1;
      let cx = (px + x) / 2, cy = (py + y) / 2;
      if (d < REST) cy += Math.sqrt(REST * REST - d * d) * 0.55;        // kendur → melengkung ke bawah
      else { cx -= vx * 4; cy -= vy * 2; }                              // tegang → bergetar seperti karet
      const path = `M${px} ${py} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
      const width = 30 * Math.max(0.45, Math.min(1.08, Math.sqrt(REST / d)));
      band.setAttribute("d", path); band.setAttribute("stroke-width", width.toFixed(1));
      shine.setAttribute("d", path); shine.setAttribute("stroke-width", (width * 0.22).toFixed(1));
      text.setAttribute("font-size", Math.max(6, width * 0.29).toFixed(1));
      holder.style.transform = `translate(${(x - holder.offsetWidth / 2).toFixed(1)}px, ${(y - TOP).toFixed(1)}px) rotate(${th.toFixed(4)}rad)`;
    }

    function loop() {
      step(); step(); draw();
      const calm = !dragging && Math.abs(vx) + Math.abs(vy) < 0.02 && Math.abs(om) < 0.0005 && Math.abs(x - W / 2) < 0.5;
      if (calm || !visible) { running = false; return; }
      raf = requestAnimationFrame(loop);
    }
    const kick = () => { if (!running && !reduceMotion) { running = true; raf = requestAnimationFrame(loop); } };

    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduceMotion) { x = W / 2 + 110; y = REST - 20; vx = 0; vy = 0; kick(); }
    }, { threshold: 0.3 }).observe(wrap);
    new ResizeObserver(() => { W = wrap.clientWidth; if (!running) { x = W / 2; y = REST + G / K; } draw(); kick(); }).observe(wrap);

    /* goyang saat halaman di-scroll (inersia) */
    let lastScroll = scrollY;
    addEventListener("scroll", () => {
      const d = scrollY - lastScroll; lastScroll = scrollY;
      if (!visible || dragging || reduceMotion) return;
      const c = Math.max(-6, Math.min(6, d * 0.12));
      vy += c * 0.6; vx += c * 0.55; om += c * 0.004;
      kick();
    }, { passive: true });

    holder.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a")) return;
      const p = local(e);
      dragging = true; moved = false; start = { x: e.clientX, y: e.clientY };
      grab = { x: p.x - x, y: p.y - y }; last = { x: p.x, y: p.y, t: performance.now() };
      holder.setPointerCapture(e.pointerId); holder.classList.add("is-grabbing"); kick();
    });
    holder.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 5) moved = true;
      if (!moved) return;
      const p = local(e), px = W / 2;
      let nx = p.x - grab.x, ny = p.y - grab.y;
      const dx = nx - px, dy = ny, d = Math.hypot(dx, dy);
      if (d > MAX) { nx = px + (dx / d) * MAX; ny = (dy / d) * MAX; }
      vx = (nx - x) * 0.6; vy = (ny - y) * 0.6;
      x = nx; y = ny; last = { x: p.x, y: p.y, t: performance.now() };
    });
    const end = () => {
      if (!dragging) return;
      dragging = false; holder.classList.remove("is-grabbing");
      if (!moved) { card.classList.toggle("is-flipped"); vy += 6; om += 0.04; }
      kick();
    };
    holder.addEventListener("pointerup", end);
    holder.addEventListener("pointercancel", end);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.classList.toggle("is-flipped"); vy += 6; kick(); }
    });
    draw();
  })();

  /* =========================================================
     JOURNEY — kartu bertumpuk saat di-scroll
     Setiap kartu menempel (sticky); kartu berikutnya naik & menimpa,
     kartu sebelumnya sedikit mengecil, meredup, lalu menghilang.
     ========================================================= */
  const jWrap = $("#journey-track"), jPager = $("#journeyPager"), jSection = $("#journey");
  const jTotal = pad(JOURNEY.length);
  const jProofs = (j) => j.proofs || [];
  jWrap.innerHTML = JOURNEY.map((j, i) => `
    <article class="jcard" style="z-index:${i + 1}" data-j="${i}" tabindex="0" role="button" aria-label="${i + 1} dari ${JOURNEY.length}: ${esc(j.role)} — buka detail">
      <div class="jcard__inner">
        <div class="jcard__top mono">
          <span class="jcard__tag">${esc(j.type)}</span><span class="jcard__dot">·</span><span class="jcard__org">${esc(j.org)}</span>
          <span class="jcard__period">${esc(j.period)}</span>
        </div>
        <div class="jcard__body">
          <h3>${esc(j.role)}</h3>
          <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          <div class="jcard__foot mono">
            <span class="jcard__detail">${jProofs(j).length ? `Lihat detail &amp; ${jProofs(j).length} bukti →` : "Lihat detail →"}</span>
            <span>${pad(i + 1)} / ${jTotal} · ${i < JOURNEY.length - 1 ? "Scroll untuk menumpuk ↓" : "Akhir perjalanan"}</span>
          </div>
        </div>
      </div>
    </article>`).join("");
  jPager.innerHTML = `<button type="button" data-step="-1" aria-label="Sebelumnya">←</button>${JOURNEY.map((_, i) => `<button type="button" data-go="${i}">${pad(i + 1)}</button>`).join("")}<button type="button" data-step="1" aria-label="Berikutnya">→</button>`;

  /* Detail perjalanan + bukti (klik kartu) */
  const jModal = $("#journeyModal"), jmBody = $("#jmBody");
  let jmProofs = [];
  function openJourney(i) {
    const j = JOURNEY[i]; if (!j) return;
    jmProofs = jProofs(j);
    jmBody.innerHTML = `
      <p class="mono jm__meta"><span class="jcard__tag">${esc(j.type)}</span> ${esc(j.org)} · ${esc(j.period)}</p>
      <h3 class="jm__title" id="jmTitle">${esc(j.role)}</h3>
      ${j.detail ? `<p class="jm__desc">${esc(j.detail)}</p>` : ""}
      <ul class="jm__points">${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <p class="mono jm__label">Bukti${jmProofs.length ? ` · ${pad(jmProofs.length)}` : ""}</p>
      ${jmProofs.length
        ? `<div class="jm__proofs">${jmProofs.map((p, k) => `
            <button type="button" class="jm__proof" data-proof="${k}" aria-label="Lihat bukti: ${esc(p.cap)}">
              <span class="jm__thumb"><img src="${p.thumb || p.src}"${p.pos || p.fit ? ` style="${p.pos ? `object-position:${esc(p.pos)};` : ""}${p.fit ? `object-fit:${esc(p.fit)};padding:8px;` : ""}"` : ""} alt="${esc(p.cap)}" loading="lazy" draggable="false">${p.video ? `<span class="jm__play" aria-hidden="true">▶</span>` : ""}</span><span class="jm__cap">${esc(p.cap)}</span>
            </button>`).join("")}</div>${j.proofNote ? `<p class="jm__note">${esc(j.proofNote)}</p>` : ""}`
        : `<p class="jm__empty">${esc(j.proofNote || "Belum ada bukti untuk pengalaman ini.")}</p>`}
      ${j.project && projectById(j.project) ? `<button type="button" class="btn btn--ghost btn--sm jm__project" data-open-project="${esc(j.project)}">Buka proyek ${esc(projectById(j.project).title)} →</button>` : ""}`;
    openModal(jModal);
    jModal.querySelector(".modal__panel").scrollTop = 0;
  }
  jmBody.addEventListener("click", (e) => {
    const b = e.target.closest("[data-proof]"); if (b) openLightbox(jmProofs, +b.dataset.proof);
    const p = e.target.closest("[data-open-project]"); if (p) { closeModal(jModal); openProject(p.dataset.openProject); }
  });
  jWrap.addEventListener("click", (e) => { const c = e.target.closest("[data-j]"); if (c) openJourney(+c.dataset.j); });
  jWrap.addEventListener("keydown", (e) => {
    const c = e.target.closest("[data-j]");
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openJourney(+c.dataset.j); }
  });

  const jCards = $$(".jcard", jWrap);
  const jHead = $(".section__head", jSection);
  let jIdx = -1, jStick = 0, jPeek = 0, jRaf = 0, jVisible = false;

  function jMeasure() {
    const desktop = innerWidth > 980;
    jPeek = desktop ? 58 : 46;
    const base = desktop ? 84 + jHead.offsetHeight + 18 : 78;   // judul ikut menempel di desktop
    jSection.style.setProperty("--jtop", base + "px");
    jSection.style.setProperty("--jpeek", jPeek + "px");
    jStick = base + jPeek;
  }
  const jRange = (c) => Math.max(120, c.offsetHeight * 0.9);
  function jRender() {
    jRaf = 0;
    const tops = jCards.map((c) => c.getBoundingClientRect().top);
    // p[i] = seberapa jauh kartu i+1 sudah menimpa kartu i (0..1)
    const p = jCards.map((c, i) => (i === jCards.length - 1 ? 0 : clamp(1 - (tops[i + 1] - jStick) / jRange(c), 0, 1)));
    // saat tumpukan selesai & ikut terscroll ke atas → memudar
    const lift = clamp((jStick - tops[tops.length - 1] - 8) / 220, 0, 1);
    jCards.forEach((c, i) => {
      const covered = p[i], buried = i + 1 < p.length ? p[i + 1] : 0;
      c.style.transform = `translateY(${(-jPeek * covered).toFixed(1)}px) scale(${(1 - 0.035 * covered - 0.035 * buried).toFixed(4)})`;
      c.style.opacity = ((1 - buried) * (1 - lift)).toFixed(3);
      c.style.setProperty("--dim", covered.toFixed(3));
    });
    if (innerWidth > 980) {
      jHead.style.opacity = (1 - lift).toFixed(3);
      jHead.style.visibility = lift >= 1 ? "hidden" : "";
    } else { jHead.style.opacity = ""; jHead.style.visibility = ""; }
    const active = p.reduce((n, v) => n + (v > 0.5 ? 1 : 0), 0);
    if (active !== jIdx) {
      jIdx = active;
      $$("[data-go]", jPager).forEach((b) => b.classList.toggle("is-active", +b.dataset.go === jIdx));
    }
  }
  const jQueue = () => { if (jVisible && !jRaf) jRaf = requestAnimationFrame(jRender); };
  function jScrollTo(i) {
    i = clamp(i, 0, jCards.length - 1);
    const gap = parseFloat(getComputedStyle(jWrap).rowGap) || 0;
    let y = jWrap.getBoundingClientRect().top + scrollY;
    for (let k = 0; k < i; k++) y += jCards[k].offsetHeight + gap;
    // kartu i tepat di posisi menempel
    scrollTo({ top: y - jStick + 4, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  jPager.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    jScrollTo(b.dataset.go ? +b.dataset.go : Math.max(0, jIdx) + +b.dataset.step);
  });
  new IntersectionObserver(([en]) => { jVisible = en.isIntersecting; jQueue(); }, { rootMargin: "200px 0px" }).observe(jSection);
  addEventListener("scroll", jQueue, { passive: true });
  addEventListener("resize", () => { jMeasure(); jQueue(); });
  jMeasure(); jRender();

  /* =========================================================
     LIGHTBOX
     ========================================================= */
  const lb = { el: $("#lightbox"), list: [], idx: 0 };
  function openLightbox(list, idx = 0) { lb.list = list; showLb(idx); if (lb.el.hidden) openModal(lb.el); }
  function showLb(i) {
    const n = lb.list.length; lb.idx = (i + n) % n;
    const it = lb.list[lb.idx];
    const img = $("#lbImg"), vid = $("#lbVid");
    if (it.video) {
      img.hidden = true; vid.hidden = false;
      vid.poster = it.src; vid.src = it.video; vid.play().catch(() => {});
    } else {
      if (!vid.hidden) { vid.pause(); vid.removeAttribute("src"); vid.load(); vid.hidden = true; }
      img.hidden = false;
      img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
      img.src = it.src; img.alt = it.cap || "";
    }
    $("#lbCap").textContent = `${pad(lb.idx + 1)} / ${pad(n)} · ${it.cap || ""}`;
  }
  $("#lbPrev").addEventListener("click", () => showLb(lb.idx - 1));
  $("#lbNext").addEventListener("click", () => showLb(lb.idx + 1));
  addSwipe($(".lightbox__figure"), (dir) => showLb(lb.idx + dir));

  /* =========================================================
     PROOF
     ========================================================= */
  const proofGrid = $("#proofGrid"), proofFilters = $("#proofFilters"), proofMore = $("#proofMore");
  const PROOF_LIMIT = 2;
  let proofFilter = "all", proofExpanded = false;
  proofFilters.innerHTML = PROOF_GROUPS.map((g) => {
    const n = g.id === "all" ? PROOF.length : PROOF.filter((p) => p.group === g.id).length;
    return `<button class="chip${g.id === "all" ? " is-active" : ""}" data-filter="${g.id}">${esc(g.label)} <small>${pad(n)}</small></button>`;
  }).join("");
  proofGrid.innerHTML = PROOF.map((p, i) => `
    <button type="button" class="proof-item" data-proof="${i}" data-group="${p.group}">
      <figure style="margin:0"><img src="${p.src}" alt="${esc(p.cap)}" loading="lazy" draggable="false">
      <figcaption><span>${esc(p.cap)}</span><span class="mono">${esc((PROOF_GROUPS.find((g) => g.id === p.group) || {}).label || "")}</span></figcaption></figure>
    </button>`).join("");
  const visibleProof = () => PROOF.map((p, i) => ({ ...p, i })).filter((p) => proofFilter === "all" || p.group === proofFilter);
  function renderProof() {
    const vis = visibleProof();
    const shown = new Set((proofExpanded ? vis : vis.slice(0, PROOF_LIMIT)).map((p) => p.i));
    $$(".proof-item", proofGrid).forEach((el) => el.classList.toggle("is-hidden", !shown.has(+el.dataset.proof)));
    proofGrid.classList.toggle("is-collapsed", !proofExpanded && vis.length > PROOF_LIMIT);
    proofMore.hidden = vis.length <= PROOF_LIMIT;
    proofMore.textContent = proofExpanded ? "Tampilkan lebih sedikit" : `Tampilkan semua (${vis.length})`;
  }
  proofFilters.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    proofFilter = b.dataset.filter;
    $$(".chip", proofFilters).forEach((c) => c.classList.toggle("is-active", c === b));
    renderProof();
  });
  proofMore.addEventListener("click", () => {
    proofExpanded = !proofExpanded; renderProof();
    if (!proofExpanded) $("#proof").scrollIntoView({ behavior: "smooth" });
  });
  proofGrid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-proof]"); if (!b) return;
    const vis = visibleProof();
    openLightbox(vis, vis.findIndex((p) => p.i === +b.dataset.proof));
  });
  renderProof();

  /* =========================================================
     SERTIFIKAT
     ========================================================= */
  /* Arsip — tiga map: hasil editing (kiri), proyek TI (tengah), sertifikat (kanan).
     Hover: kertas mengipas keluar; klik map: buka semua isinya; klik kertas: buka item itu. */
  const certGrid = $("#certGrid");
  const editItems = [], editSeen = new Set();
  PROJECTS.filter((p) => ["motion", "design", "brand"].includes(p.category)).forEach((p) => {
    projVideos(p).forEach((v) => { if (!editSeen.has(v.src)) { editSeen.add(v.src); editItems.push({ src: v.poster, video: v.src, cap: v.cap }); } });
    p.images.forEach((im) => { if (!editSeen.has(im.src)) { editSeen.add(im.src); editItems.push({ src: im.src, cap: im.cap }); } });
  });
  const editVideos = editItems.filter((it) => it.video).length;
  const editPick = ["drone-idjen", "statik-2026-reveal", "logo-reveal-3d"]
    .map((k) => editItems.findIndex((it) => it.video && it.video.includes(k))).filter((i) => i >= 0);
  const itProjects = PROJECTS.filter((p) => p.category === "app");
  const itItems = itProjects.flatMap((p) => p.images.filter((im) => !im.noSlide)
    .map((im) => ({ src: im.src, cap: `${p.title.split(" — ")[0]} — ${im.cap || ""}` })));
  const certYears = (() => {
    const ys = CERTS.flatMap((c) => (c.date.match(/\d{4}/g) || []).map(Number));
    return ys.length ? `${Math.min(...ys)}–${Math.max(...ys)}` : "";
  })();
  const ARCHIVE = [
    {
      count: editItems.length, label: "Hasil Editing", sub: `${editVideos} video · ${editItems.length - editVideos} gambar`,
      papers: editPick.map((i) => ({ src: editItems[i].src, cap: editItems[i].cap, run: () => openLightbox(editItems, i) })),
      open: () => openLightbox(editItems, 0),
    },
    {
      count: itProjects.length, label: "Proyek TI & Developer", sub: `Aplikasi · ${itItems.length} media`,
      papers: itProjects.map((p) => ({ src: (p.images[0] || {}).src || p.cover, cap: p.title, run: () => openProject(p.id) })),
      open: () => openLightbox(itItems, 0),
    },
    {
      count: CERTS.length, label: "Sertifikat", sub: `${certYears} · ${new Set(CERTS.map((c) => c.org)).size} lembaga`,
      papers: CERTS.map((c, i) => ({ src: c.src, cap: c.cap, run: () => openLightbox(CERTS, i) })),
      open: () => openLightbox(CERTS, 0),
    },
  ];
  certGrid.innerHTML = ARCHIVE.map((f, k) => {
    const n = f.papers.length;
    return `<div class="folder reveal" style="transition-delay:${k * 90}ms">
      <span class="folder__back" aria-hidden="true"></span>
      <span class="folder__papers" style="--step:${n > 3 ? 28 : 40}%;--rot:${n > 3 ? 8 : 11}deg">${f.papers.map((c, j) =>
        `<button type="button" class="folder__paper" data-paper="${k}:${j}" tabindex="-1" style="--o:${(j - (n - 1) / 2).toFixed(2)};--j:${j}" aria-label="Buka: ${esc(c.cap)}"><img src="${c.src}" alt="" loading="lazy" draggable="false"></button>`).join("")}</span>
      <button type="button" class="folder__front" data-folder="${k}" aria-label="Buka map ${esc(f.label)} (${f.count})">
        <span class="folder__count">${f.count}</span>
        <span class="folder__label">${esc(f.label)}</span>
        <span class="folder__sub mono">${esc(f.sub)}</span>
        <span class="folder__dots" aria-hidden="true">···</span>
      </button>
    </div>`;
  }).join("");
  certGrid.addEventListener("click", (e) => {
    /* Lepas fokus supaya map menutup lagi begitu kursor keluar */
    const hit = e.target.closest("[data-paper], [data-folder]"); if (hit && e.detail) hit.blur();
    const paper = e.target.closest("[data-paper]");
    if (paper) { const [k, j] = paper.dataset.paper.split(":").map(Number); ARCHIVE[k].papers[j].run(); return; }
    const front = e.target.closest("[data-folder]"); if (front) ARCHIVE[+front.dataset.folder].open();
  });

  /* =========================================================
     CONTACT — stars, card tilt, copy, form
     ========================================================= */
  canvasLoop($("#contactStars"), (ctx, w, h) => ({
    rgb: rainRGB(),
    stars: Array.from({ length: Math.round((w * h) / 5000) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.2, p: Math.random() * Math.PI * 2, s: 0.5 + Math.random() * 1.5 })),
  }), (ctx, w, h, s, now) => {
    ctx.clearRect(0, 0, w, h);
    s.stars.forEach((st) => {
      const a = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(now / 1000 * st.s + st.p));
      ctx.fillStyle = `rgba(${s.rgb},${a.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
      st.x -= 0.05 * st.s; if (st.x < 0) st.x = w;
    });
  }, 30);

  const cCard = $("#contactCard"), cInner = $(".contact__card-inner");
  if (finePointer) {
    cCard.addEventListener("pointermove", (e) => tilt(cInner, e, 16));
    cCard.addEventListener("pointerleave", () => (cInner.style.transform = ""));
  }

  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); toast("Email disalin ✓"); }
    catch (_) { location.href = `mailto:${b.dataset.copy}`; }
  });

  const form = $("#contactForm"), formModal = $("#formModal");
  $("#formTypes").innerHTML = FORM_TYPES.map((t) => `<button type="button" class="chip" data-type="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join("");
  $("#formTypes").addEventListener("click", (e) => {
    const b = e.target.closest("[data-type]"); if (!b) return;
    const on = b.classList.toggle("is-active"); b.setAttribute("aria-pressed", on);
  });
  form.message.addEventListener("input", () => ($("#msgCount").textContent = `${form.message.value.length} / 1200`));
  $("#openForm").addEventListener("click", () => openModal(formModal));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || "wa";
    const name = form.name.value.trim(), msg = form.message.value.trim(), contact = form.contact.value.trim();
    form.name.classList.toggle("is-invalid", !name);
    form.message.classList.toggle("is-invalid", !msg);
    if (!name || !msg) { toast("Isi nama dan pesan dulu ya"); return; }
    const types = $$("#formTypes .is-active").map((b) => b.dataset.type);
    const text = `Halo Zidney, saya ${name}${contact ? ` (${contact})` : ""}.\n${types.length ? `Kebutuhan: ${types.join(", ")}\n` : ""}\n${msg}`;
    if (via === "wa") window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Kolaborasi — " + name)}&body=${encodeURIComponent(text)}`;
    toast("Membuka " + (via === "wa" ? "WhatsApp…" : "aplikasi email…"));
  });

  /* =========================================================
     COMMAND PALETTE & KEYBOARD
     ========================================================= */
  const SECTIONS = [
    ["home", "Home"], ["work", "Karya pilihan"], ["tools", "Tools & keterampilan"], ["expertise", "Keahlian"],
    ["journey", "Perjalanan"], ["proof", "Bukti kerja"], ["contact", "Kontak"],
  ];
  const go = (id) => document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  const PALETTE = [
    ...SECTIONS.map(([id, label], i) => ({ label, hint: `Bagian · ${i + 1}`, run: () => go(id) })),
    ...PROJECTS.map((p) => ({ label: p.title, hint: "Proyek", run: () => openProject(p.id) })),
    { label: "Ganti tema terang/gelap", hint: "Aksi · T", run: () => toggleTheme() },
    { label: "Kirim pesan", hint: "Aksi", run: () => openModal(formModal) },
    { label: "Putar / jeda musik", hint: "Aksi · M", run: () => toggleMusic() },
    { label: "Salin email", hint: "Aksi", run: () => navigator.clipboard.writeText(SITE.email).then(() => toast("Email disalin ✓")) },
    { label: "Hasil video editing (Drive)", hint: "Link", run: () => window.open(SITE.drive, "_blank", "noopener") },
  ];
  const palette = $("#palette"), pInput = $("#paletteInput"), pList = $("#paletteList");
  let pItems = [], pIdx = 0;
  function renderPalette() {
    const q = pInput.value.toLowerCase().trim();
    pItems = PALETTE.filter((it) => !q || it.label.toLowerCase().includes(q) || it.hint.toLowerCase().includes(q));
    pIdx = Math.min(pIdx, Math.max(0, pItems.length - 1));
    pList.innerHTML = pItems.length
      ? pItems.map((it, i) => `<li role="option" data-i="${i}" class="${i === pIdx ? "is-active" : ""}" aria-selected="${i === pIdx}"><span>${esc(it.label)}</span><span>${esc(it.hint)}</span></li>`).join("")
      : `<li><span>Tidak ditemukan</span><span></span></li>`;
  }
  function openPalette() { pInput.value = ""; pIdx = 0; renderPalette(); openModal(palette); }
  function runPalette(i) { const it = pItems[i]; if (!it) return; closeModal(palette); setTimeout(it.run, 60); }
  pInput.addEventListener("input", () => { pIdx = 0; renderPalette(); });
  pInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); pIdx = (pIdx + 1) % pItems.length; renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); pIdx = (pIdx - 1 + pItems.length) % pItems.length; renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); runPalette(pIdx); }
  });
  pList.addEventListener("click", (e) => { const li = e.target.closest("[data-i]"); if (li) runPalette(+li.dataset.i); });
  $$("[data-open-palette]").forEach((b) => b.addEventListener("click", openPalette));
  $("#kbdHelp").addEventListener("click", () => openModal($("#helpModal")));

  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette.hidden ? openPalette() : closeModal(palette); return; }
    if (e.key === "Escape") { if (modalStack.length) closeModal(); return; }
    const top = modalStack[modalStack.length - 1];
    if (top === pm.el && !typing) {
      if (e.key === "ArrowLeft") showPm(pm.idx - 1);
      if (e.key === "ArrowRight") showPm(pm.idx + 1);
      return;
    }
    if (top === lb.el) {
      if (e.key === "ArrowLeft") showLb(lb.idx - 1);
      if (e.key === "ArrowRight") showLb(lb.idx + 1);
      return;
    }
    if (top || typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "?") openModal($("#helpModal"));
    else if (e.key.toLowerCase() === "t") toggleTheme();
    else if (e.key.toLowerCase() === "m") toggleMusic();
    else if (/^[1-9]$/.test(e.key) && SECTIONS[+e.key - 1]) go(SECTIONS[+e.key - 1][0]);
  });

  /* Focus trap for open modal */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !modalStack.length) return;
    const m = modalStack[modalStack.length - 1];
    const f = $$('button:not([hidden]), a[href], input, textarea, video[controls], [tabindex]:not([tabindex="-1"])', m).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* =========================================================
     PEMUTAR MUSIK — file MP3 lokal (assets/music/), tanpa YouTube
     ========================================================= */
  // Musik tidak pernah diputar otomatis: hanya mulai saat tombol play ditekan.
  const TRACKS = MUSIC.tracks;
  const audio = new Audio();
  audio.preload = "none";
  const mu = { btn: $("#musicPlay"), idx: 0, loaded: -1, playing: false };
  const svg16 = (d) => `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
  /* Diam: ikon not musik. Diputar: animasi bar volume (equalizer) */
  const ICON_PLAY = svg16("M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z");
  const ICON_PAUSE = `<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`;
  const trackName = (i) => `${TRACKS[i].title} — ${TRACKS[i].artist}`;

  function renderPlaying() {
    mu.btn.innerHTML = mu.playing ? ICON_PAUSE : ICON_PLAY;
    mu.btn.setAttribute("aria-label", mu.playing ? "Jeda musik" : "Putar musik");
    mu.btn.setAttribute("aria-pressed", mu.playing);
    mu.btn.title = trackName(mu.idx);
  }
  function playTrack(i) {
    mu.idx = (i + TRACKS.length) % TRACKS.length;
    if (mu.loaded !== mu.idx) { audio.src = MUSIC.folder + TRACKS[mu.idx].file; mu.loaded = mu.idx; }
    audio.play().then(() => toast("♪ " + trackName(mu.idx))).catch(() => {});
    renderPlaying();
  }
  function toggleMusic() {
    if (audio.paused) playTrack(mu.idx);
    else audio.pause();
  }
  audio.addEventListener("play", () => { mu.playing = true; renderPlaying(); });
  audio.addEventListener("pause", () => { mu.playing = false; renderPlaying(); });
  audio.addEventListener("ended", () => playTrack(mu.idx + 1));
  audio.addEventListener("error", () => {
    mu.playing = false; renderPlaying();
    toast(`File lagu belum ada: ${TRACKS[mu.idx].file}`);
  });

  mu.btn.addEventListener("click", toggleMusic);
  renderPlaying();

  /* =========================================================
     UTIL — swipe
     ========================================================= */
  function addSwipe(el, cb) {
    let x0 = null, y0 = 0;
    el.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) cb(dx < 0 ? 1 : -1);
      x0 = null;
    }, { passive: true });
  }

  /* Proteksi ringan: cegah klik kanan / simpan gambar */
  document.addEventListener("contextmenu", (e) => { if (e.target.closest("img, video")) e.preventDefault(); });

  $("#year").textContent = new Date().getFullYear();

  /* ---------- START ---------- */
  runLoader(() => { observeReveals(); onScroll(); });
});
