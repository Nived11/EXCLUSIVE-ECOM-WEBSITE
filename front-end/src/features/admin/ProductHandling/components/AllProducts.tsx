import { useState } from "react";
import { Edit, Trash2, PlusCircle } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const { products, pagination, loading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Filter products by search term
  const filteredProducts = products?.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <button 
         onClick={() => navigate("/admin/addproduct")}
        className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium transition">
          <PlusCircle size={18} />
          Add New Product
        </button>
      </div>

      {/* Search bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-80 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      {/* Loading */}
      {loading && <div className="text-center text-gray-500 py-10">Loading products...</div>}

      {/* Error */}
      {error && <div className="text-center text-red-500 py-10">Error: {error}</div>}

      {/* No products */}
      {!loading && !error && (!filteredProducts || filteredProducts.length === 0) && (
        <div className="text-center text-gray-500 py-10">No products found</div>
      )}

      {/* Products Table */}
      {!loading && !error && filteredProducts && filteredProducts.length > 0 && (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-600 font-semibold uppercase text-xs">
                <th className="px-6 py-3">Image</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Discount</th>
                <th className="px-6 py-3">Quantity</th>
                <th className="px-6 py-3">Rating</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product._id} className="border-b hover:bg-gray-50 transition">
                  <td className="px-6 py-3">
                    <img
                      src={product.images?.[0] || "/placeholder.png"}
                      alt={product.name}
                      className="w-14 h-14 object-cover rounded-md border"
                    />
                  </td>
                  <td className="px-6 py-3 font-medium text-gray-800">{product.name}</td>
                  <td className="px-6 py-3 text-gray-600">{product.category}</td>
                  <td className="px-6 py-3 text-gray-700 font-semibold">${product.price}</td>
                  <td className="px-6 py-3 text-gray-600">
                    {product.discount ? `${product.discount}%` : "-"}
                  </td>
                  <td className="px-6 py-3">{product.quantity}</td>
                  <td className="px-6 py-3">{product.rating ?? "—"}</td>
                  <td className="px-6 py-3 text-right">
                    <div className="flex justify-end gap-3">
                      <button className="text-blue-500 hover:text-blue-600 transition">
                        <Edit size={18} />
                      </button>
                      <button className="text-red-500 hover:text-red-600 transition">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Info */}
      {pagination && (
        <div className="text-sm text-gray-500 mt-4 text-right">
          Showing page {pagination.currentPage} of {pagination.totalPages} — Total Products:{" "}
          {pagination.totalProducts}
        </div>
      )}
    </div>
  );
};

export default Products;
