import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/product/Product";
import products from "../ProductContent";
export const store = configureStore({
    reducer: {
        products: productReducer,
    },
})