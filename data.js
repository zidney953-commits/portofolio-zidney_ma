/* =========================================================
   DATA PORTOFOLIO — edit konten di file ini saja.
   Semua gambar ada di assets/img/ (format .webp).
   ========================================================= */
const IMG = (name) => `assets/img/${name}.webp`;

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
    desc: "Desain grafis, branding, motion & video editing, hingga dokumentasi dan live streaming di lapangan.",
    cats: ["motion", "design", "brand", "field"],
  },
  {
    id: "it", no: "02", title: "TI &", em: "developer",
    desc: "UI/UX, pengembangan aplikasi, dan front-end web sebagai mahasiswa Teknik Informatika.",
    note: "Proyek MyStreaming, ZidVoice, dan Sinau saya kembangkan dengan bantuan AI Claude.",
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
      "Merancang UI/UX dan front-end aplikasi pembayaran SPP & tata usaha untuk Taman Pendidikan Islam (TPI) Porong, lalu mempresentasikannya.",
    description:
      "Merancang tampilan dan tata letak antarmuka aplikasi dengan memperhatikan struktur halaman, navigasi, konsistensi desain, serta kenyamanan pengguna. Berperan dalam pengembangan bagian front-end untuk mengimplementasikan desain UI/UX ke dalam tampilan aplikasi yang responsif dan mudah digunakan — mulai dari dashboard tata usaha hingga layar mobile pembayaran SPP. Proyek ini kemudian dipresentasikan secara langsung.",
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
    summary: "Aplikasi Flutter (APK Android, web, Windows) untuk memantau live streaming secara realtime, jadwal live, notifikasi, dan alarm pengingat.",
    description:
      "MyStreaming adalah dashboard notifikasi live streaming yang dibangun dengan Flutter (Dart) dari satu basis kode untuk Android, web, dan Windows. Fiturnya: status live realtime (judul, penonton, durasi, latensi), mulai live lewat aplikasi TikTok, jadwal live (CRUD) dengan validasi, notifikasi, alarm pengingat penuh layar yang tetap berbunyi walau HP terkunci, serta login akun TikTok (OAuth). Backend memakai Supabase (PostgreSQL, REST API, RLS, Edge Function). APK dirilis bertahap hingga versi 2.6, dan aplikasinya menjadi objek penelitian paper tentang code sharing, kuota, dan latensi pembaruan (polling vs SSE vs WebSocket). Dikerjakan bersama tim Kelompok 3, mata kuliah Mobile Programming.",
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
    summary: "Mixer audio digital untuk Windows: 8 input, 2 output, DSP lengkap, Virtual Mic untuk Discord, plus ZidVoice Pad (soundboard Android).",
    description:
      "ZidVoice adalah software audio input/output buatan saya sendiri untuk Windows — mengatur semua suara di laptop seperti mixer konser. Ada 8 input (mic, aplikasi, suara sistem) dan 2 output (speaker, Bluetooth, atau Virtual Mic untuk Discord/Zoom/OBS), lengkap dengan EQ, crossover, delay, gate, compressor, limiter, dan spektrum. Tersedia beberapa layout (ZV-10, MX-8, SB-100 soundboard) dalam satu file kecil tanpa instalasi. Pendampingnya, ZidVoice Pad, adalah APK Android berupa pad soundboard 10 × 5 yang bisa bunyi di HP maupun mengirim suara ke laptop. Versi terbaru 3.17 (29 November 2026), dengan website unduhan sendiri.",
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
    summary: "Aplikasi Flutter untuk belajar Python & Java dari dasar: materi bertahap, soal, XP, target harian, dan papan peringkat.",
    description:
      "Sinau (bahasa Jawa: belajar) adalah aplikasi belajar pemrograman dari dasar (Python & Java) untuk UAS Praktikum Mobile Programming. Materi disusun bertahap per tugas dan pembahasan: baca materi singkat, kerjakan soal pilihan ganda dan susun kode, kumpulkan XP, capai target harian 30 XP, dan bersaing di peringkat. Ada login dengan OTP email, foto profil dari kamera/galeri, serta tema terang/gelap. Admin punya dasbor, kelola materi (CRUD), anggota, masukan, dan informasi. Dibangun dengan Flutter + GetX dan Supabase (REST API, PostgreSQL, RLS); tersedia APK Android hingga versi 1.4 dan versi web. Dikerjakan bersama tim Kelompok 4.",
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
    coverVideo: "assets/video/logo-reveal-3d.mp4",
    summary:
      "Video animasi, bumper, dan editing konten yang dikerjakan di Alight Motion — dari keyframe hingga ekspor akhir.",
    description:
      "Mengerjakan video animasi dan video bumper untuk kebutuhan acara dan publikasi, termasuk sebagai anggota Divisi PDD Statik 2026. Seluruh proses — layering, keyframe, efek, hingga ekspor — dikerjakan di Alight Motion. Hasil video editing lengkap bisa dilihat di Google Drive.",
    roles: ["Motion graphic & animasi", "Video bumper", "Video editing"],
    tags: ["Alight Motion", "Bumper", "Editing"],
    facts: { Tools: "Alight Motion", Output: "Video animasi & bumper" },
    videos: [
      { src: "assets/video/drone-idjen.mp4", poster: IMG("drone-idjen-poster"), cap: "Hasil editing — Idjen Cinematic (footage drone, Malang)" },
      { src: "assets/video/bumper-statik-2026.mp4", poster: IMG("bumper-statik-2026-poster"), cap: "Hasil editing — Bumper Statik 2026" },
      { src: "assets/video/bumper-guest-lecture.mp4", poster: IMG("bumper-guest-lecture-poster"), cap: "Hasil editing — Bumper International Guest Lecture" },
      { src: "assets/video/bumper-1.mp4", poster: IMG("bumper-1-poster"), cap: "Hasil editing — Bumper Halal Bihalal & Milad ke-2 Istabana" },
      { src: "assets/video/motion-demo.mp4", poster: IMG("motion-demo-poster"), cap: "Rekaman layar proses animasi" },
      { src: "assets/video/logo-reveal-1.mp4", poster: IMG("logo-reveal-1-poster"), cap: "Logo reveal STATIK — 16:9" },
      { src: "assets/video/logo-reveal-timeline.mp4", poster: IMG("logo-reveal-timeline-poster"), cap: "Logo reveal STATIK — versi story 9:16" },
      { src: "assets/video/logo-reveal-3d.mp4", poster: IMG("logo-reveal-3d-poster"), cap: "Logo reveal 3D — UIN Malang" },
      { src: "assets/video/logo-reveal-2.mp4", poster: IMG("logo-reveal-2-poster"), cap: "Logo reveal Himpunan Mahasiswa TI — 9:16" },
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
    summary: "Footage udara dengan DJI Lito X1 — diterbangkan, diedit, dan di-color grading sendiri.",
    description:
      "Kumpulan hasil videografi udara menggunakan drone milik sendiri, DJI Lito X1: senja dengan latar Gunung Butak, Kampus 3 UIN Malang, kota Malang dari udara, hingga video sinematik malam Idjen Cinematic. Semua footage saya terbangkan sendiri, lalu saya edit dan color grading.",
    roles: ["Pilot drone", "Video editing", "Color grading"],
    tags: ["Drone", "Aerial", "Color Grading"],
    facts: { Unit: "DJI Lito X1", Output: "Footage udara & video sinematik" },
    videos: [
      { src: "assets/video/drone-idjen.mp4", poster: IMG("drone-idjen-poster"), cap: "Idjen Cinematic — sinematik malam Jalan Ijen, Malang" },
      { src: "assets/video/drone-butak.mp4", poster: IMG("drone-butak-poster"), cap: "Senja dengan latar Gunung Butak" },
      { src: "assets/video/drone-kampus3.mp4", poster: IMG("drone-kampus3-poster"), cap: "Kampus 3 UIN Maulana Malik Ibrahim Malang dari udara" },
      { src: "assets/video/drone-kota.mp4", poster: IMG("drone-kota-poster"), cap: "Hasil editing — footage udara kota Malang" },
      { src: "assets/video/drone-grading.mp4", poster: IMG("drone-grading-poster"), cap: "Hasil color grading footage drone (9:16)" },
      { src: "assets/video/drone-nyore.mp4", poster: IMG("drone-nyore-poster"), cap: "Nyore — terbang sore sambil memegang remote" },
    ],
    images: [],
  },
  {
    id: "istabana",
    title: "Publikasi Event Istabana",
    category: "design",
    year: "2026",
    cover: IMG("poster-milad-info"),
    coverVideo: "assets/video/cover-istabana.mp4",
    coverPoster: IMG("cover-istabana-poster"),
    summary:
      "Rangkaian materi publikasi Milad ke-2 & Halal Bihalal Istabana: informasi acara, teaser, frame live report, dan pre-order kaos.",
    description:
      "Merancang satu set materi visual yang konsisten untuk rangkaian acara Istabana — mulai dari poster informasi dan teaser \"coming soon\", frame untuk live report dan live repost di media sosial, hingga poster pre-order kaos halal bihalal volume 2.",
    roles: ["Desain poster & feed", "Frame live report", "Konsistensi visual acara"],
    tags: ["Poster", "Social Media", "Event"],
    facts: { Acara: "Milad ke-2 & Halal Bihalal", Format: "Feed & story + bumper video" },
    videos: [
      { src: "assets/video/bumper-1.mp4", poster: IMG("bumper-1-poster"), cap: "Bumper video Halal Bihalal & Milad ke-2 Istabana" },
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
    coverVideo: "assets/video/cover-podcast.mp4",
    coverPoster: IMG("cover-podcast-poster"),
    summary: "Identitas, produksi, dan publikasi podcast mahasiswa Logika Muda — dari logo hingga video behind the scenes.",
    description:
      "Sebagai anggota publikasi Podcast Logika Muda, saya bertugas mempublikasikan hasil podcast — termasuk merancang logo dan banner teaser \"coming soon\" untuk peluncurannya.",
    roles: ["Anggota publikasi", "Desain logo & banner"],
    tags: ["Podcast", "Publikasi", "Branding"],
    facts: { Organisasi: "UIN Malang", Peran: "Publikasi" },
    videos: [
      { src: "assets/video/podcast-bts.mp4", poster: IMG("podcast-bts-poster"), cap: "Hasil editing — behind the scenes produksi podcast" },
      { src: "assets/video/podcast-4.mp4", poster: IMG("podcast-4-poster"), cap: "Rekaman episode Pengembangan Diri di studio" },
      { src: "assets/video/podcast-1.mp4", poster: IMG("podcast-1-poster"), cap: "Mengoperasikan software produksi saat rekaman" },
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
    summary: "Poster acara, ucapan, dan konten feed untuk pondok, komunitas, dan kebutuhan freelance.",
    description:
      "Kumpulan poster dan konten media sosial — dari poster \"Habis Gelap Terbitlah Terang\", poster Haul, \"Mission Complete\", Ngabari, Gathering vol. 2, ajakan follow media sosial TPI Porong, hingga poster Open Recruitment UINUX 2026–2027. Setiap desain disesuaikan dengan karakter acara dan audiensnya.",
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
    summary: "Logo dan emblem untuk komunitas, brand personal, dan watermark karya.",
    description:
      "Merancang identitas visual: logo Podcast Logika Muda, Patricx, emblem ZDNX, logo Avenaloka, serta watermark pribadi @Zdny.prst yang dipakai untuk menandai karya.",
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
    coverVideo: "assets/video/cover-hmti.mp4",
    coverPoster: IMG("cover-hmti-poster"),
    summary: "Logo reveal, bumper, dan visual animasi untuk Statik 2026 sebagai anggota Divisi PDD — Medinfo.",
    description:
      "Sebagai panitia Statik 2026 (Semarak Ta'aruf Teknik Informatika) di Divisi PDD — Medinfo, HMPS Teknik Informatika \"Encoder\" UIN Malang, saya membuat visual animasi untuk acara: logo reveal Himpunan Mahasiswa TI, logo reveal HIMATIF × STATIK 2026, logo reveal STATIK versi 16:9 dan story 9:16, video bumper, hingga twibbon dan materi animasi untuk media sosial. Semuanya dikerjakan di Alight Motion.",
    roles: ["Animasi logo reveal", "Video bumper acara", "Visual animasi media sosial"],
    tags: ["Alight Motion", "Logo Reveal", "Bumper"],
    facts: { Acara: "Statik 2026", Divisi: "PDD — Medinfo", Tools: "Alight Motion" },
    videos: [
      { src: "assets/video/logo-reveal-2.mp4", poster: IMG("logo-reveal-2-poster"), cap: "Logo reveal Himpunan Mahasiswa TI — 9:16" },
      { src: "assets/video/statik-2026-reveal.mp4", poster: IMG("statik-2026-reveal-poster"), cap: "Animasi logo reveal HIMATIF × STATIK 2026" },
      { src: "assets/video/logo-reveal-1.mp4", poster: IMG("logo-reveal-1-poster"), cap: "Logo reveal STATIK — 16:9" },
      { src: "assets/video/logo-reveal-timeline.mp4", poster: IMG("logo-reveal-timeline-poster"), cap: "Logo reveal STATIK — versi story 9:16" },
      { src: "assets/video/bumper-statik-2026.mp4", poster: IMG("bumper-statik-2026-poster"), cap: "Bumper Statik 2026" },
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
    summary: "Menangani live streaming dengan OBS/vMix dan mengoperasikan sound system pada acara pondok.",
    description:
      "Selama 3 tahun di tim multimedia Pondok Pesantren At-Tibyan, saya menangani dokumentasi, live streaming menggunakan OBS/vMix, dan mengoperasikan sound system untuk berbagai acara — dari kajian, wisuda, hingga perayaan besar.",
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
  { name: "Alight Motion", icons: ["alight"], group: "visual", level: "Utama", years: "Harian", desc: "Video editing, animasi keyframe, video bumper, motion graphic, dan lainnya.", projects: ["motion", "statik", "istabana", "posters", "logos"] },
  { name: "Video Editing", icons: ["alight", "capcut"], group: "visual", level: "Utama", years: "Freelance", desc: "Memotong, menyusun, dan memoles video acara maupun konten media sosial menggunakan Alight Motion.", projects: ["motion", "statik"] },
  { name: "Desain Grafis", icons: ["alight", "figma", "canva", "corel"], group: "visual", level: "Utama", years: "Freelance", desc: "Poster, feed, banner, frame, dan materi publikasi acara dengan Alight Motion, Figma, Canva, dan CorelDRAW.", projects: ["istabana", "posters"] },
  { name: "Affinity", icons: ["affinity"], group: "visual", level: "Mahir", years: "Proyek", desc: "Desain grafis: poster, feed, dan materi publikasi dengan Affinity.", projects: ["posters", "istabana"] },
  { name: "Adobe Photoshop", icons: ["photoshop"], group: "visual", level: "Mahir", years: "Proyek", desc: "Desain grafis dan editing foto: retouch, manipulasi, dan komposisi visual.", projects: ["posters", "istabana"] },
  { name: "Pinterest", icons: ["pinterest"], group: "visual", level: "Pendukung", years: "Harian", desc: "Mencari referensi desain, inspirasi layout, dan elemen visual sebelum mulai berkarya.", projects: ["posters", "istabana", "logos"] },
  { name: "Branding & Logo", icons: ["alight", "illustrator"], group: "visual", level: "Mahir", years: "Proyek", desc: "Merancang logo dan identitas visual dengan Alight Motion dan Adobe Illustrator.", projects: ["logos", "logika-muda"] },
  { name: "OBS Studio", icons: ["obs"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Live streaming acara: mengatur scene, overlay, dan sumber video/audio.", projects: ["live"] },
  { name: "vMix", icons: ["vmix"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Live streaming multi-kamera dan switching untuk acara besar.", projects: ["live"] },
  { name: "Sound System", icons: ["speaker"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Mengoperasikan mixer audio dan menjaga kualitas suara selama acara.", projects: ["live"] },
  { name: "Drone — DJI Lito X1", icons: ["drone"], group: "broadcast", level: "Pilot", years: "2026", desc: "Menerbangkan drone sendiri (DJI Lito X1) untuk footage udara: outdoor sudah lancar, indoor menyesuaikan kondisi ruangan.", projects: ["drone"], journey: "Pilot Drone" },
  { name: "Dokumentasi", icons: ["camera"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Foto & video dokumentasi kegiatan pondok, OSIS, dan acara kampus.", projects: ["live"] },
  { name: "UI/UX Design (Figma)", icons: ["figma"], group: "dev", level: "Belajar", years: "Proyek", desc: "Mendesain struktur halaman, navigasi, dan konsistensi tampilan untuk web & mobile.", projects: ["spp-tpi"] },
  { name: "Front-end Web (HTML/CSS)", icons: ["html"], group: "dev", level: "Belajar", years: "Proyek", desc: "Mengimplementasikan desain UI menjadi tampilan yang responsif.", projects: ["spp-tpi"] },
  { name: "Visual Studio Code", icons: ["vscode"], group: "dev", level: "Belajar", years: "Proyek", desc: "Editor kode sumber gratis dari Microsoft untuk menulis, mengedit, menjalankan, dan memperbaiki (debug) kode program.", projects: ["spp-tpi"] },
];

/* ---------- KEAHLIAN (ACCORDION) ---------- */
const EXPERTISE = [
  {
    title: "Desain Grafis", accent: "& Konten",
    tags: ["Poster", "Feed", "Logo", "Merchandise"],
    desc: "Merancang poster, konten media sosial, logo, dan merchandise yang komunikatif. Saya memulai dari memahami acara dan audiensnya, lalu menyusun tipografi, warna, dan layout yang konsisten di setiap materi.",
    points: ["Set publikasi acara yang konsisten", "Logo & identitas visual", "Mockup dan materi promosi"],
    project: "istabana",
  },
  {
    title: "Motion", accent: "& Video Editing",
    tags: ["Alight Motion", "Bumper", "Animasi"],
    desc: "Menghidupkan desain dengan gerak: video bumper, animasi teks, dan editing konten. Semua dikerjakan dengan perhatian pada timing dan ritme agar pesan tersampaikan dengan jelas.",
    points: ["Video bumper & opening acara", "Motion graphic untuk media sosial", "Editing video dokumentasi"],
    project: "motion",
  },
  {
    title: "Live Streaming", accent: "& Sound System",
    tags: ["OBS", "vMix", "Mixer"],
    desc: "Tiga tahun menangani live streaming dan audio untuk acara pondok. Menyiapkan scene dan overlay, mengatur kamera, dan memastikan suara tetap bersih dari awal sampai akhir acara.",
    points: ["Setup & operasi OBS/vMix", "Operasi mixer audio", "Dokumentasi foto & video"],
    project: "live",
  },
  {
    title: "Pilot Drone", accent: "& Videografi Udara",
    tags: ["DJI Lito X1", "Aerial", "Color Grading"],
    desc: "Menerbangkan drone sendiri (DJI Lito X1) untuk mengambil footage udara. Outdoor sudah lancar — dari kampus, kota, hingga pemandangan gunung. Indoor menyesuaikan kondisi ruangan; di Sport Center UIN Malang sudah berani terbang. Hasil footage saya edit dan color grading sendiri.",
    points: ["Footage udara outdoor", "Terbang indoor sesuai kondisi", "Editing & color grading footage"],
    journey: "Pilot Drone",
  },
];

/* ---------- PERJALANAN (PENDIDIKAN & PENGALAMAN) ---------- */
const JOURNEY = [
  {
    type: "Organisasi", org: "Ponpes Madrasah At-Tibyan", role: "Anggota Multimedia Pondok Pesantren", period: "2022 – 2024",
    points: [
      "Mengelola kebutuhan multimedia pondok: dokumentasi, desain, dan editing konten.",
      "Menangani live streaming menggunakan OBS/vMix.",
      "Mengoperasikan sound system pada acara pondok.",
    ],
    /* Detail & bukti — tampil saat kartu diklik. Kosongkan proofs jika belum ada bukti. */
    detail: "Tergabung dalam kepengurusan Multimedia Pondok Pesantren At-Tibyan periode 2022 sampai 2024. Bersama tim, saya menangani dokumentasi, desain, editing konten, live streaming, dan sound system di berbagai acara pondok — dan mendapat sertifikat atas dedikasi dan tanggung jawab selama menjalankan amanah di bidang multimedia.",
    proofs: [
      { src: IMG("cert-multimedia"), cap: "Sertifikat Anggota Pengurus Multimedia — Ponpes At-Tibyan 2022–2024" },
      { src: IMG("journey-multimedia-1"), cap: "Tim multimedia di meja mixer & live streaming acara pondok" },
      { src: IMG("journey-multimedia-2"), cap: "Bertugas di meja multimedia saat acara malam" },
    ],
  },
  {
    type: "Organisasi", org: "Ponpes Madrasah At-Tibyan", role: "Anggota OSIS SMA — Divisi PDD", period: "2023 – 2024",
    points: ["Mengelola dokumentasi kegiatan.", "Mendesain dan mengedit konten publikasi OSIS."],
    detail: "Menjadi anggota OSIS SMA di Divisi PDD (Publikasi, Dekorasi & Dokumentasi) periode 2023–2024, menangani dokumentasi kegiatan serta desain dan editing konten publikasi OSIS.",
    proofNote: "Sertifikat OSIS sudah pernah diterima, tetapi file-nya hilang. Selama di pondok dan sekolah, santri tidak memegang kamera maupun HP sama sekali, sehingga tidak ada foto dokumentasi dari kegiatan ini.",
  },
  {
    type: "Pendidikan", org: "UIN Malang", role: "Mahasiswa Teknik Informatika", period: "2024",
    points: [
      "Mempelajari pengembangan perangkat lunak, UI/UX, dan aplikasi.",
      "Aktif di organisasi, kepanitiaan, dan tim developer aplikasi selama kuliah.",
    ],
    detail: "Mahasiswa Program Studi Teknik Informatika, Fakultas Sains dan Teknologi, Universitas Islam Negeri Maulana Malik Ibrahim Malang, angkatan 2024. Selain kuliah, saya aktif di organisasi, kepanitiaan acara kampus, dan tim developer aplikasi.",
    proofs: [
      { src: IMG("cert-statik-2024"), cap: "Sertifikat Peserta Statik 2024 — Semarak Ta'aruf Teknik Informatika" },
      { src: IMG("cert-pkpba"), cap: "Sertifikat PKPBA 2024/2025 — Pusat Pengembangan Bahasa UIN Malang (Cumlaude)" },
      { src: IMG("journey-mahasiswa-1"), cap: "Kampus UIN Maulana Malik Ibrahim Malang" },
      { src: IMG("journey-mahasiswa-2"), cap: "Bersama mahasiswa baru di acara kampus" },
    ],
  },
  {
    type: "Tim Freelance", org: "Saat kuliah", role: "Anggota Developer Aplikasi", period: "2026",
    points: ["Mengelola desain UI/UX website dan aplikasi.", "Membantu implementasi front-end dari desain yang dibuat."],
    detail: "Bergabung dalam tim freelance developer aplikasi saat kuliah. Proyek utama: SPP TPI — aplikasi pembayaran SPP & tata usaha untuk Taman Pendidikan Islam (TPI) Porong. Saya merancang UI/UX web dan mobile, membantu implementasi front-end, lalu ikut mempresentasikan aplikasinya secara langsung di sekolah.",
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
    points: ["Mempublikasikan hasil podcast ke media sosial.", "Merancang logo dan banner teaser podcast."],
    detail: "Tim Publikasi Podcast \"Logika Muda\" yang diselenggarakan DEMA Fakultas Sains dan Teknologi UIN Malang (3 Agustus 2026). Selain merancang logo dan banner teaser, saya ikut di balik layar saat rekaman — mengoperasikan software produksi, memantau kamera, lalu mengedit video behind the scenes untuk dipublikasikan.",
    project: "logika-muda",
    proofs: [
      { src: IMG("podcast-bts-poster"), video: "assets/video/podcast-bts.mp4", cap: "Hasil editing — behind the scenes produksi podcast" },
      { src: IMG("cert-podcast"), cap: "Sertifikat Tim Publikasi — Podcast \"Logika Muda\", DEMA FST UIN Malang" },
      { src: IMG("logo-logika-muda"), cap: "Desain logo Podcast Logika Muda" },
      { src: IMG("banner-logika-muda"), cap: "Desain banner teaser — coming soon" },
      { src: IMG("podcast-1-poster"), video: "assets/video/podcast-1.mp4", cap: "Mengoperasikan software produksi saat rekaman" },
      { src: IMG("podcast-2-poster"), video: "assets/video/podcast-2.mp4", cap: "Mengecek preview kamera sebelum take" },
      { src: IMG("podcast-3-poster"), video: "assets/video/podcast-3.mp4", cap: "Suasana rekaman bersama narasumber" },
      { src: IMG("podcast-4-poster"), video: "assets/video/podcast-4.mp4", cap: "Rekaman episode Pengembangan Diri di studio" },
      { src: IMG("podcast-5-poster"), video: "assets/video/podcast-5.mp4", cap: "Memantau jalannya rekaman dari ruang kontrol" },
      { src: IMG("podcast-6-poster"), video: "assets/video/podcast-6.mp4", cap: "Kru dan narasumber di studio podcast" },
    ],
  },
  {
    type: "Kepanitiaan", org: "UIN Malang", role: "Anggota Statik 2026 — Divisi PDD", period: "2026",
    points: ["Mengelola dokumentasi dan desain acara.", "Membuat video animasi / video bumper dan editing konten."],
    detail: "Panitia Statik 2026 (Semarak Ta'aruf Teknik Informatika) yang diselenggarakan HMPS Teknik Informatika \"Encoder\", di Divisi PDD — Medinfo. Saya mendokumentasikan acara dengan gimbal dan kamera, serta membuat video animasi logo reveal dan bumper yang ditayangkan saat acara.",
    project: "statik",
    proofs: [
      { src: IMG("cert-statik-2026"), cap: "Sertifikat Panitia Statik 2026 — HMPS TI \"Encoder\", 12 September 2026" },
      { src: IMG("statik-2026-reveal-poster"), video: "assets/video/statik-2026-reveal.mp4", cap: "Hasil editing — animasi logo reveal HIMATIF × STATIK 2026" },
      { src: IMG("bumper-statik-2026-poster"), video: "assets/video/bumper-statik-2026.mp4", cap: "Hasil editing — Bumper Statik 2026" },
      { src: IMG("journey-statik-3"), cap: "Bertugas dokumentasi dengan gimbal di Statik 2026" },
      { src: IMG("journey-statik-1"), cap: "Tim Medinfo Statik 2026 bersama maskot HIMATIF" },
      { src: IMG("journey-statik-2"), cap: "Foto bersama panitia Divisi PDD — Medinfo" },
    ],
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Anggota Data Science Enthusiasts", period: "2026 – sekarang",
    points: ["Belajar dan berdiskusi seputar data science bersama anggota komunitas."],
    detail: "Anggota divisi CREATIVE di komunitas Data Science Enthusiasts (DSE) UIN Maulana Malik Ibrahim Malang. Selain belajar data science bersama anggota lain, saya ikut merancang konten publikasi kegiatan komunitas — salah satunya seri feed Recap Day dan Pemateri untuk IT Incubation 2026 (Pengenalan Komunitas DSE).",
    proofs: [
      { src: IMG("journey-dse-design"), cap: "Desain feed IT Incubation 2026 — Recap Day 1–3 & Pemateri 1–3 (Figma)" },
      { src: IMG("journey-dse-2"), cap: "Foto bersama peserta IT Incubation — Data Science Enthusiast 2026" },
      { src: IMG("journey-dse-1"), cap: "Kumpul bersama anggota Data Science Enthusiasts" },
    ],
  },
  {
    type: "Kepanitiaan", org: "UIN Malang", role: "Anggota ARTMOSFAIR 2026 — Divisi PDD", period: "2026",
    points: ["Mengelola dokumentasi dan desain publikasi acara."],
    detail: "Panitia ARTMOSFAIR 2026 \"Ocean of Harmony\" yang diselenggarakan DEMA Fakultas Sains dan Teknologi UIN Malang (14 November 2026), di Divisi PDD. Saya bertugas mendokumentasikan jalannya acara dan membantu desain publikasi, dari persiapan hingga hari pelaksanaan.",
    proofs: [
      { src: IMG("cert-artmosfair"), cap: "Sertifikat Panitia ARTMOSFAIR \"Ocean of Harmony\" — DEMA FST UIN Malang, 14 November 2026" },
      { src: IMG("journey-artmos-1"), cap: "Foto bersama seluruh panitia ARTMOSFAIR 2026" },
      { src: IMG("journey-artmos-2"), cap: "Bertugas di meja kontrol saat acara berlangsung" },
      { src: IMG("journey-artmos-3"), cap: "Di belakang panggung saat malam acara" },
    ],
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Anggota Ethernet-0", period: "2026 – sekarang",
    points: ["Aktif mengikuti kegiatan dan program Ethernet-0 di CREATIVE."],
    detail: "Anggota baru di komunitas Ethernet-0, divisi CREATIVE. Saat ini saya mulai mengikuti kegiatan dan pertemuan komunitas sambil mengenal anggota lainnya.",
    proofs: [
      { src: IMG("journey-ethernet-1"), cap: "Kumpul bersama anggota Ethernet-0", pos: "50% 78%" },
    ],
    proofNote: "Karena baru bergabung, belum ada proyek yang dikerjakan bersama komunitas ini. Bukti akan ditambahkan setelah ada kegiatan atau karya.",
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Ketua Divisi UINUX", period: "2026 – sekarang",
    points: ["Memimpin dan mengoordinasikan anggota divisi UINUX.", "Merencanakan kegiatan dan program kerja divisi."],
    detail: "Direkrut untuk bergabung di UINUX — UI/UX Design Community UIN Maulana Malik Ibrahim Malang — dan dipercaya menjadi Ketua Divisi CREATIVE untuk kepengurusan 2026–2027. Salah satu karya pertama saya di sini adalah poster Open Recruitment Pengurus UINUX 2026–2027.",
    proofs: [
      { src: IMG("journey-uinux-oprec"), cap: "Desain poster Open Recruitment Pengurus UINUX 2026–2027", pos: "50% 20%" },
    ],
    proofNote: "Karena baru bergabung dan langsung menjabat sebagai ketua divisi, belum ada dokumen kegiatan lain. Bukti akan ditambahkan seiring berjalannya program kerja.",
  },
  {
    type: "Keahlian", org: "DJI Lito X1", role: "Pilot Drone", period: "2026 – sekarang",
    points: [
      "Menerbangkan drone untuk footage udara di luar ruangan (outdoor).",
      "Terbang di dalam ruangan (indoor) menyesuaikan kondisi — sudah berani di Sport Center UIN Malang.",
      "Mengedit dan color grading hasil footage drone.",
    ],
    detail: "Memiliki dan menerbangkan unit drone sendiri, DJI Lito X1. Untuk outdoor saya sudah berani terbang dan mengambil footage udara — dari kampus, kota, hingga pemandangan gunung. Untuk indoor saya melihat kondisi ruangan dulu; di Sport Center UIN Malang saya sudah berani menerbangkannya. Hasil footage kemudian saya edit dan color grading sendiri.",
    proofs: [
      { src: IMG("drone-pilot-1-poster"), video: "assets/video/drone-pilot-1.mp4", cap: "Dokumentasi — saya menerbangkan drone dari tangan (hand launch)" },
      { src: IMG("drone-pilot-2-poster"), video: "assets/video/drone-pilot-2.mp4", cap: "Dokumentasi — saya mengendalikan drone dengan remote DJI" },
      { src: IMG("drone-idjen-poster"), video: "assets/video/drone-idjen.mp4", cap: "Idjen Cinematic — sinematik malam Jalan Ijen, Malang (drone & editing)" },
      { src: IMG("drone-butak-poster"), video: "assets/video/drone-butak.mp4", cap: "Senja dengan latar Gunung Butak" },
      { src: IMG("drone-kampus3-poster"), video: "assets/video/drone-kampus3.mp4", cap: "Kampus 3 UIN Maulana Malik Ibrahim Malang dari udara" },
      { src: IMG("drone-kota-poster"), video: "assets/video/drone-kota.mp4", cap: "Hasil editing — footage udara kota Malang" },
      { src: IMG("drone-grading-poster"), video: "assets/video/drone-grading.mp4", cap: "Hasil color grading footage drone (9:16)" },
      { src: IMG("drone-nyore-poster"), video: "assets/video/drone-nyore.mp4", cap: "Nyore — terbang sore sambil memegang remote" },
    ],
  },
  {
    type: "Akademik", org: "TRIVELA · Desa Sumbersari, Blitar", role: "KKM Mandiri — Ketua Divisi Kreatif", period: "2026 – 2027",
    points: [
      "Memimpin divisi kreatif dalam Kuliah Kerja Mahasiswa (KKM) Mandiri TRIVELA.",
      "Merancang identitas visual: logo, watermark, layar/banner, baju vest, ID card, dan feed Instagram.",
      "Dokumentasi kegiatan pengabdian masyarakat, termasuk footage drone.",
    ],
    detail: "Ketua Divisi Kreatif pada KKM Mandiri TRIVELA (\"Bending the Future, Transforming the Village\") di Desa Sumbersari, Blitar. Persiapan dimulai sejak 2026, dan KKM berlangsung 28 Desember 2026 – 4 Februari 2027. Saya memegang seluruh kebutuhan visual tim — dari logo dan watermark, layar dan banner media sosial, desain baju vest, ID card seluruh anggota, hingga feed Instagram — semuanya dirancang di Figma.",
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
const VID = (name, cap) => ({ src: `assets/video/${name}.mp4`, poster: IMG(`${name}-poster`), cap, video: true });
const PIC = (name, cap) => ({ src: IMG(name), cap });
const WORK_PAGES = [
  {
    id: "video-editing", title: "Video", em: "Editing",
    desc: "Bumper acara, konten podcast, dan video sinematik — dari memilih footage, menyusun alur, hingga color grading dan ekspor akhir.",
    coverVideo: "assets/video/drone-idjen.mp4", coverPoster: IMG("drone-idjen-poster"),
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
    desc: "Logo reveal, twibbon animasi, dan konten motion yang dikerjakan di Alight Motion — dari keyframe hingga ekspor akhir.",
    coverVideo: "assets/video/logo-reveal-3d.mp4", coverPoster: IMG("logo-reveal-3d-poster"),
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
    desc: "Poster acara, konten media sosial, frame live, dan materi publikasi dengan tipografi, warna, dan layout yang konsisten.",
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
    desc: "Logo, emblem, dan watermark untuk komunitas, podcast, hingga identitas pribadi — dibuat sederhana dan mudah dikenali.",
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
    desc: "Footage udara dengan DJI Lito X1 — diterbangkan, direkam, diedit, dan di-color grading sendiri.",
    coverVideo: "assets/video/drone-kampus3.mp4", coverPoster: IMG("drone-kampus3-poster"),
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
    desc: "Menyiapkan dan menjalankan siaran langsung acara pondok dan kampus — kamera, switcher, software streaming, hingga produksi podcast.",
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
    desc: "Mengoperasikan mixer dan sound system untuk pengajian, wisuda, dan acara besar — dari cek sound hingga acara selesai.",
    items: [
      PIC("field-sound", "Mengoperasikan sound system"),
      PIC("field-mixer", "Turun lapangan — mixer sound"),
      PIC("field-6", "Tim multimedia di meja mixer"),
    ],
  },
];
