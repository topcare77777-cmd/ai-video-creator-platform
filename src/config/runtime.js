const localConfig = await import('./runtime.local.js').catch(() => ({ localRuntimeConfig: {} }));

export const runtimeConfig = Object.freeze({
  appEnv: 'development',
  supabaseUrl: localConfig.localRuntimeConfig?.supabaseUrl || '',
  supabaseAnonKey: localConfig.localRuntimeConfig?.supabaseAnonKey || '',
  authMode: 'supabase'
});

export const isSupabaseConfigured = () => Boolean(runtimeConfig.supabaseUrl && runtimeConfig.supabaseAnonKey);
