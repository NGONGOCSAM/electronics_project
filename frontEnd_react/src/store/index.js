import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../store/cartReducer';
export const store = configureStore({
    reducer: {
        cart: cartReducer
    }
});