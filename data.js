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
    id: "motion",
    title: "Motion & Video Animasi",
    category: "motion",
    year: "2026",
    cover: IMG("motion-7"),
    coverPos: "center 62%",
    summary:
      "Video animasi, bumper, dan editing konten yang dikerjakan di Alight Motion — dari keyframe hingga ekspor akhir.",
    description:
      "Mengerjakan video animasi dan video bumper untuk kebutuhan acara dan publikasi, termasuk sebagai anggota Divisi PDD Statik 2026. Seluruh proses — layering, keyframe, efek, hingga ekspor — dikerjakan di Alight Motion. Hasil video editing lengkap bisa dilihat di Google Drive.",
    roles: ["Motion graphic & animasi", "Video bumper", "Video editing"],
    tags: ["Alight Motion", "Bumper", "Editing"],
    facts: { Tools: "Alight Motion", Output: "Video animasi & bumper" },
    video: { src: "assets/video/motion-demo.mp4", poster: IMG("motion-demo-poster"), cap: "Rekaman layar proses animasi" },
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
    id: "istabana",
    title: "Publikasi Event Istabana",
    category: "design",
    year: "2026",
    cover: IMG("poster-milad-info"),
    summary:
      "Rangkaian materi publikasi Milad ke-2 & Halal Bihalal Istabana: informasi acara, teaser, frame live report, dan pre-order kaos.",
    description:
      "Merancang satu set materi visual yang konsisten untuk rangkaian acara Istabana — mulai dari poster informasi dan teaser \"coming soon\", frame untuk live report dan live repost di media sosial, hingga poster pre-order kaos halal bihalal volume 2.",
    roles: ["Desain poster & feed", "Frame live report", "Konsistensi visual acara"],
    tags: ["Poster", "Social Media", "Event"],
    facts: { Acara: "Milad ke-2 & Halal Bihalal", Format: "Feed & story" },
    images: [
      { src: IMG("poster-milad-info"), cap: "Informasi Milad ke-2 Istabana" },
      { src: IMG("poster-milad-soon"), cap: "Teaser — Coming soon Milad ke-2" },
      { src: IMG("frame-live-report"), cap: "Frame live report" },
      { src: IMG("frame-live-repost"), cap: "Frame live repost" },
      { src: IMG("poster-preorder-kaos"), cap: "Pre-order kaos Halal Bihalal vol. 2" },
    ],
  },
  {
    id: "posters",
    title: "Poster & Konten Sosial Media",
    category: "design",
    year: "2026",
    cover: IMG("poster-habis-gelap"),
    summary: "Poster acara, ucapan, dan konten feed untuk pondok, komunitas, dan kebutuhan freelance.",
    description:
      "Kumpulan poster dan konten media sosial — dari poster \"Habis Gelap Terbitlah Terang\", poster Haul, \"Mission Complete\", Ngabari, Gathering vol. 2, hingga ajakan follow media sosial TPI Porong. Setiap desain disesuaikan dengan karakter acara dan audiensnya.",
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
    ],
  },
  {
    id: "logos",
    title: "Identitas & Logo",
    category: "brand",
    year: "2026",
    cover: IMG("logo-zdnx"),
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
    id: "logika-muda",
    title: "Podcast Logika Muda",
    category: "brand",
    year: "2026",
    cover: IMG("banner-logika-muda"),
    summary: "Identitas dan publikasi untuk podcast mahasiswa Logika Muda.",
    description:
      "Sebagai anggota publikasi Podcast Logika Muda, saya bertugas mempublikasikan hasil podcast — termasuk merancang logo dan banner teaser \"coming soon\" untuk peluncurannya.",
    roles: ["Anggota publikasi", "Desain logo & banner"],
    tags: ["Podcast", "Publikasi", "Branding"],
    facts: { Organisasi: "UIN Malang", Peran: "Publikasi" },
    images: [
      { src: IMG("banner-logika-muda"), cap: "Banner — Podcast Logika Muda (coming soon)" },
      { src: IMG("logo-logika-muda"), cap: "Logo Logika Muda" },
    ],
  },
  {
    id: "merch",
    title: "Desain Merchandise Kaos",
    category: "design",
    year: "2026",
    cover: IMG("mockup-kaos-depan"),
    summary: "Desain kaos depan & belakang beserta mockup dan poster pre-order.",
    description:
      "Merancang desain kaos untuk acara, lengkap dengan mockup tampak depan dan belakang, serta materi promosi pre-order agar mudah dipasarkan.",
    roles: ["Desain apparel", "Mockup produk", "Materi promosi"],
    tags: ["Merchandise", "Mockup", "Apparel"],
    facts: { Output: "Desain + mockup + promosi" },
    images: [
      { src: IMG("mockup-kaos-depan"), cap: "Mockup kaos — depan" },
      { src: IMG("mockup-kaos-belakang"), cap: "Mockup kaos — belakang" },
      { src: IMG("poster-preorder-kaos"), cap: "Poster pre-order" },
    ],
  },
  {
    id: "live",
    title: "Live Streaming & Sound System",
    category: "field",
    year: "2023–2026",
    cover: IMG("field-stream"),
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
  { id: "broadcast", label: "Broadcast & Audio" },
  { id: "dev", label: "Web & Aplikasi" },
];

