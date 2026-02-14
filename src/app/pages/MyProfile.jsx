import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Edit, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useAuth } from '../../contexts/AuthContext';

export function MyProfile() {
  const { user } = useAuth();

  useEffect(() => {
    document.title = 'My Profile - Job Track';
  }, []);

  if (!user) return null;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 h-32" />

          <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row gap-6 -mt-16 mb-8 items-start">
              <img
                src={user.photoURL}
                alt={user.name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              />

              <div className="flex-1 mt-8">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                    <p className="text-gray-600 flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </p>
                  </div>

                  <Link to="/update-profile">
                    <Button className="gap-2">
                      <Edit className="h-4 w-4" />
                      Update Profile
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Profile Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <User className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold">Personal Information</h3>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Full Name</p>
                    <p className="font-medium">{user.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email Address</p>
                    <p className="font-medium">{user.email}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold">Account Status</h3>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-600">Member Since</p>
                    <p className="font-medium">February 2026</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Account Type</p>
                    <p className="font-medium">Job Seeker</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Activity Section */}
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="font-semibold mb-4">Quick Stats</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-blue-600">0</p>
                  <p className="text-sm text-gray-600 mt-1">Applications</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600">0</p>
                  <p className="text-sm text-gray-600 mt-1">Saved Jobs</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600">0</p>
                  <p className="text-sm text-gray-600 mt-1">Profile Views</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
