import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, runtimeConfig } from '../config/runtime.js';

export function createAuthService() {
  const client = isSupabaseConfigured() ? createClient(runtimeConfig.supabaseUrl, runtimeConfig.supabaseAnonKey) : null;
  return {
    mode: client ? 'supabase' : 'unconfigured',
    async getSession() {
      if (!client) return null;
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      return data.session;
    },
    async signIn(email, password) {
      if (!client) throw new Error('Konfigurasi Supabase belum tersedia.');
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data.session;
    },
    async signOut() {
      if (!client) return;
      const { error } = await client.auth.signOut();
      if (error) throw error;
    }
  };
}