const TOOLS = [
  { name: "Alight Motion", icons: ["alight"], group: "visual", level: "Utama", years: "Harian", desc: "Video editing, animasi keyframe, video bumper, motion graphic, dan lainnya.", projects: ["motion", "istabana", "posters", "logos"] },
  { name: "Video Editing", icons: ["alight", "capcut"], group: "visual", level: "Utama", years: "Freelance", desc: "Memotong, menyusun, dan memoles video acara maupun konten media sosial menggunakan Alight Motion.", projects: ["motion"] },
  { name: "Desain Grafis", icons: ["alight", "figma", "canva", "corel"], group: "visual", level: "Utama", years: "Freelance", desc: "Poster, feed, banner, frame, dan materi publikasi acara dengan Alight Motion, Figma, Canva, dan CorelDRAW.", projects: ["istabana", "posters", "merch"] },
  { name: "Branding & Logo", icons: ["alight", "illustrator"], group: "visual", level: "Mahir", years: "Proyek", desc: "Merancang logo dan identitas visual dengan Alight Motion dan Adobe Illustrator.", projects: ["logos", "logika-muda"] },
  { name: "OBS Studio", icons: ["obs"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Live streaming acara: mengatur scene, overlay, dan sumber video/audio.", projects: ["live"] },
  { name: "vMix", icons: ["vmix"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Live streaming multi-kamera dan switching untuk acara besar.", projects: ["live"] },
  { name: "Sound System", icons: ["speaker"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Mengoperasikan mixer audio dan menjaga kualitas suara selama acara.", projects: ["live"] },
  { name: "Dokumentasi", icons: ["camera"], group: "broadcast", level: "Mahir", years: "3 tahun", desc: "Foto & video dokumentasi kegiatan pondok, OSIS, dan acara kampus.", projects: ["live"] },
  { name: "UI/UX Design (Figma)", icons: ["figma"], group: "dev", level: "Belajar", years: "Proyek", desc: "Mendesain struktur halaman, navigasi, dan konsistensi tampilan untuk web & mobile.", projects: ["spp-tpi"] },
  { name: "Front-end Web (HTML/CSS)", icons: ["html"], group: "dev", level: "Belajar", years: "Proyek", desc: "Mengimplementasikan desain UI menjadi tampilan yang responsif.", projects: ["spp-tpi"] },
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
    title: "UI/UX", accent: "& Pengembangan Aplikasi",
    tags: ["UI/UX", "Front-end", "Presentasi"],
    desc: "Merancang antarmuka aplikasi dengan memperhatikan struktur halaman, navigasi, dan kenyamanan pengguna, lalu membantu mengimplementasikannya di front-end. Masih terus belajar dan berkembang.",
    points: ["Desain dashboard & layar mobile", "Implementasi front-end responsif", "Presentasi aplikasi"],
    project: "spp-tpi",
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
  },
  {
    type: "Organisasi", org: "Ponpes Madrasah At-Tibyan", role: "Anggota OSIS — Divisi PDD", period: "2023 – 2024",
    points: ["Mengelola dokumentasi kegiatan.", "Mendesain dan mengedit konten publikasi OSIS."],
  },
  {
    type: "Pendidikan", org: "UIN Malang", role: "Mahasiswa Teknik Informatika", period: "2024",
    points: [
      "Mempelajari pengembangan perangkat lunak, UI/UX, dan aplikasi.",
      "Aktif di organisasi, kepanitiaan, dan tim developer aplikasi selama kuliah.",
    ],
  },
  {
    type: "Tim Freelance", org: "Saat kuliah", role: "Anggota Developer Aplikasi", period: "2026",
    points: ["Mengelola desain UI/UX website dan aplikasi.", "Membantu implementasi front-end dari desain yang dibuat."],
  },
  {
    type: "Kepanitiaan", org: "UIN Malang", role: "Anggota Publikasi — Podcast Logika Muda", period: "2026",
    points: ["Mempublikasikan hasil podcast ke media sosial.", "Merancang logo dan banner teaser podcast."],
  },
  {
    type: "Kepanitiaan", org: "UIN Malang", role: "Anggota Statik 2026 — Divisi PDD", period: "2026",
    points: ["Mengelola dokumentasi dan desain acara.", "Membuat video animasi / video bumper dan editing konten."],
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Anggota Data Science Enthusiasts", period: "2026 – sekarang",
    points: ["Belajar dan berdiskusi seputar data science bersama anggota komunitas."],
  },
  {
    type: "Kepanitiaan", org: "UIN Malang", role: "Anggota ARTMOSFAIR 2026 — Divisi PDD", period: "2026",
    points: ["Mengelola dokumentasi dan desain publikasi acara."],
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Anggota Ethernet-0", period: "2026 – sekarang",
    points: ["Aktif mengikuti kegiatan dan program Ethernet-0 di CREATIVE."],
  },
  {
    type: "Organisasi", org: "CREATIVE", role: "Ketua Divisi UINUX", period: "2026 – sekarang",
    points: ["Memimpin dan mengoordinasikan anggota divisi UINUX.", "Merencanakan kegiatan dan program kerja divisi."],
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
    { file: "victory.mp3", title: "Victory", artist: "Two Steps From Hell" },
  ],
};
