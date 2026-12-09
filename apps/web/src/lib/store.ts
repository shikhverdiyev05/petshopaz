import { configureStore } from "@reduxjs/toolkit";
import { petshopApi } from "./api/petshop-api";
import cartReducer from "./features/cart/cart-slice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [petshopApi.reducerPath]: petshopApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(petshopApi.middleware),
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
