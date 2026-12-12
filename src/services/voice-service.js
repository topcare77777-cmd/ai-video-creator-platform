import { supabase } from './supabase-client.js';

export async function requestVoiceGeneration(input) {
  const { data } = supabase ? await supabase.auth.getSession() : { data: { session: null } };
  if (!data.session?.access_token) throw new Error('Silakan masuk sebelum membuat voice job.');
  const response = await fetch('/api/v1/voice/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` },
    body: JSON.stringify(input)
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Permintaan voice generation gagal.');
  return body;
}
