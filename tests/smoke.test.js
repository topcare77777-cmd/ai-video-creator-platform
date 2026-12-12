import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppState } from '../src/state/app-state.js';
import { defaultWorkspaces } from '../src/services/workspace-service.js';
import { createProjectService } from '../src/services/project-service.js';
import { validateContentRequest } from '../src/domain/content-model.js';
import { validateVoiceRequest } from '../src/domain/voice-model.js';
import { createElevenLabsTtsProvider } from '../src/services/elevenlabs-tts-provider.js';
import { validateVisualRequest } from '../src/domain/visual-model.js';
import { createOpenAiImageProvider } from '../src/services/openai-image-provider.js';
import { validateScene } from '../src/domain/scene-model.js';
import { createSceneService } from '../src/services/scene-service.js';
import { validateRenderRequest } from '../src/domain/render-model.js';
import { buildFfmpegPlan, validateRenderManifest } from '../workers/render-worker/manifest.js';
import { createWorkerClient } from '../workers/render-worker/supabase-client.js';

test('app state menyediakan metrik dan proyek awal', () => {
  const state = createAppState();
  assert.equal(state.workspace.name, 'Studio Konten Utama');
  assert.equal(state.metrics.length, 4);
  assert.equal(state.projects.length, 3);
});

test('workspace foundation menyediakan role owner', () => {
  assert.equal(defaultWorkspaces[0].role, 'owner');
  assert.equal(defaultWorkspaces[0].plan, 'Personal');
});

test('project service menyediakan project awal', async () => {
  const projects = await createProjectService().list();
  assert.equal(projects.length, 3);
  assert.equal(projects[0].type, 'Faceless');
});

test('content request memvalidasi topic dan parameter video', () => {
  assert.equal(validateContentRequest({ topic: 'Ide konten', videoType: 'Faceless', language: 'Indonesia', durationSeconds: 45 }).valid, true);
  assert.equal(validateContentRequest({ topic: '', videoType: 'Unknown', language: 'Indonesia', durationSeconds: 10 }).valid, false);
});

test('voice request memvalidasi teks dan speed', () => {
  assert.equal(validateVoiceRequest({ text: 'Narasi pendek', language: 'Indonesia', voiceProfile: 'adult-female', speed: 1, format: 'mp3' }).valid, true);
  assert.equal(validateVoiceRequest({ text: '', language: 'Indonesia', speed: 2, format: 'mp3' }).valid, false);
});

test('ElevenLabs adapter membentuk request server-side', async () => {
  let captured;
  const provider = createElevenLabsTtsProvider({ apiKey: 'test-key', modelId: 'test-model', defaultVoiceId: 'test-voice', voiceIds: { 'adult-male': 'adult-male-voice' }, fetchImpl: async (url, options) => { captured = { url: String(url), options }; return { ok: true, status: 200, arrayBuffer: async () => new ArrayBuffer(4) }; } });
  const result = await provider.synthesize({ text: 'Halo dunia', language: 'Indonesia', voiceProfile: 'adult-male', format: 'mp3' });
  assert.equal(result.mimeType, 'audio/mpeg');
  assert.equal(captured.options.headers['xi-api-key'], 'test-key');
  assert.match(captured.url, /adult-male-voice/);
});

test('visual request memvalidasi mode dan rasio', () => {
  assert.equal(validateVisualRequest({ prompt: 'Meja kerja minimalis', mode: 'image', style: 'cinematic', aspectRatio: '9:16', durationSeconds: 5 }).valid, true);
  assert.equal(validateVisualRequest({ prompt: '', mode: 'unknown', style: 'cinematic', aspectRatio: '4:3', durationSeconds: 30 }).valid, false);
});

test('OpenAI image adapter memetakan rasio portrait', async () => {
  let captured;
  const provider = createOpenAiImageProvider({ apiKey: 'test-key', modelId: 'test-image-model', client: { images: { generate: async (input) => { captured = input; return { data: [{ b64_json: Buffer.from('png').toString('base64') }] }; } } } });
  const result = await provider.generate({ prompt: 'Meja kerja', style: 'cinematic', aspectRatio: '9:16' });
  assert.equal(captured.size, '1024x1536');
  assert.equal(result.mimeType, 'image/png');
});

test('scene model memvalidasi durasi dan tipe visual', () => {
  assert.equal(validateScene({ title: 'Opening', durationSeconds: 5, visualType: 'image' }).valid, true);
  assert.equal(validateScene({ title: '', durationSeconds: 300, visualType: 'unknown' }).valid, false);
});

test('scene service tersedia untuk persistence project', () => {
  assert.equal(typeof createSceneService().list, 'function');
  assert.equal(typeof createSceneService().save, 'function');
});

test('render request membutuhkan project', () => {
  assert.equal(validateRenderRequest({ projectId: 'project-1' }).valid, true);
  assert.equal(validateRenderRequest({ projectId: '' }).valid, false);
});

test('render manifest menolak scene tanpa media asset', () => {
  assert.throws(() => validateRenderManifest({ project: { id: 'project-1' }, scenes: [{ id: 'scene-1', duration_seconds: 5 }] }), /Asset media/);
  assert.deepEqual(buildFfmpegPlan({ project: { id: 'project-1' }, scenes: [{ id: 'scene-1', duration_seconds: 5, media_path: 'visual/scene-1.png' }] }, 'out.mp4'), { outputPath: 'out.mp4', scenes: [{ input: 'visual/scene-1.png', durationSeconds: 5, narrationPath: null }] });
});

test('worker client menolak konfigurasi tanpa service key', () => {
  assert.throws(() => createWorkerClient({ url: 'https://example.supabase.co', serviceRoleKey: '' }), /SUPABASE_SERVICE_ROLE_KEY/);
});
