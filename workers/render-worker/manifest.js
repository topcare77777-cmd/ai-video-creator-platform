export function validateRenderManifest(manifest = {}) {
  if (!manifest.project?.id) throw new Error('Manifest render tidak memiliki project id.');
  if (!Array.isArray(manifest.scenes) || manifest.scenes.length === 0) throw new Error('Manifest render tidak memiliki scene.');
  for (const scene of manifest.scenes) {
    if (!scene.id || !Number.isFinite(Number(scene.duration_seconds))) throw new Error('Manifest scene tidak lengkap.');
    if (!scene.media_path) throw new Error(`Asset media untuk scene ${scene.id} belum tersedia.`);
  }
  return true;
}

export function buildFfmpegPlan(manifest, outputPath) {
  validateRenderManifest(manifest);
  return { outputPath, scenes: manifest.scenes.map((scene) => ({ input: scene.media_path, durationSeconds: Number(scene.duration_seconds), narrationPath: scene.narration_path || null })) };
}
