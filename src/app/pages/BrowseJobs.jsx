import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, DollarSign, Clock, Building2 } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import companiesData from '../../data/companies.json';

export function BrowseJobs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredJobs, setFilteredJobs] = useState([]);

  useEffect(() => {
    document.title = 'Browse Jobs - Job Track';
  }, []);

  const allJobs = companiesData.flatMap((company) =>
    company.jobs.map((job) => ({
      ...job,
      companyId: company.id,
      companyName: company.name,
      companyLogo: company.logo,
      industry: company.industry,
    }))
  );

  useEffect(() => {
    if (searchTerm.trim() === '') setFilteredJobs(allJobs);
    else {
      const q = searchTerm.toLowerCase();
      setFilteredJobs(
        allJobs.filter(
          (job) =>
            job.title.toLowerCase().includes(q) ||
            (job.companyName || '').toLowerCase().includes(q) ||
            (job.location || '').toLowerCase().includes(q) ||
            (job.industry || '').toLowerCase().includes(q)
        )
      );
    }
  }, [searchTerm]);

  return (
    <div className="py-12 bg-gray-50 min-h-[calc(100vh-4rem)]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Browse Jobs</h1>
          <p className="text-gray-600">Explore available positions across our partner companies</p>
        </div>

        <div className="max-w-2xl mx-auto mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by job title, company, location, or industry..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-3 text-lg"
            />
          </div>
        </div>

        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredJobs.length}</span> job{filteredJobs.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filteredJobs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <div key={`${job.companyId}-${job.id}`} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <ImageWithFallback src={job.bannerImage} alt={job.title} className="w-full h-48 object-cover" />

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <ImageWithFallback src={job.companyLogo} alt={job.companyName} className="w-12 h-12 rounded object-cover" />
                    <div>
                      <h3 className="font-semibold text-lg">{job.title}</h3>
                      <p className="text-sm text-gray-600">{job.companyName}</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">{job.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Building2 className="h-4 w-4 text-blue-600" />
                      <span>{job.industry}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <DollarSign className="h-4 w-4 text-blue-600" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span>{job.jobType}</span>
                    </div>
                  </div>

                  <Link to={`/company/${job.companyId}`}>
                    <Button className="w-full">View Details</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-gray-600">No jobs found.</p>
            <Button variant="outline" className="mt-4" onClick={() => setSearchTerm('')}>Clear Search</Button>
          </div>
        )}
      </div>
    </div>
  );
}
