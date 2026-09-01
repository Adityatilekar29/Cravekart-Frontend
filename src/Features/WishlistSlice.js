import { createSlice } from "@reduxjs/toolkit";


export const WishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        items: JSON.parse(localStorage.getItem("wishlist")) || []
    },

    reducers: {
        addToWishlist: (state, action) => {
            const exist = state.items.find(i => i._id === action.payload._id);

            if (!exist) {
                state.items.push(action.payload);
            }

            localStorage.setItem("wishlist", JSON.stringify(state.items));
        },

        removeWishlist: (state, action) => {
            state.items = state.items.filter(i => i._id !== action.payload);

            localStorage.setItem("wishlist", JSON.stringify(state.items));
        }

    }
})

export const { addToWishlist, removeWishlist } = WishlistSlice.actions

export default WishlistSlice.reducer