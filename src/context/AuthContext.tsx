'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  fullName?: string;
  role: 'user' | 'admin';
  package?: string;
  packageStatus?: string;
}

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  toasts: Toast[];
  login: (email: string, password: string) => Promise<{ success: boolean; role?: string }>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => Promise<void>;
  removeToast: (id: number) => void;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  fullName: string;
  description?: string;
  experience?: string;
  age?: number;
}

const AuthContext = createContext<AuthContextType | null>(null);

let toastIdCounter = 0;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = async (email: string, password: string): Promise<{ success: boolean; role?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        addToast(data.message || 'Logged in successfully!', 'success');
        return { success: true, role: data.user.role };
      } else {
        addToast(data.error || 'Login failed.', 'error');
        return { success: false };
      }
    } catch {
      addToast('Network error. Please try again.', 'error');
      return { success: false };
    }
  };

  const signup = async (signupData: SignupData): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(signupData),
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        addToast('Account created successfully! Welcome!', 'success');
        return true;
      } else {
        addToast(data.error || 'Signup failed.', 'error');
        return false;
      }
    } catch {
      addToast('Network error. Please try again.', 'error');
      return false;
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      addToast('You have been logged out.', 'info');
    } catch {
      addToast('Logout failed. Please try again.', 'error');
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, toasts, login, signup, logout, removeToast }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
