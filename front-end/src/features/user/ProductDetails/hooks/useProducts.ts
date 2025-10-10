import { useEffect, useState } from "react";
import api from "../../../../api/axios";
import { extractErrorMessages } from "../../../../utils/extractErrorMessage";
import type { Product } from "../../../../types/product";

export const useProduct = (id?: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data || null);
        console.log("Fetched product:", res.data);
      } catch (err) {
        setError(extractErrorMessages(err));
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return { product, loading, error };
};
