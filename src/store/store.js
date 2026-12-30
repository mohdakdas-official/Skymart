import { configureStore } from "@reduxjs/toolkit";
import cartReducer, { saveCart } from "./slices/cartSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
});

store.subscribe(() => {
  const cartItems = store.getState().cart.items;
  saveCart(cartItems);
});
