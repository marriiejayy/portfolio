import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { FaHome, FaArrowLeft, FaExclamationTriangle } from 'react-icons/fa';

function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="text-center">
        <div className="text-9xl font-bold text-naija-green mb-4 animate-bounce">
          <FaExclamationTriangle className="inline" />
        </div>
        
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-md">
          Oops! The page you're looking for seems to have wandered off into the digital wilderness.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-naija-green hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 flex items-center gap-2 justify-center"
          >
            <FaHome />
            Go Home
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="border-2 border-naija-green text-naija-green hover:bg-naija-green hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2 justify-center"
          >
            <FaArrowLeft />
            Go Back
          </button>
        </div>

        <p className="text-gray-500 dark:text-gray-400 mt-8">
          Redirecting to homepage in 5 seconds...
        </p>
      </div>
    </div>
  );
}

export default NotFound;