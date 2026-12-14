# PRD — Web Portofolio Muhammad Rafi Rabani

> **Single Source of Truth.** Dokumen ini adalah acuan tunggal untuk seluruh sesi pengembangan. Baca dan patuhi sebelum mengubah kode apa pun. Jika ada konflik antara instruksi lain dan dokumen ini, dokumen ini yang berlaku.

---

## 1. Tujuan Proyek

Membangun **web portofolio statis** untuk **Muhammad Rafi Rabani** yang:

- Di-host **gratis via GitHub Pages** di `https://<username>.github.io/<repo>/` (project site, berada di sub-path).
- Memiliki arsitektur yang **siap dimigrasi ke custom domain `.my.id`** (root domain) **tanpa broken asset/path** — cukup menambah `CNAME` saat domain dibeli, tanpa mengubah kode.
- Cepat, ringan, responsif (mobile-first), dan dapat diakses (a11y dasar).
- Menampilkan profil, keahlian, pengalaman, studi kasus teknis, pendidikan, dan kontak secara profesional.

**Prinsip migrasi:** semua referensi aset harus **relatif terhadap halaman** (`./assets/...`). Path relatif bekerja sama di `username.github.io/repo/` maupun di root domain `nama.my.id`.

---

## 2. Tech Stack Terkunci

| Komponen | Pilihan | Catatan |
|---|---|---|
| Build tool | **Vite** | `vite.config.js` **wajib** memakai `base: './'` |
| CSS | **Tailwind CSS v3** | Jangan v4. Gunakan `tailwind.config.js` + `postcss.config.js` |
| Bahasa | **Vanilla JavaScript (ES Modules)** | `<script type="module" src="./src/main.js">` |
| Framework SPA | **Tidak ada** | Dilarang React/Vue/Svelte/Angular |
| Library UI berat | **Tidak ada** | Tidak perlu jQuery, AOS, GSAP, dsb. Animasi cukup CSS + `IntersectionObserver` |

### Aturan Path & Aset (WAJIB)

- `vite.config.js`:
  ```js
  import { defineConfig } from 'vite'

  export default defineConfig({
    base: './',
  })
  ```
- Semua aset publik diletakkan di `public/assets/` sehingga saat build tersalin ke `dist/assets/`.
- Di HTML/JS/CSS, referensikan aset dengan **relative path**:
  - Benar: `./assets/portrait.webp`, `./assets/CV_Muhammad_Rafi_Rabani.pdf`
  - **SALAH:** `/assets/portrait.webp`, `https://username.github.io/repo/assets/...`, atau path absolut lain.
- Aset yang di-import lewat bundler (jika ada) tetap aman karena Vite menulis ulang dengan `base: './'`.

---

## 3. Data Konten Lengkap (dari CV)

Gunakan data di bawah ini **apa adanya**. Jangan mengarang pengalaman, angka, atau kredensial baru.

### 3.1 Identitas

- **Nama:** Muhammad Rafi Rabani
- **Tempat, Tanggal Lahir:** Bekasi, 29 Maret 2008 *(arsip PRD; tidak wajib ditampilkan di web publik)*
- **Alamat:** Kp. Cijambe RT 03 RW 09 *(arsip PRD; di web cukup tampilkan lokasi umum)*
- **Lokasi (web):** Bandung Barat, Jawa Barat
- **No Kontak / WhatsApp:** 085129979655 → `https://wa.me/6285129979655`
- **Email:** m.rafirabani29@gmail.com
- **Headline (turunan dari pengalaman CV):** IT Support & Data Operations Specialist
- **Aset:**
  - Foto profil: `./assets/portrait.webp`
  - Unduhan CV: `./assets/CV_Muhammad_Rafi_Rabani.pdf` (tautan unduh dengan atribut `download` atau `target="_blank" rel="noopener"`)

### 3.2 Ringkasan (kutipan CV)

> Lulusan Teknik Komputer dan Jaringan (TKJ) yang memiliki minat tinggi dalam administrasi sistem dan infrastruktur IT. Terbiasa mengelola puluhan perangkat komputer, jaringan, serta memecahkan masalah teknis secara efisien. Siap berkontribusi dalam menjaga stabilitas dan performa sistem IT yang andal.

### 3.3 Keahlian Teknis

