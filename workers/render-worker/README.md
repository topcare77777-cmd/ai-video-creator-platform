# Render Worker — BUILD 008

Worker terpisah mengambil `render_jobs` berstatus `queued`, mengunci job, memvalidasi manifest FFmpeg, menjalankan render, mengunggah output ke Storage private, lalu memperbarui status dan progress. Runtime saat ini sudah memiliki queue tick dan failure handling; eksekusi FFmpeg serta claim atomik membutuhkan infrastructure worker dan asset media per scene.

Claim atomik tersedia melalui function `public.claim_next_render_job(text)`. Worker memakai `SUPABASE_SERVICE_ROLE_KEY` hanya pada infrastructure worker. Jangan menaruh key ini di Vercel frontend, `.env.example`, atau browser.

FFmpeg tidak dijalankan di Vercel Function. Implementasi runtime worker, queue lease, dan retry menjadi tahap berikutnya.
