# BUILD 007 — Video Editor dan Scene Timeline

BUILD ini menyiapkan fondasi manifest scene tanpa mengunci provider visual atau renderer. Setiap scene memiliki urutan, durasi, tipe visual, narasi, dan catatan produksi.

Tahap berikutnya menyimpan manifest ke Supabase dan menghubungkannya ke asset audio/visual. Rendering tetap berjalan di worker FFmpeg terpisah pada BUILD 008.
