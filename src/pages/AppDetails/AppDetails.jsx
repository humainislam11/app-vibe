import { useParams, useLoaderData } from "react-router-dom";
import { useState, useMemo } from "react";
import { Star, ShieldCheck, Info, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import toast from "react-hot-toast";

const AppDetails = () => {
  const { id } = useParams();
  const allApps = useLoaderData();

  const [refresh, setRefresh] = useState(false);

  const app = useMemo(() => {
    return allApps.find((item) => item.id === parseInt(id));
  }, [id, allApps]);

  const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
  const isInstalled = installedApps.some((item) => item.id === app?.id);

  if (!app) {
    return (
      <div className="text-center py-32 font-bold text-gray-400 text-2xl">
        App Not Found!
      </div>
    );
  }

  const handleInstall = () => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
    const isAlreadyInstalled = installedApps.some((item) => item.id === app.id);

    if (!isAlreadyInstalled) {
      const newInstalledApps = [...installedApps, app];
      localStorage.setItem("installedApps", JSON.stringify(newInstalledApps));
      setRefresh(!refresh); 
      toast.success(`${app.title} Installed Successfully!`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-10 items-center mb-12">
        
        <div className="w-44 h-44 bg-gray-50 rounded-[2.5rem] flex items-center justify-center p-6 shadow-inner">
          <img src={app.image} alt={app.title} className="w-full h-full object-contain" />
        </div>

        <div className="flex-grow text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-2">
            {app.title}
          </h1>
          <p className="text-purple-600 font-bold text-lg mb-6">
            {app.companyName}
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-8">
            <div className="flex flex-col items-center md:items-start text-gray-800">
              <span className="text-xs uppercase font-bold opacity-50 tracking-widest">
                Rating
              </span>
              <div className="flex items-center gap-1 font-black text-xl">
                {app.ratingAvg}
                <Star size={20} className="text-yellow-500 fill-yellow-500" />
              </div>
            </div>

            <div className="flex flex-col items-center md:items-start text-gray-800">
              <span className="text-xs uppercase font-bold opacity-50 tracking-widest">
                Downloads
              </span>
              <p className="font-black text-xl">
                {(app.downloads / 1000).toFixed(0)}k+
              </p>
            </div>
          </div>

          <button
            onClick={handleInstall}
            disabled={isInstalled}
            className={`flex items-center gap-2 px-12 py-4 rounded-2xl font-black text-lg transition-all ${
              isInstalled
                ? "bg-green-50 text-green-600 border border-green-200 cursor-not-allowed"
                : "bg-purple-600 text-white hover:bg-purple-700 shadow-xl"
            }`}
          >
            {isInstalled ? (
              <>
                <CheckCircle size={20} /> Installed
              </>
            ) : (
              "Install Now"
            )}
          </button>
        </div>
      </div>

      {/* Chart + Description */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart */}
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm min-h-[350px]">
          <h3 className="text-2xl font-black mb-10 flex text-blue-300 items-center gap-3">
            <ShieldCheck className="text-purple-500" /> Ratings Overview
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={app.ratings} layout="vertical" margin={{ left: -20 }}>
              <XAxis type="number" hide />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fontSize: 12, fontWeight: 800 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip cursor={{ fill: "transparent" }} />
              <Bar dataKey="count" radius={[0, 10, 10, 0]} barSize={20}>
                {app.ratings.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index > 2 ? "#7c3aed" : "#e2e8f0"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Description */}
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
          <h3 className="text-2xl text-gray-500 font-bold mb-6 flex items-center gap-3">
            <Info className="text-blue-500" /> Description
          </h3>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            {app.description}
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-3xl text-center">
              <span className="text-gray-400 font-bold text-xs uppercase block mb-1">
                Size
              </span>
              <span className="font-black text-xl text-gray-800">
                {app.size} MB
              </span>
            </div>

            <div className="bg-gray-50 p-6 rounded-3xl text-center">
              <span className="text-gray-400 font-bold text-xs uppercase block mb-1">
                Security
              </span>
              <span className="font-black text-xl text-green-600">
                Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;