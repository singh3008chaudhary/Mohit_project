import { createSlice } from "@reduxjs/toolkit";

const savedWishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistSlice = createSlice({
    name: "wishlist",

    initialState: {
        wishlist: savedWishlist,
    },

    reducers: {
        addToWishlist: (state, action) => {
            const exists = state.wishlist.find(
                (item) => item.id === action.payload.id
            );

            if (!exists) {
                state.wishlist.push(action.payload);

                localStorage.setItem(
                    "wishlist",
                    JSON.stringify(state.wishlist)
                );
            }
        },

        removeFromWishlist: (state, action) => {
            state.wishlist = state.wishlist.filter(
                (item) => item.id !== action.payload
            );

            localStorage.setItem(
                "wishlist",
                JSON.stringify(state.wishlist)
            );
        },
    },
});

export const {
    addToWishlist,
    removeFromWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;