import { useState, useEffect } from "react";
import { Trash2, Star, Download, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const MyInstallation = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const navigate = useNavigate();

  // ১. লোকাল স্টোরেজ থেকে ডাটা লোড করা
  useEffect(() => {
    const savedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
    setInstalledApps(savedApps);
  }, []);

  // ২. আনইন্সটল হ্যান্ডলার
  const handleUninstall = (id, title) => {
    const updatedApps = installedApps.filter((app) => app.id !== id);
    localStorage.setItem("installedApps", JSON.stringify(updatedApps));
    setInstalledApps(updatedApps);
    toast.error(`${title} Uninstalled!`, {
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 min-h-[60vh]">
      {/* Header Section */}
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-black text-gray-900 mb-2">My Installations</h1>
        <p className="text-gray-500 font-medium">Manage and launch your installed applications</p>
      </div>

      {installedApps.length > 0 ? (
        /* অ্যাপ লিস্ট গ্রিড */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {installedApps.map((app) => (
            <div 
              key={app.id} 
              className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all flex items-center gap-6 group"
            >
              {/* App Image */}
              <div className="w-24 h-24 bg-gray-50 rounded-3xl flex-shrink-0 flex items-center justify-center p-4">
                <img src={app.image} alt={app.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
              </div>

              {/* App Details */}
              <div className="flex-grow">
                <h3 className="text-xl font-black text-gray-900 mb-1">{app.title}</h3>
                <div className="flex gap-4 mb-4 text-sm font-bold text-gray-500">
                  <span className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" /> {app.ratingAvg}
                  </span>
                  <span className="flex items-center gap-1">
                    <Download size={14} className="text-purple-500" /> {(app.downloads / 1000).toFixed(0)}k
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => navigate(`/app/${app.id}`)}
                    className="text-purple-600 hover:text-purple-800 font-bold text-sm flex items-center gap-1"
                  >
                    Details <ExternalLink size={14} />
                  </button>
                  <button
                    onClick={() => handleUninstall(app.id, app.title)}
                    className="flex items-center gap-1 text-red-400 hover:text-red-600 font-bold text-sm transition-colors"
                  >
                    <Trash2 size={16} /> Uninstall
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* এম্পটি স্টেট (যদি কোনো অ্যাপ না থাকে) */
        <div className="flex flex-col items-center justify-center py-24 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-6">
            <Download className="text-gray-400" size={40} />
          </div>
          <h2 className="text-2xl font-black text-gray-400 mb-2">No Apps Installed!</h2>
          <p className="text-gray-500 mb-8">You haven't installed any applications yet.</p>
          <button 
            onClick={() => navigate('/apps')}
            className="px-8 py-3 bg-purple-600 text-white rounded-2xl font-black hover:bg-purple-700 transition-all shadow-lg shadow-purple-100"
          >
            Browse Apps
          </button>
        </div>
      )}
    </div>
  );
};

export default MyInstallation;