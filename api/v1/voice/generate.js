import { createClient } from '@supabase/supabase-js';
import { validateVoiceRequest } from '../../../src/domain/voice-model.js';
import { createElevenLabsTtsProvider } from '../../../src/services/elevenlabs-tts-provider.js';

export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method tidak didukung.' });
  const authHeader = request.headers.authorization || request.headers.Authorization;
  if (!authHeader?.startsWith('Bearer ')) return response.status(401).json({ error: 'Session Supabase diperlukan.' });
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) return response.status(503).json({ error: 'Supabase server environment belum dikonfigurasi.' });
  let input;
  try { input = typeof request.body === 'string' ? JSON.parse(request.body) : request.body; }
  catch { return response.status(400).json({ error: 'Body JSON tidak valid.' }); }
  const validation = validateVoiceRequest(input);
  if (!validation.valid) return response.status(400).json({ error: 'Input tidak valid.', fields: validation.errors });
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, { global: { headers: { Authorization: authHeader } } });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return response.status(401).json({ error: 'Session Supabase tidak valid.' });
  const { data: memberships, error: membershipError } = await supabase.from('workspace_members').select('workspace_id, role').eq('user_id', userData.user.id);
  const membership = memberships?.find((item) => ['owner', 'admin', 'editor'].includes(item.role));
  if (membershipError || !membership) return response.status(403).json({ error: 'User belum memiliki workspace yang dapat membuat audio.' });
  if ((process.env.TTS_PROVIDER || 'elevenlabs') !== 'elevenlabs') return response.status(503).json({ error: 'TTS provider belum didukung.' });
  if (!process.env.ELEVENLABS_API_KEY || !process.env.ELEVENLABS_MODEL_ID || !process.env.ELEVENLABS_DEFAULT_VOICE_ID) return response.status(503).json({ error: 'Konfigurasi ElevenLabs belum lengkap di environment server.' });
  const assetId = crypto.randomUUID();
  const storagePath = `${membership.workspace_id}/${input.projectId || 'standalone'}/${assetId}.mp3`;
  try {
    const provider = createElevenLabsTtsProvider({
      apiKey: process.env.ELEVENLABS_API_KEY,
      modelId: process.env.ELEVENLABS_MODEL_ID,
      defaultVoiceId: process.env.ELEVENLABS_DEFAULT_VOICE_ID,
      voiceIds: {
        'adult-male': process.env.ELEVENLABS_ADULT_MALE_VOICE_ID,
        'adult-female': process.env.ELEVENLABS_ADULT_FEMALE_VOICE_ID,
        'child-male': process.env.ELEVENLABS_CHILD_MALE_VOICE_ID,
        'child-female': process.env.ELEVENLABS_CHILD_FEMALE_VOICE_ID
      }
    });
    const audio = await provider.synthesize(input);
    const upload = await supabase.storage.from('audio-assets').upload(storagePath, audio.audio, { contentType: audio.mimeType, upsert: false });
    if (upload.error) throw new Error(`Audio storage upload failed: ${upload.error.message}`);
    const { data: asset, error: assetError } = await supabase.from('audio_assets').insert({ id: assetId, workspace_id: membership.workspace_id, project_id: input.projectId || null, provider: provider.name, provider_job_id: audio.providerJobId, storage_path: storagePath, format: audio.format, mime_type: audio.mimeType, status: 'completed', created_by: userData.user.id }).select('id, storage_path, status, format, created_at').single();
    if (assetError) { await supabase.storage.from('audio-assets').remove([storagePath]); throw new Error(`Audio metadata insert failed: ${assetError.message}`); }
    const signed = await supabase.storage.from('audio-assets').createSignedUrl(storagePath, 3600);
    return response.status(200).json({ jobId: asset.id, status: asset.status, audioAssetId: asset.id, storagePath: asset.storage_path, format: asset.format, audioUrl: signed.data?.signedUrl || null });
  } catch (error) {
    console.error('elevenlabs-voice-generation-failed', error);
    return response.status(502).json({ error: 'Voice provider atau storage gagal memproses permintaan.' });
  }
}
