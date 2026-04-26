import { createSlice } from "@reduxjs/toolkit";
import { loadCartState } from "../../utils/persistence";

const initialState = {
  ...loadCartState(),
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const productId = newItem.id || newItem.productId;
      const title = newItem.title || newItem.name;
      const price = Number(newItem.price) || 0;

      const existingItem = state.items.find((item) => item.id === productId);

      if (existingItem) {
        existingItem.quantity++;
        existingItem.totalPrice += price;
      } else {
        state.items.push({
          id: productId,
          title,
          price,
          image: newItem.image,
          quantity: 1,
          totalPrice: price,
        });
      }
      state.totalQuantity++;
      state.totalPrice += price;
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalPrice -= existingItem.totalPrice;
        state.items = state.items.filter((item) => item.id !== id);
      }
    },

    increaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id == id);

      if (existingItem) {
        existingItem.quantity++;
        existingItem.totalPrice += existingItem.price;
        state.totalQuantity++;
        state.totalPrice += existingItem.price;
      }
    },

    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id == id);

      if (existingItem) {
        existingItem.quantity--;
        existingItem.totalPrice -= existingItem.price;
        state.totalQuantity--;
        state.totalPrice -= existingItem.price;
      }
      if (existingItem.quantity <= 0) {
        state.items = state.items.filter((item) => item.id !== id);
      }
    },

    clearCart: (state) => {
      (state.items = []), (state.totalQuantity = 0), (state.totalPrice = 0);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;
