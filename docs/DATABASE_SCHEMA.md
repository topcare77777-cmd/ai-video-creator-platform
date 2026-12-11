# Database Schema — Rancangan Awal

Belum ada database produksi atau migration pada BUILD 001. Rancangan additive berikut menjadi baseline BUILD 002:

- `workspaces`: id, name, owner_id, created_at.
- `workspace_members`: workspace_id, user_id, role, created_at.
- `video_projects`: workspace_id, title, video_type, automation_mode, status, created_by, created_at, updated_at.
- `audit_logs`: workspace_id, actor_id, action, entity_type, entity_id, metadata, created_at.

Semua tabel tenant wajib memakai `workspace_id` dan Supabase RLS. Migration harus backward-compatible; tidak boleh DROP, TRUNCATE, reset, atau menghapus data.
