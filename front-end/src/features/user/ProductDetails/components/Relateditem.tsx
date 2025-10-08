import { useState } from 'react';
import { Heart, Eye } from 'lucide-react';

const RelatedItem = () => {
  const products = [
    {
      id: 1,
      name: 'HAVIT HV-G92 Gamepad',
      image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop',
      price: 120,
      originalPrice: 160,
      discount: '-40%',
      rating: 5,
      reviews: 88
    },
    {
      id: 2,
      name: 'AK-900 Wired Keyboard',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
      price: 960,
      originalPrice: 1160,
      discount: '-35%',
      rating: 4,
      reviews: 75,
      hasAddToCart: true
    },
    {
      id: 3,
      name: 'IPS LCD Gaming Monitor',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop',
      price: 370,
      originalPrice: 400,
      discount: '-30%',
      rating: 5,
      reviews: 99
    },
    {
      id: 4,
      name: 'RGB liquid CPU Cooler',
      image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=400&fit=crop',
      price: 160,
      originalPrice: 170,
      rating: 5,
      reviews: 65
    }
  ];

  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 mt-6">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-5 h-10 bg-red-500 rounded"></div>
        <h2 className="text-2xl font-semibold text-red-500">Related Item</h2>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="group">
            {/* Product Image Container */}
            <div className="relative bg-gray-100 rounded mb-4 overflow-hidden">
              {/* Discount Badge */}
              {product.discount && (
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded">
                  {product.discount}
                </div>
              )}

              {/* Action Icons */}
              <div className="absolute top-3 right-3 flex flex-col gap-2">
                <button 
                  onClick={() => toggleFavorite(product.id)}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition"
                >
                  <Heart 
                    size={18} 
                    className={favorites.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-900'}
                  />
                </button>
                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition">
                  <Eye size={18} className="text-gray-900" />
                </button>
              </div>

              {/* Product Image */}
              <div className="aspect-square p-8 flex items-center justify-center">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Add To Cart Button (overlay - shows on hover) */}
              <div className="absolute bottom-0 left-0 right-0 bg-black text-white text-center py-2 cursor-pointer hover:bg-gray-900 transition opacity-0 group-hover:opacity-100">
                Add To Cart
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h3 className="font-medium mb-2">{product.name}</h3>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-red-500 font-medium">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-gray-400 line-through">${product.originalPrice}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {renderStars(product.rating)}
                <span className="text-sm text-gray-500">({product.reviews})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedItem;