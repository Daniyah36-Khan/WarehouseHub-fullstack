import { createAsyncThunk } from "@reduxjs/toolkit";
import { getStockLogsApi, stockInApi, stockOutApi } from "../../services/stockApi";

function errMsg(err) { return err?.response?.data?.message || err?.message || "Something went wrong."; }

export const fetchStockLogs = createAsyncThunk("stock/fetchAll", async (_, thunkAPI) => {
  try { return (await getStockLogsApi()).data; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
export const stockIn = createAsyncThunk("stock/in", async (payload, thunkAPI) => {
  try { return (await stockInApi(payload)).data; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
export const stockOut = createAsyncThunk("stock/out", async (payload, thunkAPI) => {
  try { return (await stockOutApi(payload)).data; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
