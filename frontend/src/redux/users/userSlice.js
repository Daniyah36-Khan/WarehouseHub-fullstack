import { createSlice } from "@reduxjs/toolkit";
import { login, signup, logout } from "./userActions";
import { getItem, setItem, removeItem, KEYS } from "../../utils/storage";

const initialState = {
  user: getItem(KEYS.SESSION, null), // { id, name, email, userType, token }
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearUserError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        setItem(KEYS.SESSION, action.payload);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        setItem(KEYS.SESSION, action.payload);
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        removeItem(KEYS.SESSION);
      });
  },
});

export const { clearUserError } = userSlice.actions;
export default userSlice.reducer;
