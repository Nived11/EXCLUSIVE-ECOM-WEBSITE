import { useEffect, useState } from "react";
import api from "../../../../api/axios";
import { extractErrorMessages } from "../../../../utils/extractErrorMessage";
import type { Product } from "../../../../types/product";

// 🔹 Generic reusable hook for fetching any endpoint
const useFetch = <T,>(endpoint: string, deps: any[] = []) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(endpoint);
        setData(res.data);
        console.log("Fetched data:", res.data);
      } catch (err) {
        setError(extractErrorMessages(err));
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, deps);

  return { data, loading, error };
};

// ========== PRODUCT HOOKS ==========

// 🟢 1. All Products
export const useProducts = () => {
  return useFetch<Product[]>("/products", []);
};

// 🟢 2. Single Product by ID
export const useProductById = (id: string | undefined) => {
  return useFetch<Product>(`/products/${id}`, [id]);
};

// 🟢 3. Flash Sales
export const useFlashSales = () => {
  return useFetch<Product[]>("/products/flash-sales", []);
};

// 🟢 4. Best Selling
export const useBestSelling = (limit = 8) => {
  return useFetch<Product[]>(`/products/best-selling?limit=${limit}`, [limit]);
};

// 🟢 5. Special Offers
export const useSpecialOffers = () => {
  return useFetch<Product[]>("/products/special-offers", []);
};

// 🟢 6. New Arrivals
export const useNewArrivals = (limit = 8) => {
  return useFetch<Product[]>(`/products/new-arrivals?limit=${limit}`, [limit]);
};

// 🟢 7. Featured Products
export const useFeaturedProducts = (limit = 12) => {
  return useFetch<Product[]>(`/products/featured?limit=${limit}`, [limit]);
};

// 🟢 8. Products by Category
export const useProductsByCategory = (category: string) => {
  return useFetch<Product[]>(`/products/category/${category}`, [category]);
};

// 🟢 9. All Categories
export const useCategories = () => {
  return useFetch<{ name: string; count: number; thumbnail: string }[]>(
    "/products/categories/all",
    []
  );
};
