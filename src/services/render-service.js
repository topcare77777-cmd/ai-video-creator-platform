import { supabase } from './supabase-client.js';

export async function requestRenderJob(projectId) {
  const { data } = supabase ? await supabase.auth.getSession() : { data: { session: null } };
  if (!data.session?.access_token) throw new Error('Silakan masuk sebelum membuat render job.');
  const response = await fetch('/api/v1/render/jobs', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify({ projectId }) });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Render job gagal dibuat.');
  return body;
}
