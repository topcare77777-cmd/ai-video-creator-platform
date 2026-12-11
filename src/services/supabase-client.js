import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, runtimeConfig } from '../config/runtime.js';

export const supabase = isSupabaseConfigured()
  ? createClient(runtimeConfig.supabaseUrl, runtimeConfig.supabaseAnonKey)
  : null;
