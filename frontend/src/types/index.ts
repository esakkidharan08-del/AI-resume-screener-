export interface User {
  id: number;
  email: string;
  full_name: string;
  company: string;
  role: string;
  created_at: string;
}

export interface AuthResponse {
  message: string;
  access_token: string;
  user: User;
}

export interface CandidateResult {
  id?: number;
  session_id?: number;
  candidate_name: string;
  filename: string;
  fit_score: number;
  keyword_score: number;
  experience_score: number;
  matching_skills: string[];
  missing_skills: string[];
  strengths: string[];
  red_flags: string[];
  summary: string;
  created_at?: string;
}

export interface ScreeningSession {
  id: number;
  user_id: number;
  title: string;
  job_title: string;
  job_description: string;
  candidate_count: number;
  top_score: number;
  average_score: number;
  created_at: string;
  candidates?: CandidateResult[];
}

export type ThemeMode = 'dark' | 'light';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description?: string;
}
