import { createAsyncThunk } from "@reduxjs/toolkit";
import { getWastageApi, createWastageApi, deleteWastageApi } from "../../services/wastageApi";

function errMsg(err) { return err?.response?.data?.message || err?.message || "Something went wrong."; }

export const fetchWastage = createAsyncThunk("wastage/fetchAll", async (_, thunkAPI) => {
  try { return (await getWastageApi()).data; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
export const createWastage = createAsyncThunk("wastage/create", async (payload, thunkAPI) => {
  try { return (await createWastageApi(payload)).data; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
export const deleteWastage = createAsyncThunk("wastage/delete", async (id, thunkAPI) => {
  try { await deleteWastageApi(id); return id; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
