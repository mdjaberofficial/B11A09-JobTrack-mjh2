import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button } from '../components/ui/button';

export function NotFound() {
  useEffect(() => {
    document.title = '404 - Page Not Found | Job Track';
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-md text-center p-8 bg-white rounded-lg shadow">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-lg text-gray-600 mb-6">Sorry, the page you are looking for does not exist.</p>
        <Link to="/">
          <Button variant="secondary" className="mx-auto">
            <Home className="w-4 h-4 mr-2" /> Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
