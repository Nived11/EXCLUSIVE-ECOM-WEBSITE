import { Heart, Eye } from 'lucide-react';

const Section4 = () => {
  const products = [
    {
      id: 1,
      name: 'The north coat',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
      price: 260,
      originalPrice: 360,
      rating: 5,
      reviews: 65,
    },
    {
      id: 2,
      name: 'Gucci duffle bag',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80',
      price: 960,
      originalPrice: 1160,
      rating: 4.5,
      reviews: 65,
    },
    {
      id: 3,
      name: 'RGB liquid CPU Cooler',
      image: 'https://images.unsplash.com/photo-1591238371857-e1c1d2d82f6d?w=400&q=80',
      price: 160,
      originalPrice: 170,
      rating: 4.5,
      reviews: 65,
    },
    {
      id: 4,
      name: 'Small BookSelf',
      image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&q=80',
      price: 360,
      originalPrice: null,
      rating: 5,
      reviews: 65,
    },
  ];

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

  return (
     <div className="max-w-7xl mx-auto  p-2 md:p-0 mt-10 ">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-4 h-8 bg-red-500 rounded"></div>
          <span className="text-red-500 font-semibold">This Month</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-3xl lg:text-4xl font-bold">Best Selling Products</h2>

          {/* View All Button */}
          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded transition w-fit">
            View All
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {products.map((product) => (
          <div key={product.id} className="bg-gray-50 rounded-lg group relative">
            {/* Product Image Container */}
            <div className="relative bg-gray-100 rounded-t-lg p-8 h-64 flex items-center justify-center overflow-hidden">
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
                {product.originalPrice && (
                  <span className="text-gray-400 line-through text-sm">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex">{renderStars(product.rating)}</div>
                <span className="text-gray-500 text-sm">({product.reviews})</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Border */}
      <div className="w-full border-t border-gray-300 mt-12"></div>
    </div>
  );
};

export default Section4;