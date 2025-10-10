// src/features/cart/hooks/useCart.ts
import { useState, useEffect } from "react";
import api from "../../../../api/axios";
import type { Product } from "../../../../types/product";
import { extractErrorMessages } from "../../../../utils/extractErrorMessage";

interface CartItem {
  productId: Product;
  quantity: number;
}

interface Cart {
  _id: string;
  userId: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

export const useCart = () => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch cart
  const fetchCart = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/cart");
      setCart(res.data || null);
      console.log("Fetched cart:", res.data);
    } catch (err) {
      setError(extractErrorMessages(err));
    } finally {
      setLoading(false);
    }
  };

  // Add product to cart
  const addToCart = async (productId: string, quantity = 1) => {
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/cart/add", { productId, quantity });
      setCart(res.data);
    } catch (err) {
      setError(extractErrorMessages(err));
    } finally {
      setLoading(false);
    }
  };

  // Update quantity
  const updateCartItem = async (productId: string, quantity: number) => {
    setLoading(true);
    setError("");
    try {
      const res = await api.put("/cart/update", { productId, quantity });
      setCart(res.data);
    } catch (err) {
      setError(extractErrorMessages(err));
    } finally {
      setLoading(false);
    }
  };

  // Remove single product
  const removeCartItem = async (productId: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await api.delete(`/cart/remove/${productId}`);
      setCart(res.data);
    } catch (err) {
      setError(extractErrorMessages(err));
    } finally {
      setLoading(false);
    }
  };

  // Clear entire cart
  const clearCart = async () => {
    setLoading(true);
    setError("");
    try {
      await api.delete("/cart/clear");
      setCart(null);
    } catch (err) {
      setError(extractErrorMessages(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return {
    cart,
    loading,
    error,
    fetchCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart,
  };
};
