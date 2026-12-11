# API Contracts — Draft

Kontrak awal (belum diimplementasikan):

- `POST /api/v1/projects` → membuat project; mengembalikan `{ projectId, status }`.
- `GET /api/v1/projects` → daftar project workspace dengan pagination.
- `POST /api/v1/jobs` → membuat job asynchronous; mengembalikan `{ jobId, status: "queued" }`.
- `GET /api/v1/jobs/:id` → status, progress, error aman untuk user.

Semua endpoint memerlukan session user, workspace context, schema validation, authorization, correlation id, dan response error konsisten. Secret tidak pernah dikembalikan ke frontend.
