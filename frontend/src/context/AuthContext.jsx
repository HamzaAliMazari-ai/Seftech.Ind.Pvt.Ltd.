import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const checkSession = async () => {
      try {
        const res = await apiRequest('/api/auth/me', { auth: true });
        if (active) setUser(res.user);
      } catch {
        localStorage.removeItem('seftech_admin_token');
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    checkSession();
    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    const res = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    if (res.token) {
      localStorage.setItem('seftech_admin_token', res.token);
    }
    setUser(res.user);
    return res.user;
  };

  const logout = async () => {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST', auth: true });
    } catch {
      // ignore
    }
    localStorage.removeItem('seftech_admin_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
