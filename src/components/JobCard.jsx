import { Link } from 'react-router-dom';
import { HiOutlineLocationMarker, HiOutlineCurrencyDollar, HiOutlineBriefcase } from 'react-icons/hi';

const JobCard = ({ job }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-4">
          <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-lg object-contain bg-gray-50 p-1" />
          <div>
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
              {job.title}
            </h3>
            <p className="text-gray-500 font-medium">{job.company}</p>
          </div>
        </div>
        <span className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase flex items-center gap-1">
          <HiOutlineBriefcase className="w-3 h-3" /> {job.type}
        </span>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <HiOutlineLocationMarker className="text-gray-400 w-4 h-4" /> {job.location}
        </div>
        <div className="flex items-center gap-1">
          <HiOutlineCurrencyDollar className="text-gray-400 w-4 h-4" /> {job.salary}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {job.tags.map((tag, index) => (
          <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>

      <Link 
        to={`/jobs/${job.id}`} 
        className="block text-center w-full py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;