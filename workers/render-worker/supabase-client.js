import { createClient } from '@supabase/supabase-js';

export function createWorkerClient({ url = process.env.SUPABASE_URL, serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY } = {}) {
  if (!url || !serviceRoleKey) throw new Error('SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib tersedia di worker.');
  const client = createClient(url, serviceRoleKey);
  return {
    async claimNext(workerId) {
      const { data, error } = await client.rpc('claim_next_render_job', { worker_id: workerId });
      if (error) throw error;
      return data?.[0] || null;
    },
    async fail(jobId, message) {
      const { error } = await client.from('render_jobs').update({ status: 'failed', error_message: message, updated_at: new Date().toISOString() }).eq('id', jobId);
      if (error) throw error;
    }
  };
}
