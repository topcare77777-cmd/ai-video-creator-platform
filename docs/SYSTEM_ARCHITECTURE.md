# System Architecture

Arsitektur target memisahkan frontend, API Vercel Functions, application services, domain logic, AI orchestration, provider adapters, data access, rendering worker, dan publishing worker.

BUILD 001 hanya merealisasikan frontend shell dan kontrak pemisahan awal. Job AI/rendering harus asynchronous; rendering FFmpeg tidak boleh berjalan di request handler Vercel.

Target deployment: static frontend + Vercel API + Supabase + worker terpisah. Satu entry point frontend (`src/main.js`) dan komponen reusable menjaga kompleksitas tetap rendah.
