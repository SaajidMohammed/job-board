import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { mockJobs } from '../data/mockJobs';
import JobCard from '../components/JobCard';
import JobFilters from '../components/JobFilters';
import JobSkeleton from '../components/skeletons/JobSkeleton';
import { FiSearch, FiMapPin, FiInbox } from 'react-icons/fi';

const BrowseJobs = () => {
  const location = useLocation();

  // Initialize from navigation state
  const [searchTerm, setSearchTerm] = useState(location.state?.keyword || '');
  const [locationSearch, setLocationSearch] = useState(location.state?.location || '');
  const [activeCategory, setActiveCategory] = useState(location.state?.category || 'All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Reset loading whenever category or search changes to show skeletons
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [activeCategory, searchTerm]);

  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = job.location.toLowerCase().includes(locationSearch.toLowerCase());
      const matchesCategory = activeCategory === 'All' || job.category === activeCategory;
      return matchesSearch && matchesLocation && matchesCategory;
    });
  }, [searchTerm, locationSearch, activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white p-2 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-2 mb-10">
        <div className="flex-1 flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-100">
          <FiSearch className="text-gray-400 mr-3 text-xl" />
          <input 
            type="text" 
            placeholder="Search roles..." 
            className="w-full outline-none text-gray-700 bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex-1 flex items-center px-4 py-3">
          <FiMapPin className="text-gray-400 mr-3 text-xl" />
          <input 
            type="text" 
            placeholder="Location..." 
            className="w-full outline-none text-gray-700 bg-transparent"
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <aside className="lg:col-span-1">
          <JobFilters activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        </aside>

        <div className="lg:col-span-3">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {isLoading ? (
                [...Array(6)].map((_, i) => <JobSkeleton key={i} />)
              ) : filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <motion.div key={job.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <JobCard job={job} />
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                  <FiInbox className="text-5xl text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No jobs found. Try clearing your filters.</p>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BrowseJobs;