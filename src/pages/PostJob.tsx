import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { jobsAPI } from '../services/api';
import type { Job } from '../types';
import { 
  Briefcase, 
  Brain,
  Save
} from 'lucide-react';

const PostJob = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [jobData, setJobData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    requirements: '',
    salary_range: '',
    job_type: 'full_time' as Job['job_type'],
    experience_level: 'entry' as Job['experience_level']
  });

  const [aiSuggestions, setAiSuggestions] = useState<{
    skills: string[];
    requirements: string[];
    salary_range: string;
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setJobData({
      ...jobData,
      [e.target.name]: e.target.value
    });
  };

  const handleAnalyze = async () => {
    if (!jobData.title || !jobData.description) {
      alert('Please fill in the job title and description first.');
      return;
    }

    try {
      setAnalyzing(true);
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setAiSuggestions({
        skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'MongoDB'],
        requirements: [
          '3+ years of experience in web development',
          'Strong understanding of modern JavaScript frameworks',
          'Experience with RESTful APIs and microservices',
          'Knowledge of database design and optimization',
          'Excellent problem-solving and communication skills'
        ],
        salary_range: '$80,000 - $120,000'
      });
    } catch (error) {
      console.error('Error analyzing job:', error);
      alert('Failed to analyze job requirements. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || user.role !== 'employer') {
      alert('Only employers can post jobs.');
      return;
    }

    try {
      setLoading(true);
      
      const jobPayload = {
        ...jobData,
        requirements: jobData.requirements.split('\n').filter(req => req.trim()),
        employer_id: user.id,
        is_active: true
      };

      await jobsAPI.create(jobPayload);
      navigate('/jobs');
    } catch (error) {
      console.error('Error creating job:', error);
      alert('Failed to create job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const applyAiSuggestion = (field: 'skills' | 'requirements' | 'salary_range') => {
    if (!aiSuggestions) return;

    if (field === 'skills') {
      setJobData(prev => ({
        ...prev,
        requirements: prev.requirements + '\n' + aiSuggestions.skills.join(', ')
      }));
    } else if (field === 'requirements') {
      setJobData(prev => ({
        ...prev,
        requirements: prev.requirements + '\n' + aiSuggestions.requirements.join('\n')
      }));
    } else if (field === 'salary_range') {
      setJobData(prev => ({
        ...prev,
        salary_range: aiSuggestions.salary_range
      }));
    }
  };

  if (user?.role !== 'employer') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <Briefcase className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-secondary-900 mb-2">Employer Access Required</h2>
          <p className="text-secondary-600">Only employers can post job listings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">Post a New Job</h1>
        <p className="text-secondary-600">Create a job listing with AI-powered requirements analysis</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
          <h2 className="text-xl font-semibold text-secondary-900 mb-6">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Job Title *
              </label>
              <input
                type="text"
                name="title"
                value={jobData.title}
                onChange={handleChange}
                required
                className="w-full input-field"
                placeholder="e.g., Senior Software Engineer"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Company *
              </label>
              <input
                type="text"
                name="company"
                value={jobData.company}
                onChange={handleChange}
                required
                className="w-full input-field"
                placeholder="Your company name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Location *
              </label>
              <input
                type="text"
                name="location"
                value={jobData.location}
                onChange={handleChange}
                required
                className="w-full input-field"
                placeholder="e.g., New York, NY or Remote"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Salary Range
              </label>
              <input
                type="text"
                name="salary_range"
                value={jobData.salary_range}
                onChange={handleChange}
                className="w-full input-field"
                placeholder="e.g., $80,000 - $120,000"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Job Type *
              </label>
              <select
                name="job_type"
                value={jobData.job_type}
                onChange={handleChange}
                required
                className="w-full input-field"
              >
                <option value="full_time">Full Time</option>
                <option value="part_time">Part Time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Experience Level *
              </label>
              <select
                name="experience_level"
                value={jobData.experience_level}
                onChange={handleChange}
                required
                className="w-full input-field"
              >
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior Level</option>
                <option value="executive">Executive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Job Description */}
        <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
          <h2 className="text-xl font-semibold text-secondary-900 mb-6">Job Description</h2>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Job Description *
            </label>
            <textarea
              name="description"
              value={jobData.description}
              onChange={handleChange}
              required
              rows={6}
              className="w-full input-field"
              placeholder="Describe the role, responsibilities, and what makes this position exciting..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Requirements & Skills
            </label>
            <textarea
              name="requirements"
              value={jobData.requirements}
              onChange={handleChange}
              rows={4}
              className="w-full input-field"
              placeholder="List the required skills, qualifications, and experience..."
            />
          </div>
        </div>

        {/* AI Analysis */}
        <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-secondary-900">AI-Powered Analysis</h2>
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={analyzing || !jobData.title || !jobData.description}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {analyzing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="h-4 w-4 mr-2" />
                  Analyze Requirements
                </>
              )}
            </button>
          </div>

          {aiSuggestions && (
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
              <h3 className="font-semibold text-primary-900 mb-4">AI Suggestions</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-secondary-900 mb-2">Recommended Skills</h4>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {aiSuggestions.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => applyAiSuggestion('skills')}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Add to Requirements
                  </button>
                </div>

                <div>
                  <h4 className="font-medium text-secondary-900 mb-2">Suggested Requirements</h4>
                  <ul className="space-y-1 mb-2">
                    {aiSuggestions.requirements.map((req, index) => (
                      <li key={index} className="text-sm text-secondary-600 flex items-start gap-2">
                        <span className="text-primary-600 mt-1">•</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => applyAiSuggestion('requirements')}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Add to Requirements
                  </button>
                </div>

                <div>
                  <h4 className="font-medium text-secondary-900 mb-2">Suggested Salary Range</h4>
                  <p className="text-sm text-secondary-600 mb-2">{aiSuggestions.salary_range}</p>
                  <button
                    type="button"
                    onClick={() => applyAiSuggestion('salary_range')}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Apply Suggestion
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate('/jobs')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating Job...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Post Job
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostJob; 