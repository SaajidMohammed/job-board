import { useParams, Link } from 'react-router-dom';
import { mockJobs } from '../data/mockJobs';

const JobDetails = () => {
  const { id } = useParams();
  
  // Find the job that matches the ID from the URL
  const job = mockJobs.find((j) => j.id === parseInt(id));

  if (!job) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Job not found</h2>
        <Link to="/jobs" className="text-blue-600 hover:underline mt-4 block">Back to listings</Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Navigation Breadcrumb */}
        <Link to="/jobs" className="text-gray-500 hover:text-blue-600 mb-8 inline-block font-medium">
          ← Back to all jobs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header Card */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <div className="flex gap-4">
                  <img src={job.logo} alt={job.company} className="w-16 h-16 rounded-xl border p-2" />
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
                    <p className="text-xl text-blue-600 font-medium">{job.company}</p>
                  </div>
                </div>
                <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                  Apply Now
                </button>
              </div>

              <div className="flex flex-wrap gap-4 text-gray-600 border-t pt-6">
                <div className="flex items-center gap-2"><span>📍</span> {job.location}</div>
                <div className="flex items-center gap-2"><span>💼</span> {job.type}</div>
                <div className="flex items-center gap-2"><span>💰</span> {job.salary}</div>
                <div className="flex items-center gap-2"><span>📅</span> Posted on {job.postedDate}</div>
              </div>
            </div>

            {/* Description Section */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold mb-4">Job Description</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {job.description}
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We are seeking a highly motivated {job.title} to join our growing team. You will be responsible for building high-quality features, collaborating with cross-functional teams, and helping scale our technical infrastructure.
              </p>
              
              <h3 className="text-xl font-bold mb-4">Requirements</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
                <li>3+ years of professional experience in {job.category}.</li>
                <li>Strong proficiency in {job.tags.join(', ')}.</li>
                <li>Excellent problem-solving and communication skills.</li>
                <li>Experience working in an Agile/Scrum environment.</li>
              </ul>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">About the Company</h3>
              <p className="text-gray-600 text-sm mb-4">
                {job.company} is a leading innovator in the {job.category} space, focused on delivering world-class solutions to global clients.
              </p>
              <button className="w-full py-2 border border-gray-200 rounded-lg text-sm font-semibold hover:bg-gray-50 transition">
                View Company Profile
              </button>
            </div>

            <div className="bg-blue-600 p-6 rounded-2xl text-white">
              <h3 className="font-bold mb-2">Job Alerts</h3>
              <p className="text-blue-100 text-sm mb-4">Get similar jobs sent straight to your inbox.</p>
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="w-full p-2 rounded-lg mb-3 text-white outline-none text-sm"
              />
              <button className="w-full bg-white text-blue-600 py-2 rounded-lg text-sm font-bold hover:bg-blue-50 transition">
                Subscribe
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetails;