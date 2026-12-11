const env = import.meta.env || {};

export const runtimeConfig = Object.freeze({
  appEnv: 'development',
  supabaseUrl: env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: env.VITE_SUPABASE_ANON_KEY || '',
  authMode: 'supabase'
});

export const isSupabaseConfigured = () => Boolean(runtimeConfig.supabaseUrl && runtimeConfig.supabaseAnonKey);
