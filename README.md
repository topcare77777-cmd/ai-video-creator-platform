# AI Video Creator Platform

Fondasi BUILD 001 untuk platform produksi video berbasis AI dengan antarmuka Bahasa Indonesia.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:4173`. Frontend tetap Vanilla JS ES Modules; Vite hanya dipakai untuk bundling dependency dan deployment.

Untuk build deployment:

```bash
npm run build
npm run preview
```

## Cakupan BUILD 001

- Dashboard shell responsif untuk desktop, tablet, dan mobile.
- Navigasi sidebar, top bar, overview, dan status proyek placeholder.
- Routing hash sederhana dan state aplikasi lokal.
- BUILD 002 menambahkan session/workspace abstraction dan mode demo lokal.
- Dokumentasi arsitektur, keamanan, pipeline, kontrak API, dan roadmap.

Belum ada koneksi provider AI berbayar, Supabase production, rendering worker, atau deployment. Auth BUILD 002 berjalan dalam mode demo sampai environment Supabase dikonfigurasi.
