import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../redux/users/userSlice";
import productsReducer from "../redux/products/productSlice";
import categoriesReducer from "../redux/categories/categorySlice";
import suppliersReducer from "../redux/suppliers/supplierSlice";
import ordersReducer from "../redux/orders/orderSlice";
import stockReducer from "../redux/stock/stockSlice";
import wastageReducer from "../redux/wastage/wastageSlice";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    products: productsReducer,
    categories: categoriesReducer,
    suppliers: suppliersReducer,
    orders: ordersReducer,
    stock: stockReducer,
    wastage: wastageReducer,
  },
});
