export const visualDefaults = Object.freeze({
  mode: 'image',
  style: 'cinematic',
  aspectRatio: '9:16',
  durationSeconds: 5
});

export const visualModes = Object.freeze([
  { value: 'image', label: 'Gambar' },
  { value: 'video', label: 'Video pendek' },
  { value: 'avatar', label: 'AI Avatar' }
]);

export const visualStyles = Object.freeze([
  { value: 'cinematic', label: 'Cinematic' },
  { value: 'ugc', label: 'UGC / natural' },
  { value: 'minimal', label: 'Minimal modern' },
  { value: 'illustration', label: 'Ilustrasi' }
]);

export function validateVisualRequest(input = {}) {
  const errors = {};
  if (!input.prompt?.trim()) errors.prompt = 'Deskripsi visual wajib diisi.';
  if (input.prompt?.length > 1000) errors.prompt = 'Deskripsi maksimal 1.000 karakter.';
  if (!visualModes.some((item) => item.value === input.mode)) errors.mode = 'Mode visual tidak valid.';
  if (!visualStyles.some((item) => item.value === input.style)) errors.style = 'Gaya visual tidak valid.';
  if (!['9:16', '1:1', '16:9'].includes(input.aspectRatio)) errors.aspectRatio = 'Rasio visual tidak valid.';
  if (!Number.isInteger(Number(input.durationSeconds)) || Number(input.durationSeconds) < 1 || Number(input.durationSeconds) > 15) errors.durationSeconds = 'Durasi harus 1–15 detik.';
  return { valid: Object.keys(errors).length === 0, errors };
}
