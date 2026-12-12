import { createClient } from '@supabase/supabase-js';
import { validateRenderRequest } from '../../../src/domain/render-model.js';

export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method tidak didukung.' });
  const authHeader = request.headers.authorization || request.headers.Authorization;
  if (!authHeader?.startsWith('Bearer ')) return response.status(401).json({ error: 'Session Supabase diperlukan.' });
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) return response.status(503).json({ error: 'Supabase server environment belum dikonfigurasi.' });
  let input;
  try { input = typeof request.body === 'string' ? JSON.parse(request.body) : request.body; } catch { return response.status(400).json({ error: 'Body JSON tidak valid.' }); }
  const validation = validateRenderRequest(input);
  if (!validation.valid) return response.status(400).json({ error: 'Render request tidak valid.', fields: validation.errors });
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, { global: { headers: { Authorization: authHeader } } });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return response.status(401).json({ error: 'Session Supabase tidak valid.' });
  const { data: project, error: projectError } = await supabase.from('video_projects').select('id, workspace_id, title').eq('id', input.projectId).single();
  if (projectError || !project) return response.status(404).json({ error: 'Project tidak ditemukan atau tidak dapat diakses.' });
  const { data: scenes, error: scenesError } = await supabase.from('video_scenes').select('id, scene_order, title, duration_seconds, visual_type, narration, notes').eq('project_id', project.id).order('scene_order', { ascending: true });
  if (scenesError) return response.status(500).json({ error: 'Scene project belum dapat dibaca.' });
  if (!scenes?.length) return response.status(422).json({ error: 'Project belum memiliki scene untuk dirender.' });
  const renderJob = { id: crypto.randomUUID(), workspace_id: project.workspace_id, project_id: project.id, status: 'queued', progress: 0, manifest: { version: 1, project: { id: project.id, title: project.title }, scenes }, requested_by: userData.user.id };
  const { data: job, error: jobError } = await supabase.from('render_jobs').insert(renderJob).select('id, project_id, status, progress, created_at').single();
  if (jobError) { console.error('render-job-create-failed', jobError); return response.status(502).json({ error: 'Render job belum dapat dibuat. Pastikan migration render sudah dijalankan.' }); }
  return response.status(202).json({ jobId: job.id, projectId: job.project_id, status: job.status, progress: job.progress, createdAt: job.created_at });
}