1. **Jaringan Komputer:** LAN, TCP/IP, Firewall; konfigurasi jaringan lokal dan kesiapan infrastruktur ANBK.
2. **Administrasi Server:** Windows Server, Remote Desktop (RDP).
3. **Maintenance Hardware:** perawatan dan perbaikan puluhan perangkat komputer.
4. **Troubleshooting Hardware:** diagnosis dan pemecahan masalah teknis perangkat.
5. **Microsoft Office:** Microsoft Excel (input massal, verifikasi ganda, pembersihan, penyaringan, rekapitulasi data) dan Microsoft Word; akurasi data dengan angka kesalahan ditekan hingga 1%.
6. **Pemrograman Dasar.**
7. **Keahlian Interpersonal:** Problem Solving, Customer Support, Berpikir Kritis, Manajemen Waktu, Adaptif.

### 3.4 Pengalaman Kerja

**1) Data Entry — Freelance** · *Mar 2020 – Sekarang*
- Menginput dan mengelola ribuan entri data secara massal ke dalam Microsoft Excel dengan tingkat kedisiplinan dan pengerjaan tepat waktu.
- Menjaga akurasi data dengan metode verifikasi ganda, menekan angka kesalahan data hingga 1%.
- Melakukan pembersihan, penyaringan, dan rekapitulasi data guna memastikan data tetap konsisten.

**2) IT Support Intern — SMKS Bina Siswa 2 Cililin** · *Jul 2025 – Sep 2025*
- Melakukan maintenance, troubleshooting, dan perbaikan puluhan perangkat komputer dan jaringan.
- Merancang dan mendokumentasikan pemetaan skema jaringan lokal secara terstruktur untuk mempercepat waktu pemecahan masalah secara signifikan.
- Mengonfigurasi puluhan komputer untuk pelaksanaan ANBK, memastikan seluruh rangkaian ujian nasional berjalan lancar tanpa kendala downtime atau putus jaringan.

### 3.5 Pendidikan

- **SMKS Bina Siswa 2 Cililin** — Teknik Komputer dan Jaringan (TKJ) · *Jul 2023 – Mei 2026*

### 3.6 Studi Kasus Teknis (3 Kartu)

Tampilkan sebagai 3 kartu terpisah (grid responsif 1 kolom di mobile, 3 kolom di desktop). Setiap kartu berisi judul, ringkasan masalah, pendekatan, dan hasil. Isi harus konsisten dengan pengalaman di atas.

1. **Kesiapan Infrastruktur & Topologi Jaringan ANBK**
   - Konteks: pelaksanaan Asesmen Nasional Berbasis Komputer (ANBK) di lingkungan sekolah.
   - Pendekatan: pemetaan skema jaringan lokal, konfigurasi puluhan komputer, pengecekan konektivitas.
   - Hasil: rangkaian ujian berjalan lancar tanpa downtime atau putus jaringan.

2. **Standarisasi & Pembersihan Dataset Massal Excel**
   - Konteks: pengelolaan ribuan entri data operasional.
   - Pendekatan: pembersihan, penyaringan, rekapitulasi, dan verifikasi ganda.
   - Hasil: data konsisten dengan angka kesalahan ditekan hingga 1%, pengerjaan tepat waktu.

3. **Administrasi Dasar Windows Server & RDP**
   - Konteks: kebutuhan administrasi server dan akses jarak jauh.
   - Pendekatan: administrasi dasar Windows Server dan konfigurasi Remote Desktop (RDP).
   - Hasil: pengelolaan perangkat dan akses jarak jauh berjalan tertib.

### 3.7 Kontak & CTA

- Email (`mailto:m.rafirabani29@gmail.com`)
- WhatsApp (`https://wa.me/6285129979655`, tampilkan nomor `085129979655`)
- Unduh CV (`./assets/CV_Muhammad_Rafi_Rabani.pdf`)
- Lokasi: Bandung Barat, Jawa Barat

---

## 4. Batasan Ketat (Negative Constraints)

Pelanggaran terhadap poin berikut dianggap **bug kritis**:

1. **DILARANG** menyertakan, menyebut, atau menampilkan bagian **"Sertifikat PKL"** atau sertifikat apa pun di halaman web (termasuk di HTML, JS, metadata, alt text, komentar, maupun PDF yang ditautkan tidak boleh dijadikan galeri).
2. **DILARANG** menggunakan **absolute path** (`/assets/...`) yang bisa rusak sebelum/sesudah migrasi ke domain `.my.id`. Semua aset wajib relative path (`./assets/...`).
3. **DILARANG** membuat file `CNAME` sebelum domain `.my.id` dibeli. (Catat langkah migrasi di dokumentasi, jangan dibuat sekarang.)
4. **DILARANG** menambah framework SPA (React/Vue/Svelte) atau mengubah `base: './'` menjadi `base: '/'`.
5. **DILARANG** mengarang data/kredensial yang tidak ada di PRD ini.
6. **DILARANG** menambah dependency berat tanpa persetujuan; cukup Vite + Tailwind v3.

