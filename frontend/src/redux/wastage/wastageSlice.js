import { createSlice } from "@reduxjs/toolkit";
import { fetchWastage, createWastage, deleteWastage } from "./wastageActions";

const wastageSlice = createSlice({
  name: "wastage",
  initialState: { items: [], loading: false, error: null },
  reducers: { clearWastageError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWastage.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchWastage.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchWastage.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createWastage.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(createWastage.rejected, (state, action) => { state.error = action.payload; })
      .addCase(deleteWastage.fulfilled, (state, action) => { state.items = state.items.filter((w) => w.id !== action.payload); })
      .addCase(deleteWastage.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { clearWastageError } = wastageSlice.actions;
export default wastageSlice.reducer;
