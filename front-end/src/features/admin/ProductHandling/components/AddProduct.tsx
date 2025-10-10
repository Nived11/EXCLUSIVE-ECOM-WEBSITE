import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import ImageUpload from "../components/ImageUpload";
import { useAddProduct } from "../hooks/addProducts";
import { toast } from "react-hot-toast";

const AddProduct = () => {
  const navigate = useNavigate();
  const {
    formData,
    loading,
    error,
    handleInputChange,
    setImages,
    submitProduct,
  } = useAddProduct();

  const categories = [
    "Women's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty",
  ];

   const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const result = await submitProduct();

  if (result.success) {
      toast.success("Product created successfully!");
      navigate("/admin/products");
  }
};


  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/admin/products")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition"
        >
          <ArrowLeft size={20} />
          Back to Products
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Add New Product</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="max-w-4xl bg-white rounded-lg shadow p-6">
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <div className="space-y-6">
          {/* Product Images */}
            <ImageUpload images={formData.images} setImages={setImages} maxImages={5} />

          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter product name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Price and Discount */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price ($) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Discount (%)
              </label>
              <input
                type="number"
                name="discount"
                value={formData.discount}
                onChange={handleInputChange}
                placeholder="0"
                min="0"
                max="100"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>
          </div>

          {/* Quantity and Rating */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="0"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating (0-5)
              </label>
              <input
                type="number"
                name="rating"
                value={formData.rating}
                onChange={handleInputChange}
                placeholder="0"
                min="0"
                max="5"
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description"
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
          </div>

          {/* Product Flags */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Product Settings</h3>
            
            <div className="space-y-4">
              {/* Featured Product */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-red-500 border-gray-300 rounded focus:ring-red-400"
                />
                <div>
                  <span className="font-medium text-gray-700">Featured Product</span>
                  <p className="text-sm text-gray-500">Show in "Explore Our Products" section</p>
                </div>
              </label>

              {/* Flash Sale */}
              <div>
                <label className="flex items-center gap-3 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    name="isFlashSale"
                    checked={formData.isFlashSale}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-red-500 border-gray-300 rounded focus:ring-red-400"
                  />
                  <div>
                    <span className="font-medium text-gray-700">Flash Sale</span>
                    <p className="text-sm text-gray-500">Add to flash sales with countdown timer</p>
                  </div>
                </label>
                
                {formData.isFlashSale && (
                  <div className="ml-8">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Flash Sale End Time
                    </label>
                    <input
      type="datetime-local"
      name="flashSaleEndTime"
      value={formData.flashSaleEndTime} 
      onChange={handleInputChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
    />

                  </div>
                )}
              </div>

              {/* Special Offer */}
              <div>
                <label className="flex items-center gap-3 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    name="isSpecialOffer"
                    checked={formData.isSpecialOffer}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-red-500 border-gray-300 rounded focus:ring-red-400"
                  />
                  <div>
                    <span className="font-medium text-gray-700">Special Offer</span>
                    <p className="text-sm text-gray-500">Limited quantity deal</p>
                  </div>
                </label>
                
                {formData.isSpecialOffer && (
                  <div className="ml-8">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Offer Limit (Max sales count)
                    </label>
                    <input
                      type="number"
                      name="specialOfferLimit"
                      value={formData.specialOfferLimit}
                      onChange={handleInputChange}
                      placeholder="e.g., 100"
                      min="0"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4 pt-6 border-t">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-md font-medium transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Create Product
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin/products")}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;