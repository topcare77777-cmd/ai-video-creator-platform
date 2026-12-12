export const renderStatuses = Object.freeze(['queued', 'processing', 'completed', 'failed']);

export function validateRenderRequest(input = {}) {
  const errors = {};
  if (!input.projectId?.trim()) errors.projectId = 'Project wajib dipilih.';
  return { valid: Object.keys(errors).length === 0, errors };
}
