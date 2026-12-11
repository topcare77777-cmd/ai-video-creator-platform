# BUILD 002 — Authentication and Workspace

## Implementasi

- `auth-service.js` mendefinisikan boundary session dan sign-in/sign-out.
- `workspace-service.js` mendefinisikan active workspace dan role awal.
- `session-state.js` menyatukan session, workspace, status loading, dan error.
- Runtime default memakai mode demo lokal; tidak ada API key atau koneksi Supabase production.

## Penggantian ke Supabase

Provider adapter berikutnya dapat menggantikan isi `auth-service.js` tanpa mengubah UI atau domain state. Service role key tetap server-side.

## Workspace dan role

Workspace pertama memakai role `owner`. Build berikutnya menambah `admin`, `editor`, dan `viewer`, lalu menghubungkan policy ke Supabase RLS.
