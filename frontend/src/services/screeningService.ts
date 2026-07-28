import { api } from './api';
import type { ScreeningSession } from '../types';

export const screeningService = {
  async analyzeResumes(formData: FormData): Promise<ScreeningSession> {
    const response = await api.post<ScreeningSession>('/screening/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async getHistory(): Promise<ScreeningSession[]> {
    const response = await api.get<ScreeningSession[]>('/screening/history');
    return response.data;
  },

  async getSessionDetail(sessionId: number): Promise<ScreeningSession> {
    const response = await api.get<ScreeningSession>(`/screening/history/${sessionId}`);
    return response.data;
  },

  async deleteSession(sessionId: number): Promise<void> {
    await api.delete(`/screening/history/${sessionId}`);
  },

  async exportReport(sessionId: number, format: 'csv' | 'json'): Promise<Blob> {
    const response = await api.post(
      '/screening/export',
      { session_id: sessionId, format },
      { responseType: 'blob' }
    );
    return response.data;
  }
};
