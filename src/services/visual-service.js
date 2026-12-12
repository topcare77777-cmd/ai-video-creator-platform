import { supabase } from './supabase-client.js';

export async function requestVisualGeneration(input) {
  const { data } = supabase ? await supabase.auth.getSession() : { data: { session: null } };
  if (!data.session?.access_token) throw new Error('Silakan masuk sebelum membuat visual.');
  const response = await fetch('/api/v1/visual/generate', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify(input) });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Permintaan visual generation gagal.');
  return body;
}
