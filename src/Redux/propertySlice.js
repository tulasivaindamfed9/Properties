// src/redux/propertySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ✅ Step 1: Create async thunks for API calls
// This will fetch all properties (you can customize endpoints as needed)
export const fetchProperties = createAsyncThunk(
  "properties/fetchProperties",
  async () => {
    const response = await axios.get("https://68b826bcb715405043274639.mockapi.io/api/properties/PropertyListing"); 
    
    // debugger
    console.log("response data:", response);
    return response.data;
  }
);

// ✅ Step 2: Initial state
const initialState = {
  properties: [],     // store all properties
  // featured: [],       // store featured properties
  status: "idle",     // idle | loading | succeeded | failed
  error: null,        // error message if API fails
};

// ✅ Step 3: Create slice
const propertySlice = createSlice({
  name: "properties",
  initialState,
  reducers: {
    // Example reducer if we want to manually add property later
    addProperty: (state, action) => {
      state.properties.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProperties.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.properties = action.payload;

        // Example: filtering featured properties from API
        state.featured = action.payload.filter(
          (item) => item.isFeatured === true
        );
      })
      .addCase(fetchProperties.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

// ✅ Step 4: Export actions and reducer
export const { addProperty } = propertySlice.actions;
export default propertySlice.reducer;
