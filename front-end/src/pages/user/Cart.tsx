import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setFromPage, resetFromPage } from '../../slices/navigationslice';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'LCD Monitor', price: 650, quantity: 1, image: '🖥️' },
    { id: 2, name: 'HI Gamepad', price: 550, quantity: 2, image: '🎮' },
  ]);

  const [couponCode, setCouponCode] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ Redux breadcrumb
  const fromPage = useSelector((state: any) => state.breadcrumb.fromPage);

  const handleBreadcrumbClick = () => {
    if (fromPage === 'Home') navigate('/');
    else if (fromPage === 'My Account') navigate('/myaccount');
    else if (fromPage === 'Wishlist') navigate('/wishlist');
    else navigate('/');
    dispatch(resetFromPage());
  };

  // ✅ Cart logic
  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const handleQuantityInput = (id: number, value: string) => {
    const numValue = parseInt(value) || 0;
    if (numValue >= 1) {
      updateQuantity(id, numValue);
    }
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
  dispatch(setFromPage('Cart')); // ✅ store current page in Redux
  navigate('/checkout');
};

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      {/* ✅ Breadcrumb */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="text-sm text-gray-500">
          <span
            onClick={handleBreadcrumbClick}
            className="cursor-pointer hover:text-gray-700"
          >
            {fromPage}
          </span>
          <span className="mx-2">/</span>
          <span className="text-black">Cart</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Cart Table */}
        <div className="mb-8">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 pb-4 border-b text-sm font-medium mb-4">
            <div className="col-span-5">Product</div>
            <div className="col-span-3 text-center">Price</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-1 text-right">Subtotal</div>
          </div>

          {/* Cart Items */}
          {cartItems.map(item => (
            <div key={item.id} className="grid grid-cols-12 gap-4 items-center py-6 border-b">
              {/* Product */}
              <div className="col-span-5 flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-3xl">
                    {item.image}
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                <span className="font-medium">{item.name}</span>
              </div>

              {/* Price */}
              <div className="col-span-3 text-center font-medium">
                ${item.price}
              </div>

              {/* Quantity */}
              <div className="col-span-3 flex justify-center">
                <div className="inline-flex items-center border border-gray-300 rounded">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleQuantityInput(item.id, e.target.value)}
                    className="w-16 text-center py-2 text-sm appearance-none"
                    style={{ MozAppearance: 'textfield' }}
                  />
                  <div className="flex flex-col border-l border-gray-300">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2 py-1 hover:bg-gray-100 border-b border-gray-300"
                    >
                      <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                        <path d="M5 0L9.33 6H0.67L5 0Z" fill="currentColor" />
                      </svg>
                    </button>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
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
                ${item.price * item.quantity}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between mb-8">
          <button className="px-8 py-3 border border-gray-300 rounded hover:bg-gray-50">
            Return to Shop
          </button>
          <button className="px-8 py-3 border border-gray-300 rounded hover:bg-gray-50">
            Update Cart
          </button>
        </div>

        {/* Coupon and Cart Total */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Coupon Section */}
          <div className="flex gap-4 items-start">
            <input
              type="text"
              placeholder="Coupon Code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded text-sm"
            />
            <button className="px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600 whitespace-nowrap text-sm">
              Apply Coupon
            </button>
          </div>

          {/* Cart Total */}
          <div className="border-2 border-black rounded p-6">
            <h2 className="text-xl font-medium mb-6">Cart Total</h2>

            <div className="space-y-4">
              <div className="flex justify-between pb-4 border-b">
                <span>Subtotal:</span>
                <span className="font-medium">${subtotal}</span>
              </div>

              <div className="flex justify-between pb-4 border-b">
                <span>Shipping:</span>
                <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>

              <div className="flex justify-between">
                <span>Total:</span>
                <span className="font-medium">${total}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
             className="w-full mt-6 px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600">
              Proceed to checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
