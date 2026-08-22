import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getProductsApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
} from "../../services/productApi";

function errMsg(err) {
  return err?.response?.data?.message || err?.message || "Something went wrong.";
}

export const fetchProducts = createAsyncThunk("products/fetchAll", async (_, thunkAPI) => {
  try {
    const data = await getProductsApi();
    return data.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(errMsg(err));
  }
});

export const createProduct = createAsyncThunk("products/create", async (payload, thunkAPI) => {
  try {
    const data = await createProductApi(payload);
    return data.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(errMsg(err));
  }
});

export const updateProduct = createAsyncThunk("products/update", async ({ id, payload }, thunkAPI) => {
  try {
    const data = await updateProductApi(id, payload);
    return data.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(errMsg(err));
  }
});

export const deleteProduct = createAsyncThunk("products/delete", async (id, thunkAPI) => {
  try {
    await deleteProductApi(id);
    return id;
  } catch (err) {
    return thunkAPI.rejectWithValue(errMsg(err));
  }
});
