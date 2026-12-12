import { createClient } from '@supabase/supabase-js';
import { validateVisualRequest } from '../../../src/domain/visual-model.js';
import { createOpenAiImageProvider } from '../../../src/services/openai-image-provider.js';

export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method tidak didukung.' });
  const authHeader = request.headers.authorization || request.headers.Authorization;
  if (!authHeader?.startsWith('Bearer ')) return response.status(401).json({ error: 'Session Supabase diperlukan.' });
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) return response.status(503).json({ error: 'Supabase server environment belum dikonfigurasi.' });
  let input;
  try { input = typeof request.body === 'string' ? JSON.parse(request.body) : request.body; } catch { return response.status(400).json({ error: 'Body JSON tidak valid.' }); }
  const validation = validateVisualRequest(input);
  if (!validation.valid) return response.status(400).json({ error: 'Input visual tidak valid.', fields: validation.errors });
  if (input.mode !== 'image') return response.status(503).json({ error: 'Provider video dan avatar belum dikonfigurasi.' });
  if (!process.env.OPENAI_API_KEY || !process.env.OPENAI_IMAGE_MODEL) return response.status(503).json({ error: 'OPENAI_API_KEY dan OPENAI_IMAGE_MODEL belum dikonfigurasi di environment server.' });
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, { global: { headers: { Authorization: authHeader } } });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return response.status(401).json({ error: 'Session Supabase tidak valid.' });
  const { data: memberships, error: membershipError } = await supabase.from('workspace_members').select('workspace_id, role').eq('user_id', userData.user.id);
  const membership = memberships?.find((item) => ['owner', 'admin', 'editor'].includes(item.role));
  if (membershipError || !membership) return response.status(403).json({ error: 'User belum memiliki workspace yang dapat membuat visual.' });
  const assetId = crypto.randomUUID();
  const storagePath = `${membership.workspace_id}/standalone/${assetId}.png`;
  try {
    const provider = createOpenAiImageProvider({ apiKey: process.env.OPENAI_API_KEY, modelId: process.env.OPENAI_IMAGE_MODEL });
    const image = await provider.generate(input);
    const upload = await supabase.storage.from('visual-assets').upload(storagePath, image.bytes, { contentType: image.mimeType, upsert: false });
    if (upload.error) throw new Error(`Visual storage upload failed: ${upload.error.message}`);
    const { data: asset, error: assetError } = await supabase.from('visual_assets').insert({ id: assetId, workspace_id: membership.workspace_id, provider: provider.name, prompt: input.prompt, mode: input.mode, style: input.style, aspect_ratio: input.aspectRatio, storage_path: storagePath, mime_type: image.mimeType, format: image.format, status: 'completed', created_by: userData.user.id }).select('id, storage_path, status, format, created_at').single();
    if (assetError) { await supabase.storage.from('visual-assets').remove([storagePath]); throw new Error(`Visual metadata insert failed: ${assetError.message}`); }
    const signed = await supabase.storage.from('visual-assets').createSignedUrl(storagePath, 3600);
    return response.status(200).json({ jobId: asset.id, status: asset.status, visualAssetId: asset.id, storagePath: asset.storage_path, format: asset.format, visualUrl: signed.data?.signedUrl || null });
  } catch (error) {
    console.error('openai-image-generation-failed', error);
    if (error?.status === 429 || error?.code === 'insufficient_quota' || error?.code === 'credit_balance_exhausted') return response.status(402).json({ error: 'Kredit OpenAI habis. Tambahkan billing atau kredit pada project OpenAI sebelum membuat gambar.' });
    return response.status(502).json({ error: 'Provider gambar atau storage gagal memproses permintaan.' });
  }
}
