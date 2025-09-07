// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import propertyReducer from "./Redux/propertySlice";

const store = configureStore({
  reducer: {
    properties: propertyReducer,
  },
});

export default store;
