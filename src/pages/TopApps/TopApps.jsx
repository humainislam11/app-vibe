import { useNavigate } from "react-router-dom";
import appsData from "../../../public/appsData.json"; // ডাটা ইমপোর্ট করুন
import { Star, Download } from "lucide-react";

const TopApps = () => {
  const navigate = useNavigate();
  
  // প্রথম ৮টি অ্যাপ ফিল্টার করুন
  const topApps = appsData.slice(0, 8);

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Top Apps</h2>
          <button 
            onClick={() => navigate("/apps")}
            className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-all shadow-md"
          >
            Show All
          </button>
        </div>

        {/* Apps Grid (4 Column Layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {topApps.map((app) => (
            <div 
              key={app.id} 
              onClick={() => navigate(`/app/${app.id}`)}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              {/* App Image */}
              <div className="flex justify-center mb-6">
                <img 
                  src={app.image} 
                  alt={app.title} 
                  className="w-24 h-24 object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* App Title */}
              <h3 className="text-lg font-bold text-gray-900 text-center mb-2">{app.title}</h3>
              
              {/* Stats Section */}
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                <div className="flex items-center gap-1 text-gray-600 text-sm">
                  <Download size={16} className="text-blue-500" />
                  <span>{(app.downloads / 1000).toFixed(0)}k+</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600 text-sm">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span>{app.ratingAvg}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopApps;