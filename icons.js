/* =========================================================
   IKON TOOLS — logo aplikasi untuk bagian Tools.
   img  : file gambar logo di assets/icons/
   svg  : logo dalam bentuk SVG
   mono : ikon hitam polos → otomatis jadi putih di tema gelap
   ========================================================= */
const ICONS = {
  alight:      { name: "Alight Motion",     img: "assets/icons/alight.webp" },
  capcut:      { name: "CapCut",            img: "assets/icons/capcut.webp" },
  figma: {
    name: "Figma",
    svg: `<svg viewBox="-12 -2 62 61" aria-hidden="true">
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83"/>
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262"/>
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
    </svg>`,
  },
  canva:       { name: "Canva",             img: "assets/icons/canva.webp" },
  corel:       { name: "CorelDRAW",         img: "assets/icons/corel.webp" },
  illustrator: { name: "Adobe Illustrator", img: "assets/icons/illustrator.webp" },
  photoshop:   { name: "Adobe Photoshop",   img: "assets/icons/photoshop.webp" },
  affinity:    { name: "Affinity",          img: "assets/icons/affinity.webp" },
  pinterest:   { name: "Pinterest",         img: "assets/icons/pinterest.webp" },
  vscode:      { name: "Visual Studio Code", img: "assets/icons/vscode.webp" },
  drone:       { name: "Drone DJI Lito X1", img: "assets/icons/drone.webp" },
  obs:         { name: "OBS Studio",        img: "assets/icons/obs.webp" },
  vmix:        { name: "vMix",              img: "assets/icons/vmix.webp" },
  speaker:     { name: "Sound System",      img: "assets/icons/speaker.webp", mono: true },
  camera:      { name: "Kamera",            img: "assets/icons/camera.webp" },
  html: {
    name: "HTML & CSS",
    svg: `<svg viewBox="-3 -2 30 28" aria-hidden="true">
      <path fill="#E34F26" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
    </svg>`,
  },
};

/* Urutan logo yang berjalan di marquee bagian Tools */
const MARQUEE_ICONS = ["alight", "capcut", "figma", "canva", "corel", "illustrator", "photoshop", "affinity", "pinterest", "obs", "vmix", "drone", "html", "vscode"];
