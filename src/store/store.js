import { configureStore } from "@reduxjs/toolkit";
import orderReducer from "./orderSlice.js";

const store = configureStore({
  reducer: { orders: orderReducer }
});

export default store;
