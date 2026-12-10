/* =========================================================
   DATA PORTOFOLIO — edit konten di file ini saja.
   Semua gambar ada di assets/img/ (format .webp).
   ========================================================= */
const IMG = (name) => `assets/img/${name}.webp`;

/* Video: kalau sudah dipindah ke Cloudinary, URL-nya ada di CLOUD_VIDEOS (nama file → URL).
   Kalau belum ada di daftar, pakai file lokal assets/video/<nama>.mp4. */
const CLOUD_VIDEOS = {
  "bumper-1": "https://res.cloudinary.com/xershiqg/video/upload/v1796909137/portofolio-zidney/bumper-1.mp4",
  "bumper-guest-lecture": "https://res.cloudinary.com/xershiqg/video/upload/v1796909146/portofolio-zidney/bumper-guest-lecture.mp4",
  "bumper-statik-2026": "https://res.cloudinary.com/xershiqg/video/upload/v1796909154/portofolio-zidney/bumper-statik-2026.mp4",
  "cover-hmti": "https://res.cloudinary.com/xershiqg/video/upload/v1796909159/portofolio-zidney/cover-hmti.mp4",
  "cover-istabana": "https://res.cloudinary.com/xershiqg/video/upload/v1796909163/portofolio-zidney/cover-istabana.mp4",
  "cover-podcast": "https://res.cloudinary.com/xershiqg/video/upload/v1796909168/portofolio-zidney/cover-podcast.mp4",
  "drone-butak": "https://res.cloudinary.com/xershiqg/video/upload/v1796909176/portofolio-zidney/drone-butak.mp4",
  "drone-grading": "https://res.cloudinary.com/xershiqg/video/upload/v1796909187/portofolio-zidney/drone-grading.mp4",
  "drone-idjen": "https://res.cloudinary.com/xershiqg/video/upload/v1796909197/portofolio-zidney/drone-idjen.mp4",
  "drone-kampus3": "https://res.cloudinary.com/xershiqg/video/upload/v1796909210/portofolio-zidney/drone-kampus3.mp4",
  "drone-kota": "https://res.cloudinary.com/xershiqg/video/upload/v1796909219/portofolio-zidney/drone-kota.mp4",
  "drone-nyore": "https://res.cloudinary.com/xershiqg/video/upload/v1796909235/portofolio-zidney/drone-nyore.mp4",
  "drone-pilot-1": "https://res.cloudinary.com/xershiqg/video/upload/v1796909242/portofolio-zidney/drone-pilot-1.mp4",
  "drone-pilot-2": "https://res.cloudinary.com/xershiqg/video/upload/v1796909251/portofolio-zidney/drone-pilot-2.mp4",
  "logo-reveal-1": "https://res.cloudinary.com/xershiqg/video/upload/v1796909256/portofolio-zidney/logo-reveal-1.mp4",
  "logo-reveal-2": "https://res.cloudinary.com/xershiqg/video/upload/v1796909262/portofolio-zidney/logo-reveal-2.mp4",
  "logo-reveal-3d": "https://res.cloudinary.com/xershiqg/video/upload/v1796909268/portofolio-zidney/logo-reveal-3d.mp4",
  "logo-reveal-timeline": "https://res.cloudinary.com/xershiqg/video/upload/v1796909274/portofolio-zidney/logo-reveal-timeline.mp4",
  "motion-demo": "https://res.cloudinary.com/xershiqg/video/upload/v1796909278/portofolio-zidney/motion-demo.mp4",
  "podcast-1": "https://res.cloudinary.com/xershiqg/video/upload/v1796909285/portofolio-zidney/podcast-1.mp4",
  "podcast-2": "https://res.cloudinary.com/xershiqg/video/upload/v1796909290/portofolio-zidney/podcast-2.mp4",
  "podcast-3": "https://res.cloudinary.com/xershiqg/video/upload/v1796909297/portofolio-zidney/podcast-3.mp4",
  "podcast-4": "https://res.cloudinary.com/xershiqg/video/upload/v1796909302/portofolio-zidney/podcast-4.mp4",
  "podcast-5": "https://res.cloudinary.com/xershiqg/video/upload/v1796909309/portofolio-zidney/podcast-5.mp4",
  "podcast-6": "https://res.cloudinary.com/xershiqg/video/upload/v1796909314/portofolio-zidney/podcast-6.mp4",
  "podcast-bts": "https://res.cloudinary.com/xershiqg/video/upload/v1796909322/portofolio-zidney/podcast-bts.mp4",
  "statik-2026-reveal": "https://res.cloudinary.com/xershiqg/video/upload/v1796909329/portofolio-zidney/statik-2026-reveal.mp4",
};
const VIDEO = (name) => CLOUD_VIDEOS[name] || `assets/video/${name}.mp4`;

const SITE = {
  roles: ["Graphic Designer", "Motion Animator", "Visual Operator", "App Developer"],
  email: "zidney953@gmail.com",
  whatsapp: "6285156450089",
  drive: "https://drive.google.com/drive/folders/14sTaW-3i0VrBvCl2-LsJt7bPXRmyvS1y",
};

/* ---------- PROYEK & KARYA ---------- */
const CATEGORIES = [
  { id: "all", label: "Semua" },
  { id: "app", label: "UI/UX & Aplikasi" },
  { id: "design", label: "Desain Grafis" },
  { id: "brand", label: "Branding" },
  { id: "motion", label: "Motion" },
  { id: "field", label: "Lapangan" },
];

/* Dua bidang portofolio. Proyek otomatis masuk bidang sesuai kategorinya (cats). */
const FIELDS = [
  {
    id: "media", no: "01", title: "Multimedia &", em: "editing visual",
    desc: "Desain grafis, logo, video editing, animasi, sampai dokumentasi dan live streaming di acara.",
    cats: ["motion", "design", "brand", "field"],
  },
  {
    id: "it", no: "02", title: "TI &", em: "developer",
    desc: "Desain UI/UX, bikin aplikasi, dan web — nyambung sama kuliah saya di Teknik Informatika.",
    note: "MyStreaming, ZidVoice, dan Sinau saya buat dengan bantuan AI Claude.",
    cats: ["app"],
  },
];

