import { createAsyncThunk } from "@reduxjs/toolkit";
import { getOrdersApi, createOrderApi, updateOrderStatusApi, deleteOrderApi } from "../../services/orderApi";

function errMsg(err) { return err?.response?.data?.message || err?.message || "Something went wrong."; }

export const fetchOrders = createAsyncThunk("orders/fetchAll", async (_, thunkAPI) => {
  try { return (await getOrdersApi()).data; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
export const createOrder = createAsyncThunk("orders/create", async (payload, thunkAPI) => {
  try { return (await createOrderApi(payload)).data; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
export const updateOrderStatus = createAsyncThunk("orders/updateStatus", async ({ id, status }, thunkAPI) => {
  try { return (await updateOrderStatusApi(id, status)).data; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
export const deleteOrder = createAsyncThunk("orders/delete", async (id, thunkAPI) => {
  try { await deleteOrderApi(id); return id; } catch (err) { return thunkAPI.rejectWithValue(errMsg(err)); }
});
