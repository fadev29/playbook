// Isi diambil dari "Playbook Website — panduan umum.md". Ubah di sini kalau playbook berubah.

export type Stage = "Rencana" | "Bangun" | "Rilis" | "Rawat";
export type Role = "PL" | "DS" | "DV";
export type PromptId = "A" | "B" | "C" | "D" | "E" | "F" | "G";

export type Phase = {
  name: string;
  stage: Stage;
  owner: Role;
  outputs: string[];
  gates: string[];
  prompt: PromptId | null;
  section: string;
};

export const STAGES: Stage[] = ["Rencana", "Bangun", "Rilis", "Rawat"];

export const ROLES: Record<Role, string> = {
  PL: "Pemilik",
  DS: "Desainer",
  DV: "Developer",
};

export const PHASES: Phase[] = [
  {
    name: "Kickoff & input",
    stage: "Rencana",
    owner: "PL",
    outputs: ["Form input pemilik", "Pilihan modul"],
    gates: [
      "Produk, harga, WA, sosial, dan alamat sudah jelas",
      "Data yang belum ada ditandai dummy secara sadar",
    ],
    prompt: "A",
    section: "Bagian 4",
  },
  {
    name: "Discovery & riset",
    stage: "Rencana",
    owner: "DS",
    outputs: ["Ringkasan situs lama", "Kompetitor", "Target user", "3–5 referensi Dribbble"],
    gates: [
      "Masalah utama user tertulis dalam 1 kalimat",
      "Daftar konten situs lama dan URL-nya tercatat",
    ],
    prompt: "B",
    section: "Bagian 5",
  },
  {
    name: "Positioning & copy",
    stage: "Rencana",
    owner: "PL",
    outputs: ["Dokumen positioning & copy"],
    gates: ["Headline dan value prop disetujui", "Objection handling disetujui", "CTA disetujui"],
    prompt: "A",
    section: "Bagian 5",
  },
  {
    name: "Brief / PRD-lite",
    stage: "Rencana",
    owner: "PL",
    outputs: ["Daftar halaman & section", "KPI", "Scope per modul"],
    gates: ["Daftar section final", "Metrik sukses tertulis", "Peta redirect URL lama siap"],
    prompt: "A",
    section: "Bagian 5",
  },
  {
    name: "Brand visual",
    stage: "Rencana",
    owner: "DS",
    outputs: ["tokens.json", "brand-guideline.md", "Brand board", "visual-language.md"],
    gates: ["Motif, badge, tint, ilustrasi terdefinisi", "Kontras WCAG AA lolos script"],
    prompt: "C",
    section: "Bagian 6",
  },
  {
    name: "Setup & walking skeleton",
    stage: "Bangun",
    owner: "DV",
    outputs: ["Repo privat", "Next.js + token pipeline", "Skill terpasang", "CI/CD", "VPS", "Domain HTTPS (noindex)"],
    gates: [
      "Push ke main, halaman kosong live di domain dalam ~2 menit",
      "npm run check hijau",
      "Rollback sudah dicoba sekali",
    ],
    prompt: "D",
    section: "Bagian 7 & 11",
  },
  {
    name: "Wireframe grayscale",
    stage: "Bangun",
    owner: "DS",
    outputs: ["Route /wireframe dengan copy asli"],
    gates: ["Alur baca dan urutan section disetujui"],
    prompt: "E",
    section: "Bagian 8",
  },
  {
    name: "Desain hi-fi",
    stage: "Bangun",
    owner: "DS",
    outputs: ["FigCraft: frame 1440 dan 390 px per halaman"],
    gates: ["Audit desain ≥ 95", "Tidak terlihat template"],
    prompt: "E",
    section: "Bagian 8",
  },
  {
    name: "Implementasi",
    stage: "Bangun",
    owner: "DV",
    outputs: ["Komponen responsif satu DOM, berbasis token"],
    gates: ["Dicek terhadap FigCraft di 390 px", "Dicek terhadap FigCraft di 1440 px"],
    prompt: "E",
    section: "Bagian 8",
  },
  {
    name: "Motion & navigasi",
    stage: "Bangun",
    owner: "DV",
    outputs: ["Menu sticky", "Scrollspy", "Motion per section"],
    gates: ["Reduced motion dihormati", "CLS 0"],
    prompt: "F",
    section: "Bagian 9",
  },
  {
    name: "Modul lanjutan",
    stage: "Bangun",
    owner: "DV",
    outputs: ["Toko dan/atau CMS (bila dipilih)"],
    gates: ["Alur utama lulus e2e", "/admin di belakang basic auth selama login masih dummy"],
    prompt: "E",
    section: "Bagian 9",
  },
  {
    name: "QA & keamanan",
    stage: "Rilis",
    owner: "DV",
    outputs: ["Laporan test plan"],
    gates: ["Lighthouse Perf ≥ 90", "A11y 100", "Best Practices 100", "npm audit --omit=dev 0 high/critical"],
    prompt: "G",
    section: "Bagian 10",
  },
  {
    name: "Go-live",
    stage: "Rilis",
    owner: "PL",
    outputs: ["Checklist go-live"],
    gates: ["Semua dummy diganti data asli", "SITE_LIVE=true, noindex tercabut", "Rollback diuji sekali"],
    prompt: "G",
    section: "Bagian 12",
  },
  {
    name: "Operasi harian",
    stage: "Rawat",
    owner: "DV",
    outputs: ["Alur kerja harian"],
    gates: ["Setiap perubahan lewat push, CI, lalu deploy"],
    prompt: null,
    section: "Bagian 13",
  },
];

