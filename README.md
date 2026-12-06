# BayarYuk — Fondasi Aplikasi PPOB

Aplikasi web modular berbahasa Indonesia memakai React, TypeScript, dan Vite. UI menyediakan katalog layanan serta pratinjau lokal agar alur antarmuka dapat dikerjakan tanpa mengaktifkan transaksi.

## Teknologi
- React + TypeScript + Vite
- React Router sebagai fondasi routing
- Katalog domain bertipe, validasi tujuan, service preview, komponen dan stylesheet terpisah
- Vitest untuk tes unit

## Mulai lokal
```bash
npm ci
npm run dev
```

## Pemeriksaan
```bash
npm test
npm run build
npm run preview
```

## Batas implementasi saat ini
- Katalog/nominal hanya contoh dan bukan penawaran provider.
- Formulir menghasilkan pratinjau lokal; tidak membuat order, memanggil API, menyimpan nomor, atau memproses pembayaran.
- Tidak ada tampilan metode pembayaran atau integrasi payment gateway.
- Belum ada backend, autentikasi, atau koneksi supplier. Pembayaran dan flow transaksi live ditunda.
- `.env.example` berisi nama konfigurasi kosong saja; jangan commit credential atau API key.

## Deploy GitHub Pages
Workflow `.github/workflows/pages.yml` membangun aplikasi dan menerbitkan `dist` otomatis setiap push ke `main`. Base path Vite disetel untuk repository `/bayaryuk-ppob/`.
