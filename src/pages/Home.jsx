import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mockJobs } from '../data/mockJobs';
import JobCard from '../components/JobCard';
// Icons
import { FiSearch, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { 
  HiOutlineBriefcase, 
  HiOutlineOfficeBuilding, 
  HiOutlineUsers, 
  HiOutlineGlobe,
  HiOutlineCode,
  HiOutlinePencilAlt,
  HiOutlineSpeakerphone,
  HiOutlineDatabase
} from 'react-icons/hi';

const Home = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  // Handle Hero Search
  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/jobs', { state: { keyword, location, category: 'All' } });
  };

  // Handle Category Click
  const handleCategoryClick = (categoryName) => {
    navigate('/jobs', { state: { keyword: '', location: '', category: categoryName } });
  };

  const featuredJobs = mockJobs.slice(0, 3);

  const categories = [
    { name: 'Engineering', icon: HiOutlineCode, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Design', icon: HiOutlinePencilAlt, color: 'text-pink-600', bg: 'bg-pink-50' },
    { name: 'Marketing', icon: HiOutlineSpeakerphone, color: 'text-orange-600', bg: 'bg-orange-50' },
    { name: 'Data Science', icon: HiOutlineDatabase, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20 bg-white">
      {/* Hero Section */}
      <section className="bg-blue-600 py-24 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Find your dream job <br /> 
            <span className="text-blue-200">in the tech industry.</span>
          </h1>
          
          <form onSubmit={handleSearch} className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto mt-10">
            <div className="flex-1 flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-100">
              <FiSearch className="text-gray-400 mr-3 text-xl" />
              <input 
                type="text" 
                placeholder="Job title or keywords" 
                className="w-full outline-none text-gray-700 bg-transparent"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <div className="flex-1 flex items-center px-4 py-3">
              <FiMapPin className="text-gray-400 mr-3 text-xl" />
              <input 
                type="text" 
                placeholder="City or Remote" 
                className="w-full outline-none text-gray-700 bg-transparent"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all">
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <button 
              key={cat.name}
              onClick={() => handleCategoryClick(cat.name)}
              className="group p-8 bg-white border border-gray-100 rounded-3xl hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all text-left"
            >
              <div className={`${cat.bg} ${cat.color} w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform`}>
                <cat.icon />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-1">{cat.name}</h3>
              <p className="text-gray-500 text-sm">Explore open roles</p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Opportunities</h2>
            <p className="text-gray-500 mt-2">Hand-picked roles from our top partners</p>
          </div>
          <Link to="/jobs" className="text-blue-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            View all <FiArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <StatItem icon={HiOutlineBriefcase} count="12k+" label="Active Jobs" />
          <StatItem icon={HiOutlineOfficeBuilding} count="8k+" label="Companies" />
          <StatItem icon={HiOutlineUsers} count="45k+" label="Candidates" />
          <StatItem icon={HiOutlineGlobe} count="20+" label="Countries" />
        </div>
      </section>
    </div>
  );
};

// Reusable Stat Component to keep code clean
const StatItem = ({ icon: Icon, count, label }) => (
  <div className="flex flex-col items-center">
    <div className="bg-blue-100 p-4 rounded-2xl mb-4 text-blue-600 text-3xl">
      <Icon />
    </div>
    <div className="text-3xl font-bold text-gray-900 mb-1">{count}</div>
    <div className="text-gray-500 font-medium">{label}</div>
  </div>
);

export default Home;