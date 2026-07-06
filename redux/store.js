import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice";
import wishlistReducer from "./wishlistSlice"
import searchReducer from "./searchSlice";

export const store = configureStore({
    reducer: {
        products: productReducer,
        wishlist: wishlistReducer,
        search: searchReducer,
    },
});