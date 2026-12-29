/**
 * Central application configuration.
 * All environment variables are read here — never scatter
 * `import.meta.env` lookups across the codebase.
 */
const env = import.meta.env ?? {};

export const config = {
  appName: 'Boon Tech Digital Cards',
  appUrl: env.VITE_APP_URL || 'http://localhost:5173',
  apiBaseUrl: (env.VITE_API_BASE_URL || '').replace(/\/$/, ''),
  supabaseUrl: env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: env.VITE_SUPABASE_ANON_KEY || '',
  /** True once a real backend (API or Supabase) is configured. */
  isBackendConfigured: Boolean(
    env.VITE_API_BASE_URL || (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY)
  ),
};