const PROJECTS = [
  {
    id: "spp-tpi",
    title: "SPP TPI — Aplikasi Tata Usaha",
    category: "app",
    year: "2026",
    featured: true,
    cover: IMG("app-design-board"),
    summary:
      "Saya mendesain UI/UX dan mengerjakan front-end aplikasi pembayaran SPP & tata usaha untuk TPI Porong, lalu ikut presentasi di sana.",
    description:
      "Saya mendesain tampilan aplikasinya — susunan halaman, navigasi, dan gaya yang seragam biar enak dipakai. Setelah itu saya ikut mengerjakan front-end-nya, dari dashboard tata usaha sampai layar pembayaran SPP di HP. Hasilnya lalu kami presentasikan langsung di sekolah.",
    roles: ["Desain UI/UX (web & mobile)", "Implementasi front-end", "Presentasi aplikasi"],
    tags: ["UI/UX", "Dashboard", "Mobile", "Front-end"],
    facts: { Klien: "TPI Porong", Tipe: "Web & Mobile App", Status: "Dipresentasikan" },
    images: [
      { src: IMG("app-design-board"), cap: "Papan desain UI — semua layar aplikasi" },
      { src: IMG("app-dashboard"), cap: "Dashboard Tata Usaha (web)" },
      { src: IMG("app-spp-1"), cap: "SPP TPI — layar mobile 1" },
      { src: IMG("app-spp-2"), cap: "SPP TPI — layar mobile 2" },
      { src: IMG("app-spp-3"), cap: "SPP TPI — layar mobile 3" },
      { src: IMG("app-spp-4"), cap: "SPP TPI — layar mobile 4" },
      { src: IMG("app-spp-5"), cap: "SPP TPI — layar mobile 5" },
      { src: IMG("app-spp-6"), cap: "SPP TPI — layar mobile 6" },
      { src: IMG("app-spp-7"), cap: "SPP TPI — layar mobile 7" },
      { src: IMG("app-logo-tpi"), cap: "Ikon aplikasi TPI Porong" },
      { src: IMG("app-tpi-gate"), cap: "Yayasan Pesantren Umroniyah — TPI Porong" },
      { src: IMG("present-1"), cap: "Presentasi aplikasi 1" },
      { src: IMG("present-2"), cap: "Presentasi aplikasi 2" },
      { src: IMG("present-3"), cap: "Presentasi aplikasi 3" },
      { src: IMG("present-4"), cap: "Presentasi aplikasi 4" },
      { src: IMG("present-5"), cap: "Presentasi aplikasi 5" },
      { src: IMG("present-6"), cap: "Presentasi aplikasi 6" },
    ],
  },
  {
    id: "mystreaming",
    title: "MyStreaming — Dashboard Live Streaming",
    category: "app",
    year: "2026",
    cover: IMG("dev-ms-cover"),
    coverSlides: true,
    summary: "Aplikasi Flutter (Android, web, Windows) buat mantau live streaming secara realtime, lengkap dengan jadwal live, notifikasi, dan alarm pengingat.",
    description:
      "MyStreaming itu dashboard notifikasi live streaming yang dibuat pakai Flutter — satu kode untuk Android, web, dan Windows. Isinya: status live realtime (judul, penonton, durasi, latensi), tombol mulai live lewat TikTok, jadwal live yang bisa ditambah, diubah, dan dihapus, notifikasi, sampai alarm pengingat layar penuh yang tetap bunyi walau HP terkunci. Bisa login pakai akun TikTok juga. Backend-nya pakai Supabase. APK-nya sudah sampai versi 2.6, dan aplikasi ini juga jadi bahan penelitian paper soal code sharing, kuota, dan latensi (polling vs SSE vs WebSocket). Dikerjakan bareng tim Kelompok 3 di mata kuliah Mobile Programming.",
    roles: ["Pengembangan aplikasi Flutter", "Build & rilis APK Android", "Uji kinerja untuk penelitian"],
    tags: ["Flutter", "Supabase", "APK", "AI Claude"],
    facts: { Platform: "Android · Web · Windows", Versi: "2.6 (APK)", Tim: "Kelompok 3 — Mobile Programming", Dibantu: "AI Claude" },
    images: [
      { src: IMG("dev-ms-devices"), cap: "Tampilan responsif — ponsel, tablet, dan laptop" },
      { src: IMG("dev-ms-screens"), cap: "Uji fungsional — jadwal, notifikasi, validasi, dan tampilan ponsel" },
      { src: IMG("dev-ms-uji"), cap: "Menu Uji Kinerja (Penelitian) di APK Android — 50/50 sesi selesai" },
      { src: IMG("dev-ms-arsitektur"), cap: "Arsitektur — Flutter, Supabase, server uji, dan TikTok" },
      { src: IMG("dev-ms-metode"), cap: "Alur penelitian — dari analisis kebutuhan hingga pelaporan" },
      { src: IMG("dev-ms-latensi"), cap: "Hasil uji latensi pembaruan — polling, SSE, WebSocket (Android & web)" },
      { src: IMG("dev-ms-icon"), cap: "Ikon aplikasi MyStreaming", noSlide: true },
    ],
    links: [
      { label: "Coba versi web ↗", href: "https://zidney953-commits.github.io/MyStreaming-Apps/" },
      { label: "Download APK & kode ↗", href: "https://github.com/zidney953-commits/Dashboard-Notifikasi-Live-Streaming-Menggunakan-Kotlin" },
    ],
  },
  {
    id: "zidvoice",
    title: "ZidVoice — Software Audio I/O",
    category: "app",
    year: "2026",
    cover: IMG("dev-zv-cover"),
    coverSlides: true,
    summary: "Mixer audio digital untuk Windows: 8 input, 2 output, efek audio lengkap, Virtual Mic buat Discord, plus ZidVoice Pad (soundboard di Android).",
    description:
      "ZidVoice itu software audio buatan saya sendiri untuk Windows — gunanya mengatur semua suara di laptop, mirip mixer konser. Ada 8 input (mic, aplikasi, suara sistem) dan 2 output (speaker, Bluetooth, atau Virtual Mic buat Discord/Zoom/OBS), lengkap dengan EQ, crossover, delay, gate, compressor, limiter, dan spektrum. Pilihan layout-nya ada beberapa (ZV-10, MX-8, SB-100 soundboard), semuanya dalam satu file kecil tanpa perlu install. Ada juga ZidVoice Pad, aplikasi Android berisi soundboard 10 × 5 yang bisa bunyi di HP atau kirim suara ke laptop. Versi terbarunya 3.17 (29 November 2026), dan punya website download sendiri.",
    roles: ["Pengembangan software (Windows)", "Aplikasi Android ZidVoice Pad", "Desain UI & website rilis"],
    tags: ["Audio DSP", "Windows", "Android", "AI Claude"],
    facts: { Platform: "Windows · Android", Versi: "3.17.29112026", Tipe: "Produk pribadi", Dibantu: "AI Claude" },
    images: [
      { src: IMG("dev-zv-hero"), cap: "ZidVoice MX-8 — mixer dengan spektrum audio" },
      { src: IMG("dev-zv-zv10"), cap: "Layout ZV-10 — kanal input, EQ, dan meter output" },
      { src: IMG("dev-zv-sb100"), cap: "Layout SB-100 — mixer + soundboard" },
      { src: IMG("dev-zv-dynamics"), cap: "Pengaturan dynamics — gate, compressor, limiter" },
      { src: IMG("dev-zv-layout"), cap: "Layout custom" },
      { src: IMG("dev-zv-vmic"), cap: "Layar Utama — routing output ke Virtual Mic" },
      { src: IMG("dev-zv-pad"), cap: "ZidVoice Pad (Android) — pad 10 × 5" },
      { src: IMG("dev-zv-pad-edit"), cap: "ZidVoice Pad — menambah suara ke pad" },
      { src: IMG("dev-zv-icon"), cap: "Ikon aplikasi ZidVoice", noSlide: true },
    ],
    links: [{ label: "Website ZidVoice ↗", href: "https://zidvoice.pages.dev" }],
  },
  {
    id: "sinau",
    title: "Sinau — Aplikasi Belajar Coding",
    category: "app",
    year: "2026",
    cover: IMG("dev-sinau-cover"),
    coverSlides: true,
    summary: "Aplikasi Flutter buat belajar Python & Java dari nol: materi bertahap, soal, XP, target harian, dan papan peringkat.",
    description:
      "Sinau (bahasa Jawa: belajar) itu aplikasi belajar coding dari dasar (Python & Java) yang kami buat untuk UAS Praktikum Mobile Programming. Cara pakainya: baca materi singkat, kerjakan soal pilihan ganda dan susun kode, kumpulkan XP, kejar target harian 30 XP, lalu bersaing di peringkat. Ada login pakai OTP email, foto profil dari kamera/galeri, dan tema terang/gelap. Admin punya dasbor sendiri untuk mengatur materi, anggota, masukan, dan informasi. Dibuat pakai Flutter + GetX dan Supabase; ada versi APK (sampai 1.4) dan versi web. Dikerjakan bareng tim Kelompok 4.",
    roles: ["Pengembangan aplikasi Flutter", "Desain UI (Figma)", "Build & rilis APK"],
    tags: ["Flutter", "Supabase", "APK", "AI Claude"],
    facts: { Platform: "Android · Web", Versi: "1.4 (APK)", Tim: "Kelompok 4 — Mobile Programming", Dibantu: "AI Claude" },
    images: [
      { src: IMG("dev-sinau-poster"), cap: "Poster promosi — Belajar Coding Jadi Lebih Mudah" },
      { src: IMG("dev-sinau-beranda"), cap: "Beranda — target harian XP dan tugas" },
      { src: IMG("dev-sinau-tugas"), cap: "Daftar pembahasan per tugas" },
      { src: IMG("dev-sinau-materi"), cap: "Materi — penjelasan dan contoh kode" },
      { src: IMG("dev-sinau-soal"), cap: "Soal pilihan ganda" },
      { src: IMG("dev-sinau-peringkat"), cap: "Papan peringkat per bahasa" },
      { src: IMG("dev-sinau-login"), cap: "Halaman masuk" },
      { src: IMG("dev-sinau-dasbor"), cap: "Dasbor admin — pendaftar & kemampuan belajar" },
      { src: IMG("dev-sinau-kelola"), cap: "Admin — kelola materi" },
      { src: IMG("dev-sinau-icon"), cap: "Ikon aplikasi Sinau", noSlide: true },
    ],
    links: [
      { label: "Coba versi web ↗", href: "https://zidney953-commits.github.io/Sinau/" },
      { label: "Download APK & kode ↗", href: "https://github.com/zidney953-commits/Sinau" },
    ],
  },
  {
    id: "motion",
    title: "Motion & Video Animasi",
    category: "motion",
    year: "2026",
    featured: true,
    cover: IMG("logo-reveal-3d-poster"),
    coverVideo: VIDEO("logo-reveal-3d"),
    summary:
      "Video animasi, bumper, dan editing konten yang saya kerjakan di Alight Motion — dari keyframe sampai ekspor.",
    description:
      "Saya bikin video animasi dan bumper untuk acara dan publikasi, termasuk waktu jadi anggota Divisi PDD Statik 2026. Semuanya — layering, keyframe, efek, sampai ekspor — saya kerjakan di Alight Motion. Hasil editing lengkapnya bisa dilihat di Google Drive.",
    roles: ["Motion graphic & animasi", "Video bumper", "Video editing"],
    tags: ["Alight Motion", "Bumper", "Editing"],
    facts: { Tools: "Alight Motion", Output: "Video animasi & bumper" },
    videos: [
      { src: VIDEO("drone-idjen"), poster: IMG("drone-idjen-poster"), cap: "Hasil editing — Idjen Cinematic (footage drone, Malang)" },
      { src: VIDEO("bumper-statik-2026"), poster: IMG("bumper-statik-2026-poster"), cap: "Hasil editing — Bumper Statik 2026" },
      { src: VIDEO("bumper-guest-lecture"), poster: IMG("bumper-guest-lecture-poster"), cap: "Hasil editing — Bumper International Guest Lecture" },
      { src: VIDEO("bumper-1"), poster: IMG("bumper-1-poster"), cap: "Hasil editing — Bumper Halal Bihalal & Milad ke-2 Istabana" },
      { src: VIDEO("motion-demo"), poster: IMG("motion-demo-poster"), cap: "Rekaman layar proses animasi" },
      { src: VIDEO("logo-reveal-1"), poster: IMG("logo-reveal-1-poster"), cap: "Logo reveal STATIK — 16:9" },
      { src: VIDEO("logo-reveal-timeline"), poster: IMG("logo-reveal-timeline-poster"), cap: "Logo reveal STATIK — versi story 9:16" },
      { src: VIDEO("logo-reveal-3d"), poster: IMG("logo-reveal-3d-poster"), cap: "Logo reveal 3D — UIN Malang" },
      { src: VIDEO("logo-reveal-2"), poster: IMG("logo-reveal-2-poster"), cap: "Logo reveal Himpunan Mahasiswa TI — 9:16" },
    ],
    images: [
      { src: IMG("motion-1"), cap: "Animasi logo Podcast Logika Muda" },
      { src: IMG("motion-2"), cap: "Rules & guidelines — Statik 2026" },
      { src: IMG("motion-3"), cap: "Animasi konten proyek 21" },
      { src: IMG("motion-4"), cap: "Animasi Follow Sosial Media TPI Porong" },
      { src: IMG("motion-5"), cap: "Konten video “Lanjutan Unboxing”" },
      { src: IMG("motion-6"), cap: "Twibbon animasi — I'm Ready for Statik 2026" },
      { src: IMG("motion-7"), cap: "Bumper Statik — Welcome to the Journey" },
      { src: IMG("motion-8"), cap: "Proses desain 8" },
    ],
    links: [{ label: "Hasil video editing ↗", href: SITE.drive }],
  },
  {
    id: "drone",
    title: "Videografi Udara — Drone",
    category: "motion",
    year: "2026",
    cover: IMG("drone-butak-poster"),
    coverPlaylist: true,
    coverPoster: IMG("drone-idjen-poster"),
    summary: "Footage udara pakai DJI Lito X1 — saya terbangkan, edit, dan color grading sendiri.",
    description:
      "Kumpulan video udara dari drone saya sendiri, DJI Lito X1: senja dengan latar Gunung Butak, Kampus 3 UIN Malang, kota Malang dari atas, sampai video sinematik malam Idjen Cinematic. Semua saya terbangkan sendiri, lalu saya edit dan color grading.",
    roles: ["Pilot drone", "Video editing", "Color grading"],
    tags: ["Drone", "Aerial", "Color Grading"],
    facts: { Unit: "DJI Lito X1", Output: "Footage udara & video sinematik" },
    videos: [
      { src: VIDEO("drone-idjen"), poster: IMG("drone-idjen-poster"), cap: "Idjen Cinematic — sinematik malam Jalan Ijen, Malang" },
      { src: VIDEO("drone-butak"), poster: IMG("drone-butak-poster"), cap: "Senja dengan latar Gunung Butak" },
      { src: VIDEO("drone-kampus3"), poster: IMG("drone-kampus3-poster"), cap: "Kampus 3 UIN Maulana Malik Ibrahim Malang dari udara" },
      { src: VIDEO("drone-kota"), poster: IMG("drone-kota-poster"), cap: "Hasil editing — footage udara kota Malang" },
      { src: VIDEO("drone-grading"), poster: IMG("drone-grading-poster"), cap: "Hasil color grading footage drone (9:16)" },
      { src: VIDEO("drone-nyore"), poster: IMG("drone-nyore-poster"), cap: "Nyore — terbang sore sambil memegang remote" },
    ],
    images: [],
  },
  {
    id: "istabana",
    title: "Publikasi Event Istabana",
    category: "design",
    year: "2026",
    cover: IMG("poster-milad-info"),
    coverVideo: VIDEO("cover-istabana"),
    coverPoster: IMG("cover-istabana-poster"),
    summary:
      "Materi publikasi Milad ke-2 & Halal Bihalal Istabana: info acara, teaser, frame live report, dan pre-order kaos.",
    description:
      "Saya bikin satu set desain dengan gaya yang sama untuk acara Istabana — poster info dan teaser \"coming soon\", frame live report dan live repost buat media sosial, sampai poster pre-order kaos halal bihalal vol. 2.",
    roles: ["Desain poster & feed", "Frame live report", "Konsistensi visual acara"],
    tags: ["Poster", "Social Media", "Event"],
    facts: { Acara: "Milad ke-2 & Halal Bihalal", Format: "Feed & story + bumper video" },
    videos: [
      { src: VIDEO("bumper-1"), poster: IMG("bumper-1-poster"), cap: "Bumper video Halal Bihalal & Milad ke-2 Istabana" },
    ],
    images: [
      { src: IMG("poster-milad-info"), cap: "Informasi Milad ke-2 Istabana" },
      { src: IMG("poster-milad-soon"), cap: "Teaser — Coming soon Milad ke-2" },
      { src: IMG("frame-live-report"), cap: "Frame live report" },
      { src: IMG("frame-live-repost"), cap: "Frame live repost" },
      { src: IMG("poster-preorder-kaos"), cap: "Pre-order kaos Halal Bihalal vol. 2" },
    ],
  },
  {
    id: "logika-muda",
    title: "Podcast Logika Muda",
    category: "brand",
    year: "2026",
    cover: IMG("banner-logika-muda"),
    coverVideo: VIDEO("cover-podcast"),
    coverPoster: IMG("cover-podcast-poster"),
    summary: "Logo, publikasi, dan video behind the scenes untuk podcast mahasiswa Logika Muda.",
    description:
      "Di Podcast Logika Muda saya masuk tim publikasi — tugasnya mengunggah hasil podcast, plus bikin logo dan banner teaser \"coming soon\" sebelum rilis.",
    roles: ["Anggota publikasi", "Desain logo & banner"],
    tags: ["Podcast", "Publikasi", "Branding"],
    facts: { Organisasi: "UIN Malang", Peran: "Publikasi" },
    videos: [
      { src: VIDEO("podcast-bts"), poster: IMG("podcast-bts-poster"), cap: "Hasil editing — behind the scenes produksi podcast" },
      { src: VIDEO("podcast-4"), poster: IMG("podcast-4-poster"), cap: "Rekaman episode Pengembangan Diri di studio" },
      { src: VIDEO("podcast-1"), poster: IMG("podcast-1-poster"), cap: "Mengoperasikan software produksi saat rekaman" },
    ],
    images: [
      { src: IMG("banner-logika-muda"), cap: "Banner — Podcast Logika Muda (coming soon)" },
      { src: IMG("logo-logika-muda"), cap: "Logo Logika Muda" },
    ],
  },
  {
    id: "posters",
    title: "Poster & Konten Sosial Media",
    category: "design",
    year: "2026",
    cover: IMG("poster-habis-gelap"),
    coverSlides: true,
    summary: "Poster acara, ucapan, dan konten feed buat pondok, komunitas, dan klien freelance.",
    description:
      "Kumpulan poster dan konten media sosial — dari \"Habis Gelap Terbitlah Terang\", poster Haul, \"Mission Complete\", Ngabari, Gathering vol. 2, ajakan follow media sosial TPI Porong, sampai poster Open Recruitment UINUX 2026–2027. Gaya desainnya saya sesuaikan dengan acaranya dan siapa yang bakal lihat.",
    roles: ["Konsep visual", "Layout & tipografi", "Editing foto"],
    tags: ["Poster", "Feed", "Freelance"],
    facts: { Format: "Poster & feed", Klien: "Pondok, komunitas, freelance" },
    images: [
      { src: IMG("poster-habis-gelap"), cap: "Poster — Habis Gelap Terbitlah Terang" },
      { src: IMG("poster-mission-complete"), cap: "Poster — Mission Complete" },
      { src: IMG("poster-haul"), cap: "Poster Haul" },
      { src: IMG("poster-ngabari"), cap: "Poster Ngabari" },
      { src: IMG("poster-gathering"), cap: "Gathering vol. 2" },
      { src: IMG("poster-follow-tpi"), cap: "Follow media sosial TPI Porong" },
      { src: IMG("journey-uinux-oprec"), cap: "Poster Open Recruitment Pengurus UINUX 2026–2027" },
    ],
  },
  {
    id: "logos",
    title: "Identitas & Logo",
    category: "brand",
    year: "2026",
    cover: IMG("logo-zdnx"),
    coverSlides: true,
    summary: "Logo dan emblem untuk komunitas, brand pribadi, dan watermark karya.",
    description:
      "Beberapa logo yang saya buat: Podcast Logika Muda, Patricx, emblem ZDNX, Avenaloka, dan watermark pribadi @Zdny.prst yang saya pasang di karya-karya saya.",
    roles: ["Desain logo & emblem", "Identitas visual"],
    tags: ["Logo", "Branding", "Emblem"],
    facts: { Jumlah: "5 identitas", Format: "Logo & watermark" },
    images: [
      { src: IMG("logo-zdnx"), cap: "Emblem ZDNX" },
      { src: IMG("logo-logika-muda"), cap: "Logo Podcast Logika Muda" },
      { src: IMG("logo-patricx"), cap: "Logo Patricx" },
      { src: IMG("logo-avenaloka"), cap: "Logo Avenaloka" },
      { src: IMG("logo-zdny-prst"), cap: "Watermark @Zdny.prst" },
    ],
  },
  {
    id: "statik",
    title: "Visual Animasi — PDD Statik 2026",
    category: "motion",
    year: "2026",
    cover: IMG("statik-2026-reveal-poster"),
    coverVideo: VIDEO("cover-hmti"),
    coverPoster: IMG("cover-hmti-poster"),
    summary: "Logo reveal, bumper, dan animasi untuk Statik 2026, waktu saya jadi anggota Divisi PDD — Medinfo.",
    description:
      "Waktu jadi panitia Statik 2026 (Semarak Ta'aruf Teknik Informatika) di Divisi PDD — Medinfo, HMPS Teknik Informatika \"Encoder\" UIN Malang, saya bikin animasi untuk acaranya: logo reveal Himpunan Mahasiswa TI, logo reveal HIMATIF × STATIK 2026, logo reveal STATIK versi 16:9 dan story 9:16, video bumper, sampai twibbon dan animasi untuk media sosial. Semuanya saya kerjakan di Alight Motion.",
    roles: ["Animasi logo reveal", "Video bumper acara", "Visual animasi media sosial"],
    tags: ["Alight Motion", "Logo Reveal", "Bumper"],
    facts: { Acara: "Statik 2026", Divisi: "PDD — Medinfo", Tools: "Alight Motion" },
    videos: [
      { src: VIDEO("logo-reveal-2"), poster: IMG("logo-reveal-2-poster"), cap: "Logo reveal Himpunan Mahasiswa TI — 9:16" },
      { src: VIDEO("statik-2026-reveal"), poster: IMG("statik-2026-reveal-poster"), cap: "Animasi logo reveal HIMATIF × STATIK 2026" },
      { src: VIDEO("logo-reveal-1"), poster: IMG("logo-reveal-1-poster"), cap: "Logo reveal STATIK — 16:9" },
      { src: VIDEO("logo-reveal-timeline"), poster: IMG("logo-reveal-timeline-poster"), cap: "Logo reveal STATIK — versi story 9:16" },
      { src: VIDEO("bumper-statik-2026"), poster: IMG("bumper-statik-2026-poster"), cap: "Bumper Statik 2026" },
    ],
    images: [
      { src: IMG("motion-6"), cap: "Twibbon animasi — I'm Ready for Statik 2026" },
      { src: IMG("motion-7"), cap: "Bumper Statik — Welcome to the Journey" },
      { src: IMG("motion-2"), cap: "Rules & guidelines — Statik 2026" },
    ],
  },
  {
    id: "live",
    title: "Live Streaming & Sound System",
    category: "field",
    year: "2023–2026",
    cover: IMG("field-stream"),
    coverSlides: true,
    summary: "Pegang live streaming pakai OBS/vMix dan sound system di acara pondok.",
    description:
      "Selama 3 tahun di tim multimedia Pondok Pesantren At-Tibyan, saya pegang dokumentasi, live streaming pakai OBS/vMix, dan sound system di macam-macam acara — kajian, wisuda, sampai acara besar.",
    roles: ["Operator live streaming", "Operator sound system", "Dokumentasi"],
    tags: ["OBS", "vMix", "Audio Mixer", "Broadcast"],
    facts: { Durasi: "3 tahun", Tools: "OBS · vMix · Mixer" },
    images: [
      { src: IMG("field-stream"), cap: "Setup live streaming" },
      { src: IMG("field-mixer"), cap: "Turun lapangan — mixer sound" },
      { src: IMG("field-sound"), cap: "Mengoperasikan sound system" },
      { src: IMG("field-2"), cap: "Bukti lapangan" },
      { src: IMG("field-4"), cap: "Bukti lapangan" },
      { src: IMG("field-5"), cap: "Bukti lapangan" },
      { src: IMG("field-6"), cap: "Bukti lapangan" },
      { src: IMG("field-7"), cap: "Bukti lapangan" },
    ],
  },
];

