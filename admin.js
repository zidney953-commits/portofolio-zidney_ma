/* =========================================================
   PANEL EDIT — hanya untuk pemilik portofolio
   Login email + password (Firebase Auth), simpan ke Firestore (site/content),
   upload foto & video ke Cloudinary.
   SDK Firebase hanya dimuat saat tombol Login diklik
   (atau kalau sebelumnya sudah login), jadi pengunjung biasa
   tidak ikut memuatnya.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cfg = SiteContent.cfg;
  const fbCfg = cfg.firebase || {};
  const cl = cfg.cloudinary || {};
  const ADMIN = String(cfg.adminEmail || "").toLowerCase();
  const SDK = "https://www.gstatic.com/firebasejs/13.4.0";
  const FLAG = "zAdmin";
  const MAX_UPLOAD = 100 * 1024 * 1024; /* batas upload Cloudinary paket gratis */

  const btn = $("#adminLogin");
  if (!btn) return;

  /* ---------- Toast kecil ---------- */
  let tt;
  function toast(msg, ms = 2600) {
    const el = $("#toast"); if (!el) return alert(msg);
    el.textContent = msg; el.classList.add("is-show");
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove("is-show"), ms);
  }

  /* ---------- Firebase Auth (email + password) ---------- */
  let fb = null, user = null;
  async function loadFirebase() {
    if (fb) return fb;
    const [{ initializeApp }, auth] = await Promise.all([
      import(`${SDK}/firebase-app.js`),
      import(`${SDK}/firebase-auth.js`),
    ]);
    const app = initializeApp(fbCfg);
    const a = auth.getAuth(app);
    a.languageCode = "id"; /* email reset & verifikasi dalam Bahasa Indonesia */
    fb = { auth: a, mod: auth };
    auth.onAuthStateChanged(a, (u) => setUser(u));
    return fb;
  }
  /* Link di email langsung diarahkan ke website ini (bukan halaman bawaan Firebase).
     Template email Firebase terkunci untuk project ini, jadi pengalihan diatur dari sini. */
  const linkSettings = () => ({ url: location.origin + location.pathname, handleCodeInApp: true });
  const isAdmin = (u) => !!u && String(u.email || "").toLowerCase() === ADMIN;

  function setUser(u) {
    if (u && !isAdmin(u)) {
      fb.mod.signOut(fb.auth);
      toast("Akun ini tidak punya akses edit.");
      u = null;
    }
    user = u;
    try { u ? localStorage.setItem(FLAG, "1") : localStorage.removeItem(FLAG); } catch (_) {}
    btn.textContent = u ? "Panel edit" : "Login";
    btn.classList.toggle("is-admin", !!u);
  }

  const AUTH_MSG = {
    "auth/invalid-credential": "Email atau password salah.",
    "auth/wrong-password": "Email atau password salah.",
    "auth/user-not-found": "Email atau password salah.",
    "auth/invalid-email": "Format email tidak valid.",
    "auth/missing-password": "Password belum diisi.",
    "auth/too-many-requests": "Terlalu banyak percobaan. Tunggu sebentar atau pakai Lupa password.",
    "auth/network-request-failed": "Koneksi internet bermasalah.",
    "auth/operation-not-allowed": "Login email/password belum diaktifkan di Firebase.",
    "auth/user-disabled": "Akun ini sedang dinonaktifkan.",
    "auth/weak-password": "Password baru minimal 6 karakter.",
    "auth/requires-recent-login": "Demi keamanan, keluar lalu login lagi sebelum ganti sandi.",
    "auth/expired-action-code": "Link ini sudah kedaluwarsa. Minta link baru lewat \"Lupa password?\".",
    "auth/invalid-action-code": "Link ini sudah dipakai atau tidak valid. Minta link baru lewat \"Lupa password?\".",
  };
  const authMsg = (e) => AUTH_MSG[e && e.code] || `Terjadi kesalahan (${(e && (e.code || e.message)) || "?"}).`;

  /* ---------- Jendela login ---------- */
  let loginBox = null;
  function openLogin() {
    if (!SiteContent.enabled) { toast("Firebase belum diatur di site-config.js"); return; }
    if (!loginBox) {
      loginBox = document.createElement("div");
      loginBox.className = "adm adm--login";
      loginBox.hidden = true;
      loginBox.setAttribute("role", "dialog");
      loginBox.setAttribute("aria-modal", "true");
      loginBox.setAttribute("aria-labelledby", "admLoginTitle");
      loginBox.innerHTML = `
        <div class="adm__backdrop" data-login-close></div>
        <form class="adm__login" novalidate>
          <button type="button" class="adm__x" data-login-close aria-label="Tutup">✕</button>
          <p class="mono adm__eyebrow">Khusus pemilik</p>
          <h3 id="admLoginTitle" class="adm__title">Masuk ke <em>panel edit</em></h3>
          <label class="adm__field">Email<input name="email" type="email" autocomplete="username" required></label>
          <label class="adm__field">Password
            <span class="adm__pass"><input name="password" type="password" autocomplete="current-password" required><button type="button" data-login-eye aria-label="Tampilkan password">Lihat</button></span>
          </label>
          <p class="adm__msg" role="alert" hidden></p>
          <button type="submit" class="btn btn--solid adm__submit">Masuk</button>
          <button type="button" class="adm__forgot" data-login-forgot>Lupa password?</button>
        </form>`;
      document.body.appendChild(loginBox);
      const form = $("form", loginBox);
      loginBox.addEventListener("click", (e) => {
        if (e.target.closest("[data-login-close]")) closeLogin();
        else if (e.target.closest("[data-login-eye]")) {
          const show = form.password.type === "password";
          form.password.type = show ? "text" : "password";
          e.target.textContent = show ? "Tutup" : "Lihat";
        } else if (e.target.closest("[data-login-forgot]")) forgot(e.target.closest("button"));
      });
      form.addEventListener("submit", (e) => { e.preventDefault(); doLogin(form); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && loginBox && !loginBox.hidden) { e.stopPropagation(); closeLogin(); } }, true);
    }
    loginMsg("");
    loginBox.hidden = false;
    document.body.classList.add("adm-open");
    loadFirebase().catch(() => loginMsg("Gagal memuat Firebase. Cek koneksi internet.", true));
    setTimeout(() => $("form", loginBox).email.focus(), 50);
  }
  function closeLogin() {
    if (!loginBox) return;
    loginBox.hidden = true;
    $("form", loginBox).reset();
    document.body.classList.remove("adm-open");
  }
  function loginMsg(text, isError) {
    const m = $(".adm__msg", loginBox);
    m.hidden = !text; m.textContent = text || "";
    m.classList.toggle("is-error", !!isError);
  }
  async function doLogin(form) {
    const email = form.email.value.trim().toLowerCase();
    const pass = form.password.value;
    if (email !== ADMIN) { loginMsg("Email ini tidak punya akses edit.", true); return; }
    if (!pass) { loginMsg("Password belum diisi.", true); return; }
    const sub = $(".adm__submit", form);
    sub.disabled = true; sub.textContent = "Memeriksa…";
    try {
      const { auth, mod } = await loadFirebase();
      const res = await mod.signInWithEmailAndPassword(auth, email, pass);
      setUser(res.user);
      closeLogin();
      toast("Login berhasil ✓");
      openPanel();
    } catch (e) {
      const wrongPass = ["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found"].includes(e && e.code);
      loginMsg(wrongPass ? `${authMsg(e)} Kalau lupa, klik "Lupa password?" di bawah.` : authMsg(e), true);
      $(".adm__forgot", form).classList.toggle("is-hint", wrongPass);
      form.password.select();
    } finally { sub.disabled = false; sub.textContent = "Masuk"; }
  }
  async function forgot(b) {
    b.disabled = true;
    try {
      const { auth, mod } = await loadFirebase();
      await mod.sendPasswordResetEmail(auth, ADMIN, linkSettings());
      loginMsg(`Email sudah dikirim ke ${ADMIN}. Buka Gmail (cek juga folder Spam), klik tombol "Buat password baru", nanti website ini terbuka dan kamu bisa langsung ganti password di sini.`);
    } catch (e) {
      loginMsg(authMsg(e), true);
    } finally { setTimeout(() => { b.disabled = false; }, 30000); }
  }

  async function logout() {
    if (fb) await fb.mod.signOut(fb.auth);
    setUser(null); closePanel(true); toast("Sudah keluar.");
  }

  /* ---------- Ganti sandi (dari panel) ---------- */
  let passBox = null;
  function openChangePassword() {
    if (!passBox) {
      passBox = document.createElement("div");
      passBox.className = "adm adm--login adm--top";
      passBox.hidden = true;
      passBox.setAttribute("role", "dialog");
      passBox.setAttribute("aria-modal", "true");
      passBox.setAttribute("aria-labelledby", "admPassTitle");
      passBox.innerHTML = `
        <div class="adm__backdrop" data-pass-close></div>
        <form class="adm__login" novalidate>
          <button type="button" class="adm__x" data-pass-close aria-label="Tutup">✕</button>
          <p class="mono adm__eyebrow">Keamanan akun</p>
          <h3 id="admPassTitle" class="adm__title">Ganti <em>password</em></h3>
          <label class="adm__field">Password lama<input name="old" type="password" autocomplete="current-password" required></label>
          <label class="adm__field">Password baru<input name="next" type="password" autocomplete="new-password" minlength="6" required></label>
          <label class="adm__field">Ulangi password baru<input name="again" type="password" autocomplete="new-password" required></label>
          <p class="adm__msg" role="alert" hidden></p>
          <button type="submit" class="btn btn--solid adm__submit">Simpan password</button>
        </form>`;
      document.body.appendChild(passBox);
      const form = $("form", passBox);
      const msg = (t, err) => { const m = $(".adm__msg", passBox); m.hidden = !t; m.textContent = t || ""; m.classList.toggle("is-error", !!err); };
      const close = () => { passBox.hidden = true; form.reset(); msg(""); };
      passBox.addEventListener("click", (e) => { if (e.target.closest("[data-pass-close]")) close(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !passBox.hidden) { e.stopPropagation(); close(); } }, true);
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!form.old.value) return msg("Password lama belum diisi.", true);
        if (form.next.value.length < 6) return msg("Password baru minimal 6 karakter.", true);
        if (form.next.value !== form.again.value) return msg("Ulangan password baru tidak sama.", true);
        const sub = $(".adm__submit", form); sub.disabled = true; sub.textContent = "Menyimpan…";
        try {
          const { mod } = await loadFirebase();
          await mod.reauthenticateWithCredential(user, mod.EmailAuthProvider.credential(user.email, form.old.value));
          await mod.updatePassword(user, form.next.value);
          close(); toast("Password berhasil diganti ✓", 3500);
        } catch (err) {
          msg(authMsg(err), true);
        } finally { sub.disabled = false; sub.textContent = "Simpan password"; }
      });
    }
    passBox.hidden = false;
    setTimeout(() => $("form", passBox).old.focus(), 50);
  }

  /* ---------- Link dari email (reset password / verifikasi email) ----------
     Firebase → Authentication → Templates → "Customize action URL" diarahkan
     ke website ini, jadi link di email membuka halaman ini dengan
     ?mode=resetPassword&oobCode=…  */
  let resetBox = null;
  function openResetPassword(code) {
    resetBox = document.createElement("div");
    resetBox.className = "adm adm--login adm--top";
    resetBox.setAttribute("role", "dialog");
    resetBox.setAttribute("aria-modal", "true");
    resetBox.setAttribute("aria-labelledby", "admResetTitle");
    resetBox.innerHTML = `
      <div class="adm__backdrop" data-reset-close></div>
      <form class="adm__login" novalidate>
        <button type="button" class="adm__x" data-reset-close aria-label="Tutup">✕</button>
        <p class="mono adm__eyebrow">Lupa password</p>
        <h3 id="admResetTitle" class="adm__title">Buat <em>password baru</em></h3>
        <p class="adm__for">Memeriksa link…</p>
        <div class="adm__fields" hidden>
          <label class="adm__field">Password baru
            <span class="adm__pass"><input name="next" type="password" autocomplete="new-password" minlength="6" required><button type="button" data-reset-eye aria-label="Tampilkan password">Lihat</button></span>
          </label>
          <label class="adm__field">Ulangi password baru<input name="again" type="password" autocomplete="new-password" required></label>
        </div>
        <p class="adm__msg" role="alert" hidden></p>
        <button type="submit" class="btn btn--solid adm__submit" hidden>Simpan password baru</button>
        <button type="button" class="adm__forgot" data-reset-login hidden>Kembali ke login</button>
      </form>`;
    document.body.appendChild(resetBox);
    document.body.classList.add("adm-open");
    const form = $("form", resetBox);
    const info = $(".adm__for", form);
    const fields = $(".adm__fields", form);
    const sub = $(".adm__submit", form);
    const back = $("[data-reset-login]", form);
    const msg = (t, err) => { const m = $(".adm__msg", form); m.hidden = !t; m.textContent = t || ""; m.classList.toggle("is-error", !!err); };
    const close = () => { resetBox.remove(); resetBox = null; document.body.classList.remove("adm-open"); };
    const fail = (e) => { info.hidden = true; fields.hidden = true; sub.hidden = true; back.hidden = false; msg(authMsg(e), true); };
    let email = "";

    resetBox.addEventListener("click", (e) => {
      if (e.target.closest("[data-reset-close]")) close();
      else if (e.target.closest("[data-reset-login]")) { close(); openLogin(); }
      else if (e.target.closest("[data-reset-eye]")) {
        const show = form.next.type === "password";
        form.next.type = form.again.type = show ? "text" : "password";
        e.target.textContent = show ? "Tutup" : "Lihat";
      }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && resetBox) { e.stopPropagation(); close(); } }, true);

    loadFirebase()
      .then(({ auth, mod }) => mod.verifyPasswordResetCode(auth, code))
      .then((em) => {
        email = String(em || "").toLowerCase();
        info.innerHTML = `Untuk akun <strong>${esc(email)}</strong>`;
        fields.hidden = false; sub.hidden = false;
        setTimeout(() => form.next.focus(), 50);
      })
      .catch(fail);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.next.value.length < 6) return msg("Password baru minimal 6 karakter.", true);
      if (form.next.value !== form.again.value) return msg("Ulangan password baru tidak sama.", true);
      sub.disabled = true; sub.textContent = "Menyimpan…";
      try {
        const { auth, mod } = await loadFirebase();
        await mod.confirmPasswordReset(auth, code, form.next.value);
        /* langsung masuk dengan password baru */
        if (email === ADMIN) {
          const res = await mod.signInWithEmailAndPassword(auth, email, form.next.value).catch(() => null);
          close();
          if (res) { setUser(res.user); toast("Password baru tersimpan, kamu sudah masuk ✓", 3500); openPanel(); return; }
        } else close();
        toast("Password baru tersimpan ✓ Silakan login.", 3500);
        openLogin();
      } catch (err) {
        if (/action-code/.test(err && err.code)) fail(err); else msg(authMsg(err), true);
      } finally { sub.disabled = false; sub.textContent = "Simpan password baru"; }
    });
  }

  async function handleEmailLink() {
    const q = new URLSearchParams(location.search);
    const mode = q.get("mode"), code = q.get("oobCode");
    if (!mode || !code || !SiteContent.enabled) return;
    /* hapus kode dari address bar supaya tidak ikut tersimpan / terbagi */
    ["mode", "oobCode", "apiKey", "lang", "continueUrl", "tenantId"].forEach((k) => q.delete(k));
    history.replaceState(null, "", location.pathname + (q.toString() ? `?${q}` : "") + location.hash);

    if (mode === "resetPassword") { openResetPassword(code); return; }
    try {
      const { auth, mod } = await loadFirebase();
      await mod.applyActionCode(auth, code);
      if (auth.currentUser) await auth.currentUser.reload().catch(() => {});
      toast(mode === "verifyEmail" ? "Email terverifikasi ✓ Sekarang tombol Simpan di panel sudah bisa dipakai." : "Selesai ✓", 5000);
    } catch (e) {
      toast(authMsg(e), 5000);
    }
  }

  btn.addEventListener("click", () => (user ? openPanel() : openLogin()));
  handleEmailLink();
  /* Pulihkan sesi kalau sebelumnya sudah login */
  try { if (localStorage.getItem(FLAG) === "1" && SiteContent.enabled) loadFirebase().catch(() => {}); } catch (_) {}

  /* =========================================================
     MODEL EDITOR — salinan data yang sedang tampil
     Item media: { type: "image"|"video", src, poster, cap, extra }
     ========================================================= */
  const restOf = (o, drop) => Object.fromEntries(Object.entries(o).filter(([k]) => !drop.includes(k)));

  /* Jenis kolom: undefined = isian pendek, "long" = paragraf,
     "lines" = daftar (satu per baris), "comma" = daftar dipisah koma, objek = pilihan */
  const CAT_OPTS = () => Object.fromEntries(CATEGORIES.filter((c) => c.id !== "all").map((c) => [c.id, c.label]));
  const newKey = (p) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

  function pageEntry(p, isNew) {
    return {
      kind: "page", key: p.id, label: `${p.title} ${p.em}`, isNew, removable: true,
      fields: [["title", "Judul", p.title], ["em", "Judul miring", p.em], ["desc", "Deskripsi", p.desc, "long"]],
      media: p.items.map((it) => (it.video
        ? { type: "video", src: it.src, poster: it.poster, cap: it.cap || "" }
        : { type: "image", src: it.src, cap: it.cap || "" })),
    };
  }
  function projectEntry(p, isNew) {
    return {
      kind: "project", key: p.id, label: p.title, isNew, removable: true,
      fields: [
        ["title", "Judul", p.title],
        ["category", "Kategori (UI/UX & Aplikasi = tampil di TI & developer)", p.category, CAT_OPTS()],
        ["year", "Tahun", p.year || ""],
        ["summary", "Ringkasan (tampil di kartu)", p.summary, "long"],
        ["description", "Deskripsi lengkap", p.description, "long"],
        ["roles", "Peran saya (satu per baris)", (p.roles || []).join("\n"), "lines"],
        ["tags", "Tag (pisahkan dengan koma)", (p.tags || []).join(", "), "comma"],
      ],
      media: [
        ...(p.videos || []).map((v) => ({ type: "video", src: v.src, poster: v.poster, cap: v.cap || "", extra: restOf(v, ["src", "poster", "cap"]) })),
        ...(p.images || []).map((im) => ({ type: "image", src: im.src, cap: im.cap || "", extra: restOf(im, ["src", "cap"]) })),
      ],
    };
  }
  function journeyEntry(j, isNew) {
    return {
      kind: "journey", key: SiteContent.journeyKey(j), label: j.role, isNew, removable: true,
      fields: [
        ["role", "Peran", j.role], ["type", "Jenis (mis. Pendidikan, Organisasi)", j.type || ""],
        ["org", "Tempat / organisasi", j.org], ["period", "Periode", j.period],
        ["points", "Poin singkat di kartu (satu per baris)", (j.points || []).join("\n"), "lines"],
        ["detail", "Cerita lengkap", j.detail || "", "long"],
      ],
      media: (j.proofs || []).map((pr) => (pr.video
        ? { type: "video", src: pr.video, poster: pr.src, cap: pr.cap || "", extra: restOf(pr, ["src", "video", "cap"]) }
        : { type: "image", src: pr.src, cap: pr.cap || "", extra: restOf(pr, ["src", "cap"]) })),
    };
  }
  /* Kerangka kosong untuk kategori/item baru */
  const BLANK = {
    page: () => pageEntry({ id: newKey("k"), title: "Kategori", em: "baru", desc: "", items: [] }, true),
    project: () => projectEntry({ id: newKey("p"), title: "Proyek baru", category: "app", year: String(new Date().getFullYear()), summary: "", description: "", roles: [], tags: [] }, true),
    journey: () => journeyEntry({ id: newKey("j"), role: "Pengalaman baru", type: "Organisasi", org: "", period: String(new Date().getFullYear()), points: [], detail: "" }, true),
  };

  function buildModel() {
    return [
      { title: "Halaman karya", add: "page", addLabel: "kategori", items: WORK_PAGES.map((p) => pageEntry(p)) },
      { title: "Proyek", add: "project", addLabel: "proyek", items: PROJECTS.map((p) => projectEntry(p)) },
      { title: "Perjalanan", add: "journey", addLabel: "pengalaman", items: JOURNEY.map((j) => journeyEntry(j)) },
      {
        title: "Lainnya",
        items: [
          {
            kind: "proof", key: "proof", label: "Bukti kerja", imagesOnly: true, fields: [],
            groups: PROOF_GROUPS.filter((g) => g.id !== "all").map((g) => ({ ...g })),
            itemFields: [["group", "Grup", "groups"]],
            media: PROOF.map((p) => ({ type: "image", src: p.src, cap: p.cap || "", group: p.group || "anim" })),
          },
          {
            kind: "certs", key: "certs", label: "Sertifikat", imagesOnly: true, fields: [],
            itemFields: [["role", "Peran"], ["org", "Penyelenggara"], ["date", "Tanggal"]],
            media: CERTS.map((c) => ({ type: "image", src: c.src, cap: c.cap || "", role: c.role || "", org: c.org || "", date: c.date || "" })),
          },
        ],
      },
    ];
  }

  /* Nilai kolom → data (daftar dipecah per baris / koma) */
  const fieldValue = ([, , v, type]) =>
    type === "lines" ? String(v).split("\n").map((s) => s.trim()).filter(Boolean)
      : type === "comma" ? String(v).split(",").map((s) => s.trim()).filter(Boolean)
        : v;

  function toOverrides(groups) {
    const o = { v: 2, updatedAt: new Date().toISOString(), pages: {}, projects: {}, journey: {} };
    const [gPages, gProjects, gJourney] = groups;
    o.pageOrder = gPages.items.map((e) => e.key);
    o.projectOrder = gProjects.items.map((e) => e.key);
    o.journeyOrder = gJourney.items.map((e) => e.key);
    groups.flatMap((g) => g.items).forEach((e) => {
      const f = Object.fromEntries(e.fields.map((fd) => [fd[0], fieldValue(fd)]));
      if (e.kind === "page") {
        o.pages[e.key] = { ...f, items: e.media.map((m) => (m.type === "video" ? { src: m.src, poster: m.poster, cap: m.cap, video: true } : { src: m.src, cap: m.cap })) };
      } else if (e.kind === "project") {
        o.projects[e.key] = {
          ...f,
          videos: e.media.filter((m) => m.type === "video").map((m) => ({ ...(m.extra || {}), src: m.src, poster: m.poster, cap: m.cap })),
          images: e.media.filter((m) => m.type === "image").map((m) => ({ ...(m.extra || {}), src: m.src, cap: m.cap })),
        };
      } else if (e.kind === "journey") {
        o.journey[e.key] = {
          ...f,
          proofs: e.media.map((m) => (m.type === "video" ? { ...(m.extra || {}), src: m.poster, video: m.src, cap: m.cap } : { ...(m.extra || {}), src: m.src, cap: m.cap })),
        };
      } else if (e.kind === "proof") {
        o.proofGroups = e.groups.map((g) => ({ id: g.id, label: g.label.trim() || "Grup" }));
        const first = (o.proofGroups[0] || {}).id || "anim";
        o.proof = e.media.map((m) => ({ src: m.src, cap: m.cap, group: e.groups.some((g) => g.id === m.group) ? m.group : first }));
      } else if (e.kind === "certs") {
        o.certs = e.media.map((m) => ({ src: m.src, cap: m.cap, role: m.role || "", org: m.org || "", date: m.date || "" }));
      }
    });
    return o;
  }

  /* ---------- Simpan ke Firestore (REST + token login) ---------- */
  async function save(groups) {
    if (!user) throw new Error("Belum login");
    await user.reload();
    if (!user.emailVerified) {
      await fb.mod.sendEmailVerification(user, linkSettings()).catch(() => {});
      throw new Error(`email belum diverifikasi. Link verifikasi sudah dikirim ke ${user.email} — klik link-nya di Gmail, lalu klik Simpan lagi`);
    }
    const o = toOverrides(groups);
    const token = await user.getIdToken(true);
    const r = await fetch(`${SiteContent.docUrl()}?key=${encodeURIComponent(fbCfg.apiKey)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ fields: { json: { stringValue: JSON.stringify(o) }, updatedAt: { timestampValue: o.updatedAt } } }),
    });
    if (!r.ok) {
      const j = await r.json().catch(() => ({}));
      throw new Error((j.error && j.error.message) || `HTTP ${r.status}`);
    }
    SiteContent.writeCache(o);
  }

  /* ---------- Upload ke Cloudinary (unsigned preset) ---------- */
  const clReady = () => !!(cl.cloudName && cl.uploadPreset);
  function upload(file, onProgress) {
    return new Promise((resolve, reject) => {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("upload_preset", cl.uploadPreset);
      if (cl.folder) fd.append("folder", cl.folder);
      const xhr = new XMLHttpRequest();
      xhr.open("POST", `https://api.cloudinary.com/v1_1/${encodeURIComponent(cl.cloudName)}/auto/upload`);
      xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(e.loaded / e.total); };
      xhr.onload = () => {
        let r = {}; try { r = JSON.parse(xhr.responseText || "{}"); } catch (_) {}
        if (xhr.status >= 200 && xhr.status < 300) resolve(r);
        else reject(new Error((r.error && r.error.message) || `HTTP ${xhr.status}`));
      };
      xhr.onerror = () => reject(new Error("Koneksi gagal"));
      xhr.send(fd);
    });
  }
  const baseName = (n) => n.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  function itemFromUpload(r, file) {
    const cap = baseName(file.name);
    if (r.resource_type === "video") {
      const poster = `https://res.cloudinary.com/${cl.cloudName}/video/upload/so_1/${r.public_id}.jpg`;
      return { type: "video", src: r.secure_url, poster, cap };
    }
    return { type: "image", src: r.secure_url.replace("/upload/", "/upload/f_auto,q_auto/"), cap };
  }

  /* =========================================================
     UI PANEL
     ========================================================= */
  let panel = null, model = null, cur = null, dirty = false, busy = 0;

  function openPanel() {
    if (!user) return;
    model = buildModel();
    cur = cur && model.flatMap((g) => g.items).find((e) => e.kind === cur.kind && e.key === cur.key) || model[0].items[0];
    dirty = false;
    if (!panel) createPanel();
    $(".adm__who", panel).textContent = user.email;
    renderNav(); renderEditor();
    panel.hidden = false;
    document.body.classList.add("adm-open");
  }
  function closePanel(force) {
    if (!panel || panel.hidden) return;
    if (!force && busy) { toast("Tunggu upload selesai dulu."); return; }
    if (!force && dirty && !confirm("Ada perubahan yang belum disimpan. Tutup tanpa menyimpan?")) return;
    panel.hidden = true;
    document.body.classList.remove("adm-open");
  }
  const markDirty = () => { dirty = true; $(".adm__save", panel).classList.add("is-dirty"); };

  function createPanel() {
    panel = document.createElement("div");
    panel.className = "adm";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "Panel edit konten");
    panel.innerHTML = `
      <div class="adm__backdrop" data-adm-close></div>
      <div class="adm__box">
        <header class="adm__head">
          <div><p class="mono adm__eyebrow">Panel edit</p><p class="adm__who mono"></p></div>
          <div class="adm__actions">
            <button type="button" class="btn btn--ghost btn--sm" data-adm-pass>Ganti password</button>
            <button type="button" class="btn btn--ghost btn--sm" data-adm-logout>Keluar</button>
            <button type="button" class="btn btn--solid btn--sm adm__save" data-adm-save>Simpan</button>
            <button type="button" class="adm__x" data-adm-close aria-label="Tutup">✕</button>
          </div>
        </header>
        <div class="adm__body">
          <nav class="adm__nav" aria-label="Bagian yang bisa diedit"></nav>
          <section class="adm__editor"></section>
        </div>
      </div>`;
    document.body.appendChild(panel);

    panel.addEventListener("click", async (e) => {
      const t = e.target.closest("button, [data-adm-close]");
      if (!t) return;
      if (t.matches("[data-adm-close]")) return closePanel();
      if (t.matches("[data-adm-logout]")) { if (!dirty || confirm("Perubahan belum disimpan. Tetap keluar?")) logout(); return; }
      if (t.matches("[data-adm-save]")) return doSave(t);
      if (t.matches("[data-adm-pass]")) return openChangePassword();
      if (t.dataset.nav) {
        const [gi, ii] = t.dataset.nav.split(":").map(Number);
        cur = model[gi].items[ii]; renderNav(); renderEditor();
        $(".adm__editor", panel).scrollTop = 0;
        return;
      }
      if (t.dataset.add) return addEntry(+t.dataset.add);
      if (t.dataset.act === "remove-entry") return removeEntry();
      if (t.dataset.act === "entry-up" || t.dataset.act === "entry-down") return moveEntry(t.dataset.act === "entry-up" ? -1 : 1);
      if (t.dataset.act === "grp-add") {
        const name = (prompt("Nama grup baru (mis. Fotografer):") || "").trim();
        if (!name) return;
        cur.groups.push({ id: newKey("g"), label: name }); markDirty(); renderEditor(); return;
      }
      if (t.dataset.act === "grp-del") {
        const g = cur.groups[+t.dataset.g]; if (!g) return;
        const used = cur.media.filter((m) => m.group === g.id).length;
        if (cur.groups.length < 2) { toast("Minimal harus ada satu grup."); return; }
        const to = cur.groups.find((x) => x !== g);
        if (!confirm(used ? `Hapus grup "${g.label}"? ${used} foto di grup ini dipindah ke "${to.label}".` : `Hapus grup "${g.label}"?`)) return;
        cur.media.forEach((m) => { if (m.group === g.id) m.group = to.id; });
        cur.groups.splice(+t.dataset.g, 1); markDirty(); renderEditor(); return;
      }
      const card = t.closest("[data-m]");
      const i = card ? +card.dataset.m : -1;
      if (t.dataset.act === "del" && i >= 0) {
        if (!confirm("Hapus media ini dari portofolio?")) return;
        cur.media.splice(i, 1); markDirty(); renderEditor(); renderNav();
      } else if ((t.dataset.act === "left" || t.dataset.act === "right") && i >= 0) {
        const j = i + (t.dataset.act === "left" ? -1 : 1);
        if (j < 0 || j >= cur.media.length) return;
        [cur.media[i], cur.media[j]] = [cur.media[j], cur.media[i]];
        markDirty(); renderEditor();
      } else if (t.dataset.act === "link") {
        addFromLink();
      }
    });
    panel.addEventListener("input", (e) => {
      const el = e.target;
      if (el.dataset.field) {
        const f = cur.fields.find(([k]) => k === el.dataset.field); if (f) f[2] = el.value;
        if (["title", "em", "role"].includes(el.dataset.field)) {
          const v = (k) => (cur.fields.find(([x]) => x === k) || [])[2] || "";
          cur.label = cur.kind === "page" ? `${v("title")} ${v("em")}`.trim() : el.value;
          $(".adm__title", panel).textContent = cur.label; renderNav();
        }
        markDirty();
      } else if (el.dataset.grp) {
        const g = cur.groups[+el.dataset.grp]; if (g) { g.label = el.value; markDirty(); }
      } else if (el.dataset.mf) {
        const m = cur.media[+el.closest("[data-m]").dataset.m]; if (m) { m[el.dataset.mf] = el.value; markDirty(); }
      }
    });
    panel.addEventListener("change", (e) => {
      if (e.target.matches("[data-adm-file]")) { handleFiles([...e.target.files]); e.target.value = ""; }
      else if (e.target.dataset.mf) { const m = cur.media[+e.target.closest("[data-m]").dataset.m]; if (m) { m[e.target.dataset.mf] = e.target.value; markDirty(); } }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel && !panel.hidden) { e.stopPropagation(); closePanel(); } }, true);
  }

  function renderNav() {
    $(".adm__nav", panel).innerHTML = model.map((g, gi) => `
      <p class="mono adm__group"><span>${esc(g.title)}</span>${g.add ? `<button type="button" data-add="${gi}" title="Tambah ${esc(g.addLabel)} baru">＋ Tambah</button>` : ""}</p>
      ${g.items.map((e, ii) => `<button type="button" data-nav="${gi}:${ii}" class="${e === cur ? "is-active" : ""}"><span>${esc(e.label)}</span><small class="mono">${e.media.length}</small></button>`).join("")}`).join("");
  }

  function thumbHTML(m) {
    const src = m.type === "video" ? m.poster : m.src;
    return `<div class="adm__thumb${m.type === "video" ? " is-video" : ""}">${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : `<span class="mono">video</span>`}</div>`;
  }

  function mediaCard(m, i, n) {
    const extra = (cur.itemFields || []).map(([k, label, o]) => [k, label, o === "groups" ? Object.fromEntries(cur.groups.map((g) => [g.id, g.label])) : o]).map(([k, label, opts]) => opts
      ? `<label class="adm__mini">${esc(label)}<select data-mf="${k}">${Object.entries(opts).map(([v, t]) => `<option value="${esc(v)}"${m[k] === v ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`
      : `<label class="adm__mini">${esc(label)}<input data-mf="${k}" value="${esc(m[k])}"></label>`).join("");
    return `<div class="adm__card" data-m="${i}">
      ${thumbHTML(m)}
      <div class="adm__card-body">
        <label class="adm__mini">Keterangan<textarea data-mf="cap" rows="2">${esc(m.cap)}</textarea></label>
        ${extra}
        <div class="adm__card-tools">
          <span class="mono">${String(i + 1).padStart(2, "0")} · ${m.type === "video" ? "Video" : "Foto"}</span>
          <span>
            <button type="button" data-act="left" ${i === 0 ? "disabled" : ""} aria-label="Geser ke kiri">←</button>
            <button type="button" data-act="right" ${i === n - 1 ? "disabled" : ""} aria-label="Geser ke kanan">→</button>
            <button type="button" data-act="del" class="adm__del" aria-label="Hapus">Hapus</button>
          </span>
        </div>
      </div>
    </div>`;
  }

  function renderEditor() {
    const e = cur;
    const grp = model.find((g) => g.items.includes(e));
    const idx = grp.items.indexOf(e);
    const accept = e.imagesOnly ? "image/*" : "image/*,video/*";
    $(".adm__editor", panel).innerHTML = `
      <div class="adm__ehead">
        <h3 class="adm__title">${esc(e.label)}</h3>
        ${e.removable ? `<div class="adm__etools">
          <button type="button" data-act="entry-up" ${idx === 0 ? "disabled" : ""} title="Geser ke atas">↑</button>
          <button type="button" data-act="entry-down" ${idx === grp.items.length - 1 ? "disabled" : ""} title="Geser ke bawah">↓</button>
          <button type="button" data-act="remove-entry" class="adm__del">Hapus ${esc(grp.addLabel)} ini</button>
        </div>` : ""}
      </div>
      ${e.isNew ? `<p class="adm__note">Baru — belum tampil di website sampai kamu klik <strong>Simpan</strong>.</p>` : ""}
      ${e.fields.map(([k, label, v, type]) => `<label class="adm__field">${esc(label)}${
        type && typeof type === "object"
          ? `<select data-field="${k}">${Object.entries(type).map(([ov, ot]) => `<option value="${esc(ov)}"${ov === v ? " selected" : ""}>${esc(ot)}</option>`).join("")}</select>`
          : type === "long" || type === "lines"
            ? `<textarea data-field="${k}" rows="${k === "description" || k === "detail" ? 5 : 3}">${esc(v)}</textarea>`
            : `<input data-field="${k}" value="${esc(v)}">`}</label>`).join("")}
      ${e.groups ? `<div class="adm__groups">
        <p class="mono">Grup bukti kerja · ${e.groups.length}</p>
        ${e.groups.map((g, gi) => `<span class="adm__grp"><input data-grp="${gi}" value="${esc(g.label)}" aria-label="Nama grup"><button type="button" data-act="grp-del" data-g="${gi}" aria-label="Hapus grup ${esc(g.label)}">✕</button></span>`).join("")}
        <button type="button" class="btn btn--ghost btn--sm" data-act="grp-add">＋ Grup baru</button>
      </div>` : ""}
      <div class="adm__media-head">
        <p class="mono">Media · ${e.media.length}</p>
        <div class="adm__add">
          <label class="btn btn--solid btn--sm adm__upload">＋ Upload ${e.imagesOnly ? "foto" : "foto/video"}<input type="file" accept="${accept}" multiple data-adm-file hidden></label>
          <button type="button" class="btn btn--ghost btn--sm" data-act="link">＋ Dari link</button>
        </div>
      </div>
      <div class="adm__progress" hidden></div>
      <div class="adm__grid">${e.media.map((m, i) => mediaCard(m, i, e.media.length)).join("") || `<p class="adm__empty">Belum ada media. Upload foto atau video untuk menambahkan.</p>`}</div>`;
  }

  async function handleFiles(files) {
    if (!clReady()) { toast("Cloudinary belum diatur di site-config.js", 3500); return; }
    const target = cur;
    const prog = $(".adm__progress", panel);
    for (const file of files) {
      const isVideo = file.type.startsWith("video/");
      if (target.imagesOnly && isVideo) { toast("Bagian ini hanya untuk foto."); continue; }
      if (file.size > MAX_UPLOAD) { toast(`${file.name} lebih dari 100 MB, kecilkan dulu.`, 4000); continue; }
      busy++;
      prog.hidden = false;
      prog.innerHTML = `<span class="mono">Upload ${esc(file.name)}…</span><i><b style="width:0%"></b></i>`;
      try {
        const r = await upload(file, (p) => { const b = $("b", prog); if (b) b.style.width = `${Math.round(p * 100)}%`; });
        const item = itemFromUpload(r, file);
        if (target.kind === "proof") item.group = (target.groups[0] || {}).id || "anim";
        if (target.kind === "certs") Object.assign(item, { role: "", org: "", date: "" });
        target.media.push(item);
        markDirty();
        if (target === cur) renderEditor();
        renderNav();
        toast(`${file.name} terupload ✓`);
      } catch (err) {
        toast(`Upload gagal: ${err.message}`, 4500);
      } finally {
        busy--;
        const p2 = $(".adm__progress", panel); if (p2 && !busy) p2.hidden = true;
      }
    }
  }

  /* ---------- Tambah / hapus / geser kategori ---------- */
  function addEntry(gi) {
    const g = model[gi]; if (!g || !BLANK[g.add]) return;
    const e = BLANK[g.add]();
    g.items.push(e); cur = e;
    markDirty(); renderNav(); renderEditor();
    $(".adm__editor", panel).scrollTop = 0;
    const first = $("[data-field]", panel); if (first) { first.focus(); first.select && first.select(); }
    const nav = $(".adm__nav .is-active", panel); if (nav) nav.scrollIntoView({ block: "nearest" });
  }
  function removeEntry() {
    const g = model.find((x) => x.items.includes(cur)); if (!g) return;
    const n = cur.media.length;
    if (!confirm(`Hapus "${cur.label}"${n ? ` beserta ${n} media di dalamnya` : ""} dari portofolio?`)) return;
    const i = g.items.indexOf(cur);
    g.items.splice(i, 1);
    cur = g.items[Math.min(i, g.items.length - 1)] || model.flatMap((x) => x.items)[0];
    markDirty(); renderNav(); renderEditor();
  }
  function moveEntry(d) {
    const g = model.find((x) => x.items.includes(cur)); if (!g) return;
    const i = g.items.indexOf(cur), j = i + d;
    if (j < 0 || j >= g.items.length) return;
    [g.items[i], g.items[j]] = [g.items[j], g.items[i]];
    markDirty(); renderNav(); renderEditor();
  }

  function addFromLink() {
    const url = (prompt("Tempel link langsung ke file foto (.jpg/.png/.webp) atau video (.mp4):") || "").trim();
    if (!url) return;
    if (!/^https:\/\//i.test(url)) { toast("Link harus diawali https://"); return; }
    const isVideo = /\.(mp4|webm|mov)(\?|$)/i.test(url) || /\/video\/upload\//.test(url);
    if (cur.imagesOnly && isVideo) { toast("Bagian ini hanya untuk foto."); return; }
    let poster = "";
    if (isVideo) {
      const m = url.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(?:v\d+\/)?(.+)\.\w+$/);
      poster = m ? `${m[1]}so_1/${m[2]}.jpg` : (prompt("Link gambar sampul (poster) untuk video ini:") || "").trim();
    }
    const item = isVideo ? { type: "video", src: url, poster, cap: "" } : { type: "image", src: url, cap: "" };
    if (cur.kind === "proof") item.group = (cur.groups[0] || {}).id || "anim";
    if (cur.kind === "certs") Object.assign(item, { role: "", org: "", date: "" });
    cur.media.push(item); markDirty(); renderEditor(); renderNav();
  }

  async function doSave(b) {
    if (busy) { toast("Tunggu upload selesai dulu."); return; }
    b.disabled = true; b.textContent = "Menyimpan…";
    try {
      await save(model);
      dirty = false;
      toast("Tersimpan ✓ Memuat ulang…");
      setTimeout(() => location.reload(), 700);
    } catch (e) {
      toast(`Gagal menyimpan: ${e.message}`, 5000);
      b.disabled = false; b.textContent = "Simpan";
    }
  }

  window.addEventListener("beforeunload", (e) => { if (dirty && panel && !panel.hidden) { e.preventDefault(); e.returnValue = ""; } });
})();
