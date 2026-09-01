import { createSlice } from '@reduxjs/toolkit'


export const CartSlice = createSlice({

    name: "cart",
    initialState: {
        items: JSON.parse(localStorage.getItem("cart")) || []
    },

    reducers: {

        addToCart: (state, action) => {
            const exist = state.items.find(i => i._id === action.payload._id);

            if (exist) {
                exist.qty += 1;
            } else {
                state.items.push({ ...action.payload, qty: 1 });
            }

            localStorage.setItem("cart", JSON.stringify(state.items));
        },

        increaseQty: (state, action) => {
            const item = state.items.find(i => i._id === action.payload);
            if (item) item.qty += 1;

            localStorage.setItem("cart", JSON.stringify(state.items));
        },

        decreaseQty: (state, action) => {
            const item = state.items.find(i => i._id === action.payload);
            if (item && item.qty > 1) item.qty -= 1;

            localStorage.setItem("cart", JSON.stringify(state.items));
        },

        removeItem: (state, action) => {
            state.items = state.items.filter(i => i._id !== action.payload);

            localStorage.setItem("cart", JSON.stringify(state.items));
        },

        clearcart: (state) => {
            state.items = [];
            localStorage.removeItem("cart");
        }
    }

})

export const { addToCart, increaseQty, decreaseQty, removeItem, clearcart } = CartSlice.actions

export default CartSlice.reducer;