export const voiceDefaults = Object.freeze({
  language: 'Indonesia',
  voiceId: 'default-id-female',
  speed: 1,
  format: 'mp3'
});

export function validateVoiceRequest(input = {}) {
  const errors = {};
  if (!input.text?.trim()) errors.text = 'Teks voice wajib diisi.';
  if (input.text?.length > 5000) errors.text = 'Teks maksimal 5.000 karakter.';
  if (!['Indonesia', 'English'].includes(input.language)) errors.language = 'Bahasa tidak valid.';
  if (!Number.isFinite(Number(input.speed)) || Number(input.speed) < 0.75 || Number(input.speed) > 1.25) errors.speed = 'Kecepatan harus antara 0,75 dan 1,25.';
  if (!['mp3', 'wav'].includes(input.format)) errors.format = 'Format audio tidak valid.';
  return { valid: Object.keys(errors).length === 0, errors };
}
