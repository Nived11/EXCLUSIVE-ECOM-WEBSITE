import { Heart, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const Section5 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const products = [
    {
      id: 1,
      name: 'Breed Dry Dog Food',
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&q=80',
      price: 100,
      rating: 3,
      reviews: 35,
      colors: null,
      badge: null,
    },
    {
      id: 2,
      name: 'CANON EOS DSLR Camera',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80',
      price: 360,
      rating: 4,
      reviews: 95,
      colors: null,
      badge: null,
    },
    {
      id: 3,
      name: 'ASUS FHD Gaming Laptop',
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&q=80',
      price: 700,
      rating: 5,
      reviews: 325,
      colors: null,
      badge: null,
    },
    {
      id: 4,
      name: 'Curology Product Set',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&q=80',
      price: 500,
      rating: 4,
      reviews: 145,
      colors: null,
      badge: null,
    },
    {
      id: 5,
      name: 'Kids Electric Car',
      image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=400&q=80',
      price: 960,
      rating: 5,
      reviews: 65,
      colors: ['#DB4444', '#DC143C'],
      badge: 'NEW',
    },
    {
      id: 6,
      name: 'Jr. Zoom Soccer Cleats',
      image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=400&q=80',
      price: 1160,
      rating: 5,
      reviews: 35,
      colors: ['#EEFF61', '#DB4444'],
      badge: null,
    },
    {
      id: 7,
      name: 'GP11 Shooter USB Gamepad',
      image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&q=80',
      price: 660,
      rating: 4.5,
      reviews: 55,
      colors: ['#000000', '#DB4444'],
      badge: 'NEW',
    },
    {
      id: 8,
      name: 'Quilted Satin Jacket',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
      price: 660,
      rating: 4.5,
      reviews: 55,
      colors: ['#184A48', '#DB4444'],
      badge: null,
    },
  ];

  const itemsPerPage = 8; // 2 rows × 4 columns = 8 items
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const nextProducts = () => {
    if (currentIndex < totalPages - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevProducts = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const renderStars = (rating:any) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(
          <span key={i} className="text-yellow-400 text-sm">
            ★
          </span>
        );
      } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
        stars.push(
          <span key={i} className="text-yellow-400 text-sm">
            ★
          </span>
        );
      } else {
        stars.push(
          <span key={i} className="text-gray-300 text-sm">
            ★
          </span>
        );
      }
    }
    return stars;
  };

  const visibleProducts = products.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
        <div className="max-w-7xl mx-auto  p-2 md:p-0 mt-10 ">

      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-4 h-8 bg-red-500 rounded"></div>
          <span className="text-red-500 font-semibold">Our Products</span>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-3xl lg:text-4xl font-bold">Explore Our Products</h2>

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
              disabled={currentIndex >= totalPages - 1}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid - 2 Rows */}
      <div className="mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <div key={product.id} className="bg-gray-50 rounded-lg group relative">
              {/* Product Image Container */}
              <div className="relative bg-gray-100 rounded-t-lg p-8 h-64 flex items-center justify-center overflow-hidden">
                {/* Badge */}
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded">
                    {product.badge}
                  </span>
                )}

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
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex">{renderStars(product.rating)}</div>
                  <span className="text-gray-500 text-sm">({product.reviews})</span>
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

      {/* Bottom Border */}
      <div className="w-full border-t border-gray-300 mt-12"></div>
    </div>
  );
};

export default Section5;