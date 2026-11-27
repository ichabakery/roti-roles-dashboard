# Project Guidelines & Agent Instructions

Proyek ini adalah **Dashboard Manajemen Toko Roti (Icha Bakery)** berbasis React + Vite + TypeScript + Tailwind CSS + Supabase.

Dokumen ini mengintegrasikan panduan dari folder `.agents/` (Rules & Skills) agar dipatuhi pada setiap pengerjaan kode:

---

## 1. Prinsip Senior Dev & Kesederhanaan (Ponytail Mode)
- **Smallest complete change:** Utamakan solusi terkecil yang menyelesaikan masalah sepenuhnya tanpa over-engineering (*YAGNI*).
- **Gunakan yang sudah ada:** Maksimalkan komponen, hook, dan utilitas yang sudah terpasang sebelum membuat abstraksi baru atau memasang dependensi tambahan.
- **Transparansi shortcut:** Jika mengambil jalan pintas/trade-off sadar, tandai dengan format:
  `// shortcut: <limitasi>, <kapan harus di-upgrade>`

---

## 2. Peringatan Model AI & Backend (`api-key.md` & `bug_log.md`)
- **DILARANG KERAS MENGUBAH `GEMINI_MODEL_CHAIN`** pada Supabase Edge Function `generate-content` / modul terkait.
- Akun Google AI Studio beroperasi pada tier eksperimental dengan model: `gemini-3.6-flash`, `gemini-3.5-flash`, `gemini-3.0-flash`, `gemini-2.5-flash`, `gemini-2.5-flash-lite`.
- Model standar GA seperti `gemini-1.5-flash` atau `1.5-pro` **TIDAK TERSEDIA** di akun ini dan akan menghasilkan error `404 Not Found`.

---

## 3. Frontend Taste & Anti-Slop (UI & Copywriting)
- **Zero Em-Dash (`—`) / En-Dash (`–`):** Gunakan tanda hubung biasa (`-`), titik, koma, atau restrukturisasi kalimat. Jangan gunakan em-dash atau en-dash di teks tampilan maupun placeholder.
- **Viewport Stability:** Hindari penggunaan `h-screen` untuk container tinggi dinamis; gunakan `min-h-[100dvh]` atau `h-[100dvh]` untuk mencegah lonjakan layout di perangkat mobile (address bar iOS Safari / Android Chrome).
- **Anti-Slop Copywriting:** Hindari kata-kata klise AI/buzzword ("delve", "unlock", "seamless", "elevate"). Gunakan istilah operasional toko roti yang jelas dan natural dalam Bahasa Indonesia (misal: "Stok Masuk", "Retur Produk", "Laporan Kasir").
- **Konsistensi Desain:**
  - Pertahankan palet warm bakery (`bakery-50` s/d `bakery-950` / HSL tokens).
  - Pastikan kontras teks dan tombol memenuhi standar aksesibilitas WCAG AA.
  - Sediakan state lengkap: Loading (skeleton/spinner), Empty state, Error state yang kontekstual.
