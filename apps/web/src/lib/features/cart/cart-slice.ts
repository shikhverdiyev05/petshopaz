import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  meta: string;
  image: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

// Demo state: the two items from the cart design so the page can be reviewed.
const initialState: CartState = {
  items: [
    {
      id: "p-01-2kg",
      slug: "royal-canin-sterilised-37-2kg",
      name: "Royal Canin Sterilised 37",
      meta: "2 kq",
      image: "/images/product-cat-food.jpg",
      price: 32.9,
      quantity: 1,
    },
    {
      id: "p-03",
      slug: "trixie-ip-oyuncaq",
      name: "Trixie ipi oyuncaq",
      meta: "Standart",
      image: "/images/product-toy.jpg",
      price: 8.9,
      quantity: 1,
    },
  ],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += action.payload.quantity;
        return;
      }
      state.items.push(action.payload);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const item = state.items.find((entry) => entry.id === action.payload.id);
      if (!item) return;
      item.quantity = Math.max(1, Math.min(99, action.payload.quantity));
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, setQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
