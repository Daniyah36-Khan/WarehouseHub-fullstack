import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Generic CRUD slice/actions factory used by Categories & Suppliers
// (modules with plain get/create/update/delete, no extra side effects).
export function createCrudSlice(name, api) {
  function errMsg(err) {
    return err?.response?.data?.message || err?.message || "Something went wrong.";
  }

  const fetchAll = createAsyncThunk(`${name}/fetchAll`, async (_, thunkAPI) => {
    try {
      const data = await api.getAll();
      return data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(errMsg(err));
    }
  });

  const create = createAsyncThunk(`${name}/create`, async (payload, thunkAPI) => {
    try {
      const data = await api.create(payload);
      return data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(errMsg(err));
    }
  });

  const update = createAsyncThunk(`${name}/update`, async ({ id, payload }, thunkAPI) => {
    try {
      const data = await api.update(id, payload);
      return data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(errMsg(err));
    }
  });

  const remove = createAsyncThunk(`${name}/delete`, async (id, thunkAPI) => {
    try {
      await api.remove(id);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(errMsg(err));
    }
  });

  const slice = createSlice({
    name,
    initialState: { items: [], loading: false, error: null },
    reducers: {
      clearError: (state) => { state.error = null; },
    },
    extraReducers: (builder) => {
      builder
        .addCase(fetchAll.pending, (state) => { state.loading = true; state.error = null; })
        .addCase(fetchAll.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
        .addCase(fetchAll.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
        .addCase(create.fulfilled, (state, action) => { state.items.push(action.payload); })
        .addCase(create.rejected, (state, action) => { state.error = action.payload; })
        .addCase(update.fulfilled, (state, action) => {
          const i = state.items.findIndex((x) => x.id === action.payload.id);
          if (i !== -1) state.items[i] = action.payload;
        })
        .addCase(update.rejected, (state, action) => { state.error = action.payload; })
        .addCase(remove.fulfilled, (state, action) => {
          state.items = state.items.filter((x) => x.id !== action.payload);
        })
        .addCase(remove.rejected, (state, action) => { state.error = action.payload; });
    },
  });

  return { fetchAll, create, update, remove, reducer: slice.reducer, clearError: slice.actions.clearError };
}
