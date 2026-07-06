import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",

    initialState: {
        search: "",
        category: "all",
        sort: "",
        price: 5000,
        rating: 0,
        currentPage: 1,
        itemsPerPage: 8,
    },

    reducers: {
        setSearch: (state, action) => {
            state.search = action.payload;
        },

        setCategory: (state, action) => {
            state.category = action.payload;
        },

        setSort: (state, action) => {
            state.sort = action.payload;
        },

        setPrice: (state, action) => {
            state.price = action.payload;
        },

        setRating: (state, action) => {
            state.rating = action.payload;
        },

        setCurrentPage: (state, action) => {
            state.currentPage = action.payload;
        },
    },
});

export const {
    setSearch,
    setCategory,
    setSort,
    setPrice,
    setRating,
    setCurrentPage,
} = searchSlice.actions;

export default searchSlice.reducer;