import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "../Features/CartSlice";
import wishlistReducer from "../Features/WishlistSlice";

export const Store = configureStore({
    reducer: {
        cart: CartReducer,
        wishlist: wishlistReducer
    }
})