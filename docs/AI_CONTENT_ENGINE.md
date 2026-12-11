# BUILD 004 — AI Content and Script Engine

## Fondasi

- Content brief berisi topik, tipe video, bahasa, dan durasi.
- Validasi request berada di domain layer.
- UI mengirim asynchronous job ke `/api/v1/content/generate`.
- API boundary berada di Vercel Function; secret provider tidak masuk browser.
- Provider OpenAI memakai Responses API setelah `OPENAI_API_KEY` dan `OPENAI_MODEL` dikonfigurasi server-side.
- API memvalidasi bearer session Supabase sebelum memakai quota AI.

## Kontrak job

Input valid diproses melalui Vercel Function dan mengembalikan hasil script dengan `jobId`. Queue worker untuk job yang lebih panjang tetap menjadi pekerjaan lanjutan sebelum produksi skala besar.
