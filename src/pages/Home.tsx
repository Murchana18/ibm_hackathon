import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { 
  Search, 
  Upload, 
  MessageCircle, 
  TrendingUp, 
  Users, 
  Award,
  ArrowRight
} from 'lucide-react';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: <Search className="h-6 w-6" />,
      title: 'Smart Job Search',
      description: 'Find the perfect job with AI-powered matching and recommendations.'
    },
    {
      icon: <Upload className="h-6 w-6" />,
      title: 'Resume Analysis',
      description: 'Get instant feedback on your resume with AI analysis and suggestions.'
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: 'Career Counseling',
      description: 'Get personalized career advice from our AI career counselor.'
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: 'Skill Matching',
      description: 'See how well your skills match job requirements with detailed analysis.'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Active Jobs' },
    { number: '50,000+', label: 'Job Seekers' },
    { number: '1,000+', label: 'Companies' },
    { number: '95%', label: 'Success Rate' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6">
            Find Your Dream Job with{' '}
            <span className="text-primary-600">AI-Powered</span> Matching
          </h1>
          <p className="text-xl text-secondary-600 mb-8 max-w-2xl mx-auto">
            Connect with the best opportunities using our advanced AI technology that matches your skills, experience, and career goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isAuthenticated ? (
              <>
                <Link to="/register" className="btn-primary text-lg px-8 py-3">
                  Get Started
                </Link>
                <Link to="/jobs" className="btn-secondary text-lg px-8 py-3">
                  Browse Jobs
                </Link>
              </>
            ) : (
              <>
                <Link to="/jobs" className="btn-primary text-lg px-8 py-3">
                  Browse Jobs
                </Link>
                {user?.role === 'employer' && (
                  <Link to="/post-job" className="btn-secondary text-lg px-8 py-3">
                    Post a Job
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 rounded-lg shadow-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-secondary-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Our AI-powered platform provides everything you need to advance your career and find the perfect job match.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-secondary-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16 rounded-lg">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Take the Next Step?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of professionals who have found their dream jobs through our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isAuthenticated ? (
              <>
                <Link 
                  to="/register" 
                  className="bg-white text-primary-600 hover:bg-secondary-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  Create Account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link 
                  to="/login" 
                  className="border border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
                >
                  Sign In
                </Link>
              </>
            ) : (
              <Link 
                to="/jobs" 
                className="bg-white text-primary-600 hover:bg-secondary-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                Browse Jobs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary-900 mb-4">
            What Our Users Say
          </h2>
          <p className="text-lg text-secondary-600">
            Hear from professionals who have successfully advanced their careers with our platform.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mr-3">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">Sarah Johnson</div>
                <div className="text-sm text-secondary-600">Software Engineer</div>
              </div>
            </div>
            <p className="text-secondary-600">
              "The AI matching helped me find a job that perfectly fits my skills and career goals. The resume analysis was incredibly helpful!"
            </p>
          </div>
          
          <div className="card">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mr-3">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">Michael Chen</div>
                <div className="text-sm text-secondary-600">Product Manager</div>
              </div>
            </div>
            <p className="text-secondary-600">
              "As an employer, the platform helped me find highly qualified candidates quickly. The skill matching is incredibly accurate."
            </p>
          </div>
          
          <div className="card">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mr-3">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">Emily Rodriguez</div>
                <div className="text-sm text-secondary-600">Marketing Specialist</div>
              </div>
            </div>
            <p className="text-secondary-600">
              "The career counseling feature gave me valuable insights that helped me make important career decisions."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 