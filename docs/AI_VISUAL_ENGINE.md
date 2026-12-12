# BUILD 006 — AI Visual dan Avatar Engine

BUILD ini menyiapkan kontrak domain dan UI brief untuk tiga mode visual: gambar, video pendek, dan AI Avatar.

Provider belum diaktifkan. Integrasi berikutnya wajib memakai adapter server-side, menyimpan asset ke Supabase Storage private, dan menggunakan asynchronous job untuk proses video atau avatar yang panjang.

Konfigurasi provider tidak boleh masuk ke browser. Setiap provider harus mengembalikan metadata asset yang seragam: provider, status, storage path, format, mime type, dan provider job ID jika tersedia.
