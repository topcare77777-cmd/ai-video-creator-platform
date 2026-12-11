# Video Pipeline

Target alur: input ide → script → voice → visual/avatar → scene manifest → render worker FFmpeg → quality check → preview/export → approval → schedule/publish.

Mode semi-otomatis berhenti sebelum publish untuk approval user. Mode full-otomatis mengikuti policy, spending limit, publishing limit, validasi, retry, dan audit log. Job panjang diproses worker asynchronous, bukan Vercel request biasa.
