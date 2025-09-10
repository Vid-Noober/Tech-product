import { createSlice } from "@reduxjs/toolkit";
import Products from "../../ProductContent";
import products from "../../ProductContent";

// Initial state
const initialState = {
  items: Products,
  filteredItems: Products,
  searchTerm: "",
};
const filterProducts = (state)=>{
    return state.items.filter((products))
    const matchSearch = products.name.toLowerCase().includes(state.searchTerm.toLowerCase())
    return matchSearch;
}
// Slice
const ProductSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.filteredItems = state.items.filter((item) =>
        item.name.toLowerCase().includes(state.searchTerm.toLowerCase())
      );
    },
    resetFilter: (state) => {
      state.searchTerm = "";
      state.filteredItems = state.items;
    },
  },
});

// Export actions and reducer
export const { setSearchTerm, resetFilter } = ProductSlice.actions;
export default ProductSlice.reducer;
