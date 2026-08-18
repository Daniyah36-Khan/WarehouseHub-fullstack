import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginApi, signupApi, logoutApi } from "../../services/authApi";

function errMsg(err) {
  return err?.response?.data?.message || err?.message || "Something went wrong. Please try again.";
}

// UI -> dispatch(action) -> Axios API (authApi.js) -> backend
export const login = createAsyncThunk("users/login", async ({ email, password }, thunkAPI) => {
  try {
    const data = await loginApi({ email, password });
    if (!data.succeeded) return thunkAPI.rejectWithValue(data.message || "Invalid email or password.");
    return data.user;
  } catch (err) {
    return thunkAPI.rejectWithValue(errMsg(err));
  }
});

export const signup = createAsyncThunk("users/signup", async ({ name, email, password }, thunkAPI) => {
  try {
    const data = await signupApi({ name, email, password });
    if (!data.succeeded) return thunkAPI.rejectWithValue(data.message || "Signup failed.");
    return data.user;
  } catch (err) {
    return thunkAPI.rejectWithValue(errMsg(err));
  }
});

export const logout = createAsyncThunk("users/logout", async () => {
  try {
    await logoutApi();
  } catch {
    // ignore, clear session locally regardless
  }
  return true;
});
