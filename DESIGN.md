# DESIGN.md — Standar Desain Web Portofolio

Dokumen ini adalah acuan visual dan interaksi untuk web portofolio **Muhammad Rafi Rabani**.
Isi konten tetap mengikuti `PRD.md` sebagai Single Source of Truth.

---

## 1. Prinsip Desain

1. **Biru sebagai warna dasar** — identitas utama memakai keluarga biru navy dan sky, dengan permukaan terang yang bersih.
2. **Tenang dan profesional** — fokus pada keterbacaan, hierarki jelas, dan kesan teknis yang rapi.
3. **Ringan tanpa framework UI** — hanya Tailwind CSS v3, CSS kustom, dan Vanilla JavaScript.
4. **Mobile-first dan aksesibel** — semua komponen harus nyaman di 360px, 768px, dan 1280px+.
5. **Konsisten antara mode terang dan gelap** — setiap token warna punya pasangan yang setara.

---

## 2. Token Warna

Token didefinisikan di `tailwind.config.js` (`theme.extend.colors`). Jangan memakai nilai hex acak di markup; gunakan kelas token.

### Mode Terang

| Token | Hex | Penggunaan | Kontras |
| --- | --- | --- | --- |
| `paper` | `#F2F6FB` | Latar halaman | — |
| `surface` | `#FAFCFF` | Kartu, chip, panel | — |
| `ink` | `#0E1C2C` | Teks utama, latar toast | 15.85:1 di `paper` |
| `muted` | `#46596D` | Teks sekunder, caption | 6.65:1 di `paper` |
| `line` | `#6C8095` | Border kontrol & kartu | 3.75:1 di `paper` |
| `navy` | `#0B4A7F` | Aksen utama, tombol, CTA, label | 8.41:1 dengan `paper` |
| `navy-deep` | `#08365E` | Hover/active tombol navy | 11.39:1 dengan `paper` |
| `accent` | `#0B6AA8` | Fokus ring, aksen sekunder | — |
| `accent-bright` | `#8CCBFF` | Fokus ring di atas latar navy | 5.26:1 di `navy` |

### Mode Gelap

| Token | Hex | Penggunaan | Kontras |
| --- | --- | --- | --- |
| `night` | `#091421` | Latar halaman | — |
| `night-raised` | `#11243A` | Kartu, panel, CTA gelap | — |
| `night-ink` | `#E8F1FB` | Teks utama | 16.24:1 di `night` |
| `night-muted` | `#AEC1D6` | Teks sekunder | 10.05:1 di `night` |
| `night-line` | `#7089A4` | Border kontrol & kartu | — |
| `sky` | `#7CC4FF` | Aksen utama, tombol, label | 9.88:1 di `night` |
| `sky-deep` | `#5FB0F5` | Hover tombol sky | — |

### Aturan Warna

- Pasangan teks utama minimal **4.5:1** (WCAG AA). Semua pasangan di atas sudah lolos.
- Gunakan `border-ink/10` (terang) dan `dark:border-night-ink/10` (gelap) untuk garis pemisah halus.
- `bg-white` hanya untuk bingkai foto profil, bukan untuk permukaan umum.
- `::selection` memakai `light-dark(#0B4A7F, #7CC4FF)` dengan teks kontras.
- Jangan menambah warna aksen baru di luar token ini tanpa memperbarui tabel dan memeriksa kontras.

---

## 3. Tema Terang / Gelap

- Mode default mengikuti `prefers-color-scheme`; pilihan eksplisit disimpan di `localStorage` dengan key `color-scheme` (`light` atau `dark`).
- Skrip inline di `<head>` menerapkan tema tersimpan sebelum render untuk mencegah kilatan tema (FOUC).
- `meta[name="color-scheme"]` mengendalikan varian `dark:` lewat konfigurasi `darkMode` di `tailwind.config.js`.
- `meta[name="theme-color"]` disinkronkan oleh `src/js/main.js`: `#F2F6FB` (terang) dan `#091421` (gelap).
- Tombol tema wajib memiliki `aria-label` yang berubah sesuai aksi berikutnya ("Mode gelap" / "Mode terang").

