# BUILD 008 — FFmpeg Rendering Worker

API hanya membuat asynchronous render job berstatus `queued` dan menyimpan manifest snapshot dari project dan scenes. Rendering video berjalan pada worker terpisah, bukan pada request handler Vercel.

Migration `008_render_jobs.sql` membuat job table dengan status, progress, manifest, output path, dan error message. Worker wajib menerapkan lease/idempotency, retry terbatas, dan upload output ke Storage private.
