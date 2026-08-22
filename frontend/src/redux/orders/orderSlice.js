import { createSlice } from "@reduxjs/toolkit";
import { fetchOrders, createOrder, updateOrderStatus, deleteOrder } from "./orderActions";

const orderSlice = createSlice({
  name: "orders",
  initialState: { items: [], loading: false, error: null },
  reducers: { clearOrderError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchOrders.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchOrders.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createOrder.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(createOrder.rejected, (state, action) => { state.error = action.payload; })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const i = state.items.findIndex((o) => o.id === action.payload.id);
        if (i !== -1) state.items[i] = action.payload;
      })
      .addCase(updateOrderStatus.rejected, (state, action) => { state.error = action.payload; })
      .addCase(deleteOrder.fulfilled, (state, action) => { state.items = state.items.filter((o) => o.id !== action.payload); })
      .addCase(deleteOrder.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { clearOrderError } = orderSlice.actions;
export default orderSlice.reducer;
