// src/features/cart/pages/CartList.tsx
import { Trash2 } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../../../components/common/BackButton";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../../../store";
import { useAuth } from "../../../../context/AuthContext";
import {
  fetchCart,
  updateCartItem,
  removeCartItem,
  clearCart
} from "../../../../store/cartSlice";

const CartList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useAuth();

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const loading = useSelector((state: RootState) => state.cart.loading);
  const error = useSelector((state: RootState) => state.cart.error);

useEffect(() => {
  if (user) {
    dispatch(fetchCart());
  }
}, [dispatch, user]);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    dispatch(updateCartItem({ productId, quantity: newQuantity }));
  };

  const handleQuantityInput = (productId: string, value: string) => {
    const numValue = parseInt(value) || 0;
    if (numValue >= 1) handleQuantityChange(productId, numValue);
  };

  const handleRemove = (productId: string) => {
    dispatch(removeCartItem(productId));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  const subtotal =
    cartItems?.reduce(
      (sum, item) => sum + (item.productId?.price || 0) * item.quantity,
      0
    ) || 0;
  const shipping = 0;
  const total = subtotal + shipping;

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading cart...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500">{error}</p>
      </div>
    );

  if (!cartItems || cartItems.length === 0)
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-600">
        <BackButton />
        <p className="mt-4 text-lg">Your cart is empty.</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <BackButton />

        {/* Cart Table */}
        <div className="mb-8 mt-4">
          <div className="grid grid-cols-12 gap-4 pb-4 border-b text-sm font-medium mb-4">
            <div className="col-span-5">Product</div>
            <div className="col-span-3 text-center">Price</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-1 text-right">Subtotal</div>
          </div>

          {cartItems.map((item) => {
            const product = item.productId;
            if (!product) return null; // safety check
            return (
              <div
                key={product._id}
                className="grid grid-cols-12 gap-4 items-center py-6 border-b"
              >
                {/* Product */}
                <div className="col-span-5 flex items-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-3xl overflow-hidden">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        "🛍️"
                      )}
                    </div>
                    <button
                      onClick={() => handleRemove(product._id)}
                      className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                  <span className="font-medium">{product.name}</span>
                </div>

                {/* Price */}
                <div className="col-span-3 text-center font-medium">
                  ${product.price}
                </div>

                {/* Quantity */}
                <div className="col-span-3 flex justify-center">
                  <div className="inline-flex items-center border border-gray-300 rounded">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityInput(product._id, e.target.value)
                      }
                      className="w-16 text-center py-2 text-sm appearance-none"
                      style={{ MozAppearance: "textfield" }}
                    />
                    <div className="flex flex-col border-l border-gray-300">
                      <button
                        onClick={() =>
                          handleQuantityChange(product._id, item.quantity + 1)
                        }
                        className="px-2 py-1 hover:bg-gray-100 border-b border-gray-300"
                      >
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                          <path d="M5 0L9.33 6H0.67L5 0Z" fill="currentColor" />
                        </svg>
                      </button>
                      <button
                        onClick={() =>
                          handleQuantityChange(product._id, item.quantity - 1)
                        }
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                          <path d="M5 6L0.67 0H9.33L5 6Z" fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Subtotal */}
                <div className="col-span-1 text-right font-medium">
                  ${product.price * item.quantity}
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex justify-between mb-8">
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 border border-gray-300 rounded hover:bg-gray-50"
          >
            Return to Shop
          </button>
          <button
            onClick={handleClearCart}
            className="px-8 py-3 border border-gray-300 rounded hover:bg-gray-50"
          >
            Clear Cart
          </button>
        </div>

        {/* Cart Total */}
        <div className="border-2 border-black rounded p-6 max-w-md ml-auto">
          <h2 className="text-xl font-medium mb-6">Cart Total</h2>

          <div className="space-y-4">
            <div className="flex justify-between pb-4 border-b">
              <span>Subtotal:</span>
              <span className="font-medium">${subtotal}</span>
            </div>

            <div className="flex justify-between pb-4 border-b">
              <span>Shipping:</span>
              <span className="font-medium">
                {shipping === 0 ? "Free" : `$${shipping}`}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Total:</span>
              <span className="font-medium">${total}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full mt-6 px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartList;
