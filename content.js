/* =========================================================
   KONTEN DARI FIRESTORE
   Data bawaan ada di data.js. Kalau pemilik sudah menyimpan
   perubahan lewat panel edit, isinya (dokumen site/content)
   dibaca di sini lalu menimpa data bawaan sebelum halaman dirender.
   ========================================================= */
const SiteContent = (() => {
  "use strict";
  const cfg = (typeof SITE_CONFIG !== "undefined" && SITE_CONFIG) || {};
  const fb = cfg.firebase || {};
  const enabled = !!(fb.apiKey && fb.projectId);
  const CACHE = "siteContent";
  const docUrl = () =>
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(fb.projectId)}/databases/(default)/documents/site/content`;

  /* Kunci pengenal pengalaman (JOURNEY bawaan tidak punya id) */
  const journeyKey = (j) => j.id || `${j.role}|${j.period}`;
  const pick = (src, keys) => Object.fromEntries(keys.filter((k) => src[k] !== undefined).map((k) => [k, src[k]]));
  const arr = (v) => (Array.isArray(v) ? v : []);

  /* Susun ulang daftar sesuai urutan dari panel edit. Kunci yang tidak ada
     di data bawaan = kategori/item baru yang dibuat lewat panel (make). */
  function reorder(list, order, keyOf, make) {
    if (!Array.isArray(order)) return;
    const byKey = new Map(list.map((x) => [keyOf(x), x]));
    const out = order.map((k) => byKey.get(k) || make(k)).filter(Boolean);
    list.splice(0, list.length, ...out);
  }
  /* Sampul proyek baru: foto pertama, atau poster video pertama */
  const firstCover = (p) => (arr(p.images)[0] || {}).src || (arr(p.videos)[0] || {}).poster || "";

  function apply(o) {
    /* id tetap untuk tiap pengalaman, supaya kuncinya tidak berubah walau peran/periode diedit */
    JOURNEY.forEach((j) => { j.id = journeyKey(j); });
    if (!o || typeof o !== "object") return;

    const pages = o.pages || {};
    WORK_PAGES.forEach((p) => {
      const x = pages[p.id]; if (!x) return;
      Object.assign(p, pick(x, ["title", "em", "desc", "items"]));
      /* Video sampul ikut berganti kalau video lamanya sudah dihapus */
      if (p.coverVideo && !p.items.some((it) => it.video && it.src === p.coverVideo)) {
        const v = p.items.find((it) => it.video);
        if (v) { p.coverVideo = v.src; p.coverPoster = v.poster; } else { delete p.coverVideo; delete p.coverPoster; }
      }
    });
    reorder(WORK_PAGES, o.pageOrder, (p) => p.id, (id) => {
      const x = pages[id]; if (!x) return null;
      const p = { id, title: x.title || "Kategori", em: x.em || "baru", desc: x.desc || "", items: arr(x.items) };
      const v = p.items.find((it) => it.video);
      if (v) { p.coverVideo = v.src; p.coverPoster = v.poster; }
      return p;
    });

    const projects = o.projects || {};
    PROJECTS.forEach((p) => {
      const x = projects[p.id]; if (!x) return;
      Object.assign(p, pick(x, ["title", "summary", "description", "images", "videos", "year", "category", "tags", "roles"]));
    });
    reorder(PROJECTS, o.projectOrder, (p) => p.id, (id) => {
      const x = projects[id]; if (!x) return null;
      const p = {
        id, title: x.title || "Proyek baru", category: x.category || "app", year: x.year || "",
        summary: x.summary || "", description: x.description || "",
        roles: arr(x.roles), tags: arr(x.tags), facts: {}, links: [],
        images: arr(x.images), videos: arr(x.videos),
      };
      p.cover = firstCover(p);
      return p;
    });

    const journey = o.journey || {};
    JOURNEY.forEach((j) => {
      const x = journey[j.id]; if (!x) return;
      Object.assign(j, pick(x, ["role", "org", "period", "detail", "proofs", "type", "points"]));
    });
    reorder(JOURNEY, o.journeyOrder, (j) => j.id, (id) => {
      const x = journey[id]; if (!x) return null;
      return {
        id, type: x.type || "Pengalaman", org: x.org || "", role: x.role || "Pengalaman baru", period: x.period || "",
        points: arr(x.points), detail: x.detail || "", proofs: arr(x.proofs),
      };
    });

    if (Array.isArray(o.proofGroups) && o.proofGroups.length) {
      PROOF_GROUPS.splice(0, PROOF_GROUPS.length, { id: "all", label: "Semua" }, ...o.proofGroups);
    }
    if (Array.isArray(o.proof)) PROOF.splice(0, PROOF.length, ...o.proof);
    if (Array.isArray(o.certs)) CERTS.splice(0, CERTS.length, ...o.certs);
  }

  const readCache = () => { try { return JSON.parse(localStorage.getItem(CACHE)); } catch (_) { return null; } };
  const writeCache = (o) => { try { o ? localStorage.setItem(CACHE, JSON.stringify(o)) : localStorage.removeItem(CACHE); } catch (_) {} };

  /* Jalankan cb setelah konten siap (maks. ~3,5 detik menunggu jaringan) */
  function ready(cb) {
    if (!enabled) { cb(); return; }
    let done = false;
    const finish = (o) => {
      if (done) return; done = true;
      try { apply(o); } catch (e) { console.warn("Konten Firestore gagal diterapkan:", e); }
      cb();
    };
    setTimeout(() => finish(readCache()), 3500);
    fetch(`${docUrl()}?key=${encodeURIComponent(fb.apiKey)}`, { cache: "no-store" })
      .then((r) => (r.status === 404 ? null : r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((j) => {
        const raw = j && j.fields && j.fields.json && j.fields.json.stringValue;
        const o = raw ? JSON.parse(raw) : null;
        writeCache(o);
        finish(o);
      })
      .catch(() => finish(readCache()));
  }

  return { enabled, cfg, docUrl, journeyKey, ready, writeCache };
})();
