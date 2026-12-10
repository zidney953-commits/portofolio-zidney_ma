/* Halaman karya per kategori — karya.html?k=<id> (data: WORK_PAGES di data.js) */
SiteContent.ready(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Tema mengikuti pilihan di beranda */
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t === "light" || t === "dark") root.dataset.theme = t; } catch (_) {}
  $("#themeToggle").addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (_) {}
  });

  const key = new URLSearchParams(location.search).get("k");
  const idx = Math.max(0, WORK_PAGES.findIndex((p) => p.id === key));
  const page = WORK_PAGES[idx];
  const items = page.items;
  const nVid = items.filter((it) => it.video).length;

  document.title = `${page.title} ${page.em} — Karya Zidney`;
  $("#kpEyebrow").textContent = `Karya · ${pad(idx + 1)} / ${pad(WORK_PAGES.length)}`;
  $("#kpTitle").innerHTML = `${esc(page.title)} <em>${esc(page.em)}</em>`;
  $("#kpDesc").textContent = page.desc;
  $("#kpCount").textContent = [nVid && `${nVid} video`, items.length - nVid && `${items.length - nVid} foto`].filter(Boolean).join(" · ");
  $("#kpTabs").innerHTML = WORK_PAGES.map((p, i) =>
    `<a class="chip${i === idx ? " is-active" : ""}" href="karya.html?k=${p.id}"${i === idx ? ' aria-current="page"' : ""}>${esc(p.title)} ${esc(p.em)}</a>`).join("");
  const activeTab = $("#kpTabs .is-active");
  if (activeTab) activeTab.scrollIntoView({ block: "nearest", inline: "center" });

  const prev = WORK_PAGES[(idx - 1 + WORK_PAGES.length) % WORK_PAGES.length];
  const next = WORK_PAGES[(idx + 1) % WORK_PAGES.length];
  $("#kpNext").innerHTML = `
    <a href="karya.html?k=${prev.id}" class="kp-next__link"><span class="mono">← Sebelumnya</span><strong>${esc(prev.title)} <em>${esc(prev.em)}</em></strong></a>
    <a href="karya.html?k=${next.id}" class="kp-next__link kp-next__link--next"><span class="mono">Berikutnya →</span><strong>${esc(next.title)} <em>${esc(next.em)}</em></strong></a>`;

  /* Media dikelompokkan: landscape → portrait → 1:1 (rasio dibaca dari gambar/poster) */
  const thumbOf = (it) => (it.video ? it.poster : it.src);
  const ratio = (src) => new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im.naturalWidth / im.naturalHeight || 16 / 9);
    im.onerror = () => res(16 / 9);
    im.src = src;
  });
  const GROUPS = [["l", "Landscape"], ["p", "Portrait"], ["s", "Persegi 1:1"]];
  let ordered = [];
  Promise.all(items.map((it) => ratio(thumbOf(it)))).then((rs) => {
    const shape = rs.map((r) => (r > 1.1 ? "l" : r < 0.9 ? "p" : "s"));
    $("#kpGroups").innerHTML = GROUPS.map(([g, label]) => {
      const list = items.filter((_, i) => shape[i] === g);
      if (!list.length) return "";
      const start = ordered.length;
      ordered.push(...list);
      return `<section class="pm__group pm__group--${g} kp-group">
        <header class="pm__group-head mono"><span>${label}</span><i></i><span>${pad(list.length)}</span></header>
        <div class="pm__grid">${list.map((it, k) =>
          `<button type="button" data-i="${start + k}" class="kp-item${it.video ? " is-video" : ""}" aria-label="${esc(it.cap)}"><img src="${thumbOf(it)}" alt="" loading="lazy" draggable="false"><span class="kp-item__cap">${esc(it.cap)}</span></button>`).join("")}</div>
      </section>`;
    }).join("");
  });
  $("#kpGroups").addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]"); if (b) openLb(+b.dataset.i);
  });

  /* Lightbox */
  const lb = $("#lightbox"), img = $("#lbImg"), vid = $("#lbVid");
  let cur = 0, lastFocus = null;
  function show(i) {
    const n = ordered.length; cur = (i + n) % n;
    const it = ordered[cur];
    if (it.video) {
      img.hidden = true; vid.hidden = false;
      vid.poster = it.poster; vid.src = it.src; vid.play().catch(() => {});
    } else {
      if (!vid.hidden) { vid.pause(); vid.removeAttribute("src"); vid.load(); vid.hidden = true; }
      img.hidden = false;
      img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
      img.src = it.src; img.alt = it.cap || "";
    }
    $("#lbCap").textContent = `${pad(cur + 1)} / ${pad(n)} · ${it.cap || ""}`;
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    show(i); lb.hidden = false; document.body.classList.add("no-scroll");
    setTimeout(() => $(".modal__close", lb).focus({ preventScroll: true }), 30);
  }
  function closeLb() {
    vid.pause(); vid.removeAttribute("src"); vid.load();
    lb.hidden = true; document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $("#lbPrev").addEventListener("click", () => show(cur - 1));
  $("#lbNext").addEventListener("click", () => show(cur + 1));
  $$("[data-close]", lb).forEach((b) => b.addEventListener("click", closeLb));
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") show(cur - 1);
    else if (e.key === "ArrowRight") show(cur + 1);
  });
  /* Geser di HP */
  let sx = null;
  $(".lightbox__figure").addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  $(".lightbox__figure").addEventListener("touchend", (e) => {
    if (sx == null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });
});
