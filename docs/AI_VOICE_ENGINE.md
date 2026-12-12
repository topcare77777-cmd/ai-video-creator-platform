# BUILD 005 — AI Voice Engine

## Fondasi

- Voice brief tervalidasi di domain layer.
- UI mendukung teks narasi, bahasa, voice ID, speed, dan format.
- UI menyediakan profil suara pria dewasa, wanita dewasa, anak laki-laki, dan anak perempuan.
- Voice ID setiap profil dikonfigurasi server-side melalui environment variable; aplikasi tidak menebak atau mengekspos Voice ID provider.
- Request melewati session Supabase ke `/api/v1/voice/generate`.
- Adapter ElevenLabs server-side mengubah teks menjadi MP3.
- Audio diunggah ke bucket private `audio-assets`.
- Metadata dicatat ke tabel `audio_assets`.
- API mengembalikan signed URL sementara untuk preview.

## Provider adapter berikutnya

Provider TTS lain dapat ditambahkan di server-side tanpa mengubah UI. Adapter wajib mengembalikan asset metadata, storage path, durasi, format, dan provider job ID. ElevenLabs synchronous convert belum memiliki provider job ID; status asset dicatat sebagai `completed` setelah upload dan metadata berhasil.
