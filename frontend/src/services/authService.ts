import { api } from './api';
import type { AuthResponse, User } from '../types';

export const authService = {
  async login(email: string, password: string, rememberMe: boolean = true): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', { email, password, remember_me: rememberMe });
    return response.data;
  },

  async register(email: string, password: string, full_name?: string, company?: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', {
      email,
      password,
      full_name,
      company
    });
    return response.data;
  },

  async getCurrentUser(): Promise<{ user: User }> {
    const response = await api.get<{ user: User }>('/auth/me');
    return response.data;
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore logout errors
    } finally {
      localStorage.removeItem('screenai_token');
      localStorage.removeItem('screenai_user');
    }
  },

  async updateProfile(full_name: string, company: string, role: string): Promise<{ user: User }> {
    const response = await api.put<{ user: User }>('/user/profile', { full_name, company, role });
    return response.data;
  }
};