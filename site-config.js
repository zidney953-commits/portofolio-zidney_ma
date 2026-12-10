/* =========================================================
   KONFIGURASI LOGIN & UPLOAD
   Isi bagian kosong di bawah. Nilai di sini aman untuk publik
   (bukan password) — keamanan dijaga oleh rules Firestore.
   ========================================================= */
const SITE_CONFIG = {
  /* Firebase Console → Project settings → Your apps → Web app → firebaseConfig */
  firebase: {
    apiKey: "AIzaSyAiJELao0vkdG7usWHoUVRR7DPY22punsg",
    authDomain: "zidney-portofolio.firebaseapp.com",
    projectId: "zidney-portofolio",
    appId: "1:15348862868:web:be83ee2fe3092bc5cd8981",
  },
  /* Satu-satunya akun yang boleh mengedit */
  adminEmail: "mochzidneymasariellah@gmail.com",
  /* Cloudinary → Settings → Upload → Upload presets (mode: Unsigned) */
  cloudinary: {
    cloudName: "xershiqg",
    uploadPreset: "portofolio_web",
    folder: "portofolio-zidney",
  },
};