/* ---------- TOOLS & KETERAMPILAN ---------- */
const TOOL_GROUPS = [
  { id: "all", label: "Semua" },
  { id: "visual", label: "Desain & Motion" },
  { id: "broadcast", label: "Broadcast, Audio & Drone" },
  { id: "dev", label: "Web & Aplikasi" },
];

const TOOLS = [
  { name: "Alight Motion", icons: ["alight"], group: "visual", level: "Utama", years: "Harian", desc: "Buat video editing, animasi keyframe, bumper, motion graphic, dan lainnya.", projects: ["motion", "statik", "istabana", "posters", "logos"] },
  { name: "Video Editing", icons: ["alight", "capcut"], group: "visual", level: "Utama", years: "Freelance", desc: "Memotong, menyusun, dan merapikan video acara atau konten media sosial pakai Alight Motion.", projects: ["motion", "statik"] },
  { name: "Desain Grafis", icons: ["alight", "figma", "canva", "corel"], group: "visual", level: "Utama", years: "Freelance", desc: "Poster, feed, banner, frame, dan materi publikasi acara pakai Alight Motion, Figma, Canva, dan CorelDRAW.", projects: ["istabana", "posters"] },
  { name: "Affinity", icons: ["affinity"], group: "visual", level: "Mahir", years: "Proyek", desc: "Buat desain poster, feed, dan materi publikasi.", projects: ["posters", "istabana"] },
  { name: "Adobe Photoshop", icons: ["photoshop"], group: "visual", level: "Mahir", years: "Proyek", desc: "Desain grafis dan edit foto: retouch, manipulasi, dan gabung-gabung gambar.", projects: ["posters", "istabana"] },
  { name: "Pinterest", icons: ["pinterest"], group: "visual", level: "Pendukung", years: "Harian", desc: "Cari referensi desain, ide layout, dan elemen visual sebelum mulai bikin.", projects: ["posters", "istabana", "logos"] },
  { name: "Branding & Logo", icons: ["alight", "illustrator"], group: "visual", level: "Mahir", years: "Proyek", desc: "Bikin logo dan identitas visual pakai Alight Motion dan Adobe Illustrator.", projects: ["logos", "logika-muda"] },
  { name: "OBS Studio", icons: ["obs"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Live streaming acara: atur scene, overlay, dan sumber video/audio.", projects: ["live"] },
  { name: "vMix", icons: ["vmix"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Live streaming multi-kamera dan switching untuk acara besar.", projects: ["live"] },
  { name: "Sound System", icons: ["speaker"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Pegang mixer audio dan jaga suara tetap jernih selama acara.", projects: ["live"] },
  { name: "Drone — DJI Lito X1", icons: ["drone"], group: "broadcast", level: "Pilot", years: "2026", desc: "Terbangkan drone sendiri (DJI Lito X1) buat ambil footage udara: di luar ruangan sudah lancar, di dalam ruangan lihat kondisi dulu.", projects: ["drone"], journey: "Pilot Drone" },
  { name: "Dokumentasi", icons: ["camera"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Foto & video kegiatan pondok, OSIS, dan acara kampus.", projects: ["live"] },
  { name: "UI/UX Design (Figma)", icons: ["figma"], group: "dev", level: "Belajar", years: "Proyek", desc: "Desain susunan halaman, navigasi, dan tampilan web & mobile biar rapi dan seragam.", projects: ["spp-tpi"] },
  { name: "Front-end Web (HTML/CSS)", icons: ["html"], group: "dev", level: "Belajar", years: "Proyek", desc: "Mengubah desain UI jadi tampilan web yang responsif.", projects: ["spp-tpi"] },
  { name: "Visual Studio Code", icons: ["vscode"], group: "dev", level: "Belajar", years: "Proyek", desc: "Editor kode yang saya pakai buat nulis, jalanin, dan debug program.", projects: ["spp-tpi"] },
];

/* ---------- KEAHLIAN (ACCORDION) ---------- */
const EXPERTISE = [
  {
    title: "Desain Grafis", accent: "& Konten",
    tags: ["Poster", "Feed", "Logo", "Merchandise"],
    desc: "Bikin poster, konten media sosial, logo, dan merchandise yang gampang dipahami. Saya mulai dengan memahami acaranya dan siapa yang mau dijangkau, baru menentukan font, warna, dan layout biar semua materinya seragam.",
    points: ["Satu set publikasi acara yang seragam", "Logo & identitas visual", "Mockup dan materi promosi"],
    project: "istabana",
  },
  {
    title: "Motion", accent: "& Video Editing",
    tags: ["Alight Motion", "Bumper", "Animasi"],
    desc: "Bikin desain jadi bergerak: video bumper, animasi teks, dan editing konten. Timing dan ritmenya saya perhatikan biar pesannya sampai.",
    points: ["Video bumper & opening acara", "Motion graphic untuk media sosial", "Editing video dokumentasi"],
    project: "motion",
  },
  {
    title: "Live Streaming", accent: "& Sound System",
    tags: ["OBS", "vMix", "Mixer"],
    desc: "Tiga tahun saya pegang live streaming dan audio di acara pondok — menyiapkan scene dan overlay, mengatur kamera, dan menjaga suara tetap jernih dari awal sampai akhir acara.",
    points: ["Setup & operasi OBS/vMix", "Operasi mixer audio", "Dokumentasi foto & video"],
    project: "live",
  },
  {
    title: "Pilot Drone", accent: "& Videografi Udara",
    tags: ["DJI Lito X1", "Aerial", "Color Grading"],
    desc: "Saya terbangkan drone sendiri (DJI Lito X1) buat ambil footage udara. Di luar ruangan sudah lancar — kampus, kota, sampai pemandangan gunung. Di dalam ruangan lihat kondisi dulu; di Sport Center UIN Malang sudah berani terbang. Hasilnya saya edit dan color grading sendiri.",
    points: ["Footage udara outdoor", "Terbang indoor sesuai kondisi", "Editing & color grading footage"],
    journey: "Pilot Drone",
  },
];

/* ---------- PERJALANAN (PENDIDIKAN & PENGALAMAN) ---------- */
const JOURNEY = [
  {
    type: "Organisasi", org: "Ponpes Madrasah At-Tibyan", role: "Anggota Multimedia Pondok Pesantren", period: "2022 – 2024",
    points: [
      "Pegang urusan multimedia pondok: dokumentasi, desain, dan editing konten.",
      "Live streaming pakai OBS/vMix.",
      "Jadi operator sound system di acara pondok.",
    ],
    /* Detail & bukti — tampil saat kartu diklik. Kosongkan proofs jika belum ada bukti. */
    detail: "Saya ikut tim Multimedia Pondok Pesantren At-Tibyan dari 2022 sampai 2024. Bareng tim, saya pegang dokumentasi, desain, editing konten, live streaming, dan sound system di banyak acara pondok — dan dapat sertifikat di akhir masa tugas.",
    proofs: [
      { src: IMG("cert-multimedia"), cap: "Sertifikat Anggota Pengurus Multimedia — Ponpes At-Tibyan 2022–2024" },
      { src: IMG("journey-multimedia-1"), cap: "Tim multimedia di meja mixer & live streaming acara pondok" },
      { src: IMG("journey-multimedia-2"), cap: "Bertugas di meja multimedia saat acara malam" },
    ],
  },
  {
    type: "Organisasi", org: "Ponpes Madrasah At-Tibyan", role: "Anggota OSIS SMA — Divisi PDD", period: "2023 – 2024",
    points: ["Dokumentasi kegiatan.", "Desain dan edit konten publikasi OSIS."],
    detail: "Jadi anggota OSIS SMA di Divisi PDD (Publikasi, Dekorasi & Dokumentasi) tahun 2023–2024. Tugas saya dokumentasi kegiatan, serta desain dan edit konten publikasi OSIS.",
    proofNote: "Sertifikat OSIS-nya sebenarnya ada, tapi file-nya hilang. Waktu di pondok, santri juga tidak boleh pegang kamera atau HP, jadi tidak ada foto dari kegiatan ini.",
  },
  {
    type: "Pendidikan", org: "UIN Malang", role: "Mahasiswa Teknik Informatika", period: "2024",
    points: [
      "Belajar bikin software, UI/UX, dan aplikasi.",
      "Ikut organisasi, kepanitiaan, dan tim developer selama kuliah.",
    ],
    detail: "Kuliah di Teknik Informatika, Fakultas Sains dan Teknologi, UIN Maulana Malik Ibrahim Malang, angkatan 2024. Di luar kuliah, saya ikut organisasi, jadi panitia acara kampus, dan gabung tim developer aplikasi.",
    proofs: [
      { src: IMG("cert-statik-2024"), cap: "Sertifikat Peserta Statik 2024 — Semarak Ta'aruf Teknik Informatika" },
      { src: IMG("cert-pkpba"), cap: "Sertifikat PKPBA 2024/2025 — Pusat Pengembangan Bahasa UIN Malang (Cumlaude)" },
      { src: IMG("journey-mahasiswa-1"), cap: "Kampus UIN Maulana Malik Ibrahim Malang" },
      { src: IMG("journey-mahasiswa-2"), cap: "Bersama mahasiswa baru di acara kampus" },
    ],
  },
  {
    type: "Tim Freelance", org: "Saat kuliah", role: "Anggota Developer Aplikasi", period: "2026",
    points: ["Desain UI/UX website dan aplikasi.", "Bantu mengerjakan front-end dari desainnya."],
    detail: "Waktu kuliah saya gabung tim freelance developer aplikasi. Proyek utamanya SPP TPI — aplikasi pembayaran SPP & tata usaha untuk Taman Pendidikan Islam (TPI) Porong. Saya mendesain UI/UX web dan mobile, bantu front-end, lalu ikut presentasi aplikasinya langsung di sekolah.",
    project: "spp-tpi", /* tombol "Buka proyek" di jendela detail */
    proofs: [
      { src: IMG("present-2"), cap: "Demo aplikasi SPP TPI di depan pihak sekolah" },
      { src: IMG("present-5"), cap: "Presentasi aplikasi di TPI Porong" },
      { src: IMG("present-4"), cap: "Sesi presentasi bersama guru & staf tata usaha" },
      { src: IMG("app-design-board"), cap: "Papan desain UI — semua layar aplikasi" },
      { src: IMG("app-dashboard"), cap: "Dashboard Tata Usaha (web)" },
      { src: IMG("app-tpi-gate"), cap: "Yayasan Pesantren Umroniyah — TPI Porong" },
    ],
  },
  {
    type: "Kepanitiaan", org: "UIN Malang", role: "Anggota Publikasi — Podcast Logika Muda", period: "2026",
    points: ["Upload hasil podcast ke media sosial.", "Bikin logo dan banner teaser podcast."],
    detail: "Masuk tim publikasi Podcast \"Logika Muda\" yang diadakan DEMA Fakultas Sains dan Teknologi UIN Malang (3 Agustus 2026). Selain bikin logo dan banner teaser, saya juga ikut di balik layar waktu rekaman — pegang software produksi, pantau kamera, lalu edit video behind the scenes buat diunggah.",
    project: "logika-muda",
    proofs: [
      { src: IMG("podcast-bts-poster"), video: VIDEO("podcast-bts"), cap: "Hasil editing — behind the scenes produksi podcast" },
      { src: IMG("cert-podcast"), cap: "Sertifikat Tim Publikasi — Podcast \"Logika Muda\", DEMA FST UIN Malang" },
      { src: IMG("logo-logika-muda"), cap: "Desain logo Podcast Logika Muda" },
      { src: IMG("banner-logika-muda"), cap: "Desain banner teaser — coming soon" },
      { src: IMG("podcast-1-poster"), video: VIDEO("podcast-1"), cap: "Mengoperasikan software produksi saat rekaman" },
      { src: IMG("podcast-2-poster"), video: VIDEO("podcast-2"), cap: "Mengecek preview kamera sebelum take" },
      { src: IMG("podcast-3-poster"), video: VIDEO("podcast-3"), cap: "Suasana rekaman bersama narasumber" },
      { src: IMG("podcast-4-poster"), video: VIDEO("podcast-4"), cap: "Rekaman episode Pengembangan Diri di studio" },
      { src: IMG("podcast-5-poster"), video: VIDEO("podcast-5"), cap: "Memantau jalannya rekaman dari ruang kontrol" },
      { src: IMG("podcast-6-poster"), video: VIDEO("podcast-6"), cap: "Kru dan narasumber di studio podcast" },
    ],
  },
  {
    type: "Kepanitiaan", org: "UIN Malang", role: "Anggota Statik 2026 — Divisi PDD", period: "2026",
    points: ["Dokumentasi dan desain acara.", "Bikin video animasi / bumper dan edit konten."],
    detail: "Jadi panitia Statik 2026 (Semarak Ta'aruf Teknik Informatika) dari HMPS Teknik Informatika \"Encoder\", di Divisi PDD — Medinfo. Saya dokumentasi acara pakai gimbal dan kamera, dan bikin animasi logo reveal serta bumper yang diputar waktu acara.",
    project: "statik",
    proofs: [
      { src: IMG("cert-statik-2026"), cap: "Sertifikat Panitia Statik 2026 — HMPS TI \"Encoder\", 12 September 2026" },
      { src: IMG("statik-2026-reveal-poster"), video: VIDEO("statik-2026-reveal"), cap: "Hasil editing — animasi logo reveal HIMATIF × STATIK 2026" },
      { src: IMG("bumper-statik-2026-poster"), video: VIDEO("bumper-statik-2026"), cap: "Hasil editing — Bumper Statik 2026" },
      { src: IMG("journey-statik-3"), cap: "Bertugas dokumentasi dengan gimbal di Statik 2026" },
      { src: IMG("journey-statik-1"), cap: "Tim Medinfo Statik 2026 bersama maskot HIMATIF" },
      { src: IMG("journey-statik-2"), cap: "Foto bersama panitia Divisi PDD — Medinfo" },
    ],
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Anggota Data Science Enthusiasts", period: "2026 – sekarang",
    points: ["Belajar dan diskusi soal data science bareng anggota komunitas."],
    detail: "Anggota divisi CREATIVE di komunitas Data Science Enthusiasts (DSE) UIN Maulana Malik Ibrahim Malang. Selain belajar data science bareng yang lain, saya juga bikin konten publikasi komunitas — salah satunya seri feed Recap Day dan Pemateri untuk IT Incubation 2026 (Pengenalan Komunitas DSE).",
    proofs: [
      { src: IMG("journey-dse-design"), cap: "Desain feed IT Incubation 2026 — Recap Day 1–3 & Pemateri 1–3 (Figma)" },
      { src: IMG("journey-dse-2"), cap: "Foto bersama peserta IT Incubation — Data Science Enthusiast 2026" },
      { src: IMG("journey-dse-1"), cap: "Kumpul bersama anggota Data Science Enthusiasts" },
    ],
  },
  {
    type: "Kepanitiaan", org: "UIN Malang", role: "Anggota ARTMOSFAIR 2026 — Divisi PDD", period: "2026",
    points: ["Dokumentasi dan desain publikasi acara."],
    detail: "Panitia ARTMOSFAIR 2026 \"Ocean of Harmony\" dari DEMA Fakultas Sains dan Teknologi UIN Malang (14 November 2026), di Divisi PDD. Tugas saya dokumentasi acara dan bantu desain publikasi, dari persiapan sampai hari-H.",
    proofs: [
      { src: IMG("cert-artmosfair"), cap: "Sertifikat Panitia ARTMOSFAIR \"Ocean of Harmony\" — DEMA FST UIN Malang, 14 November 2026" },
      { src: IMG("journey-artmos-1"), cap: "Foto bersama seluruh panitia ARTMOSFAIR 2026" },
      { src: IMG("journey-artmos-2"), cap: "Bertugas di meja kontrol saat acara berlangsung" },
      { src: IMG("journey-artmos-3"), cap: "Di belakang panggung saat malam acara" },
    ],
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Anggota Ethernet-0", period: "2026 – sekarang",
    points: ["Ikut kegiatan dan program Ethernet-0 di CREATIVE."],
    detail: "Baru gabung di komunitas Ethernet-0, divisi CREATIVE. Sekarang masih ikut kegiatan dan pertemuan sambil kenalan dengan anggota lain.",
    proofs: [
      { src: IMG("journey-ethernet-1"), cap: "Kumpul bersama anggota Ethernet-0", pos: "50% 78%" },
    ],
    proofNote: "Karena baru gabung, belum ada proyek bareng komunitas ini. Nanti saya tambahkan kalau sudah ada kegiatan atau karya.",
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Ketua Divisi UINUX", period: "2026 – sekarang",
    points: ["Memimpin dan mengatur anggota divisi UINUX.", "Menyusun kegiatan dan program kerja divisi."],
    detail: "Saya direkrut ke UINUX — komunitas UI/UX Design UIN Maulana Malik Ibrahim Malang — dan dipercaya jadi Ketua Divisi CREATIVE untuk periode 2026–2027. Salah satu karya pertama saya di sini adalah poster Open Recruitment Pengurus UINUX 2026–2027.",
    proofs: [
      { src: IMG("journey-uinux-oprec"), cap: "Desain poster Open Recruitment Pengurus UINUX 2026–2027", pos: "50% 20%" },
    ],
    proofNote: "Karena baru gabung dan langsung jadi ketua divisi, belum ada dokumentasi kegiatan lain. Nanti saya tambahkan seiring program kerjanya jalan.",
  },
  {
    type: "Keahlian", org: "DJI Lito X1", role: "Pilot Drone", period: "2026 – sekarang",
    points: [
      "Terbang di luar ruangan buat ambil footage udara.",
      "Terbang di dalam ruangan tergantung kondisi — di Sport Center UIN Malang sudah berani.",
      "Edit dan color grading hasil footage drone.",
    ],
    detail: "Saya punya drone sendiri, DJI Lito X1. Di luar ruangan saya sudah lancar ambil footage — kampus, kota, sampai pemandangan gunung. Di dalam ruangan saya lihat kondisi dulu; di Sport Center UIN Malang sudah berani terbang. Hasilnya saya edit dan color grading sendiri.",
    proofs: [
      { src: IMG("drone-pilot-1-poster"), video: VIDEO("drone-pilot-1"), cap: "Dokumentasi — saya menerbangkan drone dari tangan (hand launch)" },
      { src: IMG("drone-pilot-2-poster"), video: VIDEO("drone-pilot-2"), cap: "Dokumentasi — saya mengendalikan drone dengan remote DJI" },
      { src: IMG("drone-idjen-poster"), video: VIDEO("drone-idjen"), cap: "Idjen Cinematic — sinematik malam Jalan Ijen, Malang (drone & editing)" },
      { src: IMG("drone-butak-poster"), video: VIDEO("drone-butak"), cap: "Senja dengan latar Gunung Butak" },
      { src: IMG("drone-kampus3-poster"), video: VIDEO("drone-kampus3"), cap: "Kampus 3 UIN Maulana Malik Ibrahim Malang dari udara" },
      { src: IMG("drone-kota-poster"), video: VIDEO("drone-kota"), cap: "Hasil editing — footage udara kota Malang" },
      { src: IMG("drone-grading-poster"), video: VIDEO("drone-grading"), cap: "Hasil color grading footage drone (9:16)" },
      { src: IMG("drone-nyore-poster"), video: VIDEO("drone-nyore"), cap: "Nyore — terbang sore sambil memegang remote" },
    ],
  },
  {
    type: "Akademik", org: "TRIVELA · Desa Sumbersari, Blitar", role: "KKM Mandiri — Ketua Divisi Kreatif", period: "2026 – 2027",
    points: [
      "Pimpin divisi kreatif di KKM (Kuliah Kerja Mahasiswa) Mandiri TRIVELA.",
      "Bikin identitas visual: logo, watermark, layar/banner, baju vest, ID card, dan feed Instagram.",
      "Dokumentasi kegiatan pengabdian, termasuk footage drone.",
    ],
    detail: "Ketua Divisi Kreatif di KKM Mandiri TRIVELA (\"Bending the Future, Transforming the Village\") di Desa Sumbersari, Blitar. Persiapannya dari 2026, dan KKM-nya jalan 28 Desember 2026 – 4 Februari 2027. Semua kebutuhan visual tim saya yang pegang — logo, watermark, layar dan banner media sosial, baju vest, ID card semua anggota, sampai feed Instagram — semuanya dibuat di Figma.",
    proofs: [
      { src: IMG("journey-kkm-idcard"), cap: "ID card Divisi Kreatif — KKM Mandiri TRIVELA, Desa Sumbersari Blitar", pos: "50% 30%" },
      { src: IMG("kkm-logo"), cap: "Logo TRIVELA — \"Bending the Future, Transforming the Village\"", fit: "contain" },
      { src: IMG("kkm-vest"), cap: "Desain baju vest TRIVELA — tampak depan & belakang" },
      { src: IMG("kkm-coming-soon"), cap: "Banner media sosial — Coming Soon KKN-M Desa Sumbersari" },
      { src: IMG("kkm-layar"), thumb: IMG("kkm-layar-thumb"), cap: "Desain layar (banner panjang) KKM-Mandiri TRIVELA — Pengabdian Masyarakat", fit: "contain" },
      { src: IMG("kkm-lockup"), cap: "Lockup logo UIN Malang × TRIVELA", fit: "contain" },
      { src: IMG("journey-kkm-figma"), cap: "Workspace Figma TRIVELA — logo, watermark, layar, baju vest, ID card, banner & feed IG" },
    ],
  },
];

/* ---------- GALERI EVENT ---------- */
const EVENTS = [
  { src: IMG("event-01"), cap: "Dokumentasi acara pondok" },
  { src: IMG("event-02"), cap: "Tamu undangan acara" },
  { src: IMG("event-03"), cap: "Foto bersama di panggung" },
  { src: IMG("event-04"), cap: "Foto bersama santri & asatidz" },
  { src: IMG("event-05"), cap: "Dokumentasi dari balik layar" },
  { src: IMG("event-06"), cap: "Halal Bihalal & Perayaan Milad ke-1" },
  { src: IMG("event-07"), cap: "Wisuda — di atas panggung" },
  { src: IMG("event-08"), cap: "Wisuda — penyerahan" },
  { src: IMG("event-09"), cap: "Kajian di panggung utama" },
  { src: IMG("event-10"), cap: "Tayangan video di layar acara" },
  { src: IMG("event-11"), cap: "Sambutan di podium" },
  { src: IMG("event-12"), cap: "Penyerahan bingkisan" },
  { src: IMG("event-13"), cap: "Santri menunggu acara" },
  { src: IMG("event-14"), cap: "Foto bersama tim" },
];

/* ---------- BUKTI PEKERJAAN ---------- */
const PROOF_GROUPS = [
  { id: "all", label: "Semua" },
  { id: "anim", label: "Animator / Desainer" },
  { id: "field", label: "Turun lapangan" },
];

const PROOF = [
  { src: IMG("motion-1"), cap: "Animasi logo Podcast Logika Muda", group: "anim" },
  { src: IMG("motion-2"), cap: "Rules & guidelines — Statik 2026", group: "anim" },
  { src: IMG("motion-3"), cap: "Animasi konten proyek 21", group: "anim" },
  { src: IMG("motion-4"), cap: "Animasi Follow Sosial Media TPI Porong", group: "anim" },
  { src: IMG("motion-5"), cap: "Konten video “Lanjutan Unboxing”", group: "anim" },
  { src: IMG("motion-6"), cap: "Twibbon animasi — I'm Ready for Statik 2026", group: "anim" },
  { src: IMG("motion-7"), cap: "Bumper Statik — Welcome to the Journey", group: "anim" },
  { src: IMG("motion-8"), cap: "Proses desain", group: "anim" },
  { src: IMG("field-mixer"), cap: "Turun lapangan — mixer sound", group: "field" },
  { src: IMG("field-2"), cap: "Bukti lapangan", group: "field" },
  { src: IMG("field-sound"), cap: "Operasi sound system", group: "field" },
  { src: IMG("field-4"), cap: "Bukti lapangan", group: "field" },
  { src: IMG("field-5"), cap: "Bukti lapangan", group: "field" },
  { src: IMG("field-6"), cap: "Bukti lapangan", group: "field" },
  { src: IMG("field-7"), cap: "Bukti lapangan", group: "field" },
];

/* ---------- SERTIFIKAT ---------- */
const CERTS = [
  { src: IMG("cert-multimedia"), cap: "Anggota Pengurus Multimedia — Ponpes At-Tibyan", role: "Anggota Pengurus Multimedia", org: "Ponpes At-Tibyan", date: "2022 – 2024" },
  { src: IMG("cert-podcast"), cap: "Tim Publikasi — Podcast “Logika Muda”", role: "Tim Publikasi", org: "DEMA FST UIN Malang", date: "3 Agustus 2026" },
  { src: IMG("cert-statik-2026"), cap: "Panitia — Statik 2026", role: "Panitia", org: "HMPS Teknik Informatika “Encoder”", date: "12 September 2026" },
  { src: IMG("cert-artmosfair"), cap: "Panitia — Artmosfair “Ocean of Harmony”", role: "Panitia", org: "DEMA FST UIN Malang", date: "14 November 2026" },
];

const FORM_TYPES = ["Desain poster/feed", "Logo & branding", "Video / animasi", "Live streaming", "UI/UX aplikasi", "Lainnya"];

/* ---------- PEMUTAR MUSIK (file MP3 lokal di assets/music/) ---------- */
const MUSIC = {
  folder: "assets/music/",   // taruh file MP3 di folder ini, nama file harus sama persis
  tracks: [
    { file: "shine.mp3", title: "Shine", artist: "Onycs" },
  ],
};

/* ---------- HALAMAN KARYA PER KATEGORI (karya.html?k=<id>) ----------
   Bagian Work di beranda menampilkan kartu kategori ini; tiap kartu membuka halamannya sendiri.
   VID("nama") → assets/video/nama.mp4 + poster assets/img/nama-poster.webp
   PIC("nama") → assets/img/nama.webp */
const VID = (name, cap) => ({ src: VIDEO(name), poster: IMG(`${name}-poster`), cap, video: true });
const PIC = (name, cap) => ({ src: IMG(name), cap });
const WORK_PAGES = [
  {
    id: "video-editing", title: "Video", em: "Editing",
    desc: "Bumper acara, konten podcast, dan video sinematik — dari pilih footage, susun alur, sampai color grading dan ekspor.",
    coverVideo: VIDEO("drone-idjen"), coverPoster: IMG("drone-idjen-poster"),
    items: [
      VID("drone-idjen", "Idjen Cinematic — Kota Malang"),
      VID("bumper-statik-2026", "Bumper Statik 2026"),
      VID("bumper-guest-lecture", "Bumper International Guest Lecture"),
      VID("bumper-1", "Bumper Halal Bihalal & Milad ke-2 Istabana"),
      VID("podcast-bts", "Behind the scenes produksi Podcast Logika Muda"),
      VID("drone-grading", "Color grading footage drone (9:16)"),
      PIC("motion-5", "Konten video “Lanjutan Unboxing”"),
    ],
  },
  {
    id: "video-animasi", title: "Video", em: "Animasi",
    desc: "Logo reveal, twibbon animasi, dan konten motion yang saya bikin di Alight Motion.",
    coverVideo: VIDEO("logo-reveal-3d"), coverPoster: IMG("logo-reveal-3d-poster"),
    items: [
      VID("statik-2026-reveal", "Logo reveal HIMATIF × STATIK 2026"),
      VID("logo-reveal-3d", "Logo reveal 3D — UIN Malang"),
      VID("logo-reveal-1", "Logo reveal STATIK — 16:9"),
      VID("logo-reveal-2", "Logo reveal Himpunan Mahasiswa TI — 9:16"),
      VID("logo-reveal-timeline", "Logo reveal STATIK — versi story 9:16"),
      VID("motion-demo", "Rekaman layar proses animasi"),
      PIC("motion-1", "Animasi logo Podcast Logika Muda"),
      PIC("motion-6", "Twibbon animasi — I'm Ready for Statik 2026"),
      PIC("motion-7", "Bumper Statik — Welcome to the Journey"),
      PIC("motion-2", "Rules & guidelines — Statik 2026"),
      PIC("motion-3", "Animasi konten proyek 21"),
      PIC("motion-4", "Animasi Follow Sosial Media TPI Porong"),
      PIC("motion-8", "Proses animasi di Alight Motion"),
    ],
  },
  {
    id: "desain-grafis", title: "Desain", em: "Grafis",
    desc: "Poster acara, konten media sosial, frame live, dan materi publikasi lainnya.",
    items: [
      PIC("poster-habis-gelap", "Poster — Habis Gelap Terbitlah Terang"),
      PIC("poster-milad-info", "Informasi Milad ke-2 Istabana"),
      PIC("poster-milad-soon", "Teaser — Coming soon Milad ke-2"),
      PIC("poster-haul", "Poster Haul"),
      PIC("poster-gathering", "Gathering vol. 2"),
      PIC("poster-mission-complete", "Poster — Mission Complete"),
      PIC("journey-uinux-oprec", "Poster Open Recruitment Pengurus UINUX 2026–2027"),
      PIC("frame-live-report", "Frame live report"),
      PIC("frame-live-repost", "Frame live repost"),
      PIC("poster-preorder-kaos", "Pre-order kaos Halal Bihalal vol. 2"),
      PIC("poster-follow-tpi", "Follow media sosial TPI Porong"),
      PIC("poster-ngabari", "Poster Ngabari"),
      PIC("banner-logika-muda", "Banner — Podcast Logika Muda"),
      PIC("kkm-coming-soon", "KKM Mandiri — Coming soon"),
      PIC("kkm-vest", "KKM Mandiri — Desain rompi"),
    ],
  },
  {
    id: "desain-logo", title: "Desain", em: "Logo",
    desc: "Logo, emblem, dan watermark untuk komunitas, podcast, sampai identitas pribadi — dibuat simpel dan gampang diingat.",
    items: [
      PIC("logo-zdnx", "Emblem ZDNX"),
      PIC("logo-logika-muda", "Logo Podcast Logika Muda"),
      PIC("logo-patricx", "Logo Patricx"),
      PIC("logo-avenaloka", "Logo Avenaloka"),
      PIC("logo-zdny-prst", "Watermark @Zdny.prst"),
      PIC("kkm-logo", "Logo KKM Mandiri TRIVELA"),
      PIC("kkm-lockup", "Lockup logo KKM Mandiri"),
    ],
  },
  {
    id: "pilot-drone", title: "Pilot", em: "Drone",
    desc: "Footage udara pakai DJI Lito X1 — saya terbangkan, rekam, edit, dan color grading sendiri.",
    coverVideo: VIDEO("drone-kampus3"), coverPoster: IMG("drone-kampus3-poster"),
    items: [
      VID("drone-idjen", "Idjen Cinematic — sinematik malam Jalan Ijen, Malang"),
      VID("drone-butak", "Senja dengan latar Gunung Butak"),
      VID("drone-kampus3", "Kampus 3 UIN Maulana Malik Ibrahim Malang dari udara"),
      VID("drone-kota", "Footage udara kota Malang"),
      VID("drone-nyore", "Nyore — terbang sore sambil memegang remote"),
      VID("drone-grading", "Hasil color grading footage drone (9:16)"),
      VID("drone-pilot-1", "Dokumentasi — saya menerbangkan drone dari tangan (hand launch)"),
      VID("drone-pilot-2", "Dokumentasi — saya mengendalikan drone dengan remote DJI"),
    ],
  },
  {
    id: "live-streaming", title: "Operator", em: "Live Streaming",
    desc: "Menyiapkan dan menjalankan live streaming acara pondok dan kampus — kamera, switcher, software streaming, sampai produksi podcast.",
    items: [
      PIC("field-stream", "Setup live streaming"),
      PIC("field-2", "Menjalankan live streaming di acara"),
      PIC("field-4", "Tim live streaming"),
      PIC("field-7", "Bertugas di meja operator"),
      PIC("field-5", "Bersama tim di lokasi acara"),
      VID("podcast-1", "Mengoperasikan software produksi saat rekaman podcast"),
      VID("podcast-5", "Memantau jalannya rekaman dari ruang kontrol"),
      VID("podcast-2", "Mengecek preview kamera sebelum take"),
    ],
  },
  {
    id: "sound-system", title: "Sound", em: "System",
    desc: "Pegang mixer dan sound system di pengajian, wisuda, dan acara besar — dari cek sound sampai acara selesai.",
    items: [
      PIC("field-sound", "Mengoperasikan sound system"),
      PIC("field-mixer", "Turun lapangan — mixer sound"),
      PIC("field-6", "Tim multimedia di meja mixer"),
    ],
  },
];
