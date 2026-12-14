# Portofolio Muhammad Rafi Rabani

Web portofolio statis (Vite + Tailwind CSS v3 + Vanilla JavaScript ES Modules) yang di-host di GitHub Pages dan siap dimigrasi ke domain `.my.id`.

## Prasyarat

- Node.js 20+ dan npm
- Git

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite (biasanya `http://localhost:5173`).

### Build produksi

```bash
npm run build
npm run preview
```

Hasil build ada di `dist/`. Semua aset memakai relative path (`./assets/...`), sehingga `dist/` bisa dibuka di sub-path GitHub Pages maupun di root domain.

## Struktur singkat

```
index.html              Halaman utama
src/js/main.js          Interaktivitas (tema, menu mobile, smooth scroll, salin email)
src/css/input.css       Tailwind + komponen kustom
public/assets/          Foto profil, CV, favicon (disalin ke dist/assets/)
.github/workflows/      Workflow deploy GitHub Pages
DESIGN.md               Standar warna, tipografi, komponen, dan aksesibilitas
PRD.md                  Sumber acuan konten dan batasan proyek
```

## Aktivasi GitHub Pages

Workflow `.github/workflows/deploy.yml` otomatis build dan deploy `./dist` setiap push ke branch `main`.

1. Push repository ke GitHub dengan branch utama bernama `main`.
2. Buka **Settings → Pages** di repository.
3. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
4. Push ke `main` (atau jalankan workflow secara manual dari tab **Actions**).
5. Setelah workflow selesai, situs tersedia di `https://<username>.github.io/<repo>/`.
6. Pastikan foto, CV, dan semua tautan berfungsi.

## Migrasi ke domain `.my.id` (setelah domain dibeli)

1. Beli domain `.my.id` di registrar pilihan.
2. Di pengaturan DNS registrar, tambahkan **4 A Records** untuk apex/root domain (`@`) ke IP GitHub Pages:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |

3. Tambahkan **1 CNAME Record** untuk subdomain `www`:

   | Type | Name | Value |
   | --- | --- | --- |
   | CNAME | `www` | `<username>.github.io` |

   Ganti `<username>` dengan username GitHub pemilik repository.

4. Di repository, buka **Settings → Pages → Custom domain**, isi domain `.my.id` (mis. `rafirabani.my.id`), lalu simpan.
5. Setelah DNS terverifikasi, aktifkan **Enforce HTTPS**.
6. Buat file `CNAME` berisi nama domain di folder `public/` agar tersalin ke `dist/` saat build (lakukan hanya setelah domain dibeli).
7. Karena semua path aset relatif, tidak ada perubahan kode yang diperlukan.

## Catatan

- Jangan membuat file `CNAME` sebelum domain `.my.id` dibeli.
- Jangan memakai absolute path `/assets/...`; selalu gunakan `./assets/...`.