---

## 4. Tipografi

| Peran | Font | Token Tailwind |
| --- | --- | --- |
| Display / judul | Bricolage Grotesque | `font-display` |
| Body | IBM Plex Sans | `font-body` |
| Label, tanggal, metadata | IBM Plex Mono | `font-mono` |

Skala yang dipakai:

- **H1 hero:** `text-[2.5rem] sm:text-6xl lg:text-[4.25rem]`, `font-bold`, `leading-[1.05]`, `tracking-[-0.02em]`.
- **H2 section:** `text-2xl sm:text-3xl`, `font-semibold`, `tracking-tight`.
- **H3 kartu/subjudul:** `text-lg`, `font-semibold`.
- **Body:** `text-base` atau `text-sm` dengan `leading-relaxed`.
- **Label mono:** `font-mono text-xs` untuk kategori dan metadata; `font-mono text-sm` untuk tanggal dan lokasi.
- Panjang baris bacaan dijaga sekitar `60ch–65ch` (`max-w-[60ch]`, `max-w-[65ch]`).

---

## 5. Layout & Spacing

- **Kontainer:** `mx-auto max-w-6xl px-4 sm:px-6 lg:px-8`.
- **Header:** sticky, tinggi `h-16`, `z-50`, latar `bg-paper/95` / `dark:bg-night/95` dengan border bawah.
- **Section:** `py-14 sm:py-16 lg:py-20` atau `lg:py-24` untuk section utama; jarak antar blok memakai kelipatan `4`/`6`/`8`/`10`.
- **Grid:**
  - Hero: 1 kolom di mobile, `lg:grid-cols-[1.15fr_0.85fr]` di desktop.
  - Proyek: 1 kolom → `md:grid-cols-2` → `lg:grid-cols-3`.
  - Keahlian: `lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]`.
- **Radius:** `rounded-md` untuk kontrol kecil, `rounded-lg` untuk tombol, `rounded-xl` untuk kartu, `rounded-2xl` untuk panel besar dan bingkai foto.
- **Scroll offset:** `scroll-padding-top: 5rem` dan `scroll-mt-20` agar anchor tidak tertutup header.
- **Overflow:** tidak boleh ada horizontal scroll pada lebar 360px.

---

## 6. Komponen

Komponen kustom didefinisikan di `@layer components` pada `src/css/input.css`.

| Komponen | Kelas | Ciri |
| --- | --- | --- |
| Link navigasi desktop | `.nav-link` | `min-h-11`, teks `muted`, hover `bg-ink/5`, state aktif `bg-ink/5 text-ink` |
| Link navigasi mobile | `.mobile-link` | `min-h-11`, state aktif `bg-navy text-paper` / `dark:bg-sky dark:text-night` |
| Chip keahlian | `.skill-chip` | `min-h-9`, border `line`, latar `surface` |
| Kartu proyek | `.project-card` | `rounded-xl`, border `line`, latar `surface`, padding `p-5 sm:p-6` |
| Tautan proyek | `.project-link` | `min-h-11`, teks `navy` / `sky`, ikon tautan eksternal |
| Tautan kontak | `.contact-link` | `min-h-11`, latar `bg-navy-deep/40`, teks `paper`, hover `bg-navy-deep/70` |
| Tombol salin | `.copy-button` | Gaya sejajar `.contact-link`, `text-sm font-semibold` |
| Toast | `.toast` | Fixed bawah, `bg-ink text-paper` / `dark:bg-sky dark:text-night`, transisi 200ms |
| Tombol utama | utilitas Tailwind | `min-h-12`, `bg-navy text-paper`, hover `bg-navy-deep`, `dark:bg-sky dark:text-night` |
| Tombol sekunder | utilitas Tailwind | `min-h-12`, border `line`, hover `bg-ink/5` |

