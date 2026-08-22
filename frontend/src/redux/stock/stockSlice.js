import { createSlice } from "@reduxjs/toolkit";
import { fetchStockLogs, stockIn, stockOut } from "./stockActions";

const stockSlice = createSlice({
  name: "stock",
  initialState: { logs: [], loading: false, error: null },
  reducers: { clearStockError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStockLogs.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchStockLogs.fulfilled, (state, action) => { state.loading = false; state.logs = action.payload; })
      .addCase(fetchStockLogs.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(stockIn.fulfilled, (state, action) => { state.logs.unshift(action.payload.log); })
      .addCase(stockIn.rejected, (state, action) => { state.error = action.payload; })
      .addCase(stockOut.fulfilled, (state, action) => { state.logs.unshift(action.payload.log); })
      .addCase(stockOut.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { clearStockError } = stockSlice.actions;
export default stockSlice.reducer;
