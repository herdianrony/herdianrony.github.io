# Rony Herdian — Independent Builder

Website personal Rony Herdian (Bang Ron), dibangun menggunakan [Eleventy](https://www.11ty.dev/) dan dipublikasikan melalui GitHub Pages.

## Menjalankan secara lokal

Membutuhkan Node.js 22 atau versi LTS yang kompatibel.

```bash
npm ci
npm run dev
```

Buka `http://localhost:8080` untuk melihat website selama pengembangan.

## Perintah

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server lokal dengan watch |
| `npm run build` | Membuat website statis ke folder `_site` |
| `npm test` | Memeriksa file dan konten penting |

## Struktur konten

- `src/index.md` — metadata halaman utama.
- `src/about.md` — halaman Tentang.
- `src/contact.md` — halaman Kontak.
- `src/projects/` — daftar proyek dan halaman detail.
- `src/notes/` — tulisan dan catatan.
- `src/_includes/` — layout, navigasi, dan bagian halaman.
- `src/assets/` — aset gambar dan stylesheet.

Konten proyek dan catatan menggunakan Markdown dengan front matter. Status proyek ditulis secara eksplisit agar proyek yang masih berupa konsep tidak terkesan sudah selesai.

## Deployment

GitHub Actions menjalankan pemeriksaan konten dan build setiap ada push ke `master` atau branch kerja `site/**`. Hasil build dari branch `master` dipublikasikan ke branch `gh-pages`.

Pastikan pengaturan GitHub Pages menggunakan branch `gh-pages` dan folder root.

## Tentang CMS

Website ini adalah website statis. CMS PHP + FlightPHP + SQLite dikembangkan sebagai proyek terpisah agar dapat digunakan dan dipublikasikan sebagai produk open-source. Jangan menaruh kredensial atau token GitHub di sisi browser website statis.

## Lisensi

Konten personal dan aset milik Rony Herdian tidak otomatis menjadi materi bebas pakai. Lisensi kode dan konten dapat ditetapkan secara terpisah sesuai kebutuhan.
