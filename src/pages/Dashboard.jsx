import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockJobs } from '../data/mockJobs';
import { 
  HiOutlineBriefcase, 
  HiOutlineUserGroup, 
  HiOutlineEye, 
  HiOutlineCheckCircle,
  HiOutlineDotsVertical 
} from 'react-icons/hi';

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { id: 1, name: 'Active Listings', value: '12', icon: HiOutlineBriefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 2, name: 'Total Applicants', value: '148', icon: HiOutlineUserGroup, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 3, name: 'Profile Views', value: '2,430', icon: HiOutlineEye, color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 4, name: 'Placements', value: '5', icon: HiOutlineCheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10 animate-pulse">
        <div className="h-10 w-48 bg-gray-200 rounded mb-10" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-gray-100 rounded-2xl" />)}
        </div>
        <div className="h-96 bg-gray-100 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Employer Dashboard</h1>
          <p className="text-gray-500 font-medium">Manage your job posts and track applicant performance.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-5"
            >
              <div className={`${stat.bg} ${stat.color} p-4 rounded-xl text-2xl`}>
                <stat.icon />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-semibold">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 tracking-tight">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Job Postings Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
            <h2 className="font-bold text-lg text-gray-900">Recent Activity</h2>
            <button className="text-blue-600 text-sm font-bold hover:bg-blue-50 px-3 py-1 rounded-lg transition">View All</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-widest">
                  <th className="px-6 py-4 font-bold">Job Title</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold">Applicants</th>
                  <th className="px-6 py-4 font-bold text-right">Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {mockJobs.slice(0, 5).map((job) => (
                  <tr key={job.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</div>
                      <div className="text-xs text-gray-400 font-medium">{job.location}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Active
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-semibold">
                      {Math.floor(Math.random() * 40) + 5} Applied
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-400 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition">
                        <HiOutlineDotsVertical />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;