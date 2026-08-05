import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string, rememberMe?: boolean) => Promise<void>;
  register: (email: string, pass: string, name?: string, comp?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updated: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('screenai_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('screenai_token');
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const verifySession = async () => {
      if (token) {
        try {
          const data = await authService.getCurrentUser();
          setUser(data.user);
          localStorage.setItem('screenai_user', JSON.stringify(data.user));
        } catch {
          setUser(null);
          setToken(null);
          localStorage.removeItem('screenai_token');
          localStorage.removeItem('screenai_user');
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    };

    verifySession();
  }, [token]);

  const login = async (email: string, pass: string, rememberMe: boolean = true) => {
    const res = await authService.login(email, pass, rememberMe);
    setToken(res.access_token);
    setUser(res.user);
    localStorage.setItem('screenai_token', res.access_token);
    localStorage.setItem('screenai_user', JSON.stringify(res.user));
  };

  const register = async (email: string, pass: string, name?: string, comp?: string) => {
    const res = await authService.register(email, pass, name, comp);
    setToken(res.access_token);
    setUser(res.user);
    localStorage.setItem('screenai_token', res.access_token);
    localStorage.setItem('screenai_user', JSON.stringify(res.user));
  };

  const logout = async () => {
    await authService.logout();
    setToken(null);
    setUser(null);
    localStorage.removeItem('screenai_token');
    localStorage.removeItem('screenai_user');
  };

  const updateUser = (updated: User) => {
    setUser(updated);
    localStorage.setItem('screenai_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        isLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};