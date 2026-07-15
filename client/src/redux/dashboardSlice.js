import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/dashboardApi";

export const getDashboard = createAsyncThunk(
  "dashboard/get",
  async () => {
    const res = await API.get("/dashboard");
    return res.data.dashboard;
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState: {
    data: null,
    loading: false,
  },

  extraReducers: (builder) => {
    builder

      .addCase(getDashboard.pending, (state) => {
        state.loading = true;
      })

      .addCase(getDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })

      .addCase(getDashboard.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default dashboardSlice.reducer;