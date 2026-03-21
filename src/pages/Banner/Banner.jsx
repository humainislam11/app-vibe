const Banner = () => {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          Discover and Install Your <span className="text-blue-600">Favorite Apps</span> in One Click
        </h1>
        
        {/* Subtext */}
        <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
          Explore a vast collection of professional and entertaining applications. 
          Manage your installations seamlessly and stay updated with the latest trends.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <span>App Store</span>
          </a>
          
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <span>Play Store</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Banner;