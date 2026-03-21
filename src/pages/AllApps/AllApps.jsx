import { useLoaderData, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search, Star, Download, ChevronDown } from "lucide-react";

const AllApps = () => {
  const allApps = useLoaderData(); 

  const navigate = useNavigate();


  const [searchTerm, setSearchTerm] = useState("");

  const [sortBy, setSortBy] = useState("default");

  
  const filteredApps = allApps.filter((app) =>
    app.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
  const sortedApps = [...filteredApps].sort((a, b) => {
    if (sortBy === "high") return b.downloads - a.downloads;
    if (sortBy === "low") return a.downloads - b.downloads;
    return 0;
  });

  return (
    <div className="bg-gray-100 mx-auto px-4 py-12">
      {/* Title Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">All Applications</h1>
        <p className="text-gray-800 font-semibold">Explore our full collection of innovative apps</p>
      </div>

      {/* Search and Filter Section */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <p className="font-semibold text-gray-700">
          Total Apps: <span className="text-blue-600">{sortedApps.length}</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by title..."
              className="pl-10 pr-4 py-2 border text-gray-700 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none text-gray-700 font-semibold bg-white cursor-pointer w-full"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort by Downloads</option>
              <option value="high">High to Low</option>
              <option value="low">Low to High</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
          </div>
        </div>
      </div>

      {/* Apps Grid */}
      {sortedApps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {sortedApps.map((app) => (
            <div
              key={app.id}
              onClick={() => navigate(`/app/${app.id}`)}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="flex justify-center mb-6">
                <img src={app.image} alt={app.title} className="w-20 h-20 object-contain group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 text-center mb-2">{app.title}</h3>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                <div className="flex items-center gap-1 text-gray-600 text-sm">
                  <Download size={14} className="text-blue-500" />
                  <span>{(app.downloads / 1000).toFixed(0)}k+</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600 text-sm">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span>{app.ratingAvg}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* No App Found Message */
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-gray-400">No App Found!</h2>
          <p className="text-gray-500">Try searching with a different keyword.</p>
        </div>
      )}
    </div>
  );
};

export default AllApps;