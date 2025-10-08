import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();
  return (
    <div className="flex items-center justify-center  min-h-screen p-4">
      <div className="text-center">
        {/* 404 Title */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-medium mb-8">
          404 Not Found
        </h1>
        
        {/* Description */}
        <p className="text-base sm:text-lg text-gray-600 mb-12">
          Your visited page not found. You may go home page.
        </p>
        
        {/* Back to Home Button */}
        <button 
        onClick={() => navigate('/')}
        className="bg-red-500 hover:bg-red-600 text-white px-12 py-4 rounded transition">
          Back to home page
        </button>
      </div>
    </div>
  );
};

export default NotFound;