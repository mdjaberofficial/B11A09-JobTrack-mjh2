import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Search, Building2, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import companiesData from '../../data/companies.json';

export function Home() {
  useEffect(() => {
    document.title = 'Home - Job Track';
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="md:grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Find Your Dream Job Today</h1>
              <p className="text-xl mb-8 text-blue-100">
                Explore thousands of job opportunities from top companies across multiple industries.
                Your next career move starts here.
              </p>
              <div className="flex gap-4">
                <Link to="/browse-jobs">
                  <Button size="lg" variant="secondary" className="gap-2">
                    <Search className="h-5 w-5" />
                    Browse Jobs
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="lg" variant="outline" className="bg-transparent text-white border-white">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>

            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NzEwNDQyNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team collaboration"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-gray-600">Find your perfect job in three simple steps</p>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">1. Browse Companies</h3>
              <p className="text-gray-600">Explore our curated list of top companies across various industries.</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">2. Review Job Listings</h3>
              <p className="text-gray-600">Check detailed job descriptions, requirements, and salary ranges.</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">3. Apply Directly</h3>
              <p className="text-gray-600">Apply directly through the company's website with just one click.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Featured Companies</h2>
            <p className="text-xl text-gray-600">Discover opportunities at leading companies worldwide</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {companiesData.map((company) => (
              <div key={company.id}>
                <Link
                  to={`/company/${company.id}`}
                  className="block bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  <div className="aspect-square flex items-center justify-center mb-4">
                    <ImageWithFallback
                      src={company.logo}
                      alt={company.name}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <h3 className="font-semibold text-center">{company.name}</h3>
                  <p className="text-sm text-gray-600 text-center mt-1">{company.industry}</p>
                  <p className="text-sm text-blue-600 text-center mt-2">
                    {company.jobs.length} {company.jobs.length === 1 ? 'job' : 'jobs'}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="h-12 w-12 mx-auto mb-4 bg-white rounded-full" />
              <h3 className="text-4xl font-bold mb-2">500+</h3>
              <p className="text-xl text-blue-100">Job Opportunities</p>
            </div>

            <div>
              <div className="h-12 w-12 mx-auto mb-4 bg-white rounded-full" />
              <h3 className="text-4xl font-bold mb-2">100+</h3>
              <p className="text-xl text-blue-100">Top Companies</p>
            </div>

            <div>
              <div className="h-12 w-12 mx-auto mb-4 bg-white rounded-full" />
              <h3 className="text-4xl font-bold mb-2">10K+</h3>
              <p className="text-xl text-blue-100">Job Seekers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">Hear from those who found their dream jobs through Job Track</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                  alt="Sarah Johnson"
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">Sarah Johnson</h4>
                  <p className="text-sm text-gray-600">Frontend Developer</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"Job Track made my job search incredibly easy. I found my dream role at a top tech company within weeks!"</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                  alt="Michael Chen"
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">Michael Chen</h4>
                  <p className="text-sm text-gray-600">Data Scientist</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"The hiring process was so much smoother with Job Track. Highly recommended."</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
                  alt="Aisha Khan"
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">Aisha Khan</h4>
                  <p className="text-sm text-gray-600">Product Manager</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"I found multiple roles that matched my skills. Job Track is fantastic."</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}