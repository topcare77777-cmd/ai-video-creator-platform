import { supabase } from './supabase-client.js';

export async function requestContentGeneration(input) {
  const { data } = supabase ? await supabase.auth.getSession() : { data: { session: null } };
  if (!data.session?.access_token) throw new Error('Silakan masuk sebelum membuat content job.');
  const response = await fetch('/api/v1/content/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` },
    body: JSON.stringify(input)
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Permintaan content generation gagal.');
  return body;
}
