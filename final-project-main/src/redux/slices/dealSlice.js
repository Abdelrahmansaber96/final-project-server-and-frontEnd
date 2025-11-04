import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiAxios } from "../../axios";

// ✅ Create a new deal/offer
export const createDeal = createAsyncThunk(
  "deals/createDeal",
  async (dealData, { rejectWithValue }) => {
    try {
      const res = await apiAxios.post("/deals/deals", dealData);
      return res.data.deal;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Get all deals for current user
export const getUserDeals = createAsyncThunk(
  "deals/getUserDeals",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await apiAxios.get(`/deals/deals/user/${userId}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Get single deal by ID
export const getDealById = createAsyncThunk(
  "deals/getDealById",
  async (dealId, { rejectWithValue }) => {
    try {
      const res = await apiAxios.get(`/deals/deals/${dealId}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Update deal status (accept/reject)
export const updateDealStatus = createAsyncThunk(
  "deals/updateDealStatus",
  async ({ dealId, status }, { rejectWithValue }) => {
    try {
      const res = await apiAxios.patch(`/deals/deals/${dealId}/status`, {
        status,
      });
      return res.data.deal;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ✅ Send message in deal
export const sendDealMessage = createAsyncThunk(
  "deals/sendDealMessage",
  async ({ dealId, text }, { rejectWithValue }) => {
    try {
      const res = await apiAxios.post(`/deals/deals/${dealId}/messages`, {
        text,
      });
      return { dealId, messages: res.data.messages };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const dealSlice = createSlice({
  name: "deals",
  initialState: {
    deals: [],
    currentDeal: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentDeal: (state) => {
      state.currentDeal = null;
    },
    clearDealsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Deal
      .addCase(createDeal.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createDeal.fulfilled, (state, action) => {
        state.loading = false;
        state.deals.unshift(action.payload);
      })
      .addCase(createDeal.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get User Deals
      .addCase(getUserDeals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserDeals.fulfilled, (state, action) => {
        state.loading = false;
        state.deals = action.payload;
      })
      .addCase(getUserDeals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Deal By ID
      .addCase(getDealById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDealById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentDeal = action.payload;
      })
      .addCase(getDealById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Deal Status
      .addCase(updateDealStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDealStatus.fulfilled, (state, action) => {
        state.loading = false;
        // Update in deals array
        const index = state.deals.findIndex(
          (deal) => deal._id === action.payload._id
        );
        if (index !== -1) {
          state.deals[index] = action.payload;
        }
        // Update current deal if it's the same
        if (state.currentDeal?._id === action.payload._id) {
          state.currentDeal = action.payload;
        }
      })
      .addCase(updateDealStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Send Message
      .addCase(sendDealMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendDealMessage.fulfilled, (state, action) => {
        state.loading = false;
        const { dealId, messages } = action.payload;
        
        // Update messages in current deal
        if (state.currentDeal?._id === dealId) {
          state.currentDeal.messages = messages;
        }
        
        // Update messages in deals array
        const index = state.deals.findIndex((deal) => deal._id === dealId);
        if (index !== -1) {
          state.deals[index].messages = messages;
        }
      })
      .addCase(sendDealMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentDeal, clearDealsError } = dealSlice.actions;
export default dealSlice.reducer;
