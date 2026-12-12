export const sceneDefaults = Object.freeze({
  title: 'Scene baru',
  durationSeconds: 5,
  visualType: 'image',
  narration: '',
  notes: ''
});

export function createScene(overrides = {}) {
  return { id: crypto.randomUUID(), ...sceneDefaults, ...overrides };
}

export function validateScene(input = {}) {
  const errors = {};
  if (!input.title?.trim()) errors.title = 'Judul scene wajib diisi.';
  if (!Number.isInteger(Number(input.durationSeconds)) || Number(input.durationSeconds) < 1 || Number(input.durationSeconds) > 180) errors.durationSeconds = 'Durasi scene harus 1–180 detik.';
  if (!['image', 'video', 'avatar', 'upload'].includes(input.visualType)) errors.visualType = 'Tipe visual tidak valid.';
  return { valid: Object.keys(errors).length === 0, errors };
}
