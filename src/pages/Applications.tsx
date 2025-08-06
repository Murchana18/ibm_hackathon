import { useState, useEffect } from 'react';
// import { useAuth } from '../hooks/useAuth'; // TODO: Enable for user-specific features
import { applicationsAPI } from '../services/api';
import type { JobApplication } from '../types';
import { 
  Briefcase, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Eye,
  MessageSquare,
  Calendar,
  Building,
  User
} from 'lucide-react';

const Applications = () => {
  // const { user } = useAuth(); // TODO: Use for user-specific applications
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('all');

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const data = await applicationsAPI.getMyApplications();
      setApplications(data);
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'reviewed':
        return <Eye className="h-4 w-4 text-blue-600" />;
      case 'shortlisted':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'hired':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      case 'shortlisted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'hired':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      pending: 'Pending Review',
      reviewed: 'Under Review',
      shortlisted: 'Shortlisted',
      rejected: 'Not Selected',
      hired: 'Hired'
    };
    return labels[status as keyof typeof labels] || status;
  };

  const filteredApplications = applications.filter(app => 
    selectedStatus === 'all' || app.status === selectedStatus
  );

  const stats = {
    total: applications.length,
    pending: applications.filter(app => app.status === 'pending').length,
    shortlisted: applications.filter(app => app.status === 'shortlisted').length,
    hired: applications.filter(app => app.status === 'hired').length
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">My Applications</h1>
        <p className="text-secondary-600">Track your job applications and their status</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600">Total</p>
              <p className="text-2xl font-bold text-secondary-900">{stats.total}</p>
            </div>
            <Briefcase className="h-8 w-8 text-primary-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600">Shortlisted</p>
              <p className="text-2xl font-bold text-green-600">{stats.shortlisted}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600">Hired</p>
              <p className="text-2xl font-bold text-green-600">{stats.hired}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-4 mb-6">
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-secondary-700">Filter by Status:</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="input-field"
          >
            <option value="all">All Applications</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Under Review</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
            <option value="hired">Hired</option>
          </select>
        </div>
      </div>

      {/* Applications List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-secondary-600">Loading applications...</p>
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="text-center py-12">
          <Briefcase className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-secondary-900 mb-2">No applications found</h3>
          <p className="text-secondary-600">
            {selectedStatus === 'all' 
              ? "You haven't applied to any jobs yet." 
              : `No applications with status "${getStatusLabel(selectedStatus)}" found.`
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApplications.map((application) => (
            <div key={application.id} className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-lg font-semibold text-secondary-900">
                      Job Application #{application.id}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(application.status)}`}>
                      {getStatusIcon(application.status)}
                      {getStatusLabel(application.status)}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-secondary-600">
                      <Building className="h-4 w-4" />
                      <span>Job ID: {application.job_id}</span>
                    </div>
                    <div className="flex items-center gap-2 text-secondary-600">
                      <User className="h-4 w-4" />
                      <span>Resume ID: {application.resume_id}</span>
                    </div>
                    <div className="flex items-center gap-2 text-secondary-600">
                      <Calendar className="h-4 w-4" />
                      <span>Applied: {new Date(application.applied_date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {application.cover_letter && (
                    <div className="mb-4">
                      <h4 className="font-medium text-secondary-900 mb-2">Cover Letter:</h4>
                      <div className="bg-secondary-50 p-3 rounded text-sm text-secondary-700">
                        {application.cover_letter.length > 200 
                          ? `${application.cover_letter.substring(0, 200)}...` 
                          : application.cover_letter
                        }
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <button className="btn-secondary text-sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </button>
                  <button className="btn-secondary text-sm">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applications; 