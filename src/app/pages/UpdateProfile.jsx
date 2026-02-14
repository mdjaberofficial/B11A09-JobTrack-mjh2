import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Image, Save } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';

export function UpdateProfile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    document.title = 'Update Profile - Job Track';
    
    if (user) {
      setName(user.name);
      setPhotoURL(user.photoURL);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await updateProfile(name, photoURL);
      toast.success('Profile updated successfully!');
      navigate('/my-profile');
    } catch (error) {
      toast.error(error.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="photoURL">Photo URL</Label>
            <div className="relative mt-1">
              <Image className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                id="photoURL"
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          {photoURL && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Preview</p>
              <img
                src={photoURL}
                alt="Preview"
                className="w-32 h-32 rounded-full object-cover border-2 border-gray-300"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/150?text=Invalid+URL';
                }}
              />
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              className="flex-1 gap-2"
              size="lg"
              disabled={isLoading}
            >
              <Save className="h-5 w-5" />
              {isLoading ? 'Updating...' : 'Update Profile'}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => navigate('/my-profile')}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
