import { createClient } from '@supabase/supabase-js';

/**
 * Safely reads Vite environment variables without crashing when imported
 * outside the browser (for example, during utility tests).
 */
const rawUrl =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_SUPABASE_URL
    : '';
const rawAnonKey =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_SUPABASE_ANON_KEY
    : '';

const supabaseUrl = typeof rawUrl === 'string' ? rawUrl.trim() : '';
const supabaseAnonKey = typeof rawAnonKey === 'string' ? rawAnonKey.trim() : '';

const isPlaceholderUrl = (value) =>
  !value ||
  value.includes('your-project-id') ||
  value.includes('your-supabase-url') ||
  !/^https?:\/\//i.test(value);

const isPlaceholderKey = (value) =>
  !value ||
  value.includes('your-supabase-anon-key') ||
  value.includes('your-anon-key');

/**
 * True only when real Supabase credentials have been provided in `.env`.
 */
export const isSupabaseConfigured =
  !isPlaceholderUrl(supabaseUrl) && !isPlaceholderKey(supabaseAnonKey);

/**
 * Official Supabase browser client using the public anon key only.
 * Never place a service_role key in frontend code.
 */
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;
