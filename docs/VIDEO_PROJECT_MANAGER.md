# BUILD 003 — Video Project Manager

## Implementasi saat ini

- Daftar project dengan pencarian judul.
- Filter berdasarkan Faceless, AI Avatar, dan Mixed.
- Form pembuatan project baru.
- Status awal `Draft`, progress awal 0%.
- Supabase persistence melalui `project-service.js` untuk workspace yang sudah terautentikasi.
- Seed lokal hanya menjadi fallback saat belum ada session Supabase.

## Persistence Supabase

Migration `0002_video_projects.sql` menyiapkan tabel tenant-aware dan RLS. Workspace bootstrap sudah dibuat pada project Supabase. Query aplikasi menggunakan `workspace_members` untuk memilih workspace aktif sebelum membaca atau membuat project.
