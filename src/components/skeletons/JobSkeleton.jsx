const JobSkeleton = () => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-6 animate-pulse">
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-4 w-full">
          {/* Logo Circle */}
          <div className="w-12 h-12 rounded-lg bg-gray-200" />
          <div className="flex-1 space-y-3 py-1">
            {/* Title Line */}
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            {/* Company Line */}
            <div className="h-3 bg-gray-100 rounded w-1/2" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="h-3 bg-gray-100 rounded w-20" />
        <div className="h-3 bg-gray-100 rounded w-20" />
      </div>

      <div className="flex gap-2 mb-6">
        <div className="h-6 bg-gray-100 rounded w-12" />
        <div className="h-6 bg-gray-100 rounded w-12" />
      </div>

      <div className="h-10 bg-gray-200 rounded-lg w-full" />
    </div>
  );
};

export default JobSkeleton;