export const PROMPTS: Record<PromptId, { title: string; tool: string; text: string }> = {
  A: {
    title: "Kickoff",
    tool: "Claude",
    text: `Proyek website baru: [nama brand], [jenis usaha], [kota]. Target: [segmen user].
Modul: [LP / CP / EC / CMS]. Situs lama: [URL atau tidak ada].
Ikuti Playbook Website (panduan umum) dari fase 0. Mulai dengan form input pemilik
(bagian 4) dan tandai mana yang boleh dummy. Jangan coding sebelum
positioning, brief, dan brand visual selesai.`,
  },
  B: {
    title: "Riset referensi",
    tool: "Gemini, skill stitch-uiux-designer",
    text: `Audit gambar referensi ini: pola layout, hierarki, komponen, interaksi,
dan kontras. Jangan tetapkan warna atau font; itu dari brand [nama brand].`,
  },
  C: {
    title: "Brand visual",
    tool: "ChatGPT",
    text: `Buat identitas visual untuk [nama brand], [deskripsi usaha], target [segmen].
Karakter: [3 kata sifat]. Output 4 file:
1. tokens.json format DTCG: warna (primary, ink, surface, state), tint untuk
   tiap [varian], font, radius, shadow, spacing, durasi dan easing motion.
2. brand-guideline.md: voice and tone, aturan logo, aturan warna, kontras WCAG AA.
3. Brand board PNG.
4. visual-language.md: satu motif khas yang dipakai berulang, bentuk badge,
   gaya ilustrasi, pola latar, band footer, aturan pemakaian tint.
Jangan memakai atau menggambar ulang logo produsen/supplier.`,
  },
  D: {
    title: "Setup dan walking skeleton",
    tool: "Claude",
    text: `Di folder [path]: cek isinya dulu. Kalau kosong, buat Next.js 16 + Tailwind 4,
output standalone, git init, repo privat lewat gh. Pasang dan perbarui skill
ui-ux-pro-max, antislop, react-best-practices. Buat pipeline tokens.json ke
tokens.css (palet bawaan dimatikan), cek kontras, data produk dengan Zod dan
flag isDummy, gerbang SITE_LIVE, npm run check = lint + test + build.
Siapkan deploy ke VPS [host] persis seperti bagian 11.1 playbook: folder
releases per commit, symlink current, release.sh dengan health check dan
rollback otomatis. Nginx: real IP Cloudflare, basic auth /admin. Halaman
pertama noindex. Jangan minta saya menempel password di chat atau terminal.`,
  },
  E: {
    title: "Desain dan implementasi",
    tool: "Claude",
    text: `Buat desain hi-fi original di FigCraft (headless) dari tokens.json dan
visual-language.md, frame 1440 dan 390 px per halaman. Terapkan standar
section bagian 8.1. Audit sampai skor 95 atau lebih. Lalu implementasikan
sebagai satu DOM responsif berbasis token, bukan dua versi terpisah.
Beri tahu saya file .figcraft mana yang harus dibuka ulang.`,
  },
  F: {
    title: "Motion dan navigasi",
    tool: "Claude",
    text: `Tambahkan menu sticky dengan smooth scroll dan scrollspy, motion berbeda per
section (transform/opacity, 200-600 ms), ikon bergerak saat relevan, dukung
prefers-reduced-motion. Pastikan CLS 0.`,
  },
  G: {
    title: "QA, keamanan, go-live",
    tool: "Claude",
    text: `Jalankan npm run check, npm audit --omit=dev, e2e Playwright di 390 dan 1440 px,
Lighthouse mobile, cek 360-1440 px. Laporkan skor dan masalah. Lalu jalankan
checklist go-live bagian 12, termasuk uji rollback sekali.`,
  },
};

export const PRINCIPLES: [string, string][] = [
  ["Kata dulu, baru gambar.", "Positioning dan copy selesai sebelum wireframe, supaya layout mengikuti pesan."],
  ["Alat dulu, baru desain.", "Git, skill desain, dan pipeline deploy dipasang di awal, bukan setelah hasil dikritik."],
  ["Pipeline dulu, baru fitur.", "Situs kosong sudah bisa live (dengan noindex) sebelum desain dimulai."],
  ["Satu sumber kebenaran visual.", "tokens.json + visual-language.md. Kode dan desain sama-sama membaca dari sini."],
  ["Satu DOM untuk semua layar.", "Desktop dan mobile memakai komponen yang sama, layout diatur lewat breakpoint."],
  ["Dummy boleh, palsu tidak.", "Data yang belum ada ditandai dummy dan tidak pernah tampil saat situs resmi live."],
  ["Selalu bisa kembali.", "Setiap deploy bisa dibatalkan dalam hitungan detik."],
];

export const GO_LIVE: string[] = [
  "Semua data dummy diganti data asli. Tidak ada isDummy: true.",
  "Testimoni dan rating asli punya izin.",
  "Variable repo SITE_LIVE=true, lalu push. Build hijau dan noindex hilang.",
  "Metadata SEO, Open Graph, sitemap.xml, robots.txt diisi.",
  "Redirect URL lama dicek satu per satu, termasuk dari domain lama.",
  "Izin foto ada, atau tetap memakai ilustrasi.",
  "/admin memakai login asli, atau masih di belakang basic auth.",
  "Nginx membaca IP asli dari CF-Connecting-IP.",
  "HTTPS, Cloudflare Full (strict), header keamanan aktif.",
  "Analytics aktif: klik WA, kalkulator, order builder, checkout terkirim.",
  "Rollback sudah diuji sekali; tag git rilis (v1.0.0) dibuat.",
  "Uptime check aktif; log Nginx dan pm2 dipantau minggu pertama.",
  "Link WA dan checkout dites dari HP asli.",
  "Secret yang pernah terlihat sudah diganti.",
];

export const LESSONS: [string, string, string][] = [
  ["Folder proyek sudah ada saat mau scaffold", "Tooling", "Cek isi folder target dulu, jangan timpa"],
  ["Salah FigCraft (plugin Figma vs aplikasi desktop)", "Tooling", "Konfirmasi alat yang benar-benar terpasang"],
  ["Setting FigCraft tidak ditemukan; desain tidak muncul", "Tooling", "Pakai headless figcraft-cli mcp, buka ulang file .figcraft"],
  ["Hasil terlihat \"standar\"", "Desain", "Skill di fase 5, visual-language.md, tint jadi token"],
  ["Foto produk/supplier jelek", "Desain", "Ilustrasi vektor sampai ada foto bagus berizin"],
  ["Versi A dan B mirip", "Desain", "Eksperimen wajib beda konsep jelas"],
  ["FAQ flat, CTA penutup lemah", "Desain", "FAQ gaya chat WA, order builder"],
  ["Data pemilik telat", "Input", "Form fase 0, slot \"Belum diisi\""],
  ["Tidak ada git, backup salin folder", "Tooling", "Git dan repo privat di hari 1"],
  ["npm ci lambat di VM; instruksi Remote Control ditolak", "Tooling", "npm native di Mac; instruksi tanpa kurung sudut"],
  ["Install plugin antislop gagal", "Tooling", "Salin skill ke .claude/skills"],
  ["Checkout mobile selalu gagal validasi (field ganda)", "Kode", "Satu DOM responsif, satu form"],
  ["Link menu mobile tidak menggulir", "Kode", "Satu set id per section"],
  ["Jumlah barang besar hilang saat reload", "Kode", "MAX_QTY + validasi data keranjang saat dimuat"],
  ["Fokus tidak pindah ke field error", "Aksesibilitas", "Fokus ke field error pertama, diuji e2e"],
  ["Peringatan Next.js karena API versi baru", "Kode", "Baca docs Next 16 sebelum memakai fitur baru"],
  ["Menu admin salah menyala", "Kode", "Uji state aktif menu per rute"],
  ["Workflow tidak bisa di-push", "Deploy", "gh auth refresh -s workflow di setup"],
  ["VPS menolak login password", "Server", "Deploy key via web console penyedia"],
  ["Password server terlihat di terminal", "Keamanan", "Aturan secret 11.4, rotate segera"],
  ["Login dummy CMS ikut live", "Keamanan", "Basic auth /admin sampai login asli"],
  ["Skill diperbarui di akhir proyek", "Tooling", "Skill dipasang/diperbarui di fase 5"],
];
