import { ShoppingCart, Trash2 } from 'lucide-react';
import { useState } from 'react';

const Wishlistitems=()=>{
    const [wishlistItems] = useState([
        {
          id: 1,
          name: 'Gucci duffle bag',
          price: 960,
          originalPrice: 1160,
          discount: 35,
          image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop'
        },
        {
          id: 2,
          name: 'RGB liquid CPU Cooler',
          price: 1960,
          originalPrice: null,
          discount: null,
          image: 'https://images.unsplash.com/photo-1591238372338-6ad48e5a1d5e?w=400&h=300&fit=crop'
        },
        {
          id: 3,
          name: 'GP11 Shooter USB Gamepad',
          price: 660,
          originalPrice: null,
          discount: null,
          image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop'
        },
        {
          id: 4,
          name: 'Quilted Satin Jacket',
          price: 760,
          originalPrice: null,
          discount: null,
          image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop'
        },
        
      ]);
    return(
        <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-medium">Wishlist (4)</h2>
          <button className="px-8 py-3 border-2 border-gray-800 text-gray-800 rounded hover:bg-red-500 hover:text-white hover:border-red-500 transition font-medium">
            Move All To Bag
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div key={item.id} className="group relative bg-gray-100 rounded overflow-hidden">
              {/* Discount Badge */}
              {item.discount && (
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded z-10">
                  -{item.discount}%
                </div>
              )}

              {/* Delete Icon */}
              <button className="absolute top-3 right-3 bg-white rounded-full p-2 hover:bg-red-500 hover:text-white transition z-10">
                <Trash2 className="w-4 h-4" />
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
                <div className="flex items-center gap-3">
                  <span className="text-red-500 font-medium">${item.price}</span>
                  {item.originalPrice && (
                    <span className="text-gray-400 line-through text-sm">
                      ${item.originalPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    )
}

export default Wishlistitems