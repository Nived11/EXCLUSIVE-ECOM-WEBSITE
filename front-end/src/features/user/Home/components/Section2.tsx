import { Heart, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useFlashSales } from "../hooks/useProducts";
import { useAuth } from "../../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const Section2 = () => {
  const { data: products, loading, error } = useFlashSales();
  const [currentIndex, setCurrentIndex] = useState(0);

  const [timers, setTimers] = useState<Record<string, TimeLeft>>({});
  const { user } = useAuth();
  const navigate = useNavigate();

  // Initialize timers
  useEffect(() => {
    if (!products) return;
    const initialTimers: Record<string, TimeLeft> = {};
    products.forEach((p) => {
      if (p.flashSaleEndTime) {
        const diff = new Date(p.flashSaleEndTime).getTime() - new Date().getTime();
        initialTimers[p._id] = getTimeLeft(diff);
      }
    });
    setTimers(initialTimers);
  }, [products]);

  // Countdown interval
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prev) => {
        const updated: Record<string, TimeLeft> = {};
        for (const id in prev) {
          const product = products?.find((p) => p._id === id);
          if (!product?.flashSaleEndTime) continue;
          const diff = new Date(product.flashSaleEndTime).getTime() - new Date().getTime();
          updated[id] = getTimeLeft(diff);
        }
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [products]);

  const getTimeLeft = (ms: number): TimeLeft => {
    if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    const days = Math.floor(ms / (1000 * 60 * 60 * 24));
    const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const seconds = Math.floor((ms / 1000) % 60);
    return { days, hours, minutes, seconds };
  };

  const nextProducts = () => {
    if (products && currentIndex < products.length - 4) setCurrentIndex(currentIndex + 1);
  };
  const prevProducts = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const renderStars = (rating: number, reviews: number) => (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-sm ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
      ))}
      <span className="text-gray-500 text-sm ml-1">({reviews})</span>
    </div>
  );

 
const handleAddToCart = () => {
  if (!user) {
    navigate("/login");
    return;
  }
  // Add product to cart logic here
};
  if (loading) return <div className="max-w-7xl mx-auto p-2 md:p-0 mt-10 text-center py-10">Loading products...</div>;
  if (error) return <div className="max-w-7xl mx-auto p-2 md:p-0 mt-10 text-center text-red-500 py-10">{error}</div>;
  if (!products || products.length === 0) return <div className="max-w-7xl mx-auto p-2 md:p-0 mt-10 text-center py-10">No products available</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-20 ">
          {/* Title Section */}
          <div className="flex items-center gap-4">
            <div className="w-5 h-10 bg-red-500 rounded"></div>
            <div>
              <div className="text-red-500 font-semibold text-base mb-3 mt-10">Today's</div>
              <h2 className="text-3xl lg:text-4xl font-bold mt-5">Flash Sales</h2>
            </div>
          </div>
          
          {/* Single Unified Timer */}
          {products[0] && timers[products[0]._id] && (
            <div className="flex items-center gap-2 lg:gap-3 mt-[55px]">
              <div className="flex flex-col items-center ">
                <span className="text-xs font-medium mb-2">Days</span>
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-3xl shadow-sm">
                  {String(timers[products[0]._id].days).padStart(2,'0')}
                </div>
              </div>
              <span className="text-3xl font-bold text-red-500 pb-2">:</span>
              <div className="flex flex-col items-center">
                <span className="text-xs font-medium mb-2">Hours</span>
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-3xl shadow-sm">
                  {String(timers[products[0]._id].hours).padStart(2,'0')}
                </div>
              </div>
              <span className="text-3xl font-bold text-red-500 pb-2">:</span>
              <div className="flex flex-col items-center">
                <span className="text-xs font-medium mb-2">Minutes</span>
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-3xl shadow-sm">
                  {String(timers[products[0]._id].minutes).padStart(2,'0')}
                </div>
              </div>
              <span className="text-3xl font-bold text-red-500 pb-2">:</span>
              <div className="flex flex-col items-center">
                <span className="text-xs font-medium mb-2">Seconds</span>
                <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-3xl shadow-sm">
                  {String(timers[products[0]._id].seconds).padStart(2,'0')}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex space-x-2">
          <button 
            onClick={prevProducts} 
            disabled={currentIndex === 0} 
            className="w-11 h-11 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextProducts} 
            disabled={currentIndex >= products.length - 4} 
            className="w-11 h-11 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="overflow-hidden mb-10">
        <div 
          className="flex transition-transform duration-500 ease-in-out" 
          style={{ transform: `translateX(-${currentIndex * 25}%)` }}
        >
          {products.map((product) => (
            <div key={product._id} className="w-full sm:w-1/2 lg:w-1/4 flex-shrink-0 px-2">
              <Link to={`/productdetails/${product._id}`}>
                <div className="bg-white border border-gray-200 rounded group relative hover:shadow-lg transition-shadow">
                  {/* Product Image Container */}
                  <div className="relative bg-gray-50 rounded-t p-8 h-64 flex items-center justify-center overflow-hidden">
                    {/* Discount Badge */}
                    {product.discount && (
                      <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                        -{product.discount}%
                      </span>
                    )}
                    
                    {/* Action Buttons */}
                    <div className="absolute top-3 right-3 flex flex-col space-y-2">
                      <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition shadow-md">
                        <Heart className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition shadow-md">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Product Image */}
                    <img 
                      src={product.images?.[0] || "/placeholder.png"} 
                      alt={product.name} 
                      className="max-h-full max-w-full object-contain"
                    />
                    
                    {/* Add to Cart Button - appears on hover */}
                    <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                      onClick={handleAddToCart}
                      className="w-full bg-black text-white py-2 font-medium text-sm z-10">
                        Add To Cart
                      </button>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-4">
                    <h3 className="font-medium mb-2 text-base">{product.name}</h3>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-red-500 font-semibold text-lg">${product.price}</span>
                      {product.discount && (
                        <span className="text-white text-sm bg-green-600 py-1 px-2 rounded">{product.discount}%</span>
                      )}
                    </div>
                    {renderStars(product.rating, product.rating || 0)}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* View All Products Button */}
      <div className="text-center mb-16">
        <Link to="/products">
          <button className="bg-red-500 hover:bg-red-600 text-white font-medium px-12 py-4 rounded transition">
            View All Products
          </button>
        </Link>
      </div>

      {/* Divider */}
      <div className="w-full border-t border-gray-200"></div>
    </div>
  );
};

export default Section2;