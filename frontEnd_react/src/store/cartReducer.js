import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    items: JSON.parse(localStorage.getItem("cart")) || []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) {
            const item = action.payload;
            const checkExist = state.items.find(e => e.id === item.id);
            if (!checkExist)
                state.items.push(item);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        removeFromCart(state, action) {
            const id = action.payload;
            state.items = state.items.filter(item => item.id !== id);
            localStorage.setItem("cart", JSON.stringify(state.items));
        }
    }
});
export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer