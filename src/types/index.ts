export interface User {
  id: number;
  email: string;
  full_name: string;
  role: 'job_seeker' | 'employer' | 'admin';
  created_at: string;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  salary_range: string;
  job_type: 'full_time' | 'part_time' | 'contract' | 'internship';
  experience_level: 'entry' | 'mid' | 'senior' | 'executive';
  posted_date: string;
  employer_id: number;
  is_active: boolean;
}

export interface Resume {
  id: number;
  user_id: number;
  filename: string;
  file_path: string;
  upload_date: string;
  analysis?: ResumeAnalysis;
}

export interface ResumeAnalysis {
  skills: string[];
  experience_years: number;
  education: string[];
  match_score: number;
  recommendations: string[];
}

export interface CareerAdvice {
  id: number;
  user_id: number;
  question: string;
  answer: string;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
  role: 'job_seeker' | 'employer';
}

export interface JobApplication {
  id: number;
  job_id: number;
  user_id: number;
  resume_id: number;
  cover_letter: string;
  applied_date: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired';
} 