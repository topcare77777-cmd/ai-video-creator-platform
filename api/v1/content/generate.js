import { validateContentRequest } from '../../../src/domain/content-model.js';
import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method tidak didukung.' });
  const authHeader = request.headers.authorization || request.headers.Authorization;
  if (!authHeader?.startsWith('Bearer ')) return response.status(401).json({ error: 'Session Supabase diperlukan.' });
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) return response.status(503).json({ error: 'Supabase server environment belum dikonfigurasi.' });
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, { global: { headers: { Authorization: authHeader } } });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return response.status(401).json({ error: 'Session Supabase tidak valid.' });
  let input;
  try { input = typeof request.body === 'string' ? JSON.parse(request.body) : request.body; }
  catch { return response.status(400).json({ error: 'Body JSON tidak valid.' }); }
  const validation = validateContentRequest(input);
  if (!validation.valid) return response.status(400).json({ error: 'Input tidak valid.', fields: validation.errors });
  if (!process.env.OPENAI_API_KEY || !process.env.OPENAI_MODEL) return response.status(503).json({ error: 'Provider AI belum dikonfigurasi. Tambahkan OPENAI_API_KEY dan OPENAI_MODEL di environment server.' });
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL,
      input: `Buat konsep video pendek berbahasa ${input.language}. Tipe: ${input.videoType}. Durasi: ${input.durationSeconds} detik. Topik: ${input.topic}. Berikan hook, outline scene, narasi, dan CTA. Gunakan bahasa yang jelas dan siap ditinjau editor.`
    });
    return response.status(200).json({ jobId: crypto.randomUUID(), status: 'completed', provider: 'openai', userId: userData.user.id, result: { text: result.output_text } });
  } catch (error) {
    console.error('openai-content-generation-failed', error);
    return response.status(502).json({ error: 'Provider AI gagal memproses permintaan.' });
  }
}
