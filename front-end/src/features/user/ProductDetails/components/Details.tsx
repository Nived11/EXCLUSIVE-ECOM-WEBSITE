import { useState } from 'react';
import { Heart, Truck, RotateCcw } from 'lucide-react';
import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from '../hooks/useProducts';
import BackButton from '../../../../components/common/BackButton';
import { useDispatch } from "react-redux";
import { useAuth } from "../../../../context/AuthContext";
import { addToCart, fetchCart } from "../../../../store/cartSlice";
import type { AppDispatch } from "../../../../store";

const Details = () => {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loadingCart, setLoadingCart] = useState(false); // Loading state for add to cart

  const { id } = useParams();
  const { product, loading, error } = useProduct(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Quantity handlers
  const handleQuantityChange = (type: "increment" | "decrement") => {
    setQuantity(prev => {
      if (type === "increment") return prev + 1;
      if (type === "decrement" && prev > 1) return prev - 1;
      return prev;
    });
  };

  // Add product to cart
  const handleAddToCart = async () => {
    if (!user || !product) {
      navigate("/login");
      return;
    }

    setLoadingCart(true);
    try {
      await dispatch(addToCart({ productId: product._id, quantity })).unwrap(); // Redux async thunk
      dispatch(fetchCart()); // refresh cart in Redux
      alert("Product added to cart!");
    } catch (err) {
      console.error(err);
      alert("Failed to add product to cart.");
    } finally {
      setLoadingCart(false);
    }
  };

  // Buy Now (add to cart then redirect)
  const handleBuyNow = async () => {
    if (!user || !product) {
      navigate("/login");
      return;
    }

    setLoadingCart(true);
    try {
      await dispatch(addToCart({ productId: product._id, quantity })).unwrap();
      dispatch(fetchCart());
      navigate("/checkout");
    } catch (err) {
      console.error(err);
      alert("Failed to proceed with checkout.");
    } finally {
      setLoadingCart(false);
    }
  };

  // UI States
  if (loading) return <div className="max-w-7xl mx-auto py-12 text-center text-gray-500">Loading product details...</div>;
  if (error) return <div className="max-w-7xl mx-auto py-12 text-center text-red-500">{error}</div>;
  if (!product) return (
    <div className="max-w-7xl mx-auto py-12 text-center text-gray-600">
      <h2 className="text-2xl font-semibold mb-2">Product Not Found</h2>
      <p>The product you’re looking for doesn’t exist.</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-4 px-2 md:px-0">
      <div className="max-w-7xl mx-auto">
        <BackButton />
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Left Side - Images */}
          <div className="flex gap-4">
            <div className="flex flex-col gap-4 mt-4">
              {product.images.map((thumb, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedImage(thumb)}
                  className="w-24 h-24 bg-gray-50 overflow-hidden cursor-pointer hover:opacity-75 transition"
                >
                  <img
                    src={thumb}
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={selectedImage || product.images[0]}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right Side - Product Info */}
          <div>
            <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex text-yellow-400">
                {[...Array(4)].map((_, i) => <span key={i}>★</span>)}
                <span className="text-gray-300">★</span>
              </div>
              <span className="text-sm text-gray-500">(150 Reviews)</span>
            </div>
            <div className="text-2xl font-medium mb-4">${product.price}</div>
            <p className="text-sm text-gray-600 mb-6 pb-6 border-b">{product.description}</p>

            <div className="flex items-center gap-4 mb-6 pb-6 border-b">
              <div className="flex items-center border border-gray-300 rounded">
                <button
                  onClick={() => handleQuantityChange('decrement')}
                  className="w-10 h-12 flex items-center justify-center text-black hover:text-white hover:bg-red-600 text-xl rounded-l"
                >−</button>
                <div className="w-16 h-12 flex items-center justify-center border-x border-gray-300 font-medium">{quantity}</div>
                <button
                  onClick={() => handleQuantityChange('increment')}
                  className="w-10 h-12 flex items-center justify-center text-black hover:bg-red-600 hover:text-white text-xl rounded-r"
                >+</button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={loadingCart}
                className="flex-1 h-12 border-2 border-gray-900 text-gray-900 rounded hover:bg-gray-900 hover:text-white font-medium transition"
              >
                {loadingCart ? "Adding..." : "Add To Cart"}
              </button>

              <button 
                onClick={handleBuyNow}
                className="flex-1 h-12 bg-red-500 text-white rounded hover:bg-red-600 font-medium"
              >
                Buy Now
              </button>

              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50"
              >
                <Heart size={20} className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 p-4 border border-gray-500 rounded w-full md:w-1/2">
                <Truck size={24} className="text-gray-900" />
                <div>
                  <div className="font-medium mb-1">Free Delivery</div>
                  <div className="text-sm text-gray-600 underline">Enter your postal code for Delivery Availability</div>
                </div>
              </div>
              <div className="flex gap-4 p-4 border border-gray-500 rounded w-full md:w-1/2">
                <RotateCcw size={24} className="text-gray-900" />
                <div>
                  <div className="font-medium mb-1">Return Delivery</div>
                  <div className="text-sm text-gray-600">Free 30 Days Delivery Returns. <span className="underline">Details</span></div>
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
