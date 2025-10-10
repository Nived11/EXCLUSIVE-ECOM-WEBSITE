import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import api from "../api/axios";

export interface CartItem {
  productId: {
    _id: string;
    name: string;
    price: number;
    images?: string[];
  };
  quantity: number;
}

interface CartState {
  items: CartItem[];
  loading: boolean;
  error: string;
}

const initialState: CartState = {
  items: [],
  loading: false,
  error: "",
};

// Async Thunks
export const fetchCart = createAsyncThunk("cart/fetch", async () => {
  const res = await api.get("/cart");
  return res.data.cartItems;
});

export const addToCart = createAsyncThunk(
  "cart/add",
  async ({ productId, quantity }: { productId: string; quantity: number }) => {
    const res = await api.post("/cart/add", { productId, quantity });
    return res.data.cartItems;
  }
);

export const updateCartItem = createAsyncThunk(
  "cart/update",
  async ({ productId, quantity }: { productId: string; quantity: number }) => {
    const res = await api.put("/cart/update", { productId, quantity });
    return res.data.cartItems;
  }
);

export const removeCartItem = createAsyncThunk(
  "cart/remove",
  async (productId: string) => {
    const res = await api.delete(`/cart/remove/${productId}`);
    return res.data.cartItems;
  }
);

export const clearCart = createAsyncThunk("cart/clear", async () => {
  await api.delete("/cart/clear");
  return [];
});

// Slice
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchCart.pending, (state) => { state.loading = true; state.error = ""; })
      .addCase(fetchCart.fulfilled, (state, action: PayloadAction<CartItem[]>) => { state.items = action.payload; state.loading = false; })
      .addCase(fetchCart.rejected, (state, action) => { state.loading = false; state.error = action.error.message || "Error fetching cart"; })

      // Add
      .addCase(addToCart.fulfilled, (state, action: PayloadAction<CartItem[]>) => { state.items = action.payload; })

      // Update
      .addCase(updateCartItem.fulfilled, (state, action: PayloadAction<CartItem[]>) => { state.items = action.payload; })

      // Remove
      .addCase(removeCartItem.fulfilled, (state, action: PayloadAction<CartItem[]>) => { state.items = action.payload; })

      // Clear
      .addCase(clearCart.fulfilled, (state) => { state.items = []; });
  },
});

export default cartSlice.reducer;
