import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { AdminRole } from '@/router/types';

interface AuthContextValue {
  role: AdminRole | null;
  login: (role: AdminRole) => void;
  logout: () => void;
}

const STORAGE_KEY = 'poc-admin-role';

const AuthContext = createContext<AuthContextValue | null>(null);

const readStoredRole = (): AdminRole | null => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'brand' || stored === 'partner' || stored === 'manager') {
    return stored;
  }
  return null;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<AdminRole | null>(readStoredRole);

  const login = useCallback((nextRole: AdminRole) => {
    localStorage.setItem(STORAGE_KEY, nextRole);
    setRole(nextRole);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setRole(null);
  }, []);

  const value = useMemo(() => ({ role, login, logout }), [role, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
