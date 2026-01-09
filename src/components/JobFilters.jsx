import { 
  HiOutlineCode, 
  HiOutlinePencilAlt, 
  HiOutlineSpeakerphone, 
  HiOutlineDatabase, 
  HiOutlineShieldCheck,
  HiOutlineCog
} from 'react-icons/hi';

const categories = [
  { id: 'Engineering', name: 'Engineering', icon: HiOutlineCode },
  { id: 'Design', name: 'Design', icon: HiOutlinePencilAlt },
  { id: 'Marketing', name: 'Marketing', icon: HiOutlineSpeakerphone },
  { id: 'Data Science', name: 'Data Science', icon: HiOutlineDatabase },
  { id: 'Security', name: 'Security', icon: HiOutlineShieldCheck },
  { id: 'Management', name: 'Management', icon: HiOutlineCog },
];

const JobFilters = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-bold text-gray-900 mb-4 px-2">Categories</h4>
        <div className="space-y-1">
          <button
            onClick={() => setActiveCategory('All')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all ${
              activeCategory === 'All' 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
              : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <span>All Categories</span>
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                activeCategory === cat.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <cat.icon className={`text-xl ${activeCategory === cat.id ? 'text-white' : 'text-gray-400'}`} />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobFilters;