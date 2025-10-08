import { useState } from 'react';
import BackButton from '../../components/common/BackButton';
// import { useNavigate } from 'react-router-dom';

const Checkout = () => {

  const [formData, setFormData] = useState({
    firstName: '',
    companyName: '',
    streetAddress: '',
    apartment: '',
    townCity: '',
    phoneNumber: '',
    emailAddress: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('bank');
  const [saveInfo, setSaveInfo] = useState(true);
  const [couponCode, setCouponCode] = useState('');

  const orderItems = [
    { id: 1, name: 'LCD Monitor', price: 650, image: '🎮' },
    { id: 2, name: 'HI Gamepad', price: 1100, image: '🖥️' }
  ];

  const subtotal = 1750;
  const shipping = 0;
  const total = 1750;

  const handleInputChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = () => {
    console.log('Order placed:', { formData, paymentMethod, saveInfo });
  };



  return (
    <div className="mb-20 bg-white p-4 md:p-8 ">
     
   
      <div className="max-w-7xl mx-auto">
         <div className="flex justify-between items-center mb-4">
      <BackButton/>
    </div>
        <h1 className="text-4xl font-medium mb-12">Billing Details</h1>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Form */}
          <div className="space-y-6">
            {/* First Name */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                First Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Street Address */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Street Address<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="streetAddress"
                value={formData.streetAddress}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Apartment */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Apartment, floor, etc. (optional)
              </label>
              <input
                type="text"
                name="apartment"
                value={formData.apartment}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Town/City */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Town/City<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="townCity"
                value={formData.townCity}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Phone Number<span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                Email Address<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="emailAddress"
                value={formData.emailAddress}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Save Info Checkbox */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="saveInfo"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
                className="w-5 h-5 accent-red-500 cursor-pointer"
              />
              <label htmlFor="saveInfo" className="text-sm text-gray-700 cursor-pointer">
                Save this information for faster check-out next time
              </label>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div>
            {/* Order Items */}
            <div className="space-y-6 mb-8">
              {orderItems.map(item => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-100 rounded flex items-center justify-center text-2xl">
                      {item.image}
                    </div>
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">${item.price}</span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-4 pb-6 border-b">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping:</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between text-sm font-medium">
                <span>Total:</span>
                <span>${total}</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    id="bank"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 accent-black cursor-pointer"
                  />
                  <label htmlFor="bank" className="text-sm cursor-pointer">Bank</label>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-5 bg-pink-600 rounded-sm flex items-center justify-center text-white text-xs font-bold">bK</div>
                  <div className="w-8 h-5 bg-blue-900 rounded-sm flex items-center justify-center text-white text-xs font-bold">V</div>
                  <div className="w-8 h-5 bg-gradient-to-r from-red-600 to-orange-500 rounded-sm"></div>
                  <div className="w-8 h-5 bg-orange-500 rounded-sm flex items-center justify-center text-white text-xs font-bold">N</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  id="cod"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 accent-black cursor-pointer"
                />
                <label htmlFor="cod" className="text-sm cursor-pointer">Cash on delivery</label>
              </div>
            </div>

            {/* Coupon Code */}
            <div className="mt-8 flex gap-4">
              <input
                type="text"
                placeholder="Coupon Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="button"
                className="px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600 whitespace-nowrap text-sm"
              >
                Apply Coupon
              </button>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              className="w-full mt-6 px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
