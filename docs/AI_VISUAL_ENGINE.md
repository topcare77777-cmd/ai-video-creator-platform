# BUILD 006 — AI Visual dan Avatar Engine

BUILD ini menyiapkan kontrak domain dan UI brief untuk tiga mode visual: gambar, video pendek, dan AI Avatar.

Image provider OpenAI sudah memiliki adapter server-side. Endpoint memvalidasi session dan workspace, menghasilkan PNG, mengunggahnya ke bucket private `visual-assets`, menyimpan metadata `visual_assets`, lalu mengembalikan signed URL sementara. Mode video dan avatar belum diaktifkan.

Sebelum test real, buat tabel dari `supabase/migrations/006_visual_assets.sql`, buat bucket private `visual-assets`, dan tambahkan environment server `OPENAI_IMAGE_MODEL`. API key tetap server-only.

Konfigurasi provider tidak boleh masuk ke browser. Setiap provider harus mengembalikan metadata asset yang seragam: provider, status, storage path, format, mime type, dan provider job ID jika tersedia.
