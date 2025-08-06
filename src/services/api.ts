import axios from 'axios';
import type { 
  User, 
  Job, 
  Resume, 
  CareerAdvice, 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest,
  JobApplication 
} from '../types';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors (backend not running)
    if (!error.response) {
      const networkError = new Error('Unable to connect to server. Please ensure the backend is running on http://localhost:8000');
      return Promise.reject(networkError);
    }
    
    // Handle authentication errors
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    // Handle other API errors with proper error messages
    const apiError = new Error(
      error.response?.data?.detail || 
      error.response?.data?.message || 
      `Server error: ${error.response?.status}`
    );
    return Promise.reject(apiError);
  }
);

// Auth API
export const authAPI = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Jobs API
export const jobsAPI = {
  getAll: async (): Promise<Job[]> => {
    const response = await api.get('/jobs');
    return response.data;
  },

  getById: async (id: number): Promise<Job> => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  },

  create: async (jobData: Partial<Job>): Promise<Job> => {
    const response = await api.post('/jobs', jobData);
    return response.data;
  },

  update: async (id: number, jobData: Partial<Job>): Promise<Job> => {
    const response = await api.put(`/jobs/${id}`, jobData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/jobs/${id}`);
  },

  search: async (query: string): Promise<Job[]> => {
    const response = await api.get(`/jobs/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },
};

// Resumes API
export const resumesAPI = {
  upload: async (file: File): Promise<Resume> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/resumes/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getAll: async (): Promise<Resume[]> => {
    const response = await api.get('/resumes');
    return response.data;
  },

  getById: async (id: number): Promise<Resume> => {
    const response = await api.get(`/resumes/${id}`);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/resumes/${id}`);
  },

  analyze: async (id: number): Promise<Resume> => {
    const response = await api.post(`/resumes/${id}/analyze`);
    return response.data;
  },
};

// Career Counseling API
export const careerAPI = {
  getAdvice: async (question: string): Promise<CareerAdvice> => {
    const response = await api.post('/career/advice', { question });
    return response.data;
  },

  getHistory: async (): Promise<CareerAdvice[]> => {
    const response = await api.get('/career/history');
    return response.data;
  },
};

// Applications API
export const applicationsAPI = {
  apply: async (jobId: number, resumeId: number, coverLetter: string): Promise<JobApplication> => {
    const response = await api.post('/applications', {
      job_id: jobId,
      resume_id: resumeId,
      cover_letter: coverLetter,
    });
    return response.data;
  },

  getMyApplications: async (): Promise<JobApplication[]> => {
    const response = await api.get('/applications/my');
    return response.data;
  },

  getJobApplications: async (jobId: number): Promise<JobApplication[]> => {
    const response = await api.get(`/applications/job/${jobId}`);
    return response.data;
  },

  updateStatus: async (applicationId: number, status: string): Promise<JobApplication> => {
    const response = await api.put(`/applications/${applicationId}/status`, { status });
    return response.data;
  },
};

export default api; 