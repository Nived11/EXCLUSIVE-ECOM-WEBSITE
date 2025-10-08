import { ShoppingCart, Eye, } from 'lucide-react';
import { useState } from 'react';

const Suggestionitems=()=>{
     const [justForYouItems] = useState([
    {
      id: 5,
      name: 'ASUS FHD Gaming Laptop',
      price: 960,
      originalPrice: 1160,
      discount: 35,
      rating: 5,
      reviews: 65,
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      name: 'IPS LCD Gaming Monitor',
      price: 1160,
      originalPrice: null,
      discount: null,
      rating: 5,
      reviews: 65,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop'
    },
    {
      id: 7,
      name: 'HAVIT HV-G92 Gamepad',
      price: 560,
      originalPrice: null,
      discount: null,
      rating: 5,
      reviews: 65,
      isNew: true,
      image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=300&fit=crop'
    },
    {
      id: 8,
      name: 'AK-900 Wired Keyboard',
      price: 200,
      originalPrice: null,
      discount: null,
      rating: 5,
      reviews: 65,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop'
    }
  ]);
    return(
       <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-10 bg-red-500 rounded"></div>
            <h2 className="text-xl font-medium">Just For You</h2>
          </div>
          <button className="px-8 py-3 border-2 border-gray-800 text-gray-800 rounded hover:bg-red-500 hover:border-red-500 hover:text-white transition font-medium">
            See All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {justForYouItems.map((item) => (
            <div key={item.id} className="group relative bg-gray-100 rounded overflow-hidden">
              {/* Discount Badge */}
              {item.discount && (
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded z-10">
                  -{item.discount}%
                </div>
              )}

              {/* New Badge */}
              {item.isNew && (
                <div className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded z-10">
                  NEW
                </div>
              )}

              {/* Eye Icon */}
              <button className="absolute top-3 right-3 bg-white rounded-full p-2 hover:bg-red-500 hover:text-white transition z-10">
                <Eye className="w-4 h-4" />
              </button>

              {/* Product Image */}
              <div className="aspect-square flex items-center justify-center p-8 bg-gray-100 relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Add to Cart Button */}
              <button className="w-full bg-black text-white py-2 flex items-center justify-center gap-2 hover:bg-gray-800 transition">
                <ShoppingCart className="w-4 h-4" />
                Add To Cart
              </button>

              {/* Product Info */}
              <div className="p-3 bg-white">
                <h3 className="font-medium text-sm mb-2">{item.name}</h3>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-red-500 font-medium">${item.price}</span>
                  {item.originalPrice && (
                    <span className="text-gray-400 line-through text-sm">
                      ${item.originalPrice}
                    </span>
                  )}
                </div>
                {/* Star Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 fill-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-gray-500 text-sm">({item.reviews})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
}

export default Suggestionitems