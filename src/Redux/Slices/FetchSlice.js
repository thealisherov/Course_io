import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../api/api";
import { useEffect } from "react";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await api.get("products");
    return res.data; //
  }
);



const initialState = {
  products: [],
  filtered: [],
  category: "all",
  search: "",
  isLoading: false,
  error: null,
};

const fetchSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    filterByCategory: (state, action) => {
      state.category = action.payload;

      state.filtered = state.products
        .filter((item) =>
          state.category === "all" ? true : item.category === state.category
        )
        .filter((item) =>
          item.title.toLowerCase().includes(state.search.toLowerCase())
        );
    },

    filterBySearch: (state, action) => {
      state.search = action.payload;

      state.filtered = state.products
        .filter((item) =>
          state.category === "all" ? true : item.category === state.category
        )
        .filter((item) =>
          item.title.toLowerCase().includes(state.search.toLowerCase())
        );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.products; 
        state.filtered = action.payload.products;
      })

      .addCase(fetchProducts.rejected, (state) => {
        state.isLoading = false;
        state.error = "Failed to fetch products";
      });
  },
});

export const { filterByCategory, filterBySearch } = fetchSlice.actions;
export default fetchSlice.reducer;
