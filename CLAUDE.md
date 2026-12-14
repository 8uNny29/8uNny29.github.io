# CLAUDE.md — Instruksi Proyek Web Portofolio

Proyek ini adalah **web portofolio statis Muhammad Rafi Rabani** yang di-host di GitHub Pages dan siap dimigrasi ke domain `.my.id`.

## Wajib Dibaca Dulu

- **Sebelum mengubah kode apa pun, baca `PRD.md` di root proyek.** `PRD.md` adalah Single Source of Truth untuk tujuan, stack, data konten, batasan, dan checklist pengerjaan.

## Aturan Stack (Terkunci)

- **Vite** + **Tailwind CSS v3** + **Vanilla JavaScript (ES Modules)**.
- **Dilarang** menambah framework SPA (React/Vue/Svelte/Angular) atau library UI berat.
- `vite.config.js` **wajib** memakai `base: './'`.
- Aset publik berada di `public/assets/` dan di HTML dirujuk dengan relative path `./assets/...`.

## Larangan Keras

1. **DILARANG** menampilkan, menyebut, atau membuat bagian **"Sertifikat PKL"** atau sertifikat apa pun di halaman web (HTML, JS, metadata, komentar, alt text).
2. **DILARANG** memakai absolute path `/assets/...` — semua aset wajib `./assets/...` agar tidak rusak di `username.github.io/repo/` maupun setelah migrasi ke `.my.id`.
3. **DILARANG** membuat file `CNAME` sebelum domain `.my.id` dibeli.
4. **DILARANG** mengarang data, pengalaman, atau kredensial di luar `PRD.md`.

## Perintah Verifikasi

```bash
npm run build
```

Build harus sukses tanpa error. Setelah build, pastikan `dist/assets/` berisi `portrait.webp` dan `CV_Muhammad_Rafi_Rabani.pdf`, dan tidak ada referensi `/assets/` absolut di `dist/index.html`.
