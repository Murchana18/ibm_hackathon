import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { 
  User, 
  Mail, 
  Calendar, 
  Briefcase, 
  Edit, 
  Save, 
  X,
  Shield,
  Star
} from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState({
    full_name: user?.full_name || '',
    email: user?.email || '',
    role: user?.role || ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      // In a real app, you would call an API to update the profile
      // await authAPI.updateProfile(profileData);
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setProfileData({
      full_name: user?.full_name || '',
      email: user?.email || '',
      role: user?.role || ''
    });
    setEditing(false);
  };

  const getRoleLabel = (role: string) => {
    const labels = {
      job_seeker: 'Job Seeker',
      employer: 'Employer',
      admin: 'Administrator'
    };
    return labels[role as keyof typeof labels] || role;
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'employer':
        return <Briefcase className="h-4 w-4" />;
      case 'admin':
        return <Shield className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  const profileStats = [
    { label: 'Profile Strength', value: '85%', color: 'text-green-600' },
    { label: 'Skills Match', value: '78%', color: 'text-blue-600' },
    { label: 'Career Readiness', value: '92%', color: 'text-purple-600' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">My Profile</h1>
        <p className="text-secondary-600">Manage your account information and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Profile */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Information */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-secondary-900">Profile Information</h2>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="btn-secondary text-sm"
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="btn-primary text-sm disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-1"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-1" />
                        Save
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="btn-secondary text-sm"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Full Name
                </label>
                {editing ? (
                  <input
                    type="text"
                    name="full_name"
                    value={profileData.full_name}
                    onChange={handleChange}
                    className="w-full input-field"
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-secondary-50 rounded">
                    <User className="h-4 w-4 text-secondary-400" />
                    <span className="text-secondary-900">{user?.full_name}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Email Address
                </label>
                {editing ? (
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleChange}
                    className="w-full input-field"
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-secondary-50 rounded">
                    <Mail className="h-4 w-4 text-secondary-400" />
                    <span className="text-secondary-900">{user?.email}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Account Type
                </label>
                <div className="flex items-center gap-2 p-3 bg-secondary-50 rounded">
                  {getRoleIcon(user?.role || '')}
                  <span className="text-secondary-900">{getRoleLabel(user?.role || '')}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">
                  Member Since
                </label>
                <div className="flex items-center gap-2 p-3 bg-secondary-50 rounded">
                  <Calendar className="h-4 w-4 text-secondary-400" />
                  <span className="text-secondary-900">
                    {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Account Security */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-6">Account Security</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-secondary-50 rounded">
                <div>
                  <h3 className="font-medium text-secondary-900">Password</h3>
                  <p className="text-sm text-secondary-600">Last changed: 3 months ago</p>
                </div>
                <button className="btn-secondary text-sm">
                  Change Password
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-secondary-50 rounded">
                <div>
                  <h3 className="font-medium text-secondary-900">Two-Factor Authentication</h3>
                  <p className="text-sm text-secondary-600">Add an extra layer of security</p>
                </div>
                <button className="btn-secondary text-sm">
                  Enable 2FA
                </button>
              </div>
            </div>
          </div>

          {/* Account Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-6">Account Actions</h2>
            
            <div className="space-y-4">
              <button className="w-full text-left p-4 border border-red-200 rounded hover:bg-red-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-red-700">Delete Account</h3>
                    <p className="text-sm text-red-600">Permanently delete your account and all data</p>
                  </div>
                  <X className="h-4 w-4 text-red-600" />
                </div>
              </button>

              <button 
                onClick={logout}
                className="w-full text-left p-4 border border-secondary-200 rounded hover:bg-secondary-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-secondary-700">Sign Out</h3>
                    <p className="text-sm text-secondary-600">Sign out of your account</p>
                  </div>
                  <X className="h-4 w-4 text-secondary-600" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Stats */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <h3 className="font-semibold text-secondary-900 mb-4">Profile Stats</h3>
            <div className="space-y-3">
              {profileStats.map((stat, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-secondary-600">{stat.label}</span>
                  <span className={`font-medium ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <h3 className="font-semibold text-secondary-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-secondary text-sm">
                <Briefcase className="h-4 w-4 mr-2" />
                View My Applications
              </button>
              <button className="w-full btn-secondary text-sm">
                <User className="h-4 w-4 mr-2" />
                Update Resume
              </button>
              <button className="w-full btn-secondary text-sm">
                <Star className="h-4 w-4 mr-2" />
                Get Career Advice
              </button>
            </div>
          </div>

          {/* Account Status */}
          <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6">
            <h3 className="font-semibold text-secondary-900 mb-4">Account Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-secondary-600">Email Verified</span>
                <span className="text-green-600 font-medium">✓ Verified</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-secondary-600">Profile Complete</span>
                <span className="text-green-600 font-medium">✓ Complete</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-secondary-600">Resume Uploaded</span>
                <span className="text-yellow-600 font-medium">⚠ Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 