import { Heart, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const Section2 = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56,
  });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const products = [
    {
      id: 1,
      name: 'HAVIT HV-G92 Gamepad',
      image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&q=80',
      price: 120,
      originalPrice: 160,
      discount: 40,
      rating: 5,
      reviews: 88,
    },
    {
      id: 2,
      name: 'AK-900 Wired Keyboard',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80',
      price: 960,
      originalPrice: 1160,
      discount: 35,
      rating: 4,
      reviews: 75,
    },
    {
      id: 3,
      name: 'IPS LCD Gaming Monitor',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80',
      price: 370,
      originalPrice: 400,
      discount: 30,
      rating: 5,
      reviews: 99,
    },
    {
      id: 4,
      name: 'S-Series Comfort Chair',
      image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&q=80',
      price: 375,
      originalPrice: 400,
      discount: 25,
      rating: 5,
      reviews: 99,
    },
    {
      id: 5,
      name: 'S-Series Comfort Chair',
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80',
      price: 375,
      originalPrice: 400,
      discount: 25,
      rating: 5,
      reviews: 99,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProducts = () => {
    if (currentIndex < products.length - 4) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevProducts = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const renderStars = (rating:any   ) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-sm ${
          i < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="max-w-7xl mx-auto  p-2 md:p-0 mt-10 ">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-4 h-8 bg-red-500 rounded"></div>
          <span className="text-red-500 font-semibold">Today's</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
            <h2 className="text-3xl lg:text-4xl font-bold">Flash Sales</h2>
            
            {/* Countdown Timer */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-1">Days</div>
                <div className="text-2xl sm:text-3xl font-bold">
                  {String(timeLeft.days).padStart(2, '0')}
                </div>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-red-500 mb-2">:</span>
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-1">Hours</div>
                <div className="text-2xl sm:text-3xl font-bold">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-red-500 mb-2">:</span>
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-1">Minutes</div>
                <div className="text-2xl sm:text-3xl font-bold">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-red-500 mb-2">:</span>
              <div className="text-center">
                <div className="text-xs text-gray-600 mb-1">Seconds</div>
                <div className="text-2xl sm:text-3xl font-bold">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex space-x-2">
            <button
              onClick={prevProducts}
              disabled={currentIndex === 0}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextProducts}
              disabled={currentIndex >= products.length - 4}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="overflow-hidden mb-8 max-w">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 25}%)` }}
        >
          {products.map((product) => (
            <div key={product.id} className="w-full sm:w-1/2 lg:w-1/4 flex-shrink-0 px-2">
              <div className="bg-gray-50 rounded-lg group relative">
                {/* Product Image Container */}
                <div className="relative bg-gray-100 rounded-t-lg p-8 h-64 flex items-center justify-center overflow-hidden">
                  {/* Discount Badge */}
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded">
                    -{product.discount}%
                  </span>

                  {/* Action Icons */}
                  <div className="absolute top-3 right-3 flex flex-col space-y-2">
                    <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition shadow">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition shadow">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Product Image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain"
                  />

                  {/* Add to Cart Button */}
                  <button className="absolute bottom-0 left-0 right-0 bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Add To Cart
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="font-semibold mb-2 text-sm lg:text-base">{product.name}</h3>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-red-500 font-semibold">${product.price}</span>
                    <span className="text-gray-400 line-through text-sm">
                      ${product.originalPrice}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex">{renderStars(product.rating)}</div>
                    <span className="text-gray-500 text-sm">({product.reviews})</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View All Products Button */}
      <div className="text-center">
        <button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded transition">
          View All Products
        </button>
      </div>
      <div className='w-full border border-gray-300 mt-20 '></div>
    </div>
  );
};

export default Section2;