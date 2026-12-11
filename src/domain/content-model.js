export const contentDefaults = Object.freeze({
  language: 'Indonesia',
  format: 'Short video',
  tone: 'Edukasi',
  durationSeconds: 45
});

export function validateContentRequest(input = {}) {
  const errors = {};
  if (!input.topic?.trim()) errors.topic = 'Topik wajib diisi.';
  if (input.topic?.length > 500) errors.topic = 'Topik maksimal 500 karakter.';
  if (!['Faceless', 'AI Avatar', 'Mixed'].includes(input.videoType)) errors.videoType = 'Tipe video tidak valid.';
  if (!['Indonesia', 'English'].includes(input.language)) errors.language = 'Bahasa tidak valid.';
  if (!Number.isInteger(Number(input.durationSeconds)) || Number(input.durationSeconds) < 15 || Number(input.durationSeconds) > 180) errors.durationSeconds = 'Durasi harus 15–180 detik.';
  return { valid: Object.keys(errors).length === 0, errors };
}
