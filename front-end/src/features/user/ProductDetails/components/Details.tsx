import { useState } from 'react';
import { Heart, Truck, RotateCcw } from 'lucide-react';
import { useParams } from "react-router-dom";
import { products } from "../../Dummydata.ts/Products";
import BackButton from '../../../../components/common/BackButton';

const Details = () => {
  const [quantity, setQuantity] = useState(2);
  const [isFavorite, setIsFavorite] = useState(false);
  const { id } = useParams();

  const product = products.find((p) => p.id === Number(id));


  const handleQuantityChange = (type:any) => {
    if (type === 'increment') {
      setQuantity(prev => prev + 1);
    } else if (type === 'decrement' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };
 if (!product) {
    return (
      <div className="max-w-7xl mx-auto py-12 px-4 text-center text-gray-600">
        <h2 className="text-2xl font-semibold mb-2">Product Not Found</h2>
        <p>The product you’re looking for doesn’t exist.</p>
      </div>
    );
  }
  return (
     <div className="max-w-7xl mx-auto  py-4 sm:py-4 px-2 md:px-0">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
       <div>
        <BackButton/>
       </div>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side - Images */}
          <div className="flex gap-4">
            {/* Thumbnail Column */}
            <div className="flex flex-col gap-4 mt-4">
               {[product.image, product.image, product.image, product.image].map((thumb, i) => (
                <div 
                  key={i}
                  className="w-24 h-24 bg-gray-50  overflow-hidden cursor-pointer hover:opacity-75 transition"
                >
                  <img 
                    src={thumb} 
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1   overflow-hidden">
             <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />
            </div>
          </div>

          {/* Right Side - Product Info */}
          <div>
            <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex text-yellow-400">
                {[...Array(4)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
                <span className="text-gray-300">★</span>
              </div>
              <span className="text-sm text-gray-500">(150 Reviews)</span>
            </div>

            {/* Price */}
            <div className="text-2xl font-medium mb-4">$192.00</div>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-6 pb-6 border-b">
              PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.
            </p>

            {/* Colours */}
            <div className="mb-6">
              <div className="text-sm mb-3">
                <span>Colours:</span>
              </div>
             
            </div>

           
            {/* Quantity and Buy Now */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b">
              {/* Quantity Selector */}
              <div className="flex items-center border border-gray-300 rounded">
                <button
                  onClick={() => handleQuantityChange('decrement')}
                  className="w-10 h-12 flex items-center justify-center hover:bg-gray-50 text-xl"
                >
                  −
                </button>
                <div className="w-16 h-12 flex items-center justify-center border-x border-gray-300 font-medium">
                  {quantity}
                </div>
                <button
                  onClick={() => handleQuantityChange('increment')}
                  className="w-10 h-12 flex items-center justify-center bg-red-500 text-white hover:bg-red-600 text-xl rounded-r"
                >
                  +
                </button>
              </div>

              {/* Buy Now Button */}
              <button className="flex-1 h-12 border-2 border-gray-900 text-gray-900 rounded hover:bg-gray-900 hover:text-white font-medium transition">
                Add To Cart
              </button>
              <button className="flex-1 h-12 bg-red-500 text-white rounded hover:bg-red-600 font-medium">
                Buy Now
              </button>

              {/* Favorite Button */}
              <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50"
              >
                <Heart 
                  size={20} 
                  className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                />
              </button>
            </div>

            {/* Delivery Info */}
            <div className="space-y-4">
              {/* Free Delivery */}
              <div className="flex gap-4 p-4 border border-gray-500 rounded w-full md:w-1/2">
                <div className="flex-shrink-0">
                  <Truck size={24} className="text-gray-900" />
                </div>
                <div>
                  <div className="font-medium mb-1">Free Delivery</div>
                  <div className="text-sm text-gray-600 underline">
                    Enter your postal code for Delivery Availability
                  </div>
                </div>
              </div>

              {/* Return Delivery */}
              <div className="flex gap-4 p-4 border border-gray-500 rounded w-full md:w-1/2">
                <div className="flex-shrink-0">
                  <RotateCcw size={24} className="text-gray-900" />
                </div>
                <div>
                  <div className="font-medium mb-1">Return Delivery</div>
                  <div className="text-sm text-gray-600">
                    Free 30 Days Delivery Returns. <span className="underline">Details</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;