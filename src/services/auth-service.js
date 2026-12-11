import { isSupabaseConfigured } from '../config/runtime.js';
import { supabase } from './supabase-client.js';

export function createAuthService() {
  return {
    mode: isSupabaseConfigured() && supabase ? 'supabase' : 'unconfigured',
    async getSession() {
      if (!supabase) return null;
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      return data.session;
    },
    async signIn(email, password) {
      if (!supabase) throw new Error('Konfigurasi Supabase belum tersedia.');
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data.session;
    },
    async signOut() {
      if (!supabase) return;
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    }
  };
}
