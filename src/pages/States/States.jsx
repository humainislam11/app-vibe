const States = () => {
  const stats = [
    { label: "Total Downloads", value: "45.2M+", sub: "Globally recognized" },
    { label: "User Reviews", value: "1.5M+", sub: "4.8 Star Rating Avg." },
    { label: "Active Apps", value: "250+", sub: "Helping daily life" },
  ];

  return (
    <section className="bg-purple-700 py-24 px-4 text-white relative overflow-hidden">
     

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-16 tracking-tight leading-tight">
          Our Impact <span className="text-purple-300">In Numbers</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div  className="bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/20 shadow-2xl flex flex-col items-center transform hover:scale-105 transition-all duration-300">
              <p className="text-sm uppercase tracking-widest text-purple-200 mb-4">{stat.label}</p>
              <h3 className="text-6xl font-black mb-3 tracking-tighter text-white">{stat.value}</h3>
              <p className="text-xs text-purple-100 opacity-80">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default States;