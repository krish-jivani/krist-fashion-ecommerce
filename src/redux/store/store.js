import { configureStore } from "@reduxjs/toolkit";
import { productSlice } from "../feature/productsSlice";
import { cartSlice } from "../feature/cartSlice";
import { wishListSlice } from "../feature/wishlistSlice";
import { authSlice } from "../feature/authSlice";
import { profileSlice } from "../feature/profileSlice";
import { orderSlice } from "../feature/orderSlice";
import { saveCartState, saveWishlistState } from "../../utils/persistence";

export const store = configureStore({
  reducer: {
    products: productSlice.reducer,
    cart: cartSlice.reducer,
    wishList: wishListSlice.reducer,
    auth: authSlice.reducer,
    profile: profileSlice.reducer,
    orders: orderSlice.reducer,
  },
});

store.subscribe(() => {
  const state = store.getState();
  saveCartState(state.cart);
  saveWishlistState(state.wishList);
});
