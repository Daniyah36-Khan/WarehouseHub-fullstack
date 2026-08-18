import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../redux/users/userSlice";

export const store = configureStore({
  reducer: {
    users: usersReducer,
  },
});
