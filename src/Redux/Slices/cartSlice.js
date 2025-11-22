import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { cartApi } from "../../api/cartApi";

export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const res = await cartApi.get("/tasklist");
  return res.data;
});

export const addToCartAsync = createAsyncThunk(
  "cart/addToCartAsync",
  async (product) => {
    const res = await cartApi.post("/tasklist", product);
    return res.data;
  }
);

export const removeCartAsync = createAsyncThunk(
  "cart/removeCartAsync",
  async (id) => {
    await cartApi.delete(`/tasklist/${id}`);
    return id;
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.cartItems = action.payload;
      })
      // POST
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.cartItems.push(action.payload);
      })
      // DELETE
      .addCase(removeCartAsync.fulfilled, (state, action) => {
        state.cartItems = state.cartItems.filter(
          (item) => item.id !== action.payload
        );
      });
  },
});

export default cartSlice.reducer;
