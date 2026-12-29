import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { api } from '../lib/api';

/**
 * Authentication state (Phase 8 will connect this to Supabase Auth).
 * The context, hooks and UI are fully wired now — the API layer
 * throws a clear "backend not configured" error until then.
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const data = await api.login(credentials);
      setUser(data.user);
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    try {
      const data = await api.register(payload);
      setUser(data.user);
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  const adminLogin = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const data = await api.adminLogin(credentials);
      setUser(data.user);
      return data;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // Session may already be expired — clear local state regardless.
    }
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      adminLogin,
      logout,
    }),
    [user, loading, login, register, adminLogin, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
