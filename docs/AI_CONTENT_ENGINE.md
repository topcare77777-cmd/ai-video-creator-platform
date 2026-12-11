# BUILD 004 — AI Content and Script Engine

## Fondasi

- Content brief berisi topik, tipe video, bahasa, dan durasi.
- Validasi request berada di domain layer.
- UI mengirim asynchronous job ke `/api/v1/content/generate`.
- API boundary berada di Vercel Function; secret provider tidak masuk browser.
- Provider OpenAI belum diaktifkan sampai `OPENAI_API_KEY` dikonfigurasi server-side.

## Kontrak job

Input valid menghasilkan job asynchronous pada tahap provider aktif. Saat ini endpoint mengembalikan status konfigurasi yang jelas agar tidak ada simulasi hasil AI yang dianggap nyata.
