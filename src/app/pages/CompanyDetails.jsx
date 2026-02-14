import { useParams, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { MapPin, Globe, Building2, Briefcase, DollarSign, Clock, ExternalLink, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import companiesData from '../../data/companies.json';

export function CompanyDetails() {
  const { id } = useParams();
  const [selectedJob, setSelectedJob] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const company = companiesData.find((c) => c.id === Number(id));

  useEffect(() => {
    if (company) {
      document.title = `${company.name} - Job Track`;
    }
  }, [company]);

  if (!company) {
    return <Navigate to="/404" replace />;
  }

  const handleJobDetails = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleApply = () => {
    if (company.website) {
      window.open(company.website, '_blank');
    }
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Company Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <ImageWithFallback
                src={company.logo}
                alt={company.name}
                className="w-32 h-32 object-cover rounded-lg shadow-md"
              />
            </div>

            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-4">{company.name}</h1>
              
              <div className="grid md-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <Building2 className="h-5 w-5 text-blue-600" />
                  <span>{company.industry}</span>
                </div>
                
                <div className="flex items-center gap-2 text-gray-700">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span>{company.location}</span>
                </div>
                
                <div className="flex items-center gap-2 text-gray-700">
                  <Globe className="h-5 w-5 text-blue-600" />
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {company.website}
                  </a>
                </div>
                
                <div className="flex items-center gap-2 text-gray-700">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                  <span>{company.jobs.length} Open Positions</span>
                </div>
              </div>

              <p className="text-gray-600">
                Join {company.name} and be part of a dynamic team in the {company.industry} industry. 
                We offer competitive salaries, great benefits, and opportunities for growth.
              </p>
            </div>
          </div>
        </div>

        {/* Jobs Section */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Available Positions</h2>

          <div className="space-y-4">
            {company.jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-3">{job.title}</h3>
                    
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{job.jobType}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-gray-600">
                        <DollarSign className="h-4 w-4" />
                        <span>{job.salary}</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={() => handleJobDetails(job)}
                    className="whitespace-nowrap"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Job Details Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-3xl bg-white max-h-[90vh] overflow-y-auto">
            {selectedJob && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedJob.title}</DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                  <ImageWithFallback
                    src={selectedJob.bannerImage}
                    alt={selectedJob.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />

                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span>{selectedJob.jobType}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      <span>{selectedJob.location}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-gray-700">
                      <DollarSign className="h-5 w-5 text-blue-600" />
                      <span>{selectedJob.salary}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Job Description</h3>
                    <p className="text-gray-700">{selectedJob.description}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Requirements</h3>
                    <ul className="space-y-2">
                      {selectedJob.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-700">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-3 pt-4 border-t">
                    <Button 
                      onClick={handleApply} 
                      className="flex-1 gap-2"
                      size="lg"
                    >
                      <ExternalLink className="h-5 w-5" />
                      Apply Now
                    </Button>
                    <Button 
                      onClick={() => setIsModalOpen(false)} 
                      variant="outline"
                      size="lg"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}