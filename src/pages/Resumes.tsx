import { useState, useEffect } from 'react';
// import { useAuth } from '../hooks/useAuth'; // TODO: Enable for user-specific features
import { resumesAPI } from '../services/api';
import type { Resume } from '../types';
import { 
  FileText, 
  Trash2, 
  Download, 
  Eye, 
  Brain,
  Star,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

const Resumes = () => {
  // const { user } = useAuth(); // TODO: Use for user-specific resume management
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState<number | null>(null);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {
    try {
      setLoading(true);
      const data = await resumesAPI.getAll();
      setResumes(data);
    } catch (error) {
      console.error('Error loading resumes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
    } else {
      alert('Please select a PDF file');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      setUploading(true);
      await resumesAPI.upload(selectedFile);
      setSelectedFile(null);
      loadResumes();
    } catch (error) {
      console.error('Error uploading resume:', error);
      alert('Failed to upload resume. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleAnalyze = async (resumeId: number) => {
    try {
      setAnalyzing(resumeId);
      await resumesAPI.analyze(resumeId);
      loadResumes(); // Reload to get updated analysis
    } catch (error) {
      console.error('Error analyzing resume:', error);
      alert('Failed to analyze resume. Please try again.');
    } finally {
      setAnalyzing(null);
    }
  };

  const handleDelete = async (resumeId: number) => {
    if (!confirm('Are you sure you want to delete this resume?')) return;

    try {
      await resumesAPI.delete(resumeId);
      loadResumes();
    } catch (error) {
      console.error('Error deleting resume:', error);
      alert('Failed to delete resume. Please try again.');
    }
  };

  const getSkillMatchScore = () => {
    // Simulate AI-based skill matching
    return Math.floor(Math.random() * 30) + 70; // 70-100%
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">My Resumes</h1>
        <p className="text-secondary-600">Upload and manage your resumes with AI-powered analysis</p>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-secondary-900 mb-4">Upload New Resume</h2>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            className="flex-1 input-field"
          />
          <button
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </div>
        <p className="text-sm text-secondary-500 mt-2">
          Supported format: PDF only. Maximum file size: 10MB
        </p>
      </div>

      {/* Resumes List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-secondary-600">Loading resumes...</p>
        </div>
      ) : resumes.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-secondary-900 mb-2">No resumes uploaded</h3>
          <p className="text-secondary-600">Upload your first resume to get started with AI analysis.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {resumes.map((resume) => {
            const skillScore = resume.analysis ? getSkillMatchScore() : null;
            
            return (
              <div key={resume.id} className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-primary-600" />
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900">{resume.filename}</h3>
                      <p className="text-sm text-secondary-500">
                        Uploaded {new Date(resume.upload_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAnalyze(resume.id)}
                      disabled={analyzing === resume.id}
                      className="btn-secondary text-sm disabled:opacity-50"
                    >
                      {analyzing === resume.id ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Brain className="h-4 w-4 mr-1" />
                          Analyze
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(resume.id)}
                      className="text-red-600 hover:text-red-700 p-2"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Analysis Results */}
                {resume.analysis ? (
                  <div className="bg-secondary-50 rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="h-5 w-5 text-primary-600" />
                      <h4 className="font-semibold text-secondary-900">AI Analysis Results</h4>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h5 className="font-medium text-secondary-700 mb-2">Skills Identified</h5>
                        <div className="flex flex-wrap gap-1">
                          {resume.analysis.skills.slice(0, 5).map((skill, index) => (
                            <span
                              key={index}
                              className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-sm"
                            >
                              {skill}
                            </span>
                          ))}
                          {resume.analysis.skills.length > 5 && (
                            <span className="text-secondary-500 text-sm">
                              +{resume.analysis.skills.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="font-medium text-secondary-700 mb-2">Experience Level</h5>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-secondary-900">
                            {resume.analysis.experience_years} years
                          </span>
                        </div>
                      </div>
                      
                      <div>
                        <h5 className="font-medium text-secondary-700 mb-2">Match Score</h5>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-secondary-900 font-semibold">
                            {resume.analysis.match_score}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    {resume.analysis.recommendations.length > 0 && (
                      <div className="mt-4">
                        <h5 className="font-medium text-secondary-700 mb-2">Recommendations</h5>
                        <ul className="space-y-1">
                          {resume.analysis.recommendations.slice(0, 3).map((rec, index) => (
                            <li key={index} className="text-sm text-secondary-600 flex items-start gap-2">
                              <span className="text-primary-600 mt-1">•</span>
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                      <span className="text-yellow-800">No analysis available. Click "Analyze" to get AI insights.</span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  <button className="btn-secondary text-sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </button>
                  <button className="btn-secondary text-sm">
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </button>
                  {skillScore && (
                    <div className="ml-auto flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm">
                      <Star className="h-3 w-3" />
                      {skillScore}% Skill Match
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Resumes; 