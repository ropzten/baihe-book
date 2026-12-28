# Katalog novel GL 52shuku

Situs statis GitHub Pages untuk katalog dalam novel GL 52shuku: beranda berwarna, 23 rak tanggal, 209 rak tag, Rak Penulis Favorit, Rak Penulis Paling Disukai, dan Cari Novel Mirip.

URL: https://ropzten.github.io/baihe-book/

Beranda situs ini adalah katalog berwarna **Rak Novel GL** (`52shuku-beranda`), dengan statistik, pil tag teal/coral, dan label rak berwarna. Daftar putih arsip luar tidak dipakai.

Halaman yang disertakan:

- `/baihe-book/` — Rak Novel GL (beranda katalog berwarna)
- `/baihe-book/52shuku/52shuku-beranda/` — alias beranda yang sama
- `/baihe-book/52shuku/52shuku-rak-01/` sampai `/baihe-book/52shuku/52shuku-rak-23/`
- `/baihe-book/52shuku/52shuku-rak-penulis-favorit/` — Rak Penulis Favorit
- `/baihe-book/52shuku/52shuku-rak-penulis-paling-disukai/` — Rak Penulis Paling Disukai
- `/baihe-book/52shuku/52shuku-tag-000/` sampai `/baihe-book/52shuku/52shuku-tag-208/`
- `/baihe-book/52shuku/52shuku-cari-novel-mirip/`

Tidak ada halaman fanfic, dan tidak ada daftar putih arsip luar.

Semua halaman memakai `<meta name="robots" content="noindex, nofollow">`. `public/robots.txt` berisi `User-agent: *` dan `Disallow: /`.

Setiap halaman juga menampilkan footer daftar pustaka yang menautkan ke [Daftar pustaka](https://ropzten.github.io/daftar-pustaka/) dan [Fanfic book](https://ropzten.github.io/fanfic-book/). Baihe book ditandai sebagai situs yang sedang dibuka.

## Pengembangan

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run verify
npm run preview
```

## Base path GitHub Pages

Situs ini adalah proyek GitHub Pages di `https://ropzten.github.io/baihe-book/`, jadi base path Vite adalah `/baihe-book/`. Aset dan tautan katalog memakai path itu.

Jika perlu membangun dengan base lain:

```bash
BASE_PATH=/nama-repo/ npm run build
```

`BASE_PATH` harus diawali dan diakhiri `/`. Nilai itu dipakai Vite untuk aset, dan tautan katalog menambahkan base yang sama lewat `import.meta.env.BASE_URL`.

## Menambah halaman rak

1. Letakkan sumber React di `src/pages/52shuku/nama.canvas.tsx`. File itu boleh mengimpor `Page`, `withBase`, dan hook dari `grok/canvas`.
2. Tambahkan entri ke `manifest.json`.
3. Jalankan `npm run build`. Skrip `prepare:pages` membuat HTML dan entry untuk setiap halaman di manifest.

Tautan antarhalaman memakai path situs tanpa nama repositori di sumber, misalnya `/` untuk beranda dan `/52shuku/52shuku-rak-01/` untuk rak. `withBase()` menambahkan `/baihe-book/` saat halaman dirender.
