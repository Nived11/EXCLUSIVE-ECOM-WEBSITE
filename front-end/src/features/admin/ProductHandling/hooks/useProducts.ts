import { useEffect, useState } from "react";
import api from "../../../../api/axios";
import { extractErrorMessages } from "../../../../utils/extractErrorMessage";
import type { Product } from "../../../../types/product";

interface Pagination {
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  limit: number;
}

interface ProductResponse {
  pagination: Pagination;
  products: Product[];
}

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get<ProductResponse>("/products");
        setProducts(res.data.products || []);
        setPagination(res.data.pagination);
        console.log(res.data);
      } catch (err) {
        setError(extractErrorMessages(err));
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return { products, pagination, loading, error };
};
