#!/usr/bin/env node

/**
 * Simple Mock Backend Server for AI Job Portal
 * This allows testing the frontend without running the Python backend
 */

import express from 'express';
import cors from 'cors';
const app = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
let users = [];
let jobs = [];
let resumes = [];
let applications = [];
let careerAdvice = [];

// Helper function to generate IDs
const generateId = () => Math.floor(Math.random() * 1000000);

// Generate JWT-like token (for demo purposes)
const generateToken = (userId) => `mock_token_${userId}_${Date.now()}`;

// Auth Routes
app.post('/api/auth/register', (req, res) => {
  const { email, password, full_name, role } = req.body;
  
  // Check if user already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ detail: 'User with this email already exists' });
  }
  
  // Create new user
  const user = {
    id: generateId(),
    email,
    full_name,
    role,
    created_at: new Date().toISOString(),
    is_active: true
  };
  
  users.push(user);
  const token = generateToken(user.id);
  
  console.log(`✅ User registered: ${email} (${role})`);
  
  res.json({
    access_token: token,
    token_type: 'bearer',
    user
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ detail: 'Invalid credentials' });
  }
  
  const token = generateToken(user.id);
  
  console.log(`✅ User logged in: ${email}`);
  
  res.json({
    access_token: token,
    token_type: 'bearer',
    user
  });
});

app.post('/api/auth/logout', (req, res) => {
  console.log(`✅ User logged out`);
  res.json({ message: 'Logged out successfully' });
});

app.get('/api/auth/me', (req, res) => {
  // Mock current user (in real app, would validate token)
  const mockUser = {
    id: 1,
    email: 'demo@example.com',
    full_name: 'Demo User',
    role: 'job_seeker',
    created_at: new Date().toISOString(),
    is_active: true
  };
  
  res.json(mockUser);
});

// Jobs Routes
app.get('/api/jobs', (req, res) => {
  // Return mock jobs if none exist
  if (jobs.length === 0) {
    jobs = [
      {
        id: 1,
        title: 'Senior Software Engineer',
        company: 'TechCorp Inc.',
        location: 'New York, NY',
        description: 'We are looking for a senior software engineer to join our dynamic team...',
        requirements: ['JavaScript', 'React', 'Node.js', '5+ years experience'],
        salary_range: '$120,000 - $150,000',
        job_type: 'full_time',
        experience_level: 'senior',
        posted_date: new Date().toISOString(),
        is_active: true
      },
      {
        id: 2,
        title: 'Data Scientist',
        company: 'AI Solutions Ltd.',
        location: 'San Francisco, CA',
        description: 'Join our AI team to build cutting-edge machine learning models...',
        requirements: ['Python', 'Machine Learning', 'SQL', '3+ years experience'],
        salary_range: '$130,000 - $160,000',
        job_type: 'full_time',
        experience_level: 'mid',
        posted_date: new Date().toISOString(),
        is_active: true
      }
    ];
  }
  
  res.json(jobs);
});

app.get('/api/jobs/search', (req, res) => {
  const query = req.query.q?.toLowerCase() || '';
  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(query) ||
    job.company.toLowerCase().includes(query) ||
    job.description.toLowerCase().includes(query)
  );
  
  res.json(filteredJobs);
});

app.post('/api/jobs', (req, res) => {
  const job = {
    id: generateId(),
    ...req.body,
    posted_date: new Date().toISOString(),
    is_active: true
  };
  
  jobs.push(job);
  console.log(`✅ Job posted: ${job.title} at ${job.company}`);
  
  res.json(job);
});

// Resumes Routes
app.get('/api/resumes', (req, res) => {
  res.json(resumes);
});

app.post('/api/resumes/upload', (req, res) => {
  const resume = {
    id: generateId(),
    filename: 'mock_resume.pdf',
    upload_date: new Date().toISOString(),
    analysis: null
  };
  
  resumes.push(resume);
  console.log(`✅ Resume uploaded: ${resume.filename}`);
  
  res.json(resume);
});

app.post('/api/resumes/:id/analyze', (req, res) => {
  const resumeId = parseInt(req.params.id);
  const resume = resumes.find(r => r.id === resumeId);
  
  if (!resume) {
    return res.status(404).json({ detail: 'Resume not found' });
  }
  
  // Mock AI analysis
  resume.analysis = {
    skills: ['JavaScript', 'React', 'Python', 'SQL', 'Git'],
    experience_years: Math.floor(Math.random() * 10) + 1,
    match_score: Math.floor(Math.random() * 30) + 70,
    recommendations: [
      'Consider adding cloud computing skills',
      'Highlight your project management experience',
      'Add more quantified achievements'
    ]
  };
  
  console.log(`✅ Resume analyzed: ${resume.filename}`);
  
  res.json(resume);
});

// Career Counseling Routes
app.post('/api/career/advice', (req, res) => {
  const { question } = req.body;
  
  const advice = {
    id: generateId(),
    question,
    answer: `Based on your question about "${question}", here's my AI-powered advice: Focus on developing in-demand skills, build a strong portfolio, and network within your industry. Consider taking online courses and gaining practical experience through projects.`,
    created_at: new Date().toISOString()
  };
  
  careerAdvice.push(advice);
  console.log(`✅ Career advice provided for: ${question.substring(0, 50)}...`);
  
  res.json(advice);
});

app.get('/api/career/history', (req, res) => {
  res.json(careerAdvice);
});

// Applications Routes
app.get('/api/applications/my', (req, res) => {
  res.json(applications);
});

app.post('/api/applications', (req, res) => {
  const application = {
    id: generateId(),
    ...req.body,
    status: 'pending',
    applied_date: new Date().toISOString()
  };
  
  applications.push(application);
  console.log(`✅ Application submitted for job ID: ${application.job_id}`);
  
  res.json(application);
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: Date.now() });
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'AI Job Portal Mock API is running!',
    endpoints: {
      auth: '/api/auth/*',
      jobs: '/api/jobs/*',
      resumes: '/api/resumes/*',
      career: '/api/career/*',
      applications: '/api/applications/*'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock Backend Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/`);
  console.log(`🔗 Frontend should connect to: http://localhost:${PORT}/api`);
  console.log(`\n✨ You can now test the frontend without setting up Python backend!`);
});