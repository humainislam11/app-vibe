import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-lg w-full text-center">
     

        {/* Error Message */}
        <h1 className="text-9xl font-black text-gray-200 mb-4 tracking-tighter">404</h1>
        <h2 className="text-3xl font-black text-gray-900 mb-4">Oops! Page Not Found</h2>
        <p className="text-gray-500 text-lg mb-10 leading-relaxed">
          The page you're looking for doesn't exist or has been moved. 
          Don't worry, it happens to the best of us!
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-2xl font-black hover:bg-purple-700 transition-all shadow-lg shadow-purple-100 w-full sm:w-auto justify-center"
          >
            <Home size={20} /> Back to Home
          </Link>
          
         
        </div>

       
      </div>
    </div>
  );
};

export default ErrorPage;