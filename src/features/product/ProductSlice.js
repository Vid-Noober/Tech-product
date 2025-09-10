import { createSlice } from "@reduxjs/toolkit";
import Products from "../../ProductContent";

const initialState = {
  items: Products,
  filteredItems: Products,
  searchTerm: "",
  selectedCategory: "All",
};

const ProductSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload.toLowerCase();
      state.filteredItems = state.items.filter(
        (item) =>
          (item.title.toLowerCase().includes(state.searchTerm) ||
            item.category.toLowerCase().includes(state.searchTerm)) &&
          (state.selectedCategory === "All" || item.category === state.selectedCategory)
      );
    },
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.filteredItems = state.items.filter(
        (item) =>
          (state.searchTerm === "" ||
            item.title.toLowerCase().includes(state.searchTerm) ||
            item.category.toLowerCase().includes(state.searchTerm)) &&
          (action.payload === "All" || item.category === action.payload)
      );
    },
    resetFilter: (state) => {
      state.searchTerm = "";
      state.selectedCategory = "All";
      state.filteredItems = state.items;
    },
  },
});

export const { setSearchTerm, filterByCategory, resetFilter } = ProductSlice.actions;
export default ProductSlice.reducer;
