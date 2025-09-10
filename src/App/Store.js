import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/product/ProductSlice";
import products from "../ProductContent";

export const  store  = configureStore({
    reducer: {
        products: prodcutReducer,
        


    }


})