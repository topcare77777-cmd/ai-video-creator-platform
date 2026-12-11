# Security Policy

- API key, OAuth secret, dan social token hanya server-side.
- Supabase Auth dan RLS wajib digunakan sebelum data user dibuat.
- Isolasi tenant berbasis workspace; akses role-based.
- Aksi penting dicatat di `audit_logs`.
- Provider capability harus diverifikasi dari dokumentasi resmi sebelum adapter dibuat.
- Batas biaya, jumlah job, approval, dan publishing wajib diterapkan pada mode otomatis.
- Jangan membuat resource produksi atau meminta secret pada BUILD 001.
