# BayarYuk — fondasi aplikasi PPOB

Fondasi demo web multi-halaman berbasis React, TypeScript, dan Vite. UI berbahasa Indonesia dengan katalog, halaman aktivitas sesi, konsep promo, panel profil demo, dan pratinjau lokal.

## Jalankan secara lokal
```bash
npm install
npm run dev
```

## Uji dan build
```bash
npm test
npm run build
npm run preview
```

## Struktur
- `src/pages/`: Beranda, Layanan, Aktivitas, Ruang Inspirasi, Profil.
- `src/features/ProductPreviewForm.tsx`: form data contoh dan pratinjau tanpa checkout/transaksi.
- `src/domain/` dan `src/data/`: tipe domain, validasi tujuan, dan katalog contoh.
- `src/styles/app.css`: sistem tampilan responsif aplikasi.

## Batas demo
Tidak ada order, API provider, backend, penyimpanan akun, metode pembayaran, atau payment processing. Nominal, saldo, katalog, dan formulir hanyalah demo. Aktivitas hanya berada di memori sesi dan tidak disimpan setelah refresh.

## GitHub Pages
Workflow `.github/workflows/pages.yml` menjalankan tes dan `npm run build`, lalu deploy folder `dist` setiap push ke `main`. Vite memakai HashRouter agar rute halaman bekerja di GitHub Pages tanpa aturan rewrite server.