Aturan komponen:

- Semua target sentuh minimal **44px** (`min-h-11`); chip keahlian boleh `min-h-9` karena bersifat informatif.
- Setiap elemen interaktif wajib punya state `hover`, `active`, dan `focus-visible`.
- Fokus memakai `focus-visible:ring-2` dengan `ring-navy` (terang) / `ring-sky` (gelap) dan `ring-offset-2` mengikuti latar.
- Ikon dekoratif memakai `aria-hidden="true"` dan `stroke="currentColor"`.

---

## 7. Gerak & Interaksi

- Transisi warna memakai `transition-colors` (200ms).
- Reveal-on-scroll: opacity 0 → 1 dan `translateY(0.75rem)` → 0 selama 500ms, dipicu `IntersectionObserver` dan hanya aktif jika `prefers-reduced-motion` tidak aktif.
- Smooth scroll memakai `behavior: 'smooth'`, otomatis menjadi `auto` saat reduced motion.
- Menu mobile: `aria-expanded`, `aria-controls`, tutup dengan Escape atau klik link, dan reset saat viewport mencapai `lg`.
- Salin email: feedback toast 2.2 detik dan label tombol berubah "Tersalin" selama 2 detik.
- Semua animasi dan transisi wajib dinonaktifkan/dipersingkat di `@media (prefers-reduced-motion: reduce)`.

---

## 8. Aksesibilitas

- Skip link "Langsung ke konten utama" tersedia di awal halaman.
- Struktur semantik: `header`, `nav`, `main`, `section`, `article`, `footer`; setiap section punya heading yang urut.
- `html lang="id"` dan meta deskripsi yang jelas.
- Foto profil memiliki `alt` deskriptif, `width`, `height`, `fetchpriority="high"`, dan `decoding="async"`.
- Kontras teks memenuhi WCAG AA (lihat tabel token).
- Fokus keyboard selalu terlihat; jangan menghapus outline tanpa pengganti `focus-visible:ring-*`.
- `aria-current="true"` ditandai pada link navigasi yang aktif.

---

## 9. Aturan Aset & Konten

- Semua aset publik ada di `public/assets/` dan dirujuk dengan `./assets/...` (relatif).
- Jangan memakai path absolut `/assets/...` atau URL absolut.
- Aset wajib: `portrait.webp`, `CV_Muhammad_Rafi_Rabani.pdf`, `favicon.svg`.
- Semua teks konten bersumber dari `PRD.md`; jangan menambah pengalaman, angka, atau kredensial di luar PRD.
- Patuhi seluruh batasan konten di `PRD.md` Bagian 4.
- Jangan membuat `CNAME` sebelum domain `.my.id` dibeli.

---

## 10. Struktur File

```
index.html                 Halaman utama
src/css/input.css          Tailwind layers, token selection, komponen kustom
src/js/main.js             Tema, menu mobile, smooth scroll, nav aktif, reveal, salin email
tailwind.config.js         Token warna, font, darkMode
public/assets/             Foto profil, CV, favicon
.github/workflows/         Deploy GitHub Pages
DESIGN.md                  Standar desain (dokumen ini)
PRD.md                     Single Source of Truth konten & batasan
```

---

## 11. Checklist Perubahan Desain

- [ ] Token baru ditambahkan di `tailwind.config.js`, bukan hardcode hex.
- [ ] Nilai kontras teks terhadap latar minimal 4.5:1 di mode terang dan gelap.
- [ ] Komponen memakai `min-h-11` untuk target sentuh dan state `focus-visible`.
- [ ] Varian `dark:` disediakan untuk setiap gaya baru.
- [ ] `prefers-reduced-motion` tetap dihormati.
- [ ] `npm run build` sukses.
- [ ] Audit `dist/index.html`: semua aset `./assets/...`, tidak ada referensi absolut.
- [ ] Tidak ada konten di luar `PRD.md`.
