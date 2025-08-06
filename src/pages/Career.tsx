import { useState, useEffect } from 'react';
// import { useAuth } from '../hooks/useAuth'; // TODO: Enable for personalized features
import { careerAPI } from '../services/api';
import type { CareerAdvice } from '../types';
import { 
  MessageCircle, 
  Send, 
  Brain, 
  TrendingUp, 
  Target, 
  BookOpen,
  Lightbulb,
  Clock
} from 'lucide-react';

const Career = () => {
  // const { user } = useAuth(); // TODO: Use for personalized career advice
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [adviceHistory, setAdviceHistory] = useState<CareerAdvice[]>([]);
  const [currentAdvice, setCurrentAdvice] = useState<CareerAdvice | null>(null);

  useEffect(() => {
    loadAdviceHistory();
  }, []);

  const loadAdviceHistory = async () => {
    try {
      const history = await careerAPI.getHistory();
      setAdviceHistory(history);
    } catch (error) {
      console.error('Error loading advice history:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    try {
      setLoading(true);
      const advice = await careerAPI.getAdvice(question);
      setCurrentAdvice(advice);
      setQuestion('');
      loadAdviceHistory(); // Reload to include new advice
    } catch (error) {
      console.error('Error getting advice:', error);
      alert('Failed to get advice. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const careerPaths = [
    {
      title: 'Software Development',
      description: 'Build applications and systems using programming languages',
      skills: ['JavaScript', 'Python', 'React', 'Node.js'],
      growth: 'High',
      salary: '$80k - $150k'
    },
    {
      title: 'Data Science',
      description: 'Analyze data to extract insights and drive decisions',
      skills: ['Python', 'R', 'SQL', 'Machine Learning'],
      growth: 'Very High',
      salary: '$90k - $160k'
    },
    {
      title: 'Product Management',
      description: 'Lead product strategy and development teams',
      skills: ['Leadership', 'Analytics', 'User Research', 'Strategy'],
      growth: 'High',
      salary: '$100k - $180k'
    },
    {
      title: 'UX/UI Design',
      description: 'Create user-centered digital experiences',
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      growth: 'High',
      salary: '$70k - $130k'
    }
  ];

  const skillGaps = [
    { skill: 'Machine Learning', importance: 'High', gap: 'Medium' },
    { skill: 'Cloud Computing', importance: 'High', gap: 'Low' },
    { skill: 'DevOps', importance: 'Medium', gap: 'High' },
    { skill: 'Data Analysis', importance: 'High', gap: 'Medium' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">AI Career Counselor</h1>
        <p className="text-secondary-600">Get personalized career advice and guidance based on your skills and goals</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Ask Question */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="h-6 w-6 text-primary-600" />
              <h2 className="text-xl font-semibold text-secondary-900">Ask Your Career Question</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about career transitions, skill development, job search strategies, or any career-related question..."
                className="w-full input-field h-32 resize-none"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Getting Advice...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Get AI Advice
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Current Advice */}
          {currentAdvice && (
            <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="h-6 w-6 text-yellow-600" />
                <h2 className="text-xl font-semibold text-secondary-900">Latest Advice</h2>
              </div>
              
              <div className="mb-4">
                <h3 className="font-medium text-secondary-900 mb-2">Your Question:</h3>
                <p className="text-secondary-600 bg-secondary-50 p-3 rounded">{currentAdvice.question}</p>
              </div>
              
              <div>
                <h3 className="font-medium text-secondary-900 mb-2">AI Response:</h3>
                <div className="bg-primary-50 border-l-4 border-primary-500 p-4">
                  <p className="text-secondary-800 whitespace-pre-wrap">{currentAdvice.answer}</p>
                </div>
              </div>
              
              <div className="mt-4 text-sm text-secondary-500">
                <Clock className="h-4 w-4 inline mr-1" />
                {new Date(currentAdvice.created_at).toLocaleString()}
              </div>
            </div>
          )}

          {/* Career Paths */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Target className="h-6 w-6 text-primary-600" />
              <h2 className="text-xl font-semibold text-secondary-900">Recommended Career Paths</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {careerPaths.map((path, index) => (
                <div key={index} className="border border-secondary-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h3 className="font-semibold text-secondary-900 mb-2">{path.title}</h3>
                  <p className="text-sm text-secondary-600 mb-3">{path.description}</p>
                  
                  <div className="space-y-2">
                    <div>
                      <span className="text-xs font-medium text-secondary-500">Key Skills:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {path.skills.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="bg-secondary-100 text-secondary-700 px-2 py-1 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary-600">
                        Growth: <span className="font-medium text-green-600">{path.growth}</span>
                      </span>
                      <span className="text-secondary-600">
                        Salary: <span className="font-medium">{path.salary}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Gap Analysis */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-6 w-6 text-primary-600" />
              <h2 className="text-xl font-semibold text-secondary-900">Skill Gap Analysis</h2>
            </div>
            
            <div className="space-y-4">
              {skillGaps.map((gap, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-secondary-900">{gap.skill}</h4>
                    <div className="flex items-center gap-4 text-sm text-secondary-600">
                      <span>Importance: <span className="font-medium">{gap.importance}</span></span>
                      <span>Gap: <span className="font-medium">{gap.gap}</span></span>
                    </div>
                  </div>
                  <button className="btn-secondary text-sm">
                    Learn More
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <h3 className="font-semibold text-secondary-900 mb-4">Your Career Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-secondary-600">Profile Strength</span>
                <span className="font-medium text-green-600">85%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Skills Match</span>
                <span className="font-medium text-blue-600">78%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Career Readiness</span>
                <span className="font-medium text-purple-600">92%</span>
              </div>
            </div>
          </div>

          {/* Advice History */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="h-5 w-5 text-primary-600" />
              <h3 className="font-semibold text-secondary-900">Recent Advice</h3>
            </div>
            
            {adviceHistory.length === 0 ? (
              <p className="text-secondary-500 text-sm">No previous advice yet.</p>
            ) : (
              <div className="space-y-3">
                {adviceHistory.slice(0, 5).map((advice) => (
                  <div key={advice.id} className="border-l-2 border-primary-200 pl-3">
                    <p className="text-sm text-secondary-900 font-medium line-clamp-2">
                      {advice.question}
                    </p>
                    <p className="text-xs text-secondary-500 mt-1">
                      {new Date(advice.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Resources */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-primary-600" />
              <h3 className="font-semibold text-secondary-900">Career Resources</h3>
            </div>
            
            <div className="space-y-3">
              <a href="#" className="block text-sm text-primary-600 hover:text-primary-700">
                Resume Writing Guide
              </a>
              <a href="#" className="block text-sm text-primary-600 hover:text-primary-700">
                Interview Preparation
              </a>
              <a href="#" className="block text-sm text-primary-600 hover:text-primary-700">
                Skill Development Courses
              </a>
              <a href="#" className="block text-sm text-primary-600 hover:text-primary-700">
                Networking Tips
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career; 