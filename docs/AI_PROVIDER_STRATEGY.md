# AI Provider Strategy

Gunakan provider adapter agar domain tidak terikat vendor:

- `TextProvider`: ide, outline, script, metadata.
- `VoiceProvider`: TTS, voice listing, durasi.
- `VisualProvider`: image/video generation.
- `AvatarProvider`: avatar render.

Orchestrator membuat job idempotent, menyimpan status, retry terbatas, dan mengirim hasil ke storage. BUILD 001 tidak menghubungkan provider berbayar, tidak meminta API key, dan tidak mengasumsikan kemampuan vendor.