---

## 5. Checklist Pengerjaan Bertahap

### Tahap 1 — Scaffold & Konfigurasi
- [x] Inisialisasi `package.json` dengan script `dev`, `build`, `preview`.
- [x] Install `vite` dan `tailwindcss@^3` + `postcss` + `autoprefixer` (devDependencies).
- [x] Buat `vite.config.js` dengan `base: './'`.
- [x] Buat `tailwind.config.js` (content: `./index.html`, `./src/**/*.{js,css}`) dan `postcss.config.js`.
- [x] Buat `src/style.css` berisi `@tailwind base; @tailwind components; @tailwind utilities;` + custom layer bila perlu.
- [x] Salin `portrait.webp` → `public/assets/portrait.webp` dan `CV Muhammad Rafi Rabani.pdf` → `public/assets/CV_Muhammad_Rafi_Rabani.pdf`.
- [x] Buat `.gitignore` (`node_modules`, `dist`, `.DS_Store`, dll.).
- [x] Pastikan **tidak ada** file `CNAME`.

### Tahap 2 — Struktur & Konten Halaman
- [x] `index.html` semantik: `<header>` (nav sticky), `<main>` dengan section `#hero` (profil + foto + CTA), `#tentang` (ringkasan), `#keahlian` (skill), `#pengalaman` (timeline), `#studi-kasus` (3 kartu), `#pendidikan`, `#kontak`, dan `<footer>`.
- [x] Semua teks diambil dari Bagian 3 PRD; tidak ada kata "Sertifikat" / "PKL certificate" di output.
- [x] Metadata: `<title>`, `<meta name="description">`, Open Graph dasar, `lang="id"`, favicon (boleh SVG inline / file di `./assets/`).
- [x] Semua aset memakai `./assets/...` (foto: `loading="lazy"` atau `fetchpriority="high"` untuk LCP, `width`/`height`, `alt` deskriptif).
- [x] Tautan kontak: `mailto:`, `https://wa.me/6285129979655`, unduh CV.

### Tahap 3 — Styling & Interaktivitas
- [x] Tailwind mobile-first; layout rapi di 360px, 768px, 1280px+; tidak ada horizontal scroll.
- [x] `src/main.js` (ES Module) di-import dari `index.html` via `<script type="module" src="./src/main.js"></script>`.
- [x] Interaksi ringan: toggle menu mobile (accessible: `aria-expanded`, `aria-controls`), smooth scroll, highlight nav aktif, reveal on scroll dengan `IntersectionObserver` (hormati `prefers-reduced-motion`), tombol salin email (opsional, dengan feedback).
- [x] Kontras warna memadai, fokus keyboard terlihat, `alt` foto deskriptif.

### Tahap 4 — Verifikasi & Rilis GitHub Pages
- [x] Jalankan `npm run build` — harus sukses tanpa error.
- [x] Audit `dist/`: `dist/assets/portrait.webp` dan `dist/assets/CV_Muhammad_Rafi_Rabani.pdf` ada; `dist/index.html` merujuk `./assets/...`; tidak ada string `/assets/` absolut.
- [x] `grep`/`Select-String` audit untuk kata "sertifikat" (case-insensitive) di `dist/` → harus kosong.
- [x] `npm run preview` dan cek manual halaman + tautan aset.
- [x] Siapkan deploy GitHub Pages (GitHub Actions workflow atau branch `gh-pages`) yang mem-publish `dist/`.
- [x] Verifikasi di `https://<username>.github.io/<repo>/` — foto, CV, dan semua tautan berfungsi.

### Migrasi ke `.my.id` (NANTI — hanya setelah domain dibeli)
- [ ] Beli domain `.my.id`.
- [ ] Tambahkan file `CNAME` berisi domain (mis. `rafirabani.my.id`) di `public/` agar tersalin ke `dist/` saat build.
- [ ] Atur DNS di registrar mengarah ke GitHub Pages (`A` records GitHub Pages + `CNAME` ke `<username>.github.io`).
- [ ] Aktifkan HTTPS di pengaturan GitHub Pages.
- [ ] Karena semua path relatif, tidak ada perubahan kode yang diperlukan.

---

## 6. Definisi Selesai (Definition of Done)

- `npm run build` sukses dan `dist/` dapat dibuka langsung di sub-path maupun root tanpa broken asset.
- Seluruh konten sesuai Bagian 3, tanpa pelanggaran Bagian 4.
- Tampilan responsif dan layak diakses di mobile & desktop.